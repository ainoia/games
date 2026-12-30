/**
 * 《찰칵! 주니어 포토 매거진》 상태 관리 모듈 (localStorage 기반)
 * - 1~4차시 학습 진행도
 * - 촬영한 사진 데이터 (Base64 / DataURL 배열)
 * - 완성한 4컷 잡지 데이터
 * 를 저장, 불러오기, 초기화합니다.
 */

export const STORAGE_KEY = 'junior-photo-magazine-state-v1';
const STATE_VERSION = 1;

/**
 * 초기 게임 상태 생성
 */
export function createInitialState() {
  return {
    version: STATE_VERSION,
    hasStarted: false,
    reporterName: '꼬마 기자',
    progress: {
      lesson1: false, // 1차시: 사진의 역할 찾기
      lesson2: false, // 2차시: 카메라 마스터 & 현장 출사
      lesson3: false, // 3차시: 4컷 사진 구성하기
      lesson4: false, // 4차시: 4컷 잡지 발행하기
    },
    lesson1Stats: {
      bestScore: 0,
      clearedCards: [],
      oxCleared: false,
    },
    badges: {
      juniorPressCard: false,
      juniorPressCardEarnedAt: null,
    },
    lesson2Stats: {
      cameraPracticeDone: false,
      exploredParts: [],
      visitedScenes: [],
      missions: {
        landscape: false,
        closeup: false,
        sharpFocus: false,
      },
    },
    /**
     * 촬영한 사진 목록
     * @type {Array<{
     *   id: string,
     *   dataUrl: string,
     *   sceneKey?: string,
     *   title?: string,
     *   memo?: string,
     *   takenAt: string
     * }>}
     */
    photos: [],
    /**
     * 3~4차시 4컷 포토 매거진 데이터
     */
    magazine: {
      title: '',
      subtitle: '',
      issueNo: 1,
      reporterName: '꼬마 기자',
      theme: 'sunny',
      cuts: [null, null, null, null],
      published: false,
      publishedAt: null,
    },
    /**
     * 발행 완료된 잡지 아카이브
     */
    publishedMagazines: [],
    updatedAt: null,
  };
}

let currentState = createInitialState();
const listeners = new Set();

function clone(data) {
  if (typeof structuredClone === 'function') {
    return structuredClone(data);
  }
  return JSON.parse(JSON.stringify(data));
}

function normalizeState(raw) {
  const base = createInitialState();
  if (!raw || typeof raw !== 'object') return base;

  const progress = raw.progress && typeof raw.progress === 'object' ? raw.progress : {};
  const magazine = raw.magazine && typeof raw.magazine === 'object' ? raw.magazine : {};
  const cuts = Array.isArray(magazine.cuts) ? magazine.cuts.slice(0, 4) : [];
  while (cuts.length < 4) cuts.push(null);

  return {
    ...base,
    version: STATE_VERSION,
    hasStarted: Boolean(raw.hasStarted),
    reporterName: typeof raw.reporterName === 'string' && raw.reporterName.trim()
      ? raw.reporterName.trim()
      : base.reporterName,
    progress: {
      lesson1: Boolean(progress.lesson1),
      lesson2: Boolean(progress.lesson2),
      lesson3: Boolean(progress.lesson3),
      lesson4: Boolean(progress.lesson4),
    },
    lesson1Stats: {
      bestScore: Number(raw.lesson1Stats?.bestScore) || 0,
      clearedCards: Array.isArray(raw.lesson1Stats?.clearedCards)
        ? raw.lesson1Stats.clearedCards
        : [],
      oxCleared: Boolean(raw.lesson1Stats?.oxCleared),
    },
    badges: {
      juniorPressCard: Boolean(raw.badges?.juniorPressCard || progress.lesson1),
      juniorPressCardEarnedAt: raw.badges?.juniorPressCardEarnedAt || null,
    },
    lesson2Stats: {
      cameraPracticeDone: Boolean(raw.lesson2Stats?.cameraPracticeDone),
      exploredParts: Array.isArray(raw.lesson2Stats?.exploredParts)
        ? raw.lesson2Stats.exploredParts
        : [],
      visitedScenes: Array.isArray(raw.lesson2Stats?.visitedScenes)
        ? raw.lesson2Stats.visitedScenes
        : [],
      missions: {
        landscape: Boolean(raw.lesson2Stats?.missions?.landscape),
        closeup: Boolean(raw.lesson2Stats?.missions?.closeup),
        sharpFocus: Boolean(raw.lesson2Stats?.missions?.sharpFocus),
      },
    },
    photos: Array.isArray(raw.photos)
      ? raw.photos.filter((p) => p && typeof p.id === 'string' && typeof p.dataUrl === 'string')
      : [],
    magazine: {
      ...base.magazine,
      title: typeof magazine.title === 'string' ? magazine.title : '',
      subtitle: typeof magazine.subtitle === 'string' ? magazine.subtitle : '',
      issueNo: Number(magazine.issueNo) || 1,
      reporterName: typeof magazine.reporterName === 'string' && magazine.reporterName.trim()
        ? magazine.reporterName.trim()
        : base.magazine.reporterName,
      theme: typeof magazine.theme === 'string' ? magazine.theme : 'sunny',
      cuts,
      published: Boolean(magazine.published),
      publishedAt: magazine.publishedAt || null,
    },
    publishedMagazines: Array.isArray(raw.publishedMagazines) ? raw.publishedMagazines : [],
    updatedAt: raw.updatedAt || null,
  };
}

function notify() {
  const snapshot = getState();
  listeners.forEach((fn) => {
    try {
      fn(snapshot);
    } catch (err) {
      console.error('[state] subscriber error:', err);
    }
  });
}

/**
 * localStorage에서 상태 불러오기
 */
export function loadState() {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) {
      currentState = createInitialState();
      return getState();
    }
    const parsed = JSON.parse(serialized);
    currentState = normalizeState(parsed);
  } catch (err) {
    console.warn('[state] 저장 데이터를 읽지 못해 초기 상태로 시작합니다:', err);
    currentState = createInitialState();
  }
  return getState();
}

function isQuotaError(err) {
  if (!err) return false;
  return (
    err.name === 'QuotaExceededError' ||
    err.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    err.code === 22 ||
    err.code === 1014
  );
}

/**
 * 상태를 localStorage에 저장 (미리보기 sandbox 등 localStorage 차단 환경에서는 메모리 모드로 정상 동작)
 * @param {object} nextState
 * @returns {{ ok: boolean, memoryOnly?: boolean, error?: string }}
 */
export function saveState(nextState = currentState) {
  const prevState = currentState;
  currentState = normalizeState({
    ...nextState,
    updatedAt: new Date().toISOString(),
  });

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentState));
    notify();
    return { ok: true, memoryOnly: false };
  } catch (err) {
    if (isQuotaError(err)) {
      // 실제 저장 공간 초과일 때만 롤백 후 안내
      currentState = prevState;
      notify();
      return {
        ok: false,
        error: '저장 공간이 가득 찼어요. 사진첩에서 오래된 사진을 정리해 주세요.',
      };
    }
    // sandboxed iframe / 시크릿 모드 등의 localStorage 접근 제한: 메모리 상태로 정상 진행
    notify();
    return { ok: true, memoryOnly: true };
  }
}

/**
 * 현재 상태 복사본 반환
 */
export function getState() {
  return clone(currentState);
}

/**
 * 상태 일부 수정 및 자동 저장
 * @param {(draft: ReturnType<typeof createInitialState>) => void | object} updater
 */
export function updateState(updater) {
  const draft = getState();
  const result = typeof updater === 'function' ? updater(draft) : { ...draft, ...updater };
  return saveState(result && typeof result === 'object' ? result : draft);
}

/**
 * 저장 데이터 전체 초기화
 */
export function resetState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.warn('[state] localStorage 초기화 실패:', err);
  }
  currentState = createInitialState();
  notify();
  return getState();
}

/**
 * 이어하기 가능한 저장 기록이 있는지 확인
 */
export function hasSavedProgress(state = currentState) {
  return Boolean(
    state.hasStarted ||
    state.progress.lesson1 ||
    state.progress.lesson2 ||
    state.progress.lesson3 ||
    state.progress.lesson4 ||
    state.photos.length > 0 ||
    state.magazine.published ||
    state.publishedMagazines.length > 0
  );
}

/**
 * 차시 완료 상태 기록 (1, 2, 3, 4)
 * @param {1|2|3|4} lessonNumber
 * @param {boolean} [completed=true]
 */
export function setLessonComplete(lessonNumber, completed = true) {
  const key = `lesson${lessonNumber}`;
  if (!Object.prototype.hasOwnProperty.call(currentState.progress, key)) {
    return { ok: false, error: `알 수 없는 차시 번호: ${lessonNumber}` };
  }
  return updateState((draft) => {
    draft.hasStarted = true;
    draft.progress[key] = Boolean(completed);
  });
}

/**
 * 3개 미션 묶음 기준 완료 개수 계산 ([1차시], [2차시], [3~4차시])
 */
export function getMissionSummary(state = currentState) {
  const m1 = Boolean(state.progress.lesson1);
  const m2 = Boolean(state.progress.lesson2);
  const m34 = Boolean(state.progress.lesson3 && state.progress.lesson4);
  const completedCount = [m1, m2, m34].filter(Boolean).length;
  return {
    lesson1: m1,
    lesson2: m2,
    lesson34: m34,
    completedCount,
    totalCount: 3,
  };
}

/**
 * 촬영한 사진(Base64/DataURL) 추가
 * @param {{ dataUrl: string, sceneKey?: string, title?: string, memo?: string }} photo
 */
export function addPhoto(photo) {
  if (!photo || typeof photo.dataUrl !== 'string') {
    return { ok: false, error: '유효한 사진 데이터가 아닙니다.' };
  }
  const entry = {
    id: photo.id || `photo_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    dataUrl: photo.dataUrl,
    sceneKey: photo.sceneKey || '',
    title: photo.title || '내가 찍은 사진',
    memo: photo.memo || '',
    takenAt: photo.takenAt || new Date().toISOString(),
  };
  const result = updateState((draft) => {
    draft.hasStarted = true;
    draft.photos.unshift(entry);
  });
  return { ...result, photo: entry };
}

/**
 * 사진첩에서 특정 사진 삭제
 * @param {string} photoId
 */
export function removePhoto(photoId) {
  return updateState((draft) => {
    draft.photos = draft.photos.filter((p) => p.id !== photoId);
    draft.magazine.cuts = draft.magazine.cuts.map((cut) =>
      cut && cut.photoId === photoId ? null : cut
    );
  });
}

/**
 * 4컷 잡지 데이터 저장 (발행 시 publishedMagazines에도 보관)
 * @param {Partial<ReturnType<typeof createInitialState>['magazine']>} magazinePatch
 * @param {{ archiveIfPublished?: boolean }} [options]
 */
export function saveMagazine(magazinePatch, options = {}) {
  const { archiveIfPublished = true } = options;
  return updateState((draft) => {
    draft.hasStarted = true;
    draft.magazine = {
      ...draft.magazine,
      ...magazinePatch,
    };
    if (draft.magazine.published) {
      draft.magazine.publishedAt = draft.magazine.publishedAt || new Date().toISOString();
      draft.progress.lesson3 = true;
      draft.progress.lesson4 = true;
      if (archiveIfPublished) {
        draft.publishedMagazines.unshift({
          ...clone(draft.magazine),
          id: `mag_${Date.now()}`,
        });
        if (draft.publishedMagazines.length > 6) {
          draft.publishedMagazines = draft.publishedMagazines.slice(0, 6);
        }
      }
    }
  });
}

/**
 * 상태 변경 구독
 * @param {(state: ReturnType<typeof createInitialState>) => void} listener
 * @returns {() => void} unsubscribe
 */
export function subscribeState(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// 모듈 로드 시 즉시 저장 상태 복원
loadState();
