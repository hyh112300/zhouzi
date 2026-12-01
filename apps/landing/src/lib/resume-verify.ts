import { Buffer } from 'node:buffer'
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import { existsSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'

const CHALLENGE_TTL_MS = 5 * 60 * 1000 // 5 minutes
const DOWNLOAD_TOKEN_TTL_MS = 60 * 1000 // 60 seconds
const DEFAULT_POW_DIFFICULTY = 3

interface GlobalVerifyState {
  secret?: string
  usedChallenges?: Map<string, number>
  usedDownloadTokens?: Map<string, number>
}

const globalState = globalThis as typeof globalThis & {
  __zhouziResumeVerify?: GlobalVerifyState
}

function getState(): Required<GlobalVerifyState> {
  if (!globalState.__zhouziResumeVerify) {
    globalState.__zhouziResumeVerify = {}
  }
  const s = globalState.__zhouziResumeVerify
  if (!s.secret) {
    s.secret = process.env.RESUME_SIGNING_SECRET || randomBytes(32).toString('hex')
  }
  if (!s.usedChallenges) {
    s.usedChallenges = new Map()
  }
  if (!s.usedDownloadTokens) {
    s.usedDownloadTokens = new Map()
  }
  return s as Required<GlobalVerifyState>
}

function pruneExpired(map: Map<string, number>, now: number) {
  if (map.size < 200) return
  for (const [k, exp] of map.entries()) {
    if (exp <= now) map.delete(k)
  }
}

function signHmac(data: string): string {
  const { secret } = getState()
  return createHmac('sha256', secret).update(data).digest('hex')
}

function safeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  return timingSafeEqual(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'))
}

export function getTurnstileSiteKey(): string | undefined {
  return process.env.TURNSTILE_SITE_KEY || process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
}

export function isTurnstileEnabled(): boolean {
  return Boolean(
    getTurnstileSiteKey()
    && process.env.TURNSTILE_SECRET_KEY,
  )
}

export function resolveResumePdfPath(): string | null {
  const candidates = [
    process.env.RESUME_PDF_PATH,
    path.resolve(process.cwd(), 'assets/resume.pdf'),
    path.resolve(process.cwd(), 'apps/landing/assets/resume.pdf'),
  ].filter(Boolean) as string[]

  for (const filePath of candidates) {
    if (existsSync(filePath)) {
      return filePath
    }
  }
  return null
}

export function createPowMathChallenge() {
  const now = Date.now()
  const challengeId = randomBytes(12).toString('hex')
  const salt = randomBytes(8).toString('hex')
  const a = 11 + (randomBytes(1)[0]! % 29)
  const b = 3 + (randomBytes(1)[0]! % 19)
  const expected = String(a + b)
  const answerHash = createHash('sha256')
    .update(`${salt}:${expected}`)
    .digest('hex')
  const exp = now + CHALLENGE_TTL_MS
  const difficulty = DEFAULT_POW_DIFFICULTY

  const payload = `${challengeId}|${salt}|${difficulty}|${answerHash}|${exp}`
  const sig = signHmac(payload)

  return {
    mode: 'pow-math' as const,
    challengeId,
    salt,
    difficulty,
    prompt: `${a} + ${b} = ?`,
    answerHash,
    exp,
    sig,
    pdfAvailable: Boolean(resolveResumePdfPath()),
  }
}

export function verifyPowMathChallenge(input: {
  challengeId: string
  salt: string
  difficulty: number
  answerHash: string
  exp: number
  sig: string
  answer: string
  powNonce: string
}): { ok: boolean, reason?: string } {
  const now = Date.now()
  if (!input.challengeId || !input.salt || !input.sig || !input.answerHash) {
    return { ok: false, reason: '验证参数不完整' }
  }
  if (typeof input.exp !== 'number' || input.exp < now) {
    return { ok: false, reason: '验证码已过期，请刷新重试' }
  }
  if (input.difficulty < DEFAULT_POW_DIFFICULTY || input.difficulty > 6) {
    return { ok: false, reason: '验证参数无效' }
  }

  const payload = `${input.challengeId}|${input.salt}|${input.difficulty}|${input.answerHash}|${input.exp}`
  const expectedSig = signHmac(payload)
  if (!safeEqualHex(expectedSig, input.sig)) {
    return { ok: false, reason: '验证签名无效' }
  }

  const state = getState()
  pruneExpired(state.usedChallenges, now)
  if (state.usedChallenges.has(input.challengeId)) {
    return { ok: false, reason: '验证已失效，请重新获取' }
  }

  const submittedAnswerHash = createHash('sha256')
    .update(`${input.salt}:${String(input.answer).trim()}`)
    .digest('hex')
  if (!safeEqualHex(submittedAnswerHash, input.answerHash)) {
    return { ok: false, reason: '计算结果不正确，请重试' }
  }

  const powHash = createHash('sha256')
    .update(`${input.salt}:${String(input.powNonce ?? '')}`)
    .digest('hex')
  if (!powHash.startsWith('0'.repeat(input.difficulty))) {
    return { ok: false, reason: '工作量校验未通过，请重试' }
  }

  state.usedChallenges.set(input.challengeId, input.exp)
  return { ok: true }
}

export async function verifyTurnstileToken(token: string, remoteIp?: string): Promise<{ ok: boolean, reason?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret || !token) {
    return { ok: false, reason: '人机验证参数缺失' }
  }

  const body = new URLSearchParams({
    secret,
    response: token,
  })
  if (remoteIp) {
    body.set('remoteip', remoteIp)
  }

  const resp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  })
  if (!resp.ok) {
    return { ok: false, reason: '验证服务暂不可用' }
  }
  const data = (await resp.json()) as { success?: boolean }
  return data.success
    ? { ok: true }
    : { ok: false, reason: '人机验证未通过，请重试' }
}

export function issueDownloadToken(): string {
  const jti = randomBytes(12).toString('hex')
  const exp = Date.now() + DOWNLOAD_TOKEN_TTL_MS
  const payload = Buffer.from(JSON.stringify({ jti, exp }), 'utf8').toString('base64url')
  const sig = signHmac(payload)
  return `${payload}.${sig}`
}

export function verifyDownloadToken(token: string, consume = true): { ok: boolean, reason?: string } {
  const now = Date.now()
  const parts = token.split('.')
  if (parts.length !== 2) {
    return { ok: false, reason: '下载凭证无效' }
  }
  const [payloadB64, sig] = parts as [string, string]
  const expectedSig = signHmac(payloadB64)
  if (!safeEqualHex(expectedSig, sig)) {
    return { ok: false, reason: '下载凭证校验失败' }
  }

  let parsed: { jti?: string, exp?: number }
  try {
    parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      jti?: string
      exp?: number
    }
  }
  catch {
    return { ok: false, reason: '下载凭证格式错误' }
  }

  if (!parsed.jti || !parsed.exp || parsed.exp < now) {
    return { ok: false, reason: '下载凭证已过期，请重新验证' }
  }

  const state = getState()
  pruneExpired(state.usedDownloadTokens, now)
  if (state.usedDownloadTokens.has(parsed.jti)) {
    return { ok: false, reason: '下载凭证已被使用，请重新验证' }
  }

  if (consume) {
    state.usedDownloadTokens.set(parsed.jti, parsed.exp)
  }

  return { ok: true }
}
