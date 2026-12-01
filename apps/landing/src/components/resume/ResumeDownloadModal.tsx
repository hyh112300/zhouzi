'use client'

import { Download, Loader2, Printer, RefreshCw, ShieldCheck, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'

interface PowMathChallenge {
  mode: 'pow-math'
  challengeId: string
  salt: string
  difficulty: number
  prompt: string
  answerHash: string
  exp: number
  sig: string
  pdfAvailable: boolean
}

interface TurnstileChallenge {
  mode: 'turnstile'
  siteKey: string
  pdfAvailable: boolean
}

type ChallengeResponse = PowMathChallenge | TurnstileChallenge

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          'sitekey': string
          'callback': (token: string) => void
          'expired-callback'?: () => void
          'error-callback'?: () => void
        },
      ) => string
      remove?: (widgetId: string) => void
    }
  }
}

async function solvePow(salt: string, difficulty: number): Promise<string> {
  const prefix = '0'.repeat(difficulty)
  const encoder = new TextEncoder()
  for (let nonce = 0; nonce < 500_000; nonce++) {
    const data = encoder.encode(`${salt}:${nonce}`)
    const hashBuf = await crypto.subtle.digest('SHA-256', data)
    const bytes = new Uint8Array(hashBuf)
    let hex = ''
    for (let i = 0; i < bytes.length; i++) {
      hex += bytes[i]!.toString(16).padStart(2, '0')
    }
    if (hex.startsWith(prefix)) {
      return String(nonce)
    }
  }
  return '0'
}

interface ResumeDownloadModalProps {
  open: boolean
  onClose: () => void
  onFallbackPrint: () => void
}

export function ResumeDownloadModal({
  open,
  onClose,
  onFallbackPrint,
}: ResumeDownloadModalProps) {
  const [challenge, setChallenge] = useState<ChallengeResponse | null>(null)
  const [loadingChallenge, setLoadingChallenge] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [answer, setAnswer] = useState('')
  const [powNonce, setPowNonce] = useState('')
  const [turnstileToken, setTurnstileToken] = useState('')
  const [error, setError] = useState('')
  const [pdfMissingAfterVerify, setPdfMissingAfterVerify] = useState(false)
  const turnstileRef = useRef<HTMLDivElement | null>(null)
  const widgetIdRef = useRef<string | null>(null)

  const loadChallenge = useCallback(async () => {
    setLoadingChallenge(true)
    setError('')
    setAnswer('')
    setPowNonce('')
    setTurnstileToken('')
    setPdfMissingAfterVerify(false)

    try {
      const resp = await fetch('/api/resume/challenge', { cache: 'no-store' })
      if (!resp.ok) {
        throw new Error('获取验证信息失败')
      }
      const data = (await resp.json()) as ChallengeResponse
      setChallenge(data)

      if (data.mode === 'pow-math') {
        const nonce = await solvePow(data.salt, data.difficulty)
        setPowNonce(nonce)
      }
    }
    catch (err) {
      setError(err instanceof Error ? err.message : '加载人机验证失败')
    }
    finally {
      setLoadingChallenge(false)
    }
  }, [])

  useEffect(() => {
    if (open) {
      void loadChallenge()
    }
  }, [open, loadChallenge])

  useEffect(() => {
    if (!open || challenge?.mode !== 'turnstile' || !turnstileRef.current) {
      return
    }

    let cancelled = false
    const renderWidget = () => {
      if (cancelled || !window.turnstile || !turnstileRef.current) return
      if (widgetIdRef.current && window.turnstile.remove) {
        window.turnstile.remove(widgetIdRef.current)
      }
      widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        'sitekey': challenge.siteKey,
        'callback': token => setTurnstileToken(token),
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => setError('人机验证组件加载异常，请刷新重试'),
      })
    }

    if (window.turnstile) {
      renderWidget()
    }
    else {
      const existing = document.querySelector<HTMLScriptElement>(
        'script[src*="challenges.cloudflare.com/turnstile"]',
      )
      if (!existing) {
        const script = document.createElement('script')
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
        script.async = true
        script.onload = renderWidget
        document.head.appendChild(script)
      }
      else {
        existing.addEventListener('load', renderWidget, { once: true })
      }
    }

    return () => {
      cancelled = true
    }
  }, [open, challenge])

  if (!open) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!challenge) return

    setSubmitting(true)
    setError('')

    try {
      const payload = challenge.mode === 'turnstile'
        ? { turnstileToken }
        : {
            challengeId: challenge.challengeId,
            salt: challenge.salt,
            difficulty: challenge.difficulty,
            answerHash: challenge.answerHash,
            exp: challenge.exp,
            sig: challenge.sig,
            answer: answer.trim(),
            powNonce,
          }

      const resp = await fetch('/api/resume/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = (await resp.json()) as {
        error?: string
        pdfAvailable?: boolean
        downloadUrl?: string
      }

      if (!resp.ok) {
        setError(data.error || '验证失败，请重试')
        if (challenge.mode === 'pow-math') {
          void loadChallenge()
        }
        return
      }

      if (!data.pdfAvailable || !data.downloadUrl) {
        setPdfMissingAfterVerify(true)
        return
      }

      const link = document.createElement('a')
      link.href = data.downloadUrl
      link.download = 'Zhouzi-Frontend-Resume.pdf'
      document.body.appendChild(link)
      link.click()
      link.remove()
      onClose()
    }
    catch {
      setError('网络请求异常，请稍后重试')
    }
    finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm print:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-verify-title"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-bg-surface p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-text-secondary transition-colors hover:bg-white/5 hover:text-text-primary"
          aria-label="关闭弹窗"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-4 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 id="resume-verify-title" className="text-lg font-semibold text-text-primary">
              下载完整 PDF 简历
            </h3>
            <p className="text-xs text-text-secondary">
              为防止爬虫批量抓取，请先完成人机验证
            </p>
          </div>
        </div>

        {loadingChallenge
          ? (
              <div className="flex items-center justify-center gap-2 py-8 text-sm text-text-secondary">
                <Loader2 className="h-4 w-4 animate-spin text-accent" />
                正在准备安全验证...
              </div>
            )
          : pdfMissingAfterVerify
            ? (
                <div className="space-y-4 rounded-xl border border-border bg-bg-elevated/60 p-4 text-sm">
                  <p className="text-text-primary font-medium">
                    人机验证已通过
                  </p>
                  <p className="text-text-secondary leading-relaxed">
                    服务器上的独立 PDF 附件正在更新中。你可以直接使用网页打印功能将当前在线简历导出为高清晰度 PDF 副本，或通过邮箱
                    {' '}
                    <span className="text-accent">hyh112300@163.com</span>
                    {' '}
                    联系获取完整版简历。
                  </p>
                  <div className="flex items-center justify-end gap-3 pt-1">
                    <Button variant="ghost" size="sm" onClick={onClose}>
                      关闭
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        onClose()
                        onFallbackPrint()
                      }}
                    >
                      <Printer className="mr-1.5 h-4 w-4" />
                      导出当前页为 PDF
                    </Button>
                  </div>
                </div>
              )
            : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {challenge?.mode === 'turnstile'
                    ? (
                        <div ref={turnstileRef} className="flex min-h-16 items-center justify-center" />
                      )
                    : challenge?.mode === 'pow-math'
                      ? (
                          <div className="space-y-3 rounded-xl border border-border bg-bg-elevated/50 p-4">
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-text-secondary">
                                请输入下方计算结果
                              </span>
                              <button
                                type="button"
                                onClick={() => void loadChallenge()}
                                className="inline-flex items-center gap-1 text-xs text-text-secondary transition-colors hover:text-accent"
                              >
                                <RefreshCw className="h-3 w-3" />
                                换一题
                              </button>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="rounded-lg border border-border bg-bg-primary px-3.5 py-2 font-mono text-base font-semibold tracking-wider text-accent">
                                {challenge.prompt}
                              </span>
                              <input
                                type="text"
                                inputMode="numeric"
                                autoFocus
                                required
                                value={answer}
                                onChange={e => setAnswer(e.target.value)}
                                placeholder="输入数字答案"
                                className="w-full rounded-lg border border-border bg-bg-primary px-3 py-2 text-base text-text-primary outline-none transition-colors focus:border-accent"
                              />
                            </div>
                            <p className="text-[11px] text-text-tertiary">
                              {powNonce
                                ? '已完成浏览器端工作量校验，输入答案即可获取一次性下载链接。'
                                : '正在计算安全校验令牌...'}
                            </p>
                          </div>
                        )
                      : null}

                  {error && (
                    <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                      {error}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onClose()
                        onFallbackPrint()
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-text-secondary transition-colors hover:text-text-primary"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      直接打印当前页
                    </button>
                    <div className="flex items-center gap-2">
                      <Button type="button" variant="ghost" size="sm" onClick={onClose}>
                        取消
                      </Button>
                      <Button
                        type="submit"
                        variant="primary"
                        size="sm"
                        disabled={
                          submitting
                          || !challenge
                          || (challenge.mode === 'pow-math' && (!answer.trim() || !powNonce))
                          || (challenge.mode === 'turnstile' && !turnstileToken)
                        }
                      >
                        {submitting
                          ? (
                              <>
                                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                                验证中...
                              </>
                            )
                          : (
                              <>
                                <Download className="mr-1.5 h-3.5 w-3.5" />
                                验证并下载
                              </>
                            )}
                      </Button>
                    </div>
                  </div>
                </form>
              )}
      </div>
    </div>
  )
}
