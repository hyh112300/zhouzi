'use client'

import { Play, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useTheme } from '@/components/layout/ThemeProvider'
import { cn } from '@/lib/utils'

interface ScenarioSpec {
  id: 'streaming' | 'bridge' | 'state'
  tabTitle: string
  tabSub: string
  accent: string
  caption: string
}

const SCENARIOS: ScenarioSpec[] = [
  {
    id: 'streaming',
    tabTitle: 'AI 流式渲染防闪烁',
    tabSub: '按轮次聚合 · 稳定 Key 锚定',
    accent: '#2fa39b',
    caption: '对比开关可模拟「未优化整树重绘」与「稳定 Key 增量更新」，点击重放推流观察表面与底层变化。',
  },
  {
    id: 'bridge',
    tabTitle: 'iframe 跨站免密桥接',
    tabSub: 'postMessage 授权 · SSE 透传',
    accent: '#d97745',
    caption: '点击发送握手包，可观察子应用从等待授权到免密直入的四段状态流转。',
  },
  {
    id: 'state',
    tabTitle: '多步实名认证状态机',
    tabSub: '流程拆解 · 回退下游清理',
    accent: '#7d6bc9',
    caption: '点击回退至第 2 步，界面回到信息核对的同时，底层自动清空第 3、4 步过期状态。',
  },
]

const STREAM_LINES = [
  '1. 家庭重疾保障缺口建议优先补齐核心成员。',
  '2. 流动性备用金建议保留 6 个月日常支出。',
  '3. 固收与权益配比可按 7:3 分层动态再平衡。',
]
const FULL_STREAM_TEXT = STREAM_LINES.join('\n')

const VERT_SRC = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`

const FRAG_SRC = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;

uniform sampler2D uSurface;
uniform sampler2D uTruth;
uniform vec2 uRes;
uniform vec2 uLens;
uniform float uRadius;
uniform float uSquash;

vec2 warpUv(vec2 delta, float rNorm) {
  float k = 1.0 - 0.14 * (1.0 - rNorm * rNorm);
  return uLens + vec2(delta.x * k / uRes.x * uRes.y, delta.y * k);
}

void main() {
  vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
  vec2 d = (vUv - uLens) * aspect;
  d.x /= max(0.84, 1.0 + abs(uSquash) * 0.20);
  d.y *= max(0.88, 1.0 - abs(uSquash) * 0.09);

  float dist = length(d);
  float r = uRadius;
  float edge = smoothstep(r + 0.012, r - 0.012, dist);

  vec4 surfaceCol = texture(uSurface, vec2(vUv.x, 1.0 - vUv.y));

  if (edge <= 0.001) {
    outColor = surfaceCol;
    return;
  }

  float rNorm = clamp(dist / r, 0.0, 1.0);
  float ca = pow(rNorm, 2.2) * 0.007;
  vec2 dir = dist > 0.0001 ? d / dist : vec2(0.0);

  vec2 uvBase = warpUv(d, rNorm);
  vec2 uvR = clamp(uvBase + dir * ca, 0.002, 0.998);
  vec2 uvG = clamp(uvBase, 0.002, 0.998);
  vec2 uvB = clamp(uvBase - dir * ca, 0.002, 0.998);

  float cr = texture(uTruth, vec2(uvR.x, 1.0 - uvR.y)).r;
  float cg = texture(uTruth, vec2(uvG.x, 1.0 - uvG.y)).g;
  float cb = texture(uTruth, vec2(uvB.x, 1.0 - uvB.y)).b;
  vec3 truthCol = vec3(cr, cg, cb);

  float rim = smoothstep(0.76, 0.98, rNorm) * (1.0 - smoothstep(0.98, 1.03, rNorm));
  float specular = pow(max(0.0, dot(normalize(vec2(-0.55, -0.75)), dir)), 7.0) * rim;
  truthCol += vec3(0.96, 0.96, 0.98) * (rim * 0.14 + specular * 0.36);

  float outerRim = smoothstep(r + 0.028, r, dist) * (1.0 - edge);
  vec3 under = surfaceCol.rgb * (1.0 - outerRim * 0.24);

  outColor = vec4(mix(under, truthCol, edge), 1.0);
}`

function compileShader(gl: WebGL2RenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)
  if (!sh) return null
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh)
    return null
  }
  return sh
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

interface PaintState {
  scenario: ScenarioSpec
  t: number
  isLight: boolean
  antiFlicker: boolean
  streamStartAt: number
  handshakeStartAt: number
  isRolledBack: boolean
  rollbackAt: number
}

function paintScenarios(
  surfaceCtx: CanvasRenderingContext2D,
  truthCtx: CanvasRenderingContext2D,
  w: number,
  h: number,
  ps: PaintState,
) {
  const { scenario, t, isLight, antiFlicker, streamStartAt, handshakeStartAt, isRolledBack, rollbackAt } = ps
  const isCompact = w < 560
  const pad = isCompact ? 12 : 24

  // ── Shared Surface Background ──
  surfaceCtx.clearRect(0, 0, w, h)
  surfaceCtx.fillStyle = isLight ? '#ede6da' : '#12141a'
  surfaceCtx.fillRect(0, 0, w, h)

  surfaceCtx.strokeStyle = isLight ? 'rgba(43,41,38,0.05)' : 'rgba(236,234,228,0.04)'
  surfaceCtx.lineWidth = 1
  const gridStep = isCompact ? 32 : 48
  for (let gx = 0; gx < w; gx += gridStep) {
    surfaceCtx.beginPath()
    surfaceCtx.moveTo(gx, 0)
    surfaceCtx.lineTo(gx, h)
    surfaceCtx.stroke()
  }

  const cardBg = isLight ? 'rgba(255,252,247,0.85)' : 'rgba(24,27,34,0.86)'
  const cardBorder = isLight ? 'rgba(43,41,38,0.12)' : 'rgba(236,234,228,0.09)'
  const mutedInk = isLight ? 'rgba(43,41,38,0.82)' : 'rgba(236,234,228,0.82)'
  const softInk = isLight ? 'rgba(43,41,38,0.46)' : 'rgba(236,234,228,0.44)'

  drawRoundedRect(surfaceCtx, pad, pad, w - pad * 2, h - pad * 2, 12)
  surfaceCtx.fillStyle = cardBg
  surfaceCtx.fill()
  surfaceCtx.strokeStyle = cardBorder
  surfaceCtx.stroke()

  // ── Shared Truth Background ──
  truthCtx.clearRect(0, 0, w, h)
  truthCtx.fillStyle = '#0c1016'
  truthCtx.fillRect(0, 0, w, h)

  truthCtx.strokeStyle = 'rgba(236, 234, 228, 0.05)'
  truthCtx.lineWidth = 1
  for (let gx = 0; gx < w; gx += 28) {
    truthCtx.beginPath()
    truthCtx.moveTo(gx, 0)
    truthCtx.lineTo(gx, h)
    truthCtx.stroke()
  }
  for (let gy = 0; gy < h; gy += 28) {
    truthCtx.beginPath()
    truthCtx.moveTo(0, gy)
    truthCtx.lineTo(w, gy)
    truthCtx.stroke()
  }

  // ── Scenario 1: AI Streaming ──
  if (scenario.id === 'streaming') {
    const elapsed = Math.max(0, t - streamStartAt)
    const duration = 3.2
    const progress = Math.min(1, elapsed / duration)
    const isStreaming = progress < 1
    const charCount = Math.floor(progress * FULL_STREAM_TEXT.length)
    const visibleLines = FULL_STREAM_TEXT.slice(0, charCount).split('\n')

    // Simulate real naive-markdown flicker when antiFlicker is OFF and streaming
    const flickerTrigger = !antiFlicker && isStreaming && Math.floor(elapsed * 9) % 4 === 0
    const jitterY = flickerTrigger ? 3 : 0
    const surfaceAlpha = flickerTrigger ? 0.42 : 1

    surfaceCtx.save()
    surfaceCtx.globalAlpha = surfaceAlpha
    surfaceCtx.font = `500 ${isCompact ? 11 : 12}px Inter, sans-serif`
    surfaceCtx.fillStyle = softInk
    surfaceCtx.fillText(
      isStreaming
        ? (antiFlicker ? 'AI 回复中（防闪烁已开启）' : 'AI 回复中（未防闪烁：节点抖动）')
        : 'AI 回答生成完毕',
      pad + 16,
      pad + 24,
    )

    // User bubble
    const bubbleW = Math.min(200, w - pad * 2 - 32)
    drawRoundedRect(surfaceCtx, w - pad - 16 - bubbleW, pad + 14, bubbleW, 24, 6)
    surfaceCtx.fillStyle = isLight ? 'rgba(43,41,38,0.07)' : 'rgba(236,234,228,0.08)'
    surfaceCtx.fill()
    surfaceCtx.fillStyle = mutedInk
    surfaceCtx.font = `${isCompact ? 10.5 : 11.5}px Inter, sans-serif`
    surfaceCtx.fillText('整理家庭保障与资产配比', w - pad - 16 - bubbleW + 10, pad + 30)

    // Streaming response text
    surfaceCtx.fillStyle = mutedInk
    surfaceCtx.font = `${isCompact ? 11.5 : 13}px Inter, sans-serif`
    visibleLines.forEach((line, idx) => {
      const ly = pad + (isCompact ? 68 : 74) + idx * (isCompact ? 20 : 24) + jitterY
      const cursor = isStreaming && idx === visibleLines.length - 1 && Math.floor(t * 3) % 2 === 0 ? ' ▍' : ''
      surfaceCtx.fillText(line + cursor, pad + 16, ly)
    })
    surfaceCtx.restore()

    // Truth Layer
    truthCtx.fillStyle = antiFlicker ? '#2fa39b' : '#d97745'
    truthCtx.font = `600 ${isCompact ? 11 : 12}px "JetBrains Mono", monospace`
    truthCtx.fillText(
      isStreaming
        ? `SSE CHUNKS · ${charCount}/${FULL_STREAM_TEXT.length} 字 · ${antiFlicker ? '增量锚定' : '整树重绘!'}`
        : `STREAM DONE · 节点稳定 · ${antiFlicker ? 'ZERO FLICKER' : '重绘 28 次'}`,
      pad,
      pad + 14,
    )

    const cols = isCompact
      ? [
          { title: '轮次聚合', lines: [`Turn #02 · ${Math.round(progress * 100)}%`, isStreaming ? 'SSE 接收中…' : '耗时 3.2s 已封存'] },
          { title: antiFlicker ? '稳定 Key 锁' : '警告: 整树重建', lines: [antiFlicker ? '1 节点/帧 · 0 闪烁' : 'DOM 卸载重绘!', antiFlicker ? '滚动锚定锁定' : '滚动条发生跳动'] },
        ]
      : [
          { title: '轮次聚合模型', lines: [`Turn #02 · 进度 ${Math.round(progress * 100)}%`, isStreaming ? 'SSE Token 持续追加' : '回合已封存 · 耗时 3.2s'] },
          { title: antiFlicker ? 'Markdown 稳定 Key' : '未优化: 全量重建', lines: [antiFlicker ? '固定 block Key 增量更新' : '每次 Chunk 卸载重绘 AST', antiFlicker ? '未闭合围栏缓冲防抖' : '视图明显闪烁跳动'] },
          { title: '智能滚动锚定', lines: [isStreaming ? '流式自动贴底追随中' : '输出结束释放锁定', '上滑回看立即解除劫持'] },
        ]

    const count = cols.length
    const gap = isCompact ? 8 : 14
    const cw = (w - pad * 2 - gap * (count - 1)) / count
    const cardH = isCompact ? 76 : 92

    cols.forEach((c, i) => {
      const cx = pad + i * (cw + gap)
      const cy = pad + 28
      drawRoundedRect(truthCtx, cx, cy, cw, cardH, 8)
      const isWarn = !antiFlicker && i === 1 && isStreaming
      truthCtx.fillStyle = isWarn ? 'rgba(64, 24, 24, 0.94)' : 'rgba(20, 26, 35, 0.94)'
      truthCtx.fill()
      truthCtx.strokeStyle = isWarn ? '#ef4444' : (antiFlicker ? 'rgba(47,163,155,0.48)' : 'rgba(217,119,69,0.5)')
      truthCtx.lineWidth = 1.2
      truthCtx.stroke()

      truthCtx.fillStyle = isWarn ? '#fca5a5' : '#6ee7de'
      truthCtx.font = `600 ${isCompact ? 11 : 12}px Inter, sans-serif`
      truthCtx.fillText(c.title, cx + 10, cy + 24)

      truthCtx.fillStyle = '#cbd5e1'
      truthCtx.font = `${isCompact ? 10 : 11}px Inter, sans-serif`
      c.lines.forEach((ln, li) => {
        truthCtx.fillText(ln, cx + 10, cy + 46 + li * 18)
      })
    })

    // Token stream waveform (active while streaming, settled flat after)
    const barStep = isCompact ? 14 : 18
    const baseY = h - pad - 4
    for (let bx = pad; bx < w - pad - 8; bx += barStep) {
      const idx = Math.floor(bx / barStep)
      const activeAmp = isStreaming
        ? 6 + Math.abs(Math.sin(t * 8 + idx * 0.55)) * (isCompact ? 20 : 24)
        : 4
      truthCtx.fillStyle = !antiFlicker && isStreaming && idx % 3 === 0 ? '#ef4444' : '#2fa39b'
      truthCtx.fillRect(bx, baseY - activeAmp, isCompact ? 8 : 10, activeAmp)
    }
    return
  }

  // ── Scenario 2: iframe Cross-Origin Bridge ──
  if (scenario.id === 'bridge') {
    const elapsed = Math.max(0, t - handshakeStartAt)
    const total = 2.8
    const step = elapsed >= total ? 4 : Math.floor((elapsed / total) * 4) // 0,1,2,3 -> 4 means connected
    const connected = step >= 4

    surfaceCtx.font = `500 ${isCompact ? 11 : 12}px Inter, sans-serif`
    surfaceCtx.fillStyle = softInk
    surfaceCtx.fillText('主站内嵌子应用视窗', pad + 16, pad + 24)

    drawRoundedRect(surfaceCtx, pad + 16, pad + 38, w - pad * 2 - 32, h - pad * 2 - 54, 8)
    surfaceCtx.fillStyle = connected
      ? (isLight ? 'rgba(28, 133, 126, 0.08)' : 'rgba(47, 163, 155, 0.09)')
      : (isLight ? 'rgba(43,41,38,0.04)' : 'rgba(255,255,255,0.03)')
    surfaceCtx.fill()
    surfaceCtx.strokeStyle = connected ? 'rgba(47,163,155,0.45)' : cardBorder
    surfaceCtx.stroke()

    surfaceCtx.fillStyle = connected ? (isLight ? '#1c857e' : '#5eead4') : mutedInk
    surfaceCtx.font = `600 ${isCompact ? 13 : 15}px Inter, sans-serif`
    surfaceCtx.fillText(
      connected
        ? '✓ 已通过主站免密鉴权，研究会话就绪'
        : `正在同步主站登录态…（第 ${step + 1} / 4 步）`,
      pad + 30,
      pad + (isCompact ? 76 : 86),
    )

    surfaceCtx.fillStyle = softInk
    surfaceCtx.font = `${isCompact ? 11 : 13}px Inter, sans-serif`
    surfaceCtx.fillText(
      connected
        ? '刷新子页面也不会掉线，可直接发起 SSE 深度研究'
        : '等待主站 postMessage 下发一次性授权码并换签',
      pad + 30,
      pad + (isCompact ? 102 : 116),
    )

    // Truth Layer
    truthCtx.fillStyle = connected ? '#2fa39b' : '#d97745'
    truthCtx.font = `600 ${isCompact ? 11 : 12}px "JetBrains Mono", monospace`
    truthCtx.fillText(
      connected
        ? 'HANDSHAKE COMPLETE · SESSION & SSE READY'
        : `HANDSHAKE IN PROGRESS · STEP ${step + 1}/4`,
      pad,
      pad + 14,
    )

    const nodes = isCompact
      ? [
          { title: '主站 Host', sub: step >= 0 ? '已签发 AuthCode' : '待触发' },
          { title: 'postMessage', sub: step >= 1 ? '域名校验通过' : '等待消息' },
          { title: 'SSE 长连接', sub: connected ? '已建连 200 OK' : (step >= 2 ? '换签建连中…' : '待鉴权') },
        ]
      : [
          { title: '主站 Host', sub: step >= 0 ? '签发一次性授权码' : '待触发' },
          { title: 'postMessage', sub: step >= 1 ? '校验 Origin 并下发' : '等待监听' },
          { title: '子应用 Next.js', sub: step >= 2 ? '静默换取 Token ✓' : '等待授权码' },
          { title: 'Nginx SSE', sub: connected ? '长连接保持中 ✓' : (step >= 3 ? '建立流式通道…' : '未连接') },
        ]

    const count = nodes.length
    const gap = isCompact ? 14 : 20
    const nodeW = (w - pad * 2 - gap * (count - 1)) / count
    const ny = pad + (isCompact ? 34 : 42)
    const nh = isCompact ? 82 : 96

    nodes.forEach((n, idx) => {
      const nx = pad + idx * (nodeW + gap)
      const activeNode = connected || idx <= step
      const isCurrent = !connected && idx === step
      drawRoundedRect(truthCtx, nx, ny, nodeW, nh, 8)
      truthCtx.fillStyle = activeNode ? 'rgba(18, 28, 34, 0.96)' : 'rgba(18, 20, 26, 0.7)'
      truthCtx.fill()
      truthCtx.strokeStyle = isCurrent
        ? '#f3a67e'
        : activeNode
          ? '#2fa39b'
          : 'rgba(236,234,228,0.16)'
      truthCtx.lineWidth = isCurrent ? 2 : 1.3
      truthCtx.stroke()

      truthCtx.fillStyle = activeNode ? '#e2e8f0' : '#64748b'
      truthCtx.font = `600 ${isCompact ? 11 : 12}px Inter, sans-serif`
      truthCtx.fillText(n.title, nx + 10, ny + 32)
      truthCtx.fillStyle = isCurrent ? '#f3a67e' : (activeNode ? '#6ee7de' : '#64748b')
      truthCtx.font = `${isCompact ? 10 : 11}px Inter, sans-serif`
      truthCtx.fillText(n.sub, nx + 10, ny + 56)

      if (idx < count - 1) {
        const lineX1 = nx + nodeW + 3
        const lineX2 = nx + nodeW + gap - 3
        truthCtx.strokeStyle = activeNode ? 'rgba(47,163,155,0.45)' : 'rgba(236,234,228,0.15)'
        truthCtx.beginPath()
        truthCtx.moveTo(lineX1, ny + nh / 2)
        truthCtx.lineTo(lineX2, ny + nh / 2)
        truthCtx.stroke()

        if (connected || idx === step) {
          const prog = connected
            ? (t * 0.8 + idx * 0.3) % 1
            : ((elapsed % (total / 4)) / (total / 4))
          const px = lineX1 + (lineX2 - lineX1) * prog
          truthCtx.fillStyle = connected ? '#2fa39b' : '#f3a67e'
          truthCtx.beginPath()
          truthCtx.arc(px, ny + nh / 2, 4, 0, Math.PI * 2)
          truthCtx.fill()
        }
      }
    })
    return
  }

  // ── Scenario 3: Multi-Step KYC State Machine ──
  const sweepElapsed = Math.max(0, t - rollbackAt)
  const isSweeping = isRolledBack && sweepElapsed < 1.2

  surfaceCtx.font = `500 ${isCompact ? 11 : 12}px Inter, sans-serif`
  surfaceCtx.fillStyle = isRolledBack ? (isLight ? '#c25e33' : '#f3a67e') : softInk
  surfaceCtx.fillText(
    isRolledBack ? '已回退至第 2 步 · 重新核对信息' : '实名认证向导 · 四步已全部通过',
    pad + 16,
    pad + 24,
  )

  const stepLabels = isCompact
    ? ['1. 证件', '2. 核对', '3. 绑卡', '4. 人脸']
    : ['1. 证件识别', '2. 信息核对', '3. 银行卡核验', '4. 人脸识别']
  const innerW = w - pad * 2 - 32
  const sGap = isCompact ? 6 : 12
  const boxW = (innerW - sGap * 3) / 4

  stepLabels.forEach((label, idx) => {
    const sx = pad + 16 + idx * (boxW + sGap)
    const isCompleted = !isRolledBack || idx === 0
    const isEditing = isRolledBack && idx === 1
    drawRoundedRect(surfaceCtx, sx, pad + 44, boxW, isCompact ? 36 : 42, 7)
    surfaceCtx.fillStyle = isEditing
      ? (isLight ? 'rgba(194,94,51,0.14)' : 'rgba(217,119,69,0.18)')
      : isCompleted
        ? (isLight ? 'rgba(28,133,126,0.12)' : 'rgba(47,163,155,0.14)')
        : (isLight ? 'rgba(43,41,38,0.03)' : 'rgba(255,255,255,0.03)')
    surfaceCtx.fill()
    surfaceCtx.strokeStyle = isEditing
      ? '#d97745'
      : isCompleted
        ? 'rgba(47,163,155,0.45)'
        : cardBorder
    surfaceCtx.stroke()

    surfaceCtx.fillStyle = isEditing
      ? (isLight ? '#c25e33' : '#f3a67e')
      : isCompleted
        ? mutedInk
        : softInk
    surfaceCtx.font = `${isEditing ? '600' : '500'} ${isCompact ? 10 : 12}px Inter, sans-serif`
    const suffix = isEditing ? ' · 修改' : (isCompleted ? ' ✓' : '')
    surfaceCtx.fillText(label + suffix, sx + (isCompact ? 6 : 12), pad + (isCompact ? 66 : 69))
  })

  surfaceCtx.fillStyle = softInk
  surfaceCtx.font = `${isCompact ? 11 : 13}px Inter, sans-serif`
  surfaceCtx.fillText(
    isRolledBack
      ? '下游第 3、4 步已重置为未填写状态，避免旧银行卡与人脸结果错绑'
      : '点击下方「模拟回退第 2 步」，观察 Vuex 下游状态联动清理',
    pad + 16,
    pad + (isCompact ? 112 : 128),
  )

  // Truth Layer
  truthCtx.fillStyle = isRolledBack ? '#f3a67e' : '#2fa39b'
  truthCtx.font = `600 ${isCompact ? 11 : 12}px "JetBrains Mono", monospace`
  truthCtx.fillText(
    isRolledBack
      ? 'VUEX ACTION: clearDownstreamSteps(from = 2)'
      : 'STATE MACHINE: ALL 4 STEPS COMMITTED',
    pad,
    pad + 14,
  )

  const states = isCompact
    ? [
        { name: '01 OCR', status: 'cardId: 有效', statusColor: '#6ee7de', purged: false },
        { name: '02 信息快照', status: isRolledBack ? '变更中 ↺' : '已锁定', statusColor: isRolledBack ? '#f3a67e' : '#6ee7de', purged: false },
        { name: '03-04 绑卡/人脸', status: isRolledBack ? '已清空 null' : 'token: ok', statusColor: isRolledBack ? '#fca5a5' : '#6ee7de', purged: isRolledBack },
      ]
    : [
        { name: '01 OCR 上传', status: 'img: 19KB ✓', statusColor: '#6ee7de', purged: false },
        { name: '02 信息快照', status: isRolledBack ? '正在重新编辑 ↺' : 'snapshot: ok', statusColor: isRolledBack ? '#f3a67e' : '#6ee7de', purged: false },
        { name: '03 银行卡识别', status: isRolledBack ? 'state: null (已清)' : 'card: 6222****', statusColor: isRolledBack ? '#fca5a5' : '#6ee7de', purged: isRolledBack },
        { name: '04 人脸核验', status: isRolledBack ? 'token: null (已清)' : 'faceToken: ok', statusColor: isRolledBack ? '#fca5a5' : '#6ee7de', purged: isRolledBack },
      ]

  const count = states.length
  const gap = isCompact ? 10 : 16
  const sw = (w - pad * 2 - gap * (count - 1)) / count
  const sy = pad + 32
  const sh = isCompact ? 76 : 92

  states.forEach((st, idx) => {
    const sx = pad + idx * (sw + gap)
    drawRoundedRect(truthCtx, sx, sy, sw, sh, 8)
    truthCtx.fillStyle = st.purged ? 'rgba(62, 24, 24, 0.94)' : 'rgba(20, 26, 35, 0.94)'
    truthCtx.fill()
    truthCtx.strokeStyle = st.purged
      ? (isSweeping ? '#ef4444' : '#d97745')
      : (isRolledBack && idx === 1 ? '#f3a67e' : 'rgba(47,163,155,0.45)')
    truthCtx.lineWidth = st.purged && isSweeping ? 2 : 1.3
    truthCtx.stroke()

    truthCtx.fillStyle = st.purged ? '#fca5a5' : '#cbd5e1'
    truthCtx.font = `600 ${isCompact ? 11 : 12}px Inter, sans-serif`
    truthCtx.fillText(st.name, sx + 10, sy + 28)

    truthCtx.fillStyle = st.statusColor
    truthCtx.font = `500 ${isCompact ? 10.5 : 11.5}px "JetBrains Mono", monospace`
    truthCtx.fillText(st.status, sx + 10, sy + 56)
  })

  truthCtx.fillStyle = isRolledBack ? '#f3a67e' : 'rgba(236,234,228,0.68)'
  truthCtx.font = `${isCompact ? 10.5 : 12}px Inter, sans-serif`
  truthCtx.fillText(
    isRolledBack
      ? '下游第 3、4 步数据与路由历史已清理，杜绝回退改证后的脏状态提交'
      : '正常通过态：四个步骤数据完整校验，图片体积由 72KB 压缩至 19KB',
    pad,
    h - pad - 6,
  )
}

export function PortalLensConsole() {
  const { theme } = useTheme()
  const isLight = theme === 'light'

  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [autoGlide, setAutoGlide] = useState(true)
  const [antiFlicker, setAntiFlicker] = useState(true)
  const [isRolledBack, setIsRolledBack] = useState(false)
  const [lensXDisplay, setLensXDisplay] = useState(0.5)
  const [isDragging, setIsDragging] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)

  const railRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const stateRef = useRef({
    lensX: 0.5,
    lensY: 0.5,
    targetX: 0.5,
    velocityX: 0,
    autoGlide: true,
    dragging: false,
    scenarioIdx: 0,
    isLight: false,
    antiFlicker: true,
    streamStartAt: -10,
    handshakeStartAt: -10,
    isRolledBack: false,
    rollbackAt: -10,
    logicalW: 760,
    logicalH: 260,
  })

  useEffect(() => {
    stateRef.current.autoGlide = autoGlide
  }, [autoGlide])

  useEffect(() => {
    stateRef.current.scenarioIdx = scenarioIdx
    if (scenarioIdx === 0 && stateRef.current.streamStartAt < 0) {
      stateRef.current.streamStartAt = performance.now() / 1000 - 0.3
    }
  }, [scenarioIdx])

  useEffect(() => {
    stateRef.current.isLight = isLight
  }, [isLight])

  useEffect(() => {
    stateRef.current.antiFlicker = antiFlicker
  }, [antiFlicker])

  useEffect(() => {
    stateRef.current.isRolledBack = isRolledBack
  }, [isRolledBack])

  const nudgeLensToCenter = () => {
    if (stateRef.current.lensX < 0.28 || stateRef.current.lensX > 0.72) {
      stateRef.current.targetX = 0.5
    }
  }

  const handlePrimaryAction = useCallback(() => {
    const nowSec = performance.now() / 1000
    nudgeLensToCenter()
    if (scenarioIdx === 0) {
      stateRef.current.streamStartAt = nowSec
    }
    else if (scenarioIdx === 1) {
      stateRef.current.handshakeStartAt = nowSec
    }
    else {
      setIsRolledBack((prev) => {
        const next = !prev
        if (next) stateRef.current.rollbackAt = nowSec
        return next
      })
    }
  }, [scenarioIdx])

  const handleToggleAntiFlicker = () => {
    const nowSec = performance.now() / 1000
    nudgeLensToCenter()
    setAntiFlicker(prev => !prev)
    stateRef.current.streamStartAt = nowSec
  }

  useEffect(() => {
    const rail = railRef.current
    const canvas = canvasRef.current
    if (!rail || !canvas) return

    const surfaceCanvas = document.createElement('canvas')
    const truthCanvas = document.createElement('canvas')
    const surfaceCtx = surfaceCanvas.getContext('2d')
    const truthCtx = truthCanvas.getContext('2d')
    if (!surfaceCtx || !truthCtx) return

    // Initialize stream start on first mount
    stateRef.current.streamStartAt = performance.now() / 1000

    const syncSize = () => {
      const rect = rail.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const lw = Math.round(rect.width)
      const lh = Math.round(rect.height)
      stateRef.current.logicalW = lw
      stateRef.current.logicalH = lh

      const pw = Math.round(lw * dpr)
      const ph = Math.round(lh * dpr)
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw
        canvas.height = ph
        surfaceCanvas.width = pw
        surfaceCanvas.height = ph
        truthCanvas.width = pw
        truthCanvas.height = ph
        surfaceCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
        truthCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
      }
    }

    syncSize()
    const ro = new ResizeObserver(syncSize)
    ro.observe(rail)

    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' })
    let program: WebGLProgram | null = null
    let surfaceTex: WebGLTexture | null = null
    let truthTex: WebGLTexture | null = null
    let uniforms: {
      uSurface: WebGLUniformLocation | null
      uTruth: WebGLUniformLocation | null
      uRes: WebGLUniformLocation | null
      uLens: WebGLUniformLocation | null
      uRadius: WebGLUniformLocation | null
      uSquash: WebGLUniformLocation | null
    } | null = null

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC)
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC)
      if (vs && fs) {
        program = gl.createProgram()
        if (program) {
          gl.attachShader(program, vs)
          gl.attachShader(program, fs)
          gl.linkProgram(program)
          if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
            const buf = gl.createBuffer()
            gl.bindBuffer(gl.ARRAY_BUFFER, buf)
            gl.bufferData(
              gl.ARRAY_BUFFER,
              new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
              gl.STATIC_DRAW,
            )
            const aPos = gl.getAttribLocation(program, 'aPos')
            gl.enableVertexAttribArray(aPos)
            gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

            const createTex = () => {
              const tx = gl.createTexture()
              gl.bindTexture(gl.TEXTURE_2D, tx)
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
              return tx
            }
            surfaceTex = createTex()
            truthTex = createTex()
            uniforms = {
              uSurface: gl.getUniformLocation(program, 'uSurface'),
              uTruth: gl.getUniformLocation(program, 'uTruth'),
              uRes: gl.getUniformLocation(program, 'uRes'),
              uLens: gl.getUniformLocation(program, 'uLens'),
              uRadius: gl.getUniformLocation(program, 'uRadius'),
              uSquash: gl.getUniformLocation(program, 'uSquash'),
            }
          }
          else {
            program = null
          }
        }
      }
    }

    const fallbackCtx = !program ? canvas.getContext('2d') : null
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    let rafId = 0
    let lastTime = performance.now()
    let lastDisplaySync = 0

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      const t = now / 1000
      const st = stateRef.current

      if (st.autoGlide && !st.dragging && !reducedMotion) {
        st.targetX = 0.5 + Math.sin(t * 0.42) * 0.34
      }

      const prevX = st.lensX
      st.lensX += (st.targetX - st.lensX) * Math.min(1, dt * 10)
      const instantVx = dt > 0.001 ? (st.lensX - prevX) / dt : 0
      st.velocityX += (instantVx - st.velocityX) * Math.min(1, dt * 12)

      if (now - lastDisplaySync > 90) {
        lastDisplaySync = now
        setLensXDisplay(st.lensX)
      }

      const lw = st.logicalW
      const lh = st.logicalH
      const pw = canvas.width
      const ph = canvas.height

      if (lw > 0 && lh > 0 && pw > 0 && ph > 0) {
        const activeScenario = SCENARIOS[st.scenarioIdx] ?? SCENARIOS[0]
        paintScenarios(surfaceCtx, truthCtx, lw, lh, {
          scenario: activeScenario,
          t,
          isLight: st.isLight,
          antiFlicker: st.antiFlicker,
          streamStartAt: st.streamStartAt,
          handshakeStartAt: st.handshakeStartAt,
          isRolledBack: st.isRolledBack,
          rollbackAt: st.rollbackAt,
        })

        if (gl && program && uniforms && surfaceTex && truthTex) {
          gl.viewport(0, 0, pw, ph)
          gl.useProgram(program)

          gl.activeTexture(gl.TEXTURE0)
          gl.bindTexture(gl.TEXTURE_2D, surfaceTex)
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, surfaceCanvas)
          gl.uniform1i(uniforms.uSurface, 0)

          gl.activeTexture(gl.TEXTURE1)
          gl.bindTexture(gl.TEXTURE_2D, truthTex)
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, truthCanvas)
          gl.uniform1i(uniforms.uTruth, 1)

          gl.uniform2f(uniforms.uRes, pw, ph)
          gl.uniform2f(uniforms.uLens, st.lensX, st.lensY)
          gl.uniform1f(uniforms.uRadius, lw < 560 ? 0.38 : 0.42)
          gl.uniform1f(uniforms.uSquash, Math.max(-1.2, Math.min(1.2, st.velocityX * 0.8)))

          gl.drawArrays(gl.TRIANGLES, 0, 6)
        }
        else if (fallbackCtx) {
          fallbackCtx.clearRect(0, 0, pw, ph)
          fallbackCtx.drawImage(surfaceCanvas, 0, 0)
          const lx = st.lensX * pw
          const ly = (1 - st.lensY) * ph
          const lr = ph * (lw < 560 ? 0.38 : 0.42)
          fallbackCtx.save()
          fallbackCtx.beginPath()
          fallbackCtx.arc(lx, ly, lr, 0, Math.PI * 2)
          fallbackCtx.clip()
          fallbackCtx.drawImage(truthCanvas, 0, 0)
          fallbackCtx.restore()
          fallbackCtx.beginPath()
          fallbackCtx.arc(lx, ly, lr, 0, Math.PI * 2)
          fallbackCtx.strokeStyle = 'rgba(255,255,255,0.4)'
          fallbackCtx.lineWidth = 2
          fallbackCtx.stroke()
        }
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
    }
  }, [])

  const updateLensFromClient = (clientX: number, clientY: number) => {
    const rail = railRef.current
    if (!rail) return
    const rect = rail.getBoundingClientRect()
    const nx = Math.max(0.1, Math.min(0.9, (clientX - rect.left) / rect.width))
    const ny = Math.max(0.28, Math.min(0.72, 1 - (clientY - rect.top) / rect.height))
    stateRef.current.targetX = nx
    stateRef.current.lensY = ny
  }

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true)
    setHasInteracted(true)
    setAutoGlide(false)
    stateRef.current.dragging = true
    e.currentTarget.setPointerCapture(e.pointerId)
    updateLensFromClient(e.clientX, e.clientY)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!stateRef.current.dragging) return
    updateLensFromClient(e.clientX, e.clientY)
  }

  const handlePointerUp = () => {
    setIsDragging(false)
    stateRef.current.dragging = false
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setHasInteracted(true)
      setAutoGlide(false)
      stateRef.current.targetX = Math.max(0.1, stateRef.current.targetX - 0.06)
    }
    else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setHasInteracted(true)
      setAutoGlide(false)
      stateRef.current.targetX = Math.min(0.9, stateRef.current.targetX + 0.06)
    }
  }

  const activeScenario = SCENARIOS[scenarioIdx] ?? SCENARIOS[0]
  const lensPct = Math.round(lensXDisplay * 100)

  const actionButtonText = scenarioIdx === 0
    ? '重放流式推流'
    : scenarioIdx === 1
      ? '重新发送握手包'
      : isRolledBack
        ? '恢复四步完成态'
        : '模拟回退第 2 步'

  return (
    <div className="rounded-2xl border border-border bg-bg-surface/65 p-2 sm:p-4 md:p-5">
      {/* Physical bezel housing */}
      <div className="bezel-shell relative rounded-xl p-1.5 sm:rounded-2xl sm:p-2 md:p-2.5">
        <div className="rounded-lg bg-[var(--color-groove)] p-0.5 shadow-inner sm:rounded-xl sm:p-1">
          <div
            ref={railRef}
            role="slider"
            tabIndex={0}
            aria-label="工程透视玻璃透镜"
            aria-valuemin={10}
            aria-valuemax={90}
            aria-valuenow={lensPct}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className={cn(
              'relative aspect-[16/10] w-full overflow-hidden rounded-md select-none touch-none outline-none sm:aspect-[760/250] sm:rounded-lg',
              'ring-1 ring-white/10 focus-visible:ring-2 focus-visible:ring-accent',
              isDragging ? 'cursor-grabbing' : 'cursor-grab',
            )}
          >
            <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />

            {!isDragging && !hasInteracted && (
              <div className="pointer-events-none absolute bottom-2 right-2 rounded-full border border-white/15 bg-black/55 px-2 py-0.5 text-[10px] text-white/85 backdrop-blur-sm">
                ↔ 拖动镜片
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Scenario Switcher */}
      <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:mt-3.5 sm:grid-cols-3 sm:gap-2">
        {SCENARIOS.map((item, idx) => {
          const active = idx === scenarioIdx
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setScenarioIdx(idx)
                if (idx === 0) stateRef.current.streamStartAt = performance.now() / 1000
                if (idx === 1) stateRef.current.handshakeStartAt = performance.now() / 1000
              }}
              aria-pressed={active}
              className={cn(
                'rounded-xl border px-3 py-2 text-left transition-all sm:px-3.5 sm:py-2.5',
                active
                  ? 'border-border-light bg-bg-elevated text-text-primary shadow-xs'
                  : 'border-border bg-bg-primary/40 text-text-secondary hover:border-border-light hover:text-text-primary',
              )}
            >
              <div className="text-xs font-semibold">{item.tabTitle}</div>
              <div className="mt-0.5 text-[11px] text-text-tertiary">{item.tabSub}</div>
            </button>
          )
        })}
      </div>

      {/* Interactive Controls & Caption */}
      <div className="mt-3 flex flex-col justify-between gap-2.5 border-t border-border pt-3 sm:mt-3.5 sm:flex-row sm:items-center sm:pt-3.5">
        <p className="text-xs leading-relaxed text-text-secondary">{activeScenario.caption}</p>

        <div className="flex flex-wrap shrink-0 items-center gap-2">
          {scenarioIdx === 0 && (
            <button
              type="button"
              onClick={handleToggleAntiFlicker}
              aria-pressed={antiFlicker}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
                antiFlicker
                  ? 'border-signal/40 bg-signal-muted text-signal'
                  : 'border-accent/50 bg-accent-muted text-accent',
              )}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{antiFlicker ? '防闪烁：已开启' : '防闪烁：已关闭'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handlePrimaryAction}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-light bg-bg-elevated px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span>{actionButtonText}</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoGlide(g => !g)}
            title={autoGlide ? '暂停自动巡检' : '开启自动巡检'}
            aria-pressed={autoGlide}
            className={cn(
              'inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors',
              autoGlide
                ? 'border-accent/40 bg-accent-muted text-accent'
                : 'border-border text-text-tertiary hover:text-text-primary',
            )}
          >
            {autoGlide ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </div>
  )
}
