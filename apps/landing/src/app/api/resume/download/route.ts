import { readFile } from 'node:fs/promises'
import { NextResponse } from 'next/server'
import { resolveResumePdfPath, verifyDownloadToken } from '@/lib/resume-verify'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const token = searchParams.get('token') ?? ''

  const pdfPath = resolveResumePdfPath()
  if (!pdfPath) {
    return NextResponse.json(
      {
        error: 'PDF_NOT_READY',
        message: 'PDF 简历文件暂未上传，可先使用页面右上角“打印 / 导出 PDF”功能。',
      },
      { status: 404, headers: { 'Cache-Control': 'no-store' } },
    )
  }

  const verified = verifyDownloadToken(token, true)
  if (!verified.ok) {
    return NextResponse.json(
      { error: 'INVALID_TOKEN', message: verified.reason },
      { status: 403, headers: { 'Cache-Control': 'no-store' } },
    )
  }

  const fileBuffer = await readFile(pdfPath)
  const utf8Filename = encodeURIComponent('霍英豪-前端开发工程师.pdf')
  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="Zhouzi-Frontend-Resume.pdf"; filename*=UTF-8''${utf8Filename}`,
      'Cache-Control': 'no-store',
    },
  })
}
