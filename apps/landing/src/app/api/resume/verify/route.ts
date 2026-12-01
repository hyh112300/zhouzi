import { NextResponse } from 'next/server'
import {
  issueDownloadToken,
  isTurnstileEnabled,
  resolveResumePdfPath,
  verifyPowMathChallenge,
  verifyTurnstileToken,
} from '@/lib/resume-verify'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = (await req.json()) as Record<string, unknown>
  }
  catch {
    return NextResponse.json({ error: '请求格式错误' }, { status: 400 })
  }

  if (isTurnstileEnabled()) {
    const turnstileToken = String(body.turnstileToken ?? '')
    const forwardedFor = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    const result = await verifyTurnstileToken(turnstileToken, forwardedFor)
    if (!result.ok) {
      return NextResponse.json({ error: result.reason }, { status: 403 })
    }
  }
  else {
    const result = verifyPowMathChallenge({
      challengeId: String(body.challengeId ?? ''),
      salt: String(body.salt ?? ''),
      difficulty: Number(body.difficulty ?? 0),
      answerHash: String(body.answerHash ?? ''),
      exp: Number(body.exp ?? 0),
      sig: String(body.sig ?? ''),
      answer: String(body.answer ?? ''),
      powNonce: String(body.powNonce ?? ''),
    })
    if (!result.ok) {
      return NextResponse.json({ error: result.reason }, { status: 403 })
    }
  }

  const token = issueDownloadToken()
  return NextResponse.json(
    {
      token,
      pdfAvailable: Boolean(resolveResumePdfPath()),
      downloadUrl: `/api/resume/download?token=${encodeURIComponent(token)}`,
    },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
