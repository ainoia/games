import { useEffect, useRef, useState } from 'react'
import {
  playBookFlip,
  playClick,
  playPop,
  playSoftDelete,
  playStepSuccess,
} from '../utils/sfx'
import './PopupBookStep.css'

const LAYERS = [
  {
    id: 'back',
    label: '배경',
    desc: '멀리 · 작게',
    defaultY: 68,
  },
  {
    id: 'mid',
    label: '중경',
    desc: '가운데 · 보통',
    defaultY: 80,
  },
  {
    id: 'front',
    label: '전경',
    desc: '가까이 · 크게',
    defaultY: 91,
  },
]

const STICKER_TOOLS = [
  {
    id: 'tree',
    label: '소나무',
    img: './assets/sticker_tree.png',
    fallbackEmoji: '🌲',
  },
  {
    id: 'bush',
    label: '풀숲',
    img: './assets/sticker_bush.png',
    fallbackEmoji: '🌿',
  },
  {
    id: 'rock',
    label: '이끼 바위',
    img: './assets/sticker_rock.png',
    fallbackEmoji: '🪨',
  },
  {
    id: 'flower',
    label: '들꽃',
    img: './assets/sticker_flower.png',
    fallbackEmoji: '🌼',
  },
  {
    id: 'pond',
    label: '연못',
    img: './assets/sticker_pond.png',
    fallbackEmoji: '🪷',
  },
  {
    id: 'cloud',
    label: '구름',
    img: './assets/sticker_cloud.png',
    fallbackEmoji: '☁️',
  },
]

let nextPopupItemSeq = 1
const outlineCutoutCache = new Map()

function clampPct(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function buildOutlineDieCut(img, borderPx = 10) {
  const width = 640
  const height = 480
  const lineCanvas = document.createElement('canvas')
  lineCanvas.width = width
  lineCanvas.height = height
  const lctx = lineCanvas.getContext('2d')
  if (!lctx) return ''

  const scale = Math.min(width / img.naturalWidth, height / img.naturalHeight)
  const drawW = img.naturalWidth * scale
  const drawH = img.naturalHeight * scale
  lctx.fillStyle = '#ffffff'
  lctx.fillRect(0, 0, width, height)
  lctx.drawImage(img, (width - drawW) / 2, (height - drawH) / 2, drawW, drawH)

  const lineImgData = lctx.getImageData(0, 0, width, height)
  const ld = lineImgData.data
  const total = width * height
  const ext = new Uint8Array(total)
  const queue = new Int32Array(total)
  let head = 0
  let tail = 0

  const isBg = (idx) => {
    const p = idx * 4
    return 0.299 * ld[p] + 0.587 * ld[p + 1] + 0.114 * ld[p + 2] >= 232
  }
  const enqueue = (idx) => {
    if (!ext[idx] && isBg(idx)) {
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

  for (let i = 0; i < ld.length; i += 4) {
    const lum = 0.299 * ld[i] + 0.587 * ld[i + 1] + 0.114 * ld[i + 2]
    ld[i + 3] = lum >= 245 ? 0 : Math.min(255, Math.round((255 - lum) * 1.18))
  }
  lctx.putImageData(lineImgData, 0, 0)

  const fgCanvas = document.createElement('canvas')
  fgCanvas.width = width
  fgCanvas.height = height
  const fgCtx = fgCanvas.getContext('2d')
  if (!fgCtx) return ''
  const fgImg = fgCtx.createImageData(width, height)
  const fd = fgImg.data
  for (let i = 0; i < total; i += 1) {
    if (ext[i] === 0) {
      const p = i * 4
      fd[p] = 255
      fd[p + 1] = 255
      fd[p + 2] = 255
      fd[p + 3] = 255
    }
  }
  fgCtx.putImageData(fgImg, 0, 0)

  const stickerCanvas = document.createElement('canvas')
  stickerCanvas.width = width
  stickerCanvas.height = height
  const sctx = stickerCanvas.getContext('2d')
  if (!sctx) return ''

  const rings = [
    { r: borderPx, steps: 20 },
    { r: Math.max(2, Math.round(borderPx * 0.52)), steps: 12 },
  ]
  for (const ring of rings) {
    for (let k = 0; k < ring.steps; k += 1) {
      const a = (k / ring.steps) * Math.PI * 2
      sctx.drawImage(fgCanvas, Math.cos(a) * ring.r, Math.sin(a) * ring.r)
    }
  }
  sctx.drawImage(fgCanvas, 0, 0)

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
  sctx.drawImage(lineCanvas, 0, 0)

  if (maxX < minX || maxY < minY) return stickerCanvas.toDataURL('image/png')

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

export function PopupBookScene({
  selectedSpecies,
  sketchDataUrl,
  popupItems = [],
  onChangePopupItems,
  onNextStep,
}) {
  const stageRef = useRef(null)
  const dragRef = useRef({
    active: false,
    itemId: null,
    pointerId: null,
    startClientX: 0,
    startClientY: 0,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    el: null,
  })

  const [isBookOpen, setIsBookOpen] = useState(true)
  const [activeLayer, setActiveLayer] = useState('mid')
  const [selectedItemId, setSelectedItemId] = useState(null)
  const [depthGuide, setDepthGuide] = useState({ layerId: null, seq: 0 })
  const [failedBgSrc, setFailedBgSrc] = useState(null)
  const [failedImgs, setFailedImgs] = useState({})
  const [outlineCutouts, setOutlineCutouts] = useState({})

  const bgSrc = selectedSpecies?.bgImg ?? ''
  const bgError = Boolean(bgSrc && failedBgSrc === bgSrc)
  const coverCardSrc = selectedSpecies?.id
    ? `./assets/card_${selectedSpecies.id}.png`
    : ''
  const outlineSrc = selectedSpecies?.outlineImg ?? ''
  const cutoutOutlineSrc =
    outlineCutouts[outlineSrc] || outlineCutoutCache.get(outlineSrc) || ''
  const readySketchSrc = sketchDataUrl || cutoutOutlineSrc || outlineSrc

  // 밑그림만 바로 배치할 때도 흰 배경을 오려내고 흰 테두리 스티커로 변환
  useEffect(() => {
    if (!outlineSrc || outlineCutoutCache.has(outlineSrc)) return undefined
    let cancelled = false
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      if (cancelled) return
      try {
        const dataUrl = buildOutlineDieCut(img)
        if (dataUrl) {
          outlineCutoutCache.set(outlineSrc, dataUrl)
          setOutlineCutouts((prev) => ({ ...prev, [outlineSrc]: dataUrl }))
        }
      } catch {
        // 실패 시 원본 유지
      }
    }
    img.src = outlineSrc
    return () => {
      cancelled = true
    }
  }, [outlineSrc])

  const itemsRef = useRef(popupItems)
  useEffect(() => {
    itemsRef.current = popupItems
  }, [popupItems])

  const isBookOpenRef = useRef(isBookOpen)
  useEffect(() => {
    isBookOpenRef.current = isBookOpen
  }, [isBookOpen])

  const onChangeItemsRef = useRef(onChangePopupItems)
  useEffect(() => {
    onChangeItemsRef.current = onChangePopupItems
  }, [onChangePopupItems])

  // SketchStep과 동일한 스테이지 통합 Pointer Events + setPointerCapture + touchmove 스크롤 잠금
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined

    const preventTouchMoveScroll = (e) => {
      e.preventDefault()
    }

    const findHitItem = (target, clientX, clientY) => {
      const directEl = target?.closest?.('.popup-item')
      if (directEl && stage.contains(directEl)) {
        const id = directEl.dataset.itemId
        const item = itemsRef.current.find((it) => it.id === id)
        if (item) return { item, el: directEl }
      }

      // 터치 손가락이 스티커 테두리 바로 옆에 닿아도 잡히도록 최상단 레이어부터 12px 여유 히트 테스트
      const layerRank = { front: 3, mid: 2, back: 1 }
      const nodes = Array.from(stage.querySelectorAll('.popup-item'))
      nodes.sort((a, b) => {
        const ra = layerRank[a.dataset.layer] ?? 0
        const rb = layerRank[b.dataset.layer] ?? 0
        return ra - rb
      })
      const pad = 12
      for (let i = nodes.length - 1; i >= 0; i -= 1) {
        const node = nodes[i]
        const rect = node.getBoundingClientRect()
        if (
          clientX >= rect.left - pad &&
          clientX <= rect.right + pad &&
          clientY >= rect.top - pad &&
          clientY <= rect.bottom + pad
        ) {
          const id = node.dataset.itemId
          const item = itemsRef.current.find((it) => it.id === id)
          if (item) return { item, el: node }
        }
      }
      return null
    }

    const onPointerDown = (e) => {
      if (!isBookOpenRef.current) return
      if (e.pointerType === 'mouse' && e.button !== 0) return
      if (e.target?.closest?.('.popup-item__delete')) return

      const hit = findHitItem(e.target, e.clientX, e.clientY)
      if (!hit) {
        setSelectedItemId(null)
        return
      }

      e.preventDefault()
      try {
        stage.setPointerCapture(e.pointerId)
      } catch {
        // 무시
      }

      const { item, el } = hit
      dragRef.current = {
        active: true,
        itemId: item.id,
        pointerId: e.pointerId,
        startClientX: e.clientX,
        startClientY: e.clientY,
        startX: item.x,
        startY: item.y,
        lastX: item.x,
        lastY: item.y,
        el,
      }

      el.classList.add('is-dragging')
      setSelectedItemId(item.id)
      setActiveLayer(item.layer)
    }

    const onPointerMove = (e) => {
      const drag = dragRef.current
      if (!drag.active || drag.pointerId !== e.pointerId) return
      e.preventDefault()

      const rect = stage.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return

      const nextX = clampPct(
        drag.startX + ((e.clientX - drag.startClientX) / rect.width) * 100,
        5,
        95,
      )
      const nextY = clampPct(
        drag.startY + ((e.clientY - drag.startClientY) / rect.height) * 100,
        18,
        99,
      )

      drag.lastX = nextX
      drag.lastY = nextY
      if (drag.el) {
        drag.el.style.left = `${nextX}%`
        drag.el.style.top = `${nextY}%`
      }
    }

    const onPointerEnd = (e) => {
      const drag = dragRef.current
      if (!drag.active || drag.pointerId !== e.pointerId) return

      try {
        if (stage.hasPointerCapture(e.pointerId)) {
          stage.releasePointerCapture(e.pointerId)
        }
      } catch {
        // 무시
      }

      const { itemId, lastX, lastY, el } = drag
      if (el) el.classList.remove('is-dragging')
      dragRef.current = {
        active: false,
        itemId: null,
        pointerId: null,
        startClientX: 0,
        startClientY: 0,
        startX: 0,
        startY: 0,
        lastX: 0,
        lastY: 0,
        el: null,
      }

      onChangeItemsRef.current?.(
        itemsRef.current.map((item) =>
          item.id === itemId ? { ...item, x: lastX, y: lastY } : item,
        ),
      )
    }

    stage.addEventListener('touchmove', preventTouchMoveScroll, {
      passive: false,
    })
    stage.addEventListener('pointerdown', onPointerDown)
    stage.addEventListener('pointermove', onPointerMove)
    stage.addEventListener('pointerup', onPointerEnd)
    stage.addEventListener('pointercancel', onPointerEnd)

    return () => {
      stage.removeEventListener('touchmove', preventTouchMoveScroll)
      stage.removeEventListener('pointerdown', onPointerDown)
      stage.removeEventListener('pointermove', onPointerMove)
      stage.removeEventListener('pointerup', onPointerEnd)
      stage.removeEventListener('pointercancel', onPointerEnd)
    }
  }, [])

  const markImgFailed = (src) => {
    if (!src) return
    setFailedImgs((prev) => (prev[src] ? prev : { ...prev, [src]: true }))
  }

  const computeSpawnPosition = (layerId, count) => {
    const layerMeta = LAYERS.find((l) => l.id === layerId) ?? LAYERS[1]
    const offsets = [0, -18, 18, -30, 30, -10, 10]
    const x = clampPct(50 + offsets[count % offsets.length], 16, 84)
    const y = clampPct(layerMeta.defaultY + ((count % 3) - 1) * 3, 38, 94)
    return { x, y }
  }

  const handleAddSticker = (sticker) => {
    playPop()
    if (!isBookOpen) setIsBookOpen(true)
    const { x, y } = computeSpawnPosition(activeLayer, popupItems.length)
    const newItem = {
      id: `item-${nextPopupItemSeq++}`,
      kind: 'sticker',
      type: sticker.id,
      label: sticker.label,
      img: sticker.img,
      fallbackEmoji: sticker.fallbackEmoji,
      layer: activeLayer,
      x,
      y,
    }
    onChangePopupItems?.([...popupItems, newItem])
    setSelectedItemId(newItem.id)
  }

  const handleAddSketch = () => {
    playPop()
    if (!isBookOpen) setIsBookOpen(true)
    const { x, y } = computeSpawnPosition(activeLayer, popupItems.length)
    const newItem = {
      id: `item-${nextPopupItemSeq++}`,
      kind: 'sketch',
      type: 'sketch',
      label: `${selectedSpecies?.name ?? '생물'} 세밀화`,
      img: readySketchSrc,
      isOutlineFallback: !sketchDataUrl && !cutoutOutlineSrc,
      fallbackEmoji: '🎨',
      layer: activeLayer,
      x,
      y,
    }
    onChangePopupItems?.([...popupItems, newItem])
    setSelectedItemId(newItem.id)
  }

  const handleDeleteItem = (itemId) => {
    playSoftDelete()
    onChangePopupItems?.(popupItems.filter((item) => item.id !== itemId))
    if (selectedItemId === itemId) setSelectedItemId(null)
  }

  const handleSelectLayer = (layerId) => {
    playClick()
    setActiveLayer(layerId)
    setDepthGuide((prev) => ({ layerId, seq: prev.seq + 1 }))
    if (selectedItemId) {
      onChangePopupItems?.(
        popupItems.map((item) =>
          item.id === selectedItemId ? { ...item, layer: layerId } : item,
        ),
      )
    }
  }

  const countByLayer = (layerId) =>
    popupItems.filter((item) => item.layer === layerId).length

  const selectedItem =
    popupItems.find((item) => item.id === selectedItemId) ?? null
  const activeGuideMeta =
    LAYERS.find((l) => l.id === depthGuide.layerId) ?? null

  return (
    <section
      id="step-popup"
      className="popup-scene"
      aria-label="3. 팝업북 단계"
    >
      <div className="popup-topbar">
        <div className="popup-topbar__heading">
          <h2 className="popup-topbar__title">
            {selectedSpecies?.name ?? '생물'} 움직이는 팝업북 꾸미기
          </h2>
          <p className="popup-topbar__guide">
            배경·중경·전경 레이어를 골라 스티커와 내 세밀화를 배치하고, 책을
            접었다 펼쳐 보세요!
          </p>
        </div>

        <div className="popup-topbar__actions">
          <button
            id="btn-toggle-book"
            type="button"
            className={`popup-btn popup-btn--toggle${
              isBookOpen ? '' : ' is-folded'
            }`}
            aria-pressed={!isBookOpen}
            onClick={() => {
              playBookFlip(!isBookOpen)
              setIsBookOpen((prev) => !prev)
              setSelectedItemId(null)
            }}
          >
            {isBookOpen ? '📖 책 접기' : '📖 책 펼치기'}
          </button>

          <button
            id="btn-complete-popup"
            type="button"
            className="popup-btn popup-btn--primary"
            onClick={() => {
              playStepSuccess()
              onNextStep?.()
            }}
          >
            팝업북 완성 →
          </button>
        </div>
      </div>

      {/* 3개 원근 레이어 선택 바 */}
      <div className="layer-bar" role="tablist" aria-label="팝업북 원근 레이어">
        {LAYERS.map((layer) => {
          const isActive = activeLayer === layer.id
          const count = countByLayer(layer.id)
          return (
            <button
              key={layer.id}
              id={`layer-tab-${layer.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`layer-tab${isActive ? ' is-active' : ''}`}
              onClick={() => handleSelectLayer(layer.id)}
            >
              <span className="layer-tab__title">
                {layer.label}
                {count > 0 ? ` (${count})` : ''}
              </span>
              <span className="layer-tab__desc">{layer.desc}</span>
            </button>
          )
        })}
      </div>

      <p className="layer-hint">
        {selectedItem ? (
          <>
            선택한 <strong>{selectedItem.label}</strong>을(를) 위{' '}
            <strong>배경 · 중경 · 전경</strong> 버튼으로 앞뒤·크기를 바로 바꿀 수
            있어요!
          </>
        ) : (
          '배경(뒤·작게) · 중경(가운데) · 전경(앞·크게) — 스티커를 선택한 뒤 버튼을 눌러도 앞뒤 순서가 바뀌어요.'
        )}
      </p>

      {/* CSS 3D 팝업북 무대 */}
      <div className="popup-viewport">
        <div
          ref={stageRef}
          id="popup-book-stage"
          className={`popup-book${isBookOpen ? ' is-open' : ' is-folded'}`}
        >
          {/* 뒷면 서식지 배경 (species.bgImg) */}
          <div className="popup-book__back">
            {bgSrc && !bgError ? (
              <img
                src={bgSrc}
                alt={`${selectedSpecies?.name ?? '생물'} 서식지 팝업북 배경`}
                className="popup-book__bg-img"
                draggable={false}
                onError={() => setFailedBgSrc(bgSrc)}
              />
            ) : (
              <div className="popup-book__bg-fallback">
                <span>{selectedSpecies?.habitat ?? '서식지 배경'}</span>
              </div>
            )}
            <div className="popup-book__spine" aria-hidden="true" />
          </div>

          {isBookOpen && activeGuideMeta && (
            <div
              key={`${activeGuideMeta.id}-${depthGuide.seq}`}
              className="popup-depth-guide"
              style={{ top: `${activeGuideMeta.defaultY}%` }}
              aria-hidden="true"
            >
              <span className="popup-depth-guide__pill">
                {activeGuideMeta.label} ({activeGuideMeta.desc})
              </span>
            </div>
          )}

          {!isBookOpen && (
            <div className="popup-book__folded-cover" aria-live="polite">
              {coverCardSrc && !failedImgs[coverCardSrc] && (
                <img
                  src={coverCardSrc}
                  alt={`${selectedSpecies?.name ?? '멸종 위기 생물'} 도감 표지`}
                  className="popup-book__cover-img"
                  draggable={false}
                  onError={() => markImgFailed(coverCardSrc)}
                />
              )}
              <div className="popup-book__cover-text">
                <span className="popup-book__cover-badge">
                  POP-UP FIELD GUIDE
                </span>
                <strong className="popup-book__cover-title">
                  {selectedSpecies?.name ?? '멸종 위기 생물'} 팝업 도감
                </strong>
                <span className="popup-book__cover-hint">
                  [책 펼치기]를 눌러 입체 도감을 열어 보세요!
                </span>
              </div>
            </div>
          )}

          {/* 배치된 3D 팝업 요소 (배경 / 중경 / 전경) */}
          <div className="popup-items-plane">
            {popupItems.map((item) => {
              const isSelected = isBookOpen && selectedItemId === item.id
              const layerLabel =
                LAYERS.find((l) => l.id === item.layer)?.label ?? '중경'
              const resolvedImg =
                item.kind === 'sketch' && item.isOutlineFallback
                  ? outlineCutouts[item.img] ||
                    outlineCutoutCache.get(item.img) ||
                    item.img
                  : item.img
              const isStillRawOutline =
                item.kind === 'sketch' &&
                item.isOutlineFallback &&
                resolvedImg === item.img
              const useEmoji = !resolvedImg || Boolean(failedImgs[resolvedImg])

              return (
                <div
                  key={item.id}
                  id={item.id}
                  data-item-id={item.id}
                  data-layer={item.layer}
                  className={`popup-item popup-item--${item.layer}${
                    item.kind === 'sketch' ? ' popup-item--sketch' : ''
                  }${isSelected ? ' is-selected' : ''}${
                    isBookOpen ? ' is-open' : ' is-folded'
                  }`}
                  style={{
                    left: `${item.x}%`,
                    top: `${item.y}%`,
                  }}
                >
                  {isBookOpen && (
                    <span className="popup-item__layer-tag">{layerLabel}</span>
                  )}
                  {useEmoji ? (
                    <span className="popup-item__emoji" aria-label={item.label}>
                      {item.fallbackEmoji}
                    </span>
                  ) : (
                    <img
                      src={resolvedImg}
                      alt={item.label}
                      className={`popup-item__img${
                        isStillRawOutline ? ' is-outline-fallback' : ''
                      }`}
                      draggable={false}
                      onError={() => markImgFailed(resolvedImg)}
                    />
                  )}

                  {isBookOpen && (
                    <button
                      type="button"
                      className="popup-item__delete"
                      aria-label={`${item.label} 삭제`}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteItem(item.id)
                      }}
                    >
                      ×
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* 하단 도구함: 내 세밀화 + 스티커 4종 */}
      <div className="popup-toolbox" aria-label="팝업북 꾸미기 도구함">
        <div className="popup-toolbox__header">
          <span className="popup-toolbox__title">
            도구함 — 클릭하면{' '}
            <strong>
              {LAYERS.find((l) => l.id === activeLayer)?.label ?? '중경'}
            </strong>{' '}
            레이어에 추가돼요
          </span>
          <span className="popup-toolbox__tip">
            배치한 스티커를 손가락이나 마우스로 끌어 이동하거나 ×로 삭제할 수
            있어요
          </span>
        </div>

        <div className="popup-toolbox__grid">
          <button
            id="tool-add-sketch"
            type="button"
            className="toolbox-card toolbox-card--sketch"
            onClick={handleAddSketch}
          >
            <span className="toolbox-card__thumb">
              {readySketchSrc ? (
                <img
                  src={readySketchSrc}
                  alt={`${selectedSpecies?.name ?? '생물'} 내 세밀화`}
                  className="toolbox-card__img"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              ) : (
                <span className="toolbox-card__emoji" aria-hidden="true">
                  🎨
                </span>
              )}
            </span>
            <span className="toolbox-card__label">
              {sketchDataUrl ? '내 세밀화 추가' : `${selectedSpecies?.name} 추가`}
            </span>
          </button>

          {STICKER_TOOLS.map((sticker) => {
            const useEmoji = Boolean(failedImgs[sticker.img])
            return (
              <button
                key={sticker.id}
                id={`tool-add-${sticker.id}`}
                type="button"
                className="toolbox-card"
                onClick={() => handleAddSticker(sticker)}
              >
                <span className="toolbox-card__thumb">
                  {useEmoji ? (
                    <span className="toolbox-card__emoji" aria-hidden="true">
                      {sticker.fallbackEmoji}
                    </span>
                  ) : (
                    <img
                      src={sticker.img}
                      alt={sticker.label}
                      className="toolbox-card__img"
                      onError={() => markImgFailed(sticker.img)}
                    />
                  )}
                </span>
                <span className="toolbox-card__label">{sticker.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default PopupBookScene
