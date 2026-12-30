/**
 * 《찰칵! 주니어 포토 매거진》 Web Audio API 효과음 모듈
 * - 외부 오디오 파일 없이 Web Audio API 합성으로 가볍고 깔끔하게 효과음을 재생합니다.
 * - 상단 바 음소거 토글과 배움 놀이터 공통 배경음악(music.js) 설정을 함께 연동합니다.
 */

export const MUTE_STORAGE_KEY = 'photo-magazine-mute';

let audioCtx = null;
let muted = readStoredMute();
const muteListeners = new Set();

function readStoredMute() {
  try {
    return localStorage.getItem(MUTE_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function canPlay() {
  return !muted;
}

function playTone(ctx, {
  freq = 440,
  endFreq = null,
  type = 'sine',
  startTime = ctx.currentTime,
  duration = 0.12,
  gain = 0.14,
  attack = 0.008,
}) {
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + duration);
  }

  amp.gain.setValueAtTime(0.0001, startTime);
  amp.gain.linearRampToValueAtTime(gain, startTime + attack);
  amp.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(amp);
  amp.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

function playNoiseBurst(ctx, {
  startTime = ctx.currentTime,
  duration = 0.06,
  gain = 0.18,
  filterType = 'bandpass',
  filterFreq = 1800,
  filterQ = 1.4,
}) {
  const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.45));
  }

  const src = ctx.createBufferSource();
  src.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(filterFreq, startTime);
  filter.Q.setValueAtTime(filterQ, startTime);

  const amp = ctx.createGain();
  amp.gain.setValueAtTime(gain, startTime);
  amp.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  src.connect(filter);
  filter.connect(amp);
  amp.connect(ctx.destination);

  src.start(startTime);
  src.stop(startTime + duration + 0.01);
}

/**
 * 1. 버튼 클릭음 — 경쾌하고 산뜻한 톡 소리
 */
export function playClick() {
  if (!canPlay()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  playTone(ctx, {
    freq: 620,
    endFreq: 920,
    type: 'triangle',
    startTime: now,
    duration: 0.055,
    gain: 0.11,
    attack: 0.004,
  });
}

/**
 * 2. 정답음 — 밝고 기분 좋은 3음 상승 차임
 */
export function playCorrect() {
  if (!canPlay()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
  notes.forEach((freq, idx) => {
    playTone(ctx, {
      freq,
      type: idx === notes.length - 1 ? 'triangle' : 'sine',
      startTime: now + idx * 0.075,
      duration: idx === notes.length - 1 ? 0.28 : 0.14,
      gain: 0.13,
      attack: 0.006,
    });
  });
}

/**
 * 3. 오답음 — 부드럽고 친근한 하강 두 음
 */
export function playWrong() {
  if (!canPlay()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  playTone(ctx, {
    freq: 330,
    endFreq: 290,
    type: 'triangle',
    startTime: now,
    duration: 0.14,
    gain: 0.13,
  });
  playTone(ctx, {
    freq: 260,
    endFreq: 220,
    type: 'triangle',
    startTime: now + 0.13,
    duration: 0.2,
    gain: 0.12,
  });
}

/**
 * 4. 초점 비프음 — 카메라 자동 초점(AF)이 맞았을 때의 '삐빅!' 소리
 */
export function playFocusBeep() {
  if (!canPlay()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  playTone(ctx, {
    freq: 2150,
    type: 'sine',
    startTime: now,
    duration: 0.065,
    gain: 0.085,
    attack: 0.004,
  });
  playTone(ctx, {
    freq: 2150,
    type: 'sine',
    startTime: now + 0.095,
    duration: 0.085,
    gain: 0.09,
    attack: 0.004,
  });
}

/**
 * 5. 카메라 셔터음 — 기계식 '찰-칵!' 2단 셔터막 + 미러 리턴 느낌
 */
export function playShutter() {
  if (!canPlay()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // 1단: 셔터 열림 ('찰')
  playNoiseBurst(ctx, {
    startTime: now,
    duration: 0.045,
    gain: 0.24,
    filterType: 'bandpass',
    filterFreq: 2600,
    filterQ: 1.2,
  });
  playTone(ctx, {
    freq: 420,
    endFreq: 140,
    type: 'square',
    startTime: now,
    duration: 0.032,
    gain: 0.08,
    attack: 0.002,
  });

  // 2단: 셔터 닫힘 ('칵')
  playNoiseBurst(ctx, {
    startTime: now + 0.065,
    duration: 0.06,
    gain: 0.2,
    filterType: 'highpass',
    filterFreq: 1600,
    filterQ: 0.9,
  });
  playTone(ctx, {
    freq: 280,
    endFreq: 95,
    type: 'triangle',
    startTime: now + 0.065,
    duration: 0.045,
    gain: 0.1,
    attack: 0.002,
  });
}

/**
 * 6. 발행 팡파르 효과음 — 잡지 발행 완료를 축하하는 경쾌한 팡파르
 */
export function playFanfare() {
  if (!canPlay()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const melody = [
    { f: 523.25, t: 0.0, d: 0.13, g: 0.13 },   // C5
    { f: 659.25, t: 0.12, d: 0.13, g: 0.13 },  // E5
    { f: 783.99, t: 0.24, d: 0.14, g: 0.14 },  // G5
    { f: 1046.5, t: 0.39, d: 0.45, g: 0.15 },  // C6
  ];
  melody.forEach((n) => {
    playTone(ctx, {
      freq: n.f,
      type: 'triangle',
      startTime: now + n.t,
      duration: n.d,
      gain: n.g,
    });
    // 풍성한 화음 배음 레이어
    playTone(ctx, {
      freq: n.f * 0.5,
      type: 'sine',
      startTime: now + n.t,
      duration: n.d,
      gain: n.g * 0.45,
    });
  });

  // 마무리 반짝임 화음 (E6 + G6)
  playTone(ctx, {
    freq: 1318.5,
    type: 'sine',
    startTime: now + 0.42,
    duration: 0.42,
    gain: 0.08,
  });
  playTone(ctx, {
    freq: 1567.98,
    type: 'sine',
    startTime: now + 0.46,
    duration: 0.42,
    gain: 0.075,
  });
}

export function isMuted() {
  return muted;
}

export function setMuted(nextMuted) {
  muted = Boolean(nextMuted);
  try {
    localStorage.setItem(MUTE_STORAGE_KEY, muted ? '1' : '0');
  } catch {
    // 저장 불가 환경에서도 메모리 상태 유지
  }
  muteListeners.forEach((fn) => {
    try {
      fn(muted);
    } catch (err) {
      console.error('[sound] mute listener error:', err);
    }
  });
  return muted;
}

export function toggleMute() {
  const next = setMuted(!muted);
  if (!next) {
    playClick();
  }
  return next;
}

export function subscribeMute(listener) {
  muteListeners.add(listener);
  return () => muteListeners.delete(listener);
}

export const sound = Object.freeze({
  playClick,
  playCorrect,
  playWrong,
  playShutter,
  playFocusBeep,
  playFanfare,
  isMuted,
  setMuted,
  toggleMute,
  subscribeMute,
});

// 디버깅 및 공통 연동용 전역 참조
if (typeof window !== 'undefined') {
  window.__photoMagSound = sound;
}
