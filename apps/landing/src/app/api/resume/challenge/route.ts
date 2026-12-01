import { NextResponse } from 'next/server'
import {
  createPowMathChallenge,
  getTurnstileSiteKey,
  isTurnstileEnabled,
  resolveResumePdfPath,
} from '@/lib/resume-verify'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (isTurnstileEnabled()) {
    return NextResponse.json(
      {
        mode: 'turnstile',
        siteKey: getTurnstileSiteKey(),
        pdfAvailable: Boolean(resolveResumePdfPath()),
      },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  }

  const challenge = createPowMathChallenge()
  return NextResponse.json(challenge, {
    headers: { 'Cache-Control': 'no-store' },
  })
}
