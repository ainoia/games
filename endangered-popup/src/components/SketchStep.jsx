import { useCallback, useEffect, useRef, useState } from 'react'
import { playClick, playPop, playStepSuccess } from '../utils/sfx'
import './SketchStep.css'

const CANVAS_WIDTH = 640
const CANVAS_HEIGHT = 480
const MAX_UNDO_STEPS = 25
const MIN_ZOOM = 1
const MAX_ZOOM = 3.5
const EMPTY_SPOTS = []

// 교과서 생태 색연필 8색
const NATURE_PALETTE = [
  { id: 'cream', name: '크림 베이지', hex: '#F2E2C4' },
  { id: 'otterLight', name: '따뜻한 연갈색', hex: '#C49E7B' },
  { id: 'otterDark', name: '진한 밤갈색', hex: '#7A5132' },
  { id: 'bark', name: '진한 먹갈색', hex: '#3D2E27' },
  { id: 'stone', name: '연한 바위 회색', hex: '#D0D4D2' },
  { id: 'stream', name: '맑은 물빛 하늘', hex: '#B8DFF2' },
  { id: 'sprout', name: '새싹 연두', hex: '#95BE6B' },
  { id: 'pine', name: '깊은 숲초록', hex: '#3A6B4C' },
]

const PALETTE_BY_ID = Object.fromEntries(
  NATURE_PALETTE.map((color) => [color.id, color]),
)

// 640x480 기준 정밀 3단계 굵기
const BRUSH_SIZES = [
  { id: 'thin', label: '가늘게', size: 2.6, dotPx: 5 },
  { id: 'medium', label: '보통', size: 8, dotPx: 10 },
  { id: 'thick', label: '굵게', size: 18, dotPx: 15 },
]

const MISSION_STEPS = [
  {
    step: 1,
    shortLabel: '1. 바탕색',
    title: '1단계 · 밑그림 바탕색 채우기',
    brushSize: 18,
    brushLabel: '채우기·굵게',
    requiredStrokes: 2,
    guide:
      '닫힌 면(몸통·바위·풀)은 톡 눌러 채우고, 볼·배와 하천 물결은 색연필로 연하게 칠해 보세요.',
  },
  {
    step: 2,
    shortLabel: '2. 명암',
    title: '2단계 · 색연필 겹쳐 명암 넣기',
    brushSize: 8,
    brushLabel: '명암 겹침',
    requiredStrokes: 2,
    guide:
      '색연필을 여러 번 부드럽게 겹쳐 칠해 등·꼬리 아래와 바위 아래쪽에 입체 명암을 넣어 보세요.',
  },
  {
    step: 3,
    shortLabel: '3. 세밀결',
    title: '3단계 · 뾰족한 색연필로 결 살리기',
    brushSize: 2.6,
    brushLabel: '세밀 털결',
    requiredStrokes: 0,
    guide:
      '화면을 확대(+)한 뒤 뾰족한 색연필로 스팟 3곳에 짧은 털결·수염을 그려 보세요! (지우개는 3단계만 지워져요)',
  },
]

const SPECIES_GUIDE = {
  otter: {
    partColors: [
      { part: '등·꼬리 바탕', colorId: 'otterLight' },
      { part: '배·볼', colorId: 'cream' },
      { part: '등·꼬리 명암', colorId: 'otterDark' },
      { part: '눈·수염·결', colorId: 'bark' },
      { part: '바위', colorId: 'stone' },
      { part: '하천 물결', colorId: 'stream' },
      { part: '풀잎', colorId: 'sprout' },
    ],
    spots: [
      { id: 'otter-face', label: '콧수염·얼굴 털', x: 27, y: 51, r: 10 },
      { id: 'otter-paw', label: '물갈퀴 발', x: 64, y: 60, r: 9 },
      { id: 'otter-tail', label: '굵은 꼬리 털결', x: 78, y: 66, r: 10 },
    ],
    examples: {
      1: './assets/example_otter_1.png',
      2: './assets/example_otter_2.png',
      3: './assets/example_otter_3.png',
    },
    exampleNote: null,
  },
  squirrel: {
    partColors: [
      { part: '몸통·배', colorId: 'cream' },
      { part: '등·꼬리', colorId: 'otterLight' },
      { part: '나뭇가지·명암', colorId: 'otterDark' },
      { part: '눈·털결', colorId: 'bark' },
      { part: '참나무 잎', colorId: 'sprout' },
    ],
    spots: [
      { id: 'sq-eye', label: '크고 동그란 눈', x: 38, y: 40, r: 10 },
      { id: 'sq-tail', label: '복슬복슬 꼬리', x: 74, y: 35, r: 11 },
      { id: 'sq-leaf', label: '나뭇가지·잎', x: 22, y: 58, r: 10 },
    ],
    examples: {
      1: './assets/example_squirrel_1.png',
      2: './assets/example_squirrel_2.png',
      3: './assets/example_squirrel_3.png',
    },
    exampleNote: null,
  },
  fir: {
    partColors: [
      { part: '바늘잎 바탕', colorId: 'pine' },
      { part: '밝은 잎·풀', colorId: 'sprout' },
      { part: '솔방울', colorId: 'otterLight' },
      { part: '나무줄기', colorId: 'otterDark' },
      { part: '줄기 결', colorId: 'bark' },
    ],
    spots: [
      { id: 'fir-cone', label: '위로 달린 솔방울', x: 42, y: 36, r: 9 },
      { id: 'fir-needle', label: '층층이 바늘잎', x: 61, y: 58, r: 10 },
      { id: 'fir-trunk', label: '곧은 나무줄기', x: 50, y: 80, r: 9 },
    ],
    examples: {
      1: './assets/example_fir_1.png',
      2: './assets/example_fir_2.png',
      3: './assets/example_fir_3.png',
    },
    exampleNote: null,
  },
}

// 64x64 도화지 종이결 테이블
const PAPER_GRAIN = (() => {
  const table = new Float32Array(64 * 64)
  for (let y = 0; y < 64; y += 1) {
    for (let x = 0; x < 64; x += 1) {
      const h = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
      table[y * 64 + x] = 0.45 + (h - Math.floor(h)) * 0.55
    }
  }
  return table
})()

function hexToRgb(hex) {
  const num = parseInt(hex.replace('#', ''), 16)
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  }
}

function clampByte(v) {
  return v < 0 ? 0 : v > 255 ? 255 : v
}

function shiftRgb(rgb, delta) {
  return `rgb(${clampByte(rgb.r + delta)}, ${clampByte(rgb.g + delta)}, ${clampByte(rgb.b + delta)})`
}

function clampView(zoom, panX, panY, wrapWidth, wrapHeight) {
  const z = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom))
  if (z <= 1.001 || wrapWidth <= 0 || wrapHeight <= 0) {
    return { zoom: 1, panX: 0, panY: 0 }
  }
  return {
    zoom: z,
    panX: Math.min(0, Math.max(wrapWidth * (1 - z), panX)),
    panY: Math.min(0, Math.max(wrapHeight * (1 - z), panY)),
  }
}

// GPU-to-GPU 캔버스 복제(스냅샷) — getImageData 대비 모바일 지연 제거
function cloneCanvas(sourceCanvas) {
  const snap = document.createElement('canvas')
  snap.width = CANVAS_WIDTH
  snap.height = CANVAS_HEIGHT
  const sctx = snap.getContext('2d')
  if (sctx) sctx.drawImage(sourceCanvas, 0, 0)
  return snap
}

// 2단계 부드러운 색연필 명암용 스탬프 스프라이트 캐시 (매 프레임 gradient 생성 제거)
const softStampCache = new Map()
function getSoftBrushStamp(colorHex, size) {
  const key = `${colorHex}_${size}`
  if (softStampCache.has(key)) return softStampCache.get(key)

  const radius = Math.max(4, Math.round(size * 0.85))
  const dim = radius * 2 + 2
  const c = document.createElement('canvas')
  c.width = dim
  c.height = dim
  const gctx = c.getContext('2d')
  const rgb = hexToRgb(colorHex)
  const cx = dim / 2
  const cy = dim / 2

  const grad = gctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius)
  grad.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.22)`)
  grad.addColorStop(0.65, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.1)`)
  grad.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`)
  gctx.fillStyle = grad
  gctx.beginPath()
  gctx.arc(cx, cy, radius, 0, Math.PI * 2)
  gctx.fill()

  // 종이결 입자 몇 개만 스프라이트에 사전 베이크
  gctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.25)`
  for (let i = 0; i < 8; i += 1) {
    const ang = (i / 8) * Math.PI * 2 + 0.3
    const rr = radius * (0.25 + (i % 3) * 0.22)
    gctx.fillRect(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr, 1.5, 1.5)
  }

  softStampCache.set(key, c)
  return c
}

function buildOutlineMask(outlineImg) {
  if (!outlineImg || !outlineImg.complete || outlineImg.naturalWidth === 0) {
    return null
  }
  try {
    const tmp = document.createElement('canvas')
    tmp.width = CANVAS_WIDTH
    tmp.height = CANVAS_HEIGHT
    const tctx = tmp.getContext('2d')
    if (!tctx) return null

    tctx.fillStyle = '#ffffff'
    tctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

    const scale = Math.min(
      CANVAS_WIDTH / outlineImg.naturalWidth,
      CANVAS_HEIGHT / outlineImg.naturalHeight,
    )
    const drawW = outlineImg.naturalWidth * scale
    const drawH = outlineImg.naturalHeight * scale
    tctx.drawImage(
      outlineImg,
      (CANVAS_WIDTH - drawW) / 2,
      (CANVAS_HEIGHT - drawH) / 2,
      drawW,
      drawH,
    )

    const data = tctx.getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT).data
    const mask = new Uint8Array(CANVAS_WIDTH * CANVAS_HEIGHT)
    for (let i = 0, p = 0; i < data.length; i += 4, p += 1) {
      const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
      mask[p] = lum < 210 ? 1 : 0
    }
    return mask
  } catch {
    return null
  }
}

function floodFillRegion(ctx, outlineMask, startX, startY, hex) {
  const sx = Math.round(startX)
  const sy = Math.round(startY)
  if (sx < 0 || sx >= CANVAS_WIDTH || sy < 0 || sy >= CANVAS_HEIGHT) {
    return 'miss'
  }
  if (!outlineMask) return 'no-mask'

  const startIdx = sy * CANVAS_WIDTH + sx
  if (outlineMask[startIdx] === 1) return 'on-line'

  const total = CANVAS_WIDTH * CANVAS_HEIGHT
  const visited = new Uint8Array(total)
  const queue = new Int32Array(total)
  let head = 0
  let tail = 0

  visited[startIdx] = 1
  queue[tail++] = startIdx

  let hitsEdge = false
  while (head < tail) {
    const idx = queue[head++]
    const x = idx % CANVAS_WIDTH
    const y = (idx - x) / CANVAS_WIDTH

    if (
      x === 0 ||
      y === 0 ||
      x === CANVAS_WIDTH - 1 ||
      y === CANVAS_HEIGHT - 1
    ) {
      hitsEdge = true
      break
    }

    const left = idx - 1
    if (!visited[left] && outlineMask[left] === 0) {
      visited[left] = 1
      queue[tail++] = left
    }
    const right = idx + 1
    if (!visited[right] && outlineMask[right] === 0) {
      visited[right] = 1
      queue[tail++] = right
    }
    const up = idx - CANVAS_WIDTH
    if (!visited[up] && outlineMask[up] === 0) {
      visited[up] = 1
      queue[tail++] = up
    }
    const down = idx + CANVAS_WIDTH
    if (!visited[down] && outlineMask[down] === 0) {
      visited[down] = 1
      queue[tail++] = down
    }
  }

  if (hitsEdge) return 'open-area'

  const imgData = ctx.getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)
  const data = imgData.data
  const rgb = hexToRgb(hex)

  const paintPixel = (idx) => {
    const x = idx % CANVAS_WIDTH
    const y = (idx - x) / CANVAS_WIDTH
    const tooth = PAPER_GRAIN[(y & 63) * 64 + (x & 63)]
    const delta = Math.round((tooth - 0.72) * 16)
    const p = idx * 4
    data[p] = clampByte(rgb.r + delta)
    data[p + 1] = clampByte(rgb.g + delta)
    data[p + 2] = clampByte(rgb.b + delta)
    data[p + 3] = 255
  }

  for (let i = 0; i < tail; i += 1) {
    const idx = queue[i]
    paintPixel(idx)
    const x = idx % CANVAS_WIDTH
    const y = (idx - x) / CANVAS_WIDTH
    if (x > 0 && outlineMask[idx - 1] === 1) paintPixel(idx - 1)
    if (x < CANVAS_WIDTH - 1 && outlineMask[idx + 1] === 1) paintPixel(idx + 1)
    if (y > 0 && outlineMask[idx - CANVAS_WIDTH] === 1) {
      paintPixel(idx - CANVAS_WIDTH)
    }
    if (y < CANVAS_HEIGHT - 1 && outlineMask[idx + CANVAS_WIDTH] === 1) {
      paintPixel(idx + CANVAS_WIDTH)
    }
  }

  ctx.putImageData(imgData, 0, 0)
  return 'filled'
}

// 60FPS 무지연 색연필 렌더링 (단계별 해당 레이어에만 그리기)
function drawPencilSegment(
  ctx,
  fromPt,
  toPt,
  { colorHex, size, isEraser, missionStep },
) {
  const dx = toPt.x - fromPt.x
  const dy = toPt.y - fromPt.y
  const dist = Math.hypot(dx, dy)

  if (isEraser) {
    ctx.save()
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = 'rgba(0, 0, 0, 1)'
    ctx.fillStyle = 'rgba(0, 0, 0, 1)'
    ctx.lineWidth = Math.max(7, Math.round(size * 1.7))
    ctx.beginPath()
    if (dist < 0.2) {
      ctx.arc(toPt.x, toPt.y, ctx.lineWidth / 2, 0, Math.PI * 2)
      ctx.fill()
    } else {
      ctx.moveTo(fromPt.x, fromPt.y)
      ctx.lineTo(toPt.x, toPt.y)
      ctx.stroke()
    }
    ctx.restore()
    return
  }

  const rgb = hexToRgb(colorHex)
  ctx.save()
  ctx.globalCompositeOperation = 'source-over'
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  if (missionStep === 2) {
    // 2단계: 사전 캐시된 부드러운 색연필 명암 스탬프(고속)
    const stamp = getSoftBrushStamp(colorHex, size)
    const half = stamp.width / 2
    const stepLen = Math.max(2, half * 0.35)
    const steps = Math.max(1, Math.ceil(dist / stepLen))
    for (let s = 0; s <= steps; s += 1) {
      const t = steps === 0 ? 1 : s / steps
      ctx.drawImage(stamp, fromPt.x + dx * t - half, fromPt.y + dy * t - half)
    }
  } else if (missionStep === 3) {
    // 3단계: 뾰족한 색연필 세밀선 (선명한 중심선 + 아주 가까운 결선 2가닥)
    const coreWidth = Math.max(1.8, size * 0.8)
    ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.92)`
    ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.92)`
    ctx.lineWidth = coreWidth
    ctx.beginPath()
    if (dist < 0.25) {
      ctx.arc(toPt.x, toPt.y, coreWidth / 2, 0, Math.PI * 2)
      ctx.fill()
    } else {
      ctx.moveTo(fromPt.x, fromPt.y)
      ctx.lineTo(toPt.x, toPt.y)
      ctx.stroke()

      const nx = -dy / dist
      const ny = dx / dist
      const offset = Math.max(1.2, size * 0.45)
      const sideW = Math.max(1.0, coreWidth * 0.5)

      ctx.lineWidth = sideW
      ctx.globalAlpha = 0.55
      ctx.strokeStyle = shiftRgb(rgb, -16)
      ctx.beginPath()
      ctx.moveTo(fromPt.x + nx * offset, fromPt.y + ny * offset)
      ctx.lineTo(toPt.x + nx * offset, toPt.y + ny * offset)
      ctx.stroke()

      ctx.globalAlpha = 0.42
      ctx.strokeStyle = shiftRgb(rgb, 18)
      ctx.beginPath()
      ctx.moveTo(fromPt.x - nx * offset, fromPt.y - ny * offset)
      ctx.lineTo(toPt.x - nx * offset, toPt.y - ny * offset)
      ctx.stroke()
    }
  } else {
    // 1단계: 부드럽고 연속적인 색연필 바탕 붓
    ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.8)`
    ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.8)`
    ctx.lineWidth = size
    ctx.beginPath()
    if (dist < 0.25) {
      ctx.arc(toPt.x, toPt.y, Math.max(1.4, size / 2), 0, Math.PI * 2)
      ctx.fill()
    } else {
      ctx.moveTo(fromPt.x, fromPt.y)
      ctx.lineTo(toPt.x, toPt.y)
      ctx.stroke()
    }
  }

  ctx.restore()
}

// 3개 레이어를 유지한 채 동일 생물로 복귀 시 복원하기 위한 인메모리 저장소
let savedLayerSession = {
  speciesId: null,
  layers: { 1: null, 2: null, 3: null },
}

function createDieCutStickerFromCanvases({
  userCanvas,
  outlineImg,
  includeOutline,
  width = CANVAS_WIDTH,
  height = CANVAS_HEIGHT,
  borderPx = 10,
}) {
  const hasOutline = Boolean(
    includeOutline &&
      outlineImg &&
      outlineImg.complete &&
      outlineImg.naturalWidth > 0,
  )

  let lineCanvas = null
  let ext = null
  if (hasOutline) {
    try {
      lineCanvas = document.createElement('canvas')
      lineCanvas.width = width
      lineCanvas.height = height
      const lineCtx = lineCanvas.getContext('2d')
      if (lineCtx) {
        const scale = Math.min(
          width / outlineImg.naturalWidth,
          height / outlineImg.naturalHeight,
        )
        const drawW = outlineImg.naturalWidth * scale
        const drawH = outlineImg.naturalHeight * scale
        lineCtx.fillStyle = '#ffffff'
        lineCtx.fillRect(0, 0, width, height)
        lineCtx.drawImage(
          outlineImg,
          (width - drawW) / 2,
          (height - drawH) / 2,
          drawW,
          drawH,
        )

        const lineImgData = lineCtx.getImageData(0, 0, width, height)
        const ld = lineImgData.data
        const total = width * height
        ext = new Uint8Array(total)
        const queue = new Int32Array(total)
        let head = 0
        let tail = 0

        const isBgPixel = (idx) => {
          const p = idx * 4
          return 0.299 * ld[p] + 0.587 * ld[p + 1] + 0.114 * ld[p + 2] >= 232
        }
        const enqueue = (idx) => {
          if (!ext[idx] && isBgPixel(idx)) {
            ext[idx] = 1
            queue[tail++] = idx
          }
        }

        for (let x = 0; x < width; x += 1) {
          enqueue(x)
          enqueue((height - 1) * width + x)
        }
        for (let y = 1; y < height - 1; y += 1) {
          enqueue(y * width)
          enqueue(y * width + (width - 1))
        }

        while (head < tail) {
          const idx = queue[head++]
          const x = idx % width
          const y = (idx - x) / width
          if (x > 0) enqueue(idx - 1)
          if (x < width - 1) enqueue(idx + 1)
          if (y > 0) enqueue(idx - width)
          if (y < height - 1) enqueue(idx + width)
        }

        // 밑그림 흰 바탕을 투명 선화 레이어로 변환
        for (let i = 0; i < ld.length; i += 4) {
          const lum = 0.299 * ld[i] + 0.587 * ld[i + 1] + 0.114 * ld[i + 2]
          ld[i + 3] =
            lum >= 245 ? 0 : Math.min(255, Math.round((255 - lum) * 1.18))
        }
        lineCtx.putImageData(lineImgData, 0, 0)
      }
    } catch {
      lineCanvas = null
      ext = null
    }
  }

  let userData = null
  if (userCanvas) {
    const uctx = userCanvas.getContext('2d')
    if (uctx) {
      userData = uctx.getImageData(0, 0, width, height).data
    }
  }

  // 전경 실루엣 마스크: 밑그림 내부(!ext) + 학생이 색칠한 영역(userData alpha)
  const fgCanvas = document.createElement('canvas')
  fgCanvas.width = width
  fgCanvas.height = height
  const fgCtx = fgCanvas.getContext('2d')
  if (!fgCtx) return userCanvas ? userCanvas.toDataURL('image/png') : ''

  const fgImg = fgCtx.createImageData(width, height)
  const fd = fgImg.data
  const total = width * height
  let hasFg = false
  for (let i = 0; i < total; i += 1) {
    const p = i * 4
    const inOutline = ext ? ext[i] === 0 : false
    const inUser = userData ? userData[p + 3] > 18 : false
    if (inOutline || inUser) {
      fd[p] = 255
      fd[p + 1] = 255
      fd[p + 2] = 255
      fd[p + 3] = 255
      hasFg = true
    }
  }
  if (!hasFg) {
    return userCanvas ? userCanvas.toDataURL('image/png') : ''
  }
  fgCtx.putImageData(fgImg, 0, 0)

  // 원형 팽창으로 부드러운 종이 다이컷 흰 테두리 생성
  const stickerCanvas = document.createElement('canvas')
  stickerCanvas.width = width
  stickerCanvas.height = height
  const sctx = stickerCanvas.getContext('2d')
  if (!sctx) return userCanvas ? userCanvas.toDataURL('image/png') : ''

  const rings = [
    { r: borderPx, steps: 20 },
    { r: Math.max(2, Math.round(borderPx * 0.52)), steps: 12 },
  ]
  for (const ring of rings) {
    for (let k = 0; k < ring.steps; k += 1) {
      const angle = (k / ring.steps) * Math.PI * 2
      sctx.drawImage(
        fgCanvas,
        Math.cos(angle) * ring.r,
        Math.sin(angle) * ring.r,
      )
    }
  }
  sctx.drawImage(fgCanvas, 0, 0)

  // 다이컷 스티커 안쪽의 작은 구멍을 흰 종이로 채워 가위로 오린 느낌 완성
  const maskData = sctx.getImageData(0, 0, width, height)
  const md = maskData.data
  const outer = new Uint8Array(total)
  const oq = new Int32Array(total)
  let oh = 0
  let ot = 0
  const enqueueOuter = (idx) => {
    if (!outer[idx] && md[idx * 4 + 3] < 40) {
      outer[idx] = 1
      oq[ot++] = idx
    }
  }
  for (let x = 0; x < width; x += 1) {
    enqueueOuter(x)
    enqueueOuter((height - 1) * width + x)
  }
  for (let y = 1; y < height - 1; y += 1) {
    enqueueOuter(y * width)
    enqueueOuter(y * width + (width - 1))
  }
  while (oh < ot) {
    const idx = oq[oh++]
    const x = idx % width
    const y = (idx - x) / width
    if (x > 0) enqueueOuter(idx - 1)
    if (x < width - 1) enqueueOuter(idx + 1)
    if (y > 0) enqueueOuter(idx - width)
    if (y < height - 1) enqueueOuter(idx + width)
  }

  let minX = width
  let minY = height
  let maxX = -1
  let maxY = -1
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const idx = y * width + x
      const p = idx * 4
      if (!outer[idx]) {
        md[p] = 255
        md[p + 1] = 255
        md[p + 2] = 255
        md[p + 3] = md[p + 3] > 20 ? md[p + 3] : 255
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
    }
  }
  sctx.putImageData(maskData, 0, 0)

  // 흰 종이 실루엣 위에 색칠 + 밑그림 선화 합성
  if (userCanvas) sctx.drawImage(userCanvas, 0, 0)
  if (lineCanvas) sctx.drawImage(lineCanvas, 0, 0)

  if (maxX < minX || maxY < minY) {
    return stickerCanvas.toDataURL('image/png')
  }

  // 스티커 경계에 딱 맞게 타이트 크롭 (여백 4px)
  const pad = 4
  const cx = Math.max(0, minX - pad)
  const cy = Math.max(0, minY - pad)
  const cw = Math.min(width - cx, maxX - minX + 1 + pad * 2)
  const ch = Math.min(height - cy, maxY - minY + 1 + pad * 2)
  const cropCanvas = document.createElement('canvas')
  cropCanvas.width = cw
  cropCanvas.height = ch
  const cctx = cropCanvas.getContext('2d')
  if (!cctx) return stickerCanvas.toDataURL('image/png')
  cctx.drawImage(stickerCanvas, cx, cy, cw, ch, 0, 0, cw, ch)
  return cropCanvas.toDataURL('image/png')
}

function createExportDataUrl(layerCanvases, outlineImg, includeOutline) {
  const userCanvas = document.createElement('canvas')
  userCanvas.width = CANVAS_WIDTH
  userCanvas.height = CANVAS_HEIGHT
  const userCtx = userCanvas.getContext('2d')
  if (!userCtx) return ''

  for (const step of [1, 2, 3]) {
    const c = layerCanvases[step]
    if (c) userCtx.drawImage(c, 0, 0)
  }

  return createDieCutStickerFromCanvases({
    userCanvas,
    outlineImg,
    includeOutline,
  })
}

export function SketchScene({
  selectedSpecies,
  foundArtClues,
  sketchDataUrl,
  onChangeSketchDataUrl,
  onNextStep,
}) {
  void foundArtClues
  void sketchDataUrl

  const wrapRef = useRef(null)
  const layer1Ref = useRef(null)
  const layer2Ref = useRef(null)
  const layer3Ref = useRef(null)
  const outlineImgRef = useRef(null)
  const outlineMaskRef = useRef(null)

  // 단계별 독립 Undo 스택 (GPU 캔버스 스냅샷)
  const undoStacksRef = useRef({ 1: [], 2: [], 3: [] })
  const activePointersRef = useRef(new Map())
  const strokeRef = useRef({
    active: false,
    pointerId: null,
    lastPoint: null,
    startedAt: 0,
    step: 1,
    pendingSpots: [],
  })
  const panDragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    originPanX: 0,
    originPanY: 0,
  })
  const pinchRef = useRef({
    active: false,
    startDist: 0,
    startZoom: 1,
    anchorContentX: 0,
    anchorContentY: 0,
  })

  const speciesId = selectedSpecies?.id ?? 'otter'
  const speciesGuide = SPECIES_GUIDE[speciesId] ?? SPECIES_GUIDE.otter
  const initialColorHex =
    PALETTE_BY_ID[speciesGuide.partColors[0]?.colorId]?.hex ??
    NATURE_PALETTE[1].hex

  const [showOutline, setShowOutline] = useState(true)
  const [failedOutlineSrc, setFailedOutlineSrc] = useState(null)
  const [failedExampleSrc, setFailedExampleSrc] = useState(null)
  const [showExampleModal, setShowExampleModal] = useState(false)
  const [hintSelection, setHintSelection] = useState({
    speciesId: null,
    index: null,
  })

  const [view, setView] = useState({ zoom: 1, panX: 0, panY: 0 })
  const [isPanMode, setIsPanMode] = useState(false)

  const [missionStep, setMissionStep] = useState(1)
  const [isFillMode, setIsFillMode] = useState(true)
  const [fillNotice, setFillNotice] = useState('')
  const [stepProgress, setStepProgress] = useState({
    speciesId,
    strokesByStep: { 1: 0, 2: 0, 3: 0 },
    completedSpots: [],
  })

  const [selectedColor, setSelectedColor] = useState(initialColorHex)
  const [brushSize, setBrushSize] = useState(MISSION_STEPS[0].brushSize)
  const [isEraser, setIsEraser] = useState(false)
  const [undoCounts, setUndoCounts] = useState({ 1: 0, 2: 0, 3: 0 })

  const currentStrokesByStep =
    stepProgress.speciesId === speciesId
      ? stepProgress.strokesByStep
      : { 1: 0, 2: 0, 3: 0 }
  const completedSpotIds =
    stepProgress.speciesId === speciesId
      ? stepProgress.completedSpots
      : EMPTY_SPOTS

  const currentMission =
    MISSION_STEPS.find((m) => m.step === missionStep) ?? MISSION_STEPS[0]
  const totalSpots = speciesGuide.spots.length
  const step1Done = currentStrokesByStep[1] >= MISSION_STEPS[0].requiredStrokes
  const step2Done = currentStrokesByStep[2] >= MISSION_STEPS[1].requiredStrokes
  const step3Done = completedSpotIds.length >= totalSpots
  const currentUndoCount = undoCounts[missionStep] ?? 0

  const currentExampleSrc = speciesGuide.examples?.[missionStep] ?? ''
  const exampleAvailable = Boolean(
    currentExampleSrc && failedExampleSrc !== currentExampleSrc,
  )

  const getLayerCanvas = useCallback((step) => {
    if (step === 1) return layer1Ref.current
    if (step === 2) return layer2Ref.current
    return layer3Ref.current
  }, [])

  const toolRef = useRef({
    selectedColor,
    brushSize,
    isEraser,
    isFillMode,
    isPanMode,
    view,
    missionStep,
    speciesId,
    spots: speciesGuide.spots,
    completedSpots: completedSpotIds,
  })
  useEffect(() => {
    toolRef.current = {
      selectedColor,
      brushSize,
      isEraser,
      isFillMode,
      isPanMode,
      view,
      missionStep,
      speciesId,
      spots: speciesGuide.spots,
      completedSpots: completedSpotIds,
    }
  }, [
    selectedColor,
    brushSize,
    isEraser,
    isFillMode,
    isPanMode,
    view,
    missionStep,
    speciesId,
    speciesGuide.spots,
    completedSpotIds,
  ])

  const hints = selectedSpecies?.hints ?? []
  const outlineSrc = selectedSpecies?.outlineImg ?? ''
  const outlineError = Boolean(outlineSrc && failedOutlineSrc === outlineSrc)
  const activeHintIndex =
    hintSelection.speciesId === speciesId ? hintSelection.index : null

  const getCanvasPoint = useCallback((clientX, clientY) => {
    const canvas = layer1Ref.current
    const rect = canvas.getBoundingClientRect()
    return {
      x: ((clientX - rect.left) * CANVAS_WIDTH) / rect.width,
      y: ((clientY - rect.top) * CANVAS_HEIGHT) / rect.height,
    }
  }, [])

  const applyZoomAroundCenter = useCallback((targetZoom) => {
    const wrap = wrapRef.current
    if (!wrap) return
    const rect = wrap.getBoundingClientRect()
    setView((prev) => {
      const nextZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, targetZoom))
      if (nextZoom <= 1.001) {
        setIsPanMode(false)
        return { zoom: 1, panX: 0, panY: 0 }
      }
      const cx = rect.width / 2
      const cy = rect.height / 2
      const contentX = (cx - prev.panX) / prev.zoom
      const contentY = (cy - prev.panY) / prev.zoom
      return clampView(
        nextZoom,
        cx - contentX * nextZoom,
        cy - contentY * nextZoom,
        rect.width,
        rect.height,
      )
    })
  }, [])

  // 드래그 중 리렌더 없이 스팟 히트만 기록하고 획 종료 시 일괄 반영
  const recordSpotHit = useCallback((pt) => {
    const { isEraser: eraser, missionStep: step, spots, completedSpots } =
      toolRef.current
    if (eraser || step !== 3) return
    const pctX = (pt.x / CANVAS_WIDTH) * 100
    const pctY = (pt.y / CANVAS_HEIGHT) * 100
    for (const spot of spots) {
      if (
        completedSpots.includes(spot.id) ||
        strokeRef.current.pendingSpots.includes(spot.id)
      ) {
        continue
      }
      const dx = pctX - spot.x
      const dy = (pctY - spot.y) * (CANVAS_HEIGHT / CANVAS_WIDTH)
      if (Math.hypot(dx, dy) <= spot.r + 3) {
        strokeRef.current.pendingSpots.push(spot.id)
      }
    }
  }, [])

  const pushLayerUndo = useCallback((step, canvas) => {
    const stack = undoStacksRef.current[step]
    stack.push(cloneCanvas(canvas))
    if (stack.length > MAX_UNDO_STEPS) stack.shift()
    setUndoCounts((prev) => ({ ...prev, [step]: stack.length }))
  }, [])

  // 통합 Pointer Events + getCoalescedEvents + touchmove non-passive 스크롤 잠금
  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return undefined

    // 모바일 웹뷰의 세로 스크롤 가로채기 차단 (pointer 이벤트는 유지)
    const preventTouchMoveScroll = (e) => {
      e.preventDefault()
    }

    const cancelFreshStrokeForPinch = () => {
      const s = strokeRef.current
      if (!s.active) return
      if (Date.now() - s.startedAt < 250) {
        const stack = undoStacksRef.current[s.step]
        const prevSnap = stack.pop()
        const targetCanvas = getLayerCanvas(s.step)
        const ctx = targetCanvas?.getContext('2d')
        if (ctx && prevSnap) {
          ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)
          ctx.drawImage(prevSnap, 0, 0)
          setUndoCounts((prev) => ({ ...prev, [s.step]: stack.length }))
        }
      }
      strokeRef.current = {
        active: false,
        pointerId: null,
        lastPoint: null,
        startedAt: 0,
        step: 1,
        pendingSpots: [],
      }
    }

    const finishActiveStroke = () => {
      const s = strokeRef.current
      if (!s.active) return
      const finishedStep = s.step
      const hitSpots = [...s.pendingSpots]
      strokeRef.current = {
        active: false,
        pointerId: null,
        lastPoint: null,
        startedAt: 0,
        step: finishedStep,
        pendingSpots: [],
      }

      const { isEraser: eraser, speciesId: spId } = toolRef.current
      if (!eraser || hitSpots.length > 0) {
        setStepProgress((prev) => {
          const base =
            prev.speciesId === spId
              ? prev
              : {
                  speciesId: spId,
                  strokesByStep: { 1: 0, 2: 0, 3: 0 },
                  completedSpots: [],
                }
          const nextSpots = [...base.completedSpots]
          for (const id of hitSpots) {
            if (!nextSpots.includes(id)) nextSpots.push(id)
          }
          return {
            ...base,
            strokesByStep: eraser
              ? base.strokesByStep
              : {
                  ...base.strokesByStep,
                  [finishedStep]: (base.strokesByStep[finishedStep] ?? 0) + 1,
                },
            completedSpots: nextSpots,
          }
        })
      }
    }

    const onPointerDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      e.preventDefault()

      try {
        wrap.setPointerCapture(e.pointerId)
      } catch {
        // 일부 환경 무시
      }

      activePointersRef.current.set(e.pointerId, {
        x: e.clientX,
        y: e.clientY,
      })

      // 두 손가락 핀치 확대/이동 시작
      if (activePointersRef.current.size === 2) {
        cancelFreshStrokeForPinch()
        panDragRef.current.active = false
        const pts = Array.from(activePointersRef.current.values())
        const rect = wrap.getBoundingClientRect()
        const midX = (pts[0].x + pts[1].x) / 2 - rect.left
        const midY = (pts[0].y + pts[1].y) / 2 - rect.top
        const cur = toolRef.current.view
        pinchRef.current = {
          active: true,
          startDist: Math.max(
            10,
            Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y),
          ),
          startZoom: cur.zoom,
          anchorContentX: (midX - cur.panX) / cur.zoom,
          anchorContentY: (midY - cur.panY) / cur.zoom,
        }
        return
      }

      if (pinchRef.current.active || activePointersRef.current.size > 2) return

      // 화면 이동 모드
      if (toolRef.current.isPanMode && toolRef.current.view.zoom > 1) {
        const cur = toolRef.current.view
        panDragRef.current = {
          active: true,
          pointerId: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          originPanX: cur.panX,
          originPanY: cur.panY,
        }
        return
      }

      if (strokeRef.current.active) return

      const {
        selectedColor: colorHex,
        brushSize: size,
        isEraser: eraser,
        isFillMode: fillMode,
        missionStep: step,
        speciesId: spId,
      } = toolRef.current

      const targetCanvas = getLayerCanvas(step)
      const ctx = targetCanvas?.getContext('2d')
      if (!targetCanvas || !ctx) return

      const pt = getCanvasPoint(e.clientX, e.clientY)

      // 1단계 톡 채우기 모드 (1단계 레이어에만 적용)
      if (fillMode && !eraser && step === 1) {
        if (!outlineMaskRef.current && outlineImgRef.current) {
          outlineMaskRef.current = buildOutlineMask(outlineImgRef.current)
        }
        const snap = cloneCanvas(targetCanvas)
        const result = floodFillRegion(
          ctx,
          outlineMaskRef.current,
          pt.x,
          pt.y,
          colorHex,
        )
        if (result === 'filled') {
          const stack = undoStacksRef.current[1]
          stack.push(snap)
          if (stack.length > MAX_UNDO_STEPS) stack.shift()
          setUndoCounts((prev) => ({ ...prev, 1: stack.length }))
          setFillNotice('')
          setStepProgress((prev) => {
            const base =
              prev.speciesId === spId
                ? prev
                : {
                    speciesId: spId,
                    strokesByStep: { 1: 0, 2: 0, 3: 0 },
                    completedSpots: [],
                  }
            return {
              ...base,
              strokesByStep: {
                ...base.strokesByStep,
                1: (base.strokesByStep[1] ?? 0) + 1,
              },
            }
          })
        } else if (result === 'open-area') {
          setFillNotice(
            '물결이나 바깥 여백처럼 선이 열린 곳은 [색연필]을 눌러 쓱쓱 칠해 보세요!',
          )
        }
        return
      }

      pushLayerUndo(step, targetCanvas)
      setFillNotice('')

      strokeRef.current = {
        active: true,
        pointerId: e.pointerId,
        lastPoint: pt,
        startedAt: Date.now(),
        step,
        pendingSpots: [],
      }

      drawPencilSegment(ctx, pt, pt, {
        colorHex,
        size,
        isEraser: eraser,
        missionStep: step,
      })
      recordSpotHit(pt)
    }

    const onPointerMove = (e) => {
      if (activePointersRef.current.has(e.pointerId)) {
        activePointersRef.current.set(e.pointerId, {
          x: e.clientX,
          y: e.clientY,
        })
      }

      if (pinchRef.current.active && activePointersRef.current.size >= 2) {
        const pts = Array.from(activePointersRef.current.values())
        const rect = wrap.getBoundingClientRect()
        const dist = Math.max(
          10,
          Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y),
        )
        const nextZoom = Math.min(
          MAX_ZOOM,
          Math.max(
            MIN_ZOOM,
            pinchRef.current.startZoom * (dist / pinchRef.current.startDist),
          ),
        )
        const midX = (pts[0].x + pts[1].x) / 2 - rect.left
        const midY = (pts[0].y + pts[1].y) / 2 - rect.top
        setView(
          clampView(
            nextZoom,
            midX - pinchRef.current.anchorContentX * nextZoom,
            midY - pinchRef.current.anchorContentY * nextZoom,
            rect.width,
            rect.height,
          ),
        )
        return
      }

      if (
        panDragRef.current.active &&
        panDragRef.current.pointerId === e.pointerId
      ) {
        const rect = wrap.getBoundingClientRect()
        const dx = e.clientX - panDragRef.current.startX
        const dy = e.clientY - panDragRef.current.startY
        setView(
          clampView(
            toolRef.current.view.zoom,
            panDragRef.current.originPanX + dx,
            panDragRef.current.originPanY + dy,
            rect.width,
            rect.height,
          ),
        )
        return
      }

      const s = strokeRef.current
      if (!s.active || s.pointerId !== e.pointerId) return

      const targetCanvas = getLayerCanvas(s.step)
      const ctx = targetCanvas?.getContext('2d')
      if (!ctx) return

      const {
        selectedColor: colorHex,
        brushSize: size,
        isEraser: eraser,
      } = toolRef.current

      // getCoalescedEvents로 프레임 사이 누락된 터치 좌표까지 모두 연결
      const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]
      const list = events.length > 0 ? events : [e]

      for (const ev of list) {
        const pt = getCanvasPoint(ev.clientX, ev.clientY)
        const prev = s.lastPoint ?? pt
        drawPencilSegment(ctx, prev, pt, {
          colorHex,
          size,
          isEraser: eraser,
          missionStep: s.step,
        })
        s.lastPoint = pt
        recordSpotHit(pt)
      }
    }

    const onPointerEnd = (e) => {
      activePointersRef.current.delete(e.pointerId)
      try {
        if (wrap.hasPointerCapture(e.pointerId)) {
          wrap.releasePointerCapture(e.pointerId)
        }
      } catch {
        // 무시
      }

      if (pinchRef.current.active && activePointersRef.current.size < 2) {
        pinchRef.current.active = false
      }
      if (
        panDragRef.current.active &&
        panDragRef.current.pointerId === e.pointerId
      ) {
        panDragRef.current.active = false
      }
      if (
        strokeRef.current.active &&
        strokeRef.current.pointerId === e.pointerId
      ) {
        finishActiveStroke()
      }
    }

    wrap.addEventListener('touchmove', preventTouchMoveScroll, {
      passive: false,
    })
    wrap.addEventListener('pointerdown', onPointerDown)
    wrap.addEventListener('pointermove', onPointerMove)
    wrap.addEventListener('pointerup', onPointerEnd)
    wrap.addEventListener('pointercancel', onPointerEnd)

    return () => {
      wrap.removeEventListener('touchmove', preventTouchMoveScroll)
      wrap.removeEventListener('pointerdown', onPointerDown)
      wrap.removeEventListener('pointermove', onPointerMove)
      wrap.removeEventListener('pointerup', onPointerEnd)
      wrap.removeEventListener('pointercancel', onPointerEnd)
    }
  }, [getCanvasPoint, getLayerCanvas, pushLayerUndo, recordSpotHit])

  // 생물 전환 시 3개 레이어 초기화 또는 기존 동일 생물 3레이어 복원
  useEffect(() => {
    undoStacksRef.current = { 1: [], 2: [], 3: [] }
    outlineMaskRef.current = null

    for (const step of [1, 2, 3]) {
      const c = getLayerCanvas(step)
      const ctx = c?.getContext('2d')
      if (!ctx) continue
      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)
      if (
        savedLayerSession.speciesId === speciesId &&
        savedLayerSession.layers[step]
      ) {
        ctx.drawImage(savedLayerSession.layers[step], 0, 0)
      }
    }
  }, [speciesId, getLayerCanvas])

  const handleSelectMissionStep = (stepNumber) => {
    playClick()
    const target =
      MISSION_STEPS.find((m) => m.step === stepNumber) ?? MISSION_STEPS[0]
    setMissionStep(target.step)
    setBrushSize(target.brushSize)
    setIsFillMode(target.step === 1)
    setIsEraser(false)
    setIsPanMode(false)
    setFillNotice('')
  }

  const handleUndo = () => {
    const stack = undoStacksRef.current[missionStep]
    const targetCanvas = getLayerCanvas(missionStep)
    const ctx = targetCanvas?.getContext('2d')
    if (!ctx || !stack || stack.length === 0) return

    playClick()
    const previous = stack.pop()
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)
    ctx.drawImage(previous, 0, 0)
    setUndoCounts((prev) => ({ ...prev, [missionStep]: stack.length }))
  }

  const handleSelectColor = (hex) => {
    playPop()
    setSelectedColor(hex)
    setIsEraser(false)
    setIsPanMode(false)
  }

  const handleSelectBrushSize = (size) => {
    playClick()
    setBrushSize(size)
    setIsFillMode(false)
    setIsEraser(false)
    setIsPanMode(false)
    setFillNotice('')
  }

  const handleSelectHint = (index) => {
    playClick()
    setHintSelection((prev) =>
      prev.speciesId === speciesId && prev.index === index
        ? { speciesId, index: null }
        : { speciesId, index },
    )
  }

  const handleCompleteSketch = () => {
    playStepSuccess()
    const layers = {
      1: layer1Ref.current,
      2: layer2Ref.current,
      3: layer3Ref.current,
    }
    savedLayerSession = {
      speciesId,
      layers: {
        1: layers[1] ? cloneCanvas(layers[1]) : null,
        2: layers[2] ? cloneCanvas(layers[2]) : null,
        3: layers[3] ? cloneCanvas(layers[3]) : null,
      },
    }
    const dataUrl = createExportDataUrl(
      layers,
      outlineImgRef.current,
      showOutline && !outlineError,
    )
    onChangeSketchDataUrl?.(dataUrl)
    onNextStep?.()
  }

  const recommendedColorIds = new Set(
    speciesGuide.partColors.map((item) => item.colorId),
  )

  return (
    <section
      id="step-sketch"
      className="sketch-scene"
      aria-label="2. 세밀화 단계"
    >
      <div className="sketch-topbar">
        <div className="sketch-topbar__title-area">
          <h2 className="sketch-topbar__title">
            {selectedSpecies?.name ?? '생물'} 색연필 세밀화
          </h2>
          <span className="sketch-topbar__habitat">
            {selectedSpecies?.habitat ?? ''}
          </span>
        </div>

        <div className="sketch-topbar__controls">
          <div className="hint-buttons" role="group" aria-label="관찰 포인트">
            {[0, 1].map((idx) => {
              const isOpen = activeHintIndex === idx
              return (
                <button
                  key={idx}
                  id={`btn-observe-point-${idx + 1}`}
                  type="button"
                  className={`sketch-chip${isOpen ? ' is-active' : ''}`}
                  aria-expanded={isOpen}
                  onClick={() => handleSelectHint(idx)}
                >
                  관찰 포인트 {idx + 1}
                </button>
              )
            })}
          </div>

          <button
            id="btn-toggle-outline"
            type="button"
            className={`sketch-chip sketch-chip--outline${
              showOutline ? ' is-on' : ''
            }`}
            aria-pressed={showOutline}
            onClick={() => setShowOutline((prev) => !prev)}
          >
            {showOutline ? '밑그림 켜짐' : '밑그림 꺼짐'}
          </button>
        </div>
      </div>

      {activeHintIndex !== null && hints[activeHintIndex] && (
        <div className="hint-banner" role="status" aria-live="polite">
          <span className="hint-banner__badge">
            관찰 포인트 {activeHintIndex + 1}
          </span>
          <p className="hint-banner__text">{hints[activeHintIndex]}</p>
        </div>
      )}

      {/* 3단계 색연필 연습 미션 + 예시 카드 + 부위별 추천 색 칩 */}
      <div className="mission-card" aria-label="세밀화 3단계 연습 가이드">
        <div className="mission-steps" role="tablist" aria-label="연습 단계">
          {MISSION_STEPS.map((item) => {
            const isCurrent = missionStep === item.step
            const isDone =
              (item.step === 1 && step1Done) ||
              (item.step === 2 && step2Done) ||
              (item.step === 3 && step3Done)
            return (
              <button
                key={item.step}
                id={`mission-step-${item.step}`}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                className={`mission-step-btn${isCurrent ? ' is-active' : ''}${
                  isDone ? ' is-done' : ''
                }`}
                onClick={() => handleSelectMissionStep(item.step)}
              >
                <span className="mission-step-btn__name">
                  {isDone ? '✓ ' : ''}
                  {item.shortLabel}
                </span>
                <span className="mission-step-btn__brush">
                  {item.brushLabel}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mission-content">
          {exampleAvailable && (
            <button
              id="btn-open-example"
              type="button"
              className="example-thumb-btn"
              onClick={() => setShowExampleModal(true)}
              aria-label={`${missionStep}단계 예시 그림 크게 보기`}
            >
              <img
                src={currentExampleSrc}
                alt={`${missionStep}단계 세밀화 예시`}
                className="example-thumb-btn__img"
                onError={() => setFailedExampleSrc(currentExampleSrc)}
              />
              <span className="example-thumb-btn__caption">
                {speciesGuide.exampleNote
                  ? `${missionStep}단계 (${speciesGuide.exampleNote})`
                  : `${missionStep}단계 예시 크게 보기`}
              </span>
            </button>
          )}

          <div className="mission-body">
            <div className="mission-guide-row">
              <p className="mission-guide-text">
                <strong>{currentMission.title}</strong> — {currentMission.guide}
              </p>

              {missionStep === 1 && (
                <div
                  className="fill-mode-toggle"
                  role="group"
                  aria-label="1단계 칠하기 방식"
                >
                  <button
                    id="btn-mode-fill"
                    type="button"
                    className={`mode-pill${
                      isFillMode && !isEraser && !isPanMode ? ' is-active' : ''
                    }`}
                    aria-pressed={isFillMode && !isEraser && !isPanMode}
                    onClick={() => {
                      setIsFillMode(true)
                      setIsEraser(false)
                      setIsPanMode(false)
                      setFillNotice('')
                    }}
                  >
                    톡 채우기
                  </button>
                  <button
                    id="btn-mode-pencil"
                    type="button"
                    className={`mode-pill${
                      !isFillMode && !isEraser && !isPanMode ? ' is-active' : ''
                    }`}
                    aria-pressed={!isFillMode && !isEraser && !isPanMode}
                    onClick={() => {
                      setIsFillMode(false)
                      setIsEraser(false)
                      setIsPanMode(false)
                      setFillNotice('')
                    }}
                  >
                    색연필
                  </button>
                </div>
              )}

              {missionStep === 1 && step1Done && (
                <button
                  id="btn-mission-next-2"
                  type="button"
                  className="mission-next-chip"
                  onClick={() => handleSelectMissionStep(2)}
                >
                  2단계 명암으로 →
                </button>
              )}
              {missionStep === 2 && step2Done && (
                <button
                  id="btn-mission-next-3"
                  type="button"
                  className="mission-next-chip"
                  onClick={() => handleSelectMissionStep(3)}
                >
                  3단계 세밀결로 →
                </button>
              )}
              {missionStep === 3 && (
                <span
                  className={`spot-counter${step3Done ? ' is-complete' : ''}`}
                  aria-live="polite"
                >
                  관찰 스팟 {completedSpotIds.length} / {totalSpots}
                </span>
              )}
            </div>

            {fillNotice && (
              <p className="fill-notice" role="status">
                {fillNotice}
              </p>
            )}

            <div
              className="part-colors-row"
              role="group"
              aria-label="부위별 추천 색"
            >
              <span className="part-colors-label">부위별 추천 색</span>
              <div className="part-colors-list">
                {speciesGuide.partColors.map((item) => {
                  const color = PALETTE_BY_ID[item.colorId]
                  if (!color) return null
                  const isSelected = !isEraser && selectedColor === color.hex
                  return (
                    <button
                      key={item.part}
                      type="button"
                      className={`part-color-chip${
                        isSelected ? ' is-selected' : ''
                      }`}
                      onClick={() => handleSelectColor(color.hex)}
                    >
                      <span
                        className="part-color-chip__dot"
                        style={{ backgroundColor: color.hex }}
                        aria-hidden="true"
                      />
                      <span>{item.part}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sketch-board">
        {/* 확대·이동 바 */}
        <div className="zoom-bar" aria-label="도화지 확대 및 이동">
          <span className="zoom-bar__hint">
            현재 {missionStep}단계 레이어 작업 중 · 지우개/Undo는 {missionStep}
            단계만 적용돼요
          </span>
          <div className="zoom-bar__controls">
            <button
              id="btn-zoom-out"
              type="button"
              className="zoom-btn"
              disabled={view.zoom <= 1.01}
              onClick={() => applyZoomAroundCenter(view.zoom - 0.5)}
              aria-label="축소"
            >
              −
            </button>
            <span className="zoom-readout">{Math.round(view.zoom * 100)}%</span>
            <button
              id="btn-zoom-in"
              type="button"
              className="zoom-btn"
              disabled={view.zoom >= MAX_ZOOM - 0.01}
              onClick={() => applyZoomAroundCenter(view.zoom + 0.5)}
              aria-label="확대"
            >
              +
            </button>
            {view.zoom > 1.01 && (
              <>
                <button
                  id="btn-pan-mode"
                  type="button"
                  className={`zoom-btn zoom-btn--text${
                    isPanMode ? ' is-active' : ''
                  }`}
                  aria-pressed={isPanMode}
                  onClick={() => setIsPanMode((prev) => !prev)}
                >
                  {isPanMode ? '그리기' : '화면 이동'}
                </button>
                <button
                  id="btn-zoom-reset"
                  type="button"
                  className="zoom-btn zoom-btn--text"
                  onClick={() => applyZoomAroundCenter(1)}
                >
                  100%
                </button>
              </>
            )}
          </div>
        </div>

        {/* 3개 독립 레이어 캔버스 + 밑그림 + 스팟 */}
        <div
          ref={wrapRef}
          className={`sketch-canvas-wrap${isPanMode ? ' is-pan' : ''}${
            isEraser && !isPanMode ? ' is-eraser' : ''
          }${missionStep === 1 && isFillMode && !isEraser && !isPanMode ? ' is-fill' : ''}`}
        >
          <div
            className="sketch-zoom-layer"
            style={{
              transform: `translate(${view.panX}px, ${view.panY}px) scale(${view.zoom})`,
            }}
          >
            <canvas
              ref={layer1Ref}
              id="sketch-canvas-1"
              className="sketch-canvas"
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
            />
            <canvas
              ref={layer2Ref}
              id="sketch-canvas-2"
              className="sketch-canvas"
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
            />
            <canvas
              ref={layer3Ref}
              id="sketch-canvas-3"
              className="sketch-canvas"
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
            />

            {outlineSrc && !outlineError && (
              <img
                ref={outlineImgRef}
                src={outlineSrc}
                alt={`${selectedSpecies.name} 밑그림`}
                className={`sketch-outline${showOutline ? '' : ' is-hidden'}`}
                draggable={false}
                onLoad={(e) => {
                  outlineMaskRef.current = buildOutlineMask(e.currentTarget)
                }}
                onError={() => setFailedOutlineSrc(outlineSrc)}
              />
            )}

            {missionStep === 3 && showOutline && !step3Done && (
              <div className="spot-overlay" aria-hidden="true">
                {speciesGuide.spots.map((spot, idx) => {
                  const isDone = completedSpotIds.includes(spot.id)
                  return (
                    <div
                      key={spot.id}
                      className={`spot-ring${isDone ? ' is-done' : ''}`}
                      style={{
                        left: `${spot.x}%`,
                        top: `${spot.y}%`,
                        width: `${spot.r * 2}%`,
                      }}
                    >
                      {!isDone && (
                        <span className="spot-ring__label">
                          {idx + 1}. {spot.label}
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        <div className="sketch-toolbar" aria-label="색연필 도구">
          {/* 1. 자연색 색연필 팔레트 8색 */}
          <div
            className="tool-group"
            role="group"
            aria-label="자연색 색연필 팔레트"
          >
            <span className="tool-group__label">색연필</span>
            <div className="palette-list">
              {NATURE_PALETTE.map((color) => {
                const isSelected = !isEraser && selectedColor === color.hex
                const isRecommended = recommendedColorIds.has(color.id)
                return (
                  <button
                    key={color.id}
                    id={`palette-${color.id}`}
                    type="button"
                    className={`palette-swatch${
                      isSelected ? ' is-selected' : ''
                    }${isRecommended ? ' is-recommended' : ''}`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    aria-label={color.name}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectColor(color.hex)}
                  />
                )
              })}
            </div>
          </div>

          {/* 2. 색연필 굵기 3단계 */}
          <div className="tool-group" role="group" aria-label="색연필 굵기">
            <span className="tool-group__label">굵기</span>
            <div className="size-list">
              {BRUSH_SIZES.map((item) => {
                const isSelected =
                  !isEraser &&
                  !isPanMode &&
                  !(missionStep === 1 && isFillMode) &&
                  brushSize === item.size
                return (
                  <button
                    key={item.id}
                    id={`brush-size-${item.id}`}
                    type="button"
                    className={`size-btn${isSelected ? ' is-selected' : ''}`}
                    aria-label={`색연필 굵기 ${item.label}`}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectBrushSize(item.size)}
                  >
                    <span
                      className="size-btn__dot"
                      style={{
                        width: `${item.dotPx}px`,
                        height: `${item.dotPx}px`,
                      }}
                      aria-hidden="true"
                    />
                    <span className="size-btn__label">{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 3. 지우개(현재 단계 레이어 전용) & 4. Undo */}
          <div className="tool-group tool-group--actions">
            <button
              id="btn-eraser"
              type="button"
              className={`tool-btn${isEraser ? ' is-active' : ''}`}
              aria-pressed={isEraser}
              onClick={() => {
                setIsEraser((prev) => !prev)
                setIsPanMode(false)
              }}
            >
              {missionStep}단계 지우개
            </button>

            <button
              id="btn-undo"
              type="button"
              className="tool-btn"
              disabled={currentUndoCount === 0}
              onClick={handleUndo}
            >
              Undo{currentUndoCount > 0 ? ` (${currentUndoCount})` : ''}
            </button>

            <button
              id="btn-complete-sketch"
              type="button"
              className="complete-btn"
              onClick={handleCompleteSketch}
            >
              세밀화 완성 →
            </button>
          </div>
        </div>
      </div>

      {/* 단계별 예시 크게 보기 모달 */}
      {showExampleModal && exampleAvailable && (
        <div
          className="example-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="example-modal-title"
          onClick={() => setShowExampleModal(false)}
        >
          <div
            className="example-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="example-modal__header">
              <div>
                <span className="example-modal__kicker">
                  {speciesGuide.exampleNote ??
                    `${selectedSpecies?.name} 세밀화 예시`}
                </span>
                <h3 id="example-modal-title" className="example-modal__title">
                  {currentMission.title}
                </h3>
              </div>
              <button
                type="button"
                className="tool-btn"
                onClick={() => setShowExampleModal(false)}
              >
                닫기
              </button>
            </div>
            <div className="example-modal__img-wrap">
              <img
                src={currentExampleSrc}
                alt={`${currentMission.title} 예시`}
                className="example-modal__img"
              />
            </div>
            <p className="example-modal__tip">{currentMission.guide}</p>
          </div>
        </div>
      )}
    </section>
  )
}

export default SketchScene
