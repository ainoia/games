// 저작권 걱정 없는 Web Audio API 기반 학습 효과음 유틸리티
// 배움 놀이터 공통 배경음악(BaeumMusic)의 음소거 상태와 자연스럽게 연동됩니다.

let audioCtx = null

function isMuted() {
  if (typeof window === 'undefined') return true
  try {
    if (window.BaeumMusic && typeof window.BaeumMusic.muted === 'function') {
      return Boolean(window.BaeumMusic.muted())
    }
    if (localStorage.getItem('baeumMusicOff') === '1') return true
  } catch {
    // 무시
  }
  return false
}

function getContext() {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  if (!audioCtx) {
    try {
      audioCtx = new Ctx()
    } catch {
      return null
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

function playTone({
  freq = 523.25,
  endFreq = null,
  duration = 0.12,
  delay = 0,
  volume = 0.08,
  type = 'sine',
}) {
  if (isMuted()) return
  const ctx = getContext()
  if (!ctx) return

  const start = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(freq, start)
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(20, endFreq),
      start + duration,
    )
  }

  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.014)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(start)
  osc.stop(start + duration + 0.02)
}

export function playClick() {
  playTone({ freq: 520, endFreq: 660, duration: 0.075, volume: 0.06, type: 'triangle' })
}

export function playPop() {
  playTone({ freq: 380, endFreq: 620, duration: 0.09, volume: 0.07, type: 'sine' })
}

export function playSoftDelete() {
  playTone({ freq: 420, endFreq: 240, duration: 0.1, volume: 0.06, type: 'triangle' })
}

export function playClueFound() {
  playTone({ freq: 523.25, duration: 0.12, delay: 0, volume: 0.08, type: 'triangle' })
  playTone({ freq: 659.25, duration: 0.14, delay: 0.09, volume: 0.08, type: 'triangle' })
  playTone({ freq: 783.99, duration: 0.2, delay: 0.18, volume: 0.085, type: 'sine' })
}

export function playStepSuccess() {
  playTone({ freq: 587.33, duration: 0.11, delay: 0, volume: 0.075, type: 'triangle' })
  playTone({ freq: 783.99, duration: 0.13, delay: 0.09, volume: 0.08, type: 'triangle' })
  playTone({ freq: 1046.5, duration: 0.22, delay: 0.18, volume: 0.08, type: 'sine' })
}

export function playBookFlip(isOpening = true) {
  playTone({
    freq: isOpening ? 330 : 480,
    endFreq: isOpening ? 560 : 300,
    duration: 0.16,
    volume: 0.065,
    type: 'sine',
  })
}

export function playHeartSign() {
  playTone({ freq: 659.25, duration: 0.11, delay: 0, volume: 0.075, type: 'sine' })
  playTone({ freq: 880, duration: 0.18, delay: 0.08, volume: 0.08, type: 'triangle' })
}

export function playCelebration() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5]
  notes.forEach((freq, idx) => {
    playTone({
      freq,
      duration: idx === notes.length - 1 ? 0.42 : 0.14,
      delay: idx * 0.09,
      volume: 0.085,
      type: idx % 2 === 0 ? 'triangle' : 'sine',
    })
  })
}
