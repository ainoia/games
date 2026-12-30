/**
 * 《찰칵! 주니어 포토 매거진》 메인 진입점 및 화면 라우터 (STEP 1)
 * - 타이틀 화면
 * - 잡지사 편집실 메인 허브 (배경 + 편집장 NPC 말풍선 + 3개 미션 카드 + 내 사진첩)
 * - 차시별 빈 템플릿 뷰 (1차시 / 2차시 / 3~4차시) 및 내 사진첩 뷰
 */

import { mountAssetImage } from './assets.js';
import { mountLesson1 } from './lesson1.js';
import { mountLesson2 } from './lesson2.js';
import { mountLesson34, renderMagazineToPng, triggerPngDownload } from './lesson34.js';
import {
  getState,
  getMissionSummary,
  hasSavedProgress,
  removePhoto,
  resetState,
  subscribeState,
  updateState,
} from './state.js';
import { sound } from './sound.js';

const SCREEN_META = {
  title: { label: '타이틀' },
  hub: { label: '잡지사 편집실' },
  lesson1: {
    label: '1차시: 사진의 역할과 특징',
  },
  lesson2: {
    label: '2차시: 카메라 구조 & 현장 출사',
  },
  lesson3_4: {
    label: '3~4차시: 4컷 사진 이야기 만들기',
  },
  album: { label: '내 사진첩' },
};

const EDITOR_TIPS = [
  '사진은 세상을 알리기도 하고(보도), 물건을 소개하거나(광고), 소중한 순간을 남기고(기록), 마음을 표현해요(예술)!',
  '찍고 싶은 주인공을 화면 가운데나 살짝 옆에 두면 이야기가 더 잘 살아나요.',
  '출사를 나갈 때는 멀리서 전체를 담는 사진과 가까이서 표정을 담는 사진을 함께 찍어 보세요!',
  '사진 4장을 시간 순서대로 이어 붙이면 멋진 4컷 사진 이야기가 완성된답니다.',
];

let currentScreen = 'title';
let editorTipIndex = -1;
let toastTimer = null;
let activeCleanup = null;

// DOM 참조
const topBarEl = document.getElementById('top-bar');
const topBarLeftEl = document.getElementById('top-bar-left');
const topBarCenterEl = document.getElementById('top-bar-center');
const screenRootEl = document.getElementById('screen-root');
const muteBtnEl = document.getElementById('btn-mute');
const modalEl = document.getElementById('app-modal');
const modalTitleEl = document.getElementById('modal-title');
const modalBodyEl = document.getElementById('modal-body');
const modalCancelEl = document.getElementById('modal-cancel');
const modalConfirmEl = document.getElementById('modal-confirm');
const toastEl = document.getElementById('app-toast');

let pendingConfirmAction = null;

/* ---------- 공통 UI 도우미 ---------- */
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2200);
}

function openConfirmModal({ title, body, confirmText = '확인', cancelText = '취소', onConfirm }) {
  modalTitleEl.textContent = title;
  modalBodyEl.textContent = body;
  modalConfirmEl.textContent = confirmText;
  modalCancelEl.textContent = cancelText;
  pendingConfirmAction = onConfirm || null;
  modalEl.hidden = false;
  modalConfirmEl.focus();
}

function closeConfirmModal() {
  modalEl.hidden = true;
  pendingConfirmAction = null;
}

function updateMuteButtonUI(muted) {
  if (!muteBtnEl) return;
  muteBtnEl.classList.toggle('is-muted', muted);
  muteBtnEl.setAttribute('aria-pressed', String(muted));
  muteBtnEl.setAttribute('aria-label', muted ? '소리 켜기' : '음소거하기');
  muteBtnEl.innerHTML = `
    <span class="btn-sound__icon" aria-hidden="true">${muted ? '🔇' : '🔊'}</span>
    <span class="btn-sound__label">${muted ? '음소거' : '소리 켜짐'}</span>
  `;
}

function navigate(nextScreen) {
  currentScreen = nextScreen;
  if (nextScreen === 'hub') {
    editorTipIndex = -1;
  }
  renderCurrentScreen();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function getEditorMessage(state) {
  if (editorTipIndex >= 0) {
    return EDITOR_TIPS[editorTipIndex % EDITOR_TIPS.length];
  }
  const summary = getMissionSummary(state);
  if (summary.completedCount === 0) {
    return '안녕, 꼬마 사진기자! 주니어 포토 매거진 편집실에 온 걸 환영해! 먼저 [1차시: 사진의 역할 찾기]부터 차근차근 시작해 볼까?';
  }
  if (summary.lesson1 && !summary.lesson2) {
    return '사진의 네 가지 역할을 아주 잘 찾았어! 이제 [2차시: 카메라 마스터 & 현장 출사]에서 멋진 사진을 찍어 와 볼까?';
  }
  if (summary.lesson2 && !summary.lesson34) {
    return `와, 지금까지 멋진 사진을 ${state.photos.length}장이나 모았구나! 이제 [3~4차시: 4컷 사진 이야기 발행]으로 나만의 잡지를 만들어 보자!`;
  }
  return '정말 대단해! 모든 미션을 멋지게 해냈어! 내 사진첩에서 작품들을 감상하거나 원하는 차시에 다시 도전해 봐!';
}

/* ---------- 상단 바 렌더링 ---------- */
function renderTopBar() {
  topBarLeftEl.innerHTML = '';
  topBarCenterEl.innerHTML = '';
  topBarEl.classList.toggle('top-bar--title', currentScreen === 'title');

  if (currentScreen === 'title') {
    topBarLeftEl.innerHTML = `
      <span class="brand-pill">
        <span class="brand-pill__badge">미술 10단원</span>
        <span>찰칵! 주니어 포토 매거진</span>
      </span>
    `;
    return;
  }

  if (currentScreen === 'hub') {
    topBarLeftEl.innerHTML = `
      <span class="brand-pill">
        <span class="brand-pill__badge">편집실</span>
        <span>주니어 포토 매거진</span>
      </span>
    `;
    return;
  }

  // 차시 템플릿 뷰 및 내 사진첩: 상단에 '편집실로 돌아가기' 버튼 배치
  const backBtn = document.createElement('button');
  backBtn.type = 'button';
  backBtn.className = 'btn-back';
  backBtn.textContent = '← 편집실로 돌아가기';
  backBtn.addEventListener('click', () => {
    sound.playClick();
    navigate('hub');
  });
  topBarLeftEl.append(backBtn);

  const meta = SCREEN_META[currentScreen];
  if (meta) {
    const titleEl = document.createElement('h1');
    titleEl.className = 'top-bar__title';
    titleEl.textContent = meta.label;
    topBarCenterEl.append(titleEl);
  }
}

/* ---------- 화면 1: 타이틀 화면 ---------- */
function renderTitleScreen(state) {
  const saved = hasSavedProgress(state);
  const summary = getMissionSummary(state);

  const section = document.createElement('section');
  section.className = 'screen-title';
  section.setAttribute('aria-label', '타이틀 화면');

  const backdrop = document.createElement('div');
  backdrop.className = 'screen-backdrop';
  mountAssetImage(backdrop, 'bg_title', { variant: 'backdrop' });

  const card = document.createElement('div');
  card.className = 'title-card';
  card.innerHTML = `
    <div class="title-card__issue">초등 4학년 2학기 미술 · 10단원 찰칵! 세상 속으로</div>
    <h1 class="title-card__heading"><span>찰칵!</span> 주니어 포토 매거진</h1>
    <p class="title-card__subtitle">
      우리 반 꼬마 사진기자가 되어 사진의 역할을 배우고,<br />
      세상의 멋진 순간을 담아 나만의 4컷 잡지를 발행해 보아요!
    </p>
    ${
      saved
        ? `<div class="title-card__save-chip">
             <span>📂 저장된 취재 기록이 있어요</span>
             <span>· 완료 미션 ${summary.completedCount}/${summary.totalCount}</span>
             <span>· 찍은 사진 ${state.photos.length}장</span>
           </div>`
        : ''
    }
    <div class="title-card__actions">
      <button type="button" id="btn-start-game" class="btn ${saved ? 'btn--secondary' : 'btn--primary'}">
        📷 ${saved ? '처음부터 새로 시작' : '게임 시작'}
      </button>
      <button type="button" id="btn-continue-game" class="btn ${saved ? 'btn--primary' : 'btn--secondary'}" ${saved ? '' : 'disabled'}>
        📂 이어하기
      </button>
    </div>
    <p class="title-card__hint">
      ${
        saved
          ? '이어하기를 누르면 편집실로 바로 들어가요.'
          : '처음이라면 [게임 시작]을 눌러 잡지사 편집실로 들어가 보아요!'
      }
    </p>
  `;

  section.append(backdrop, card);
  screenRootEl.append(section);

  const startBtn = card.querySelector('#btn-start-game');
  const continueBtn = card.querySelector('#btn-continue-game');

  startBtn.addEventListener('click', () => {
    sound.playClick();
    if (saved) {
      openConfirmModal({
        title: '처음부터 새로 시작할까요?',
        body: '지금까지 저장된 차시 기록과 촬영한 사진, 잡지 데이터가 모두 초기화돼요.',
        confirmText: '네, 새로 시작할래요',
        cancelText: '아니요, 유지할래요',
        onConfirm: () => {
          sound.playClick();
          resetState();
          updateState({ hasStarted: true });
          showToast('새 취재 수첩을 펼쳤어요!');
          navigate('hub');
        },
      });
      return;
    }
    updateState({ hasStarted: true });
    navigate('hub');
  });

  if (continueBtn) {
    continueBtn.addEventListener('click', () => {
      if (continueBtn.disabled) return;
      sound.playClick();
      navigate('hub');
    });
  }
}

/* ---------- 화면 2: 잡지사 편집실 메인 허브 ---------- */
function renderHubScreen(state) {
  const summary = getMissionSummary(state);

  const section = document.createElement('section');
  section.className = 'screen-hub';
  section.setAttribute('aria-label', '잡지사 편집실 메인 허브');

  const backdrop = document.createElement('div');
  backdrop.className = 'screen-backdrop';
  mountAssetImage(backdrop, 'bg_office', { variant: 'backdrop' });

  const content = document.createElement('div');
  content.className = 'hub-content';

  // 상단 상태 띠 + 내 사진첩 버튼
  const statusStrip = document.createElement('div');
  statusStrip.className = 'hub-status-strip';
  statusStrip.innerHTML = `
    <div class="hub-status-pills">
      <span class="status-pill status-pill--teal">⭐ 완료 미션 ${summary.completedCount} / ${summary.totalCount}</span>
      ${
        state.badges?.juniorPressCard
          ? '<span class="status-pill status-pill--gold">🏅 어린이 기자증 보유</span>'
          : ''
      }
      <span class="status-pill status-pill--coral">📷 찍은 사진 ${state.photos.length}장</span>
      <span class="status-pill">📰 발행 잡지 ${state.publishedMagazines.length}권</span>
    </div>
    <div class="hub-status-actions">
      <button type="button" id="btn-open-album" class="btn btn--sun btn--sm">
        🖼️ 내 사진첩 (${state.photos.length})
      </button>
      <button type="button" id="btn-to-title" class="btn btn--secondary btn--sm">
        🏠 타이틀로
      </button>
    </div>
  `;

  // 편집장 NPC + 말풍선 영역
  const editorPanel = document.createElement('div');
  editorPanel.className = 'editor-panel';

  const portraitWrap = document.createElement('div');
  portraitWrap.className = 'editor-panel__portrait';
  mountAssetImage(portraitWrap, 'npc_editor', { variant: 'character' });

  const speech = document.createElement('div');
  speech.className = 'editor-speech';
  speech.innerHTML = `
    <div class="editor-speech__head">
      <span class="editor-speech__name">🎩 주니어 포토 매거진 편집장</span>
    </div>
    <p class="editor-speech__text" id="editor-speech-text">${getEditorMessage(state)}</p>
    <div class="editor-speech__footer">
      <button type="button" id="btn-editor-tip" class="editor-speech__tip-btn">
        💡 편집장님 사진 꿀팁 듣기
      </button>
    </div>
  `;

  editorPanel.append(portraitWrap, speech);

  // 3개 미션 진입 카드
  const missions = [
    {
      key: 'lesson1',
      cls: 'mission-card--1',
      step: '1차시 · 탐색',
      title: '1차시: 사진의 역할과 특징',
      desc: '보도, 광고, 기록, 예술! 생활 속 사진 8장을 분류하고 OX 퀴즈를 풀어 어린이 기자증을 받아요.',
      tags: ['보도·광고', '기록·예술', 'OX 퀴즈'],
      done: summary.lesson1,
      doneLabel: '어린이 기자증 획득! 🏅',
      btnClass: 'btn--primary',
    },
    {
      key: 'lesson2',
      cls: 'mission-card--2',
      step: '2차시 · 촬영',
      title: '2차시: 카메라 마스터 & 현장 출사',
      desc: '카메라의 초점과 구도를 연습하고 공원·축제·거리로 출사를 떠나 생생한 순간을 찰칵 담아 보아요.',
      tags: ['카메라 연습', '공원·축제·거리', '현장 출사'],
      done: summary.lesson2,
      btnClass: 'btn--teal',
    },
    {
      key: 'lesson3_4',
      cls: 'mission-card--3',
      step: '3~4차시 · 발행',
      title: '3~4차시: 4컷 사진 이야기 발행',
      desc: '직접 찍은 사진 4장을 순서대로 배치하고 말풍선과 제목을 붙여 나만의 포토 매거진을 발행해요!',
      tags: ['4컷 구성', '이야기 쓰기', '잡지 발행'],
      done: summary.lesson34,
      btnClass: 'btn--sun',
    },
  ];

  const missionGrid = document.createElement('div');
  missionGrid.className = 'mission-grid';

  missions.forEach((m) => {
    const card = document.createElement('article');
    card.className = `mission-card ${m.cls}`;
    card.innerHTML = `
      <div class="mission-card__top">
        <span class="mission-card__step">${m.step}</span>
        <span class="mission-card__badge ${m.done ? 'is-done' : ''}">
          ${m.done ? (m.doneLabel || '완료! ⭐') : '도전 대기'}
        </span>
      </div>
      <h2 class="mission-card__title">${m.title}</h2>
      <p class="mission-card__desc">${m.desc}</p>
      <div class="mission-card__tags">
        ${m.tags.map((t) => `<span>#${t}</span>`).join('')}
      </div>
      <button type="button" class="btn ${m.btnClass} mission-card__btn" data-go="${m.key}">
        ${m.done ? '다시 도전하기 →' : '미션 들어가기 →'}
      </button>
    `;
    missionGrid.append(card);
  });

  content.append(statusStrip, editorPanel, missionGrid);
  section.append(backdrop, content);
  screenRootEl.append(section);

  // 이벤트 연결
  statusStrip.querySelector('#btn-open-album').addEventListener('click', () => {
    sound.playClick();
    navigate('album');
  });

  statusStrip.querySelector('#btn-to-title').addEventListener('click', () => {
    sound.playClick();
    navigate('title');
  });

  speech.querySelector('#btn-editor-tip').addEventListener('click', () => {
    sound.playClick();
    editorTipIndex = (editorTipIndex + 1) % EDITOR_TIPS.length;
    const textEl = speech.querySelector('#editor-speech-text');
    if (textEl) {
      textEl.textContent = EDITOR_TIPS[editorTipIndex];
    }
  });

  missionGrid.querySelectorAll('[data-go]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playClick();
      navigate(btn.dataset.go);
    });
  });
}

/* ---------- 화면 3: 차시별 빈 템플릿 뷰 ---------- */
function renderLessonTemplate(screenKey) {
  const meta = SCREEN_META[screenKey];
  const section = document.createElement('section');
  section.className = 'screen-workspace';
  section.setAttribute('aria-label', meta.label);

  const banner = document.createElement('div');
  banner.className = 'template-banner';
  banner.innerHTML = `
    <span class="template-banner__kicker">${meta.kicker}</span>
    <h2 class="template-banner__title">${meta.label}</h2>
    <p class="template-banner__desc">${meta.goal}</p>
    <div class="template-banner__notice">
      <span>🛠️ ${meta.comingSoon}</span>
      <div class="sfx-test-row" id="sfx-test-row"></div>
    </div>
  `;

  const sfxRow = banner.querySelector('#sfx-test-row');
  meta.sfxTests.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `btn btn--sm ${item.cls}`;
    btn.textContent = `🔊 ${item.label}`;
    btn.addEventListener('click', () => {
      if (sound.isMuted()) {
        showToast('현재 음소거 상태예요. 오른쪽 위 소리 버튼을 켜 주세요!');
        return;
      }
      item.fn();
    });
    sfxRow.append(btn);
  });

  section.append(banner);

  // 등록된 이미지 플레이스홀더 미리보기 섹션
  const previewCard = document.createElement('div');
  previewCard.className = 'section-card';
  previewCard.innerHTML = `
    <div class="section-card__head">
      <h3 class="section-card__title">${meta.previewTitle}</h3>
      <p class="section-card__sub">${meta.previewSub}</p>
    </div>
  `;

  if (meta.previewKeys.length > 0) {
    const grid = document.createElement('div');
    grid.className = `preview-grid${screenKey === 'lesson2' ? ' preview-grid--wide' : ''}`;
    meta.previewKeys.forEach((assetKey) => {
      const tile = document.createElement('div');
      tile.className = 'preview-tile';
      mountAssetImage(tile, assetKey, { variant: 'card', compact: true });
      grid.append(tile);
    });
    previewCard.append(grid);
  } else {
    const fourCut = document.createElement('div');
    fourCut.className = 'four-cut-preview';
    ['1컷 · 도입 (이야기 시작)', '2컷 · 전개 (사건이나 장면)', '3컷 · 절정 (가장 멋진 순간)', '4컷 · 마무리 (느낌과 여운)'].forEach(
      (label) => {
        const slot = document.createElement('div');
        slot.className = 'four-cut-slot';
        slot.innerHTML = `<strong>${label}</strong><span>사진첩에서 고른 사진이 들어갈 자리예요</span>`;
        fourCut.append(slot);
      }
    );
    previewCard.append(fourCut);
  }

  section.append(previewCard);

  const footer = document.createElement('div');
  footer.className = 'workspace-footer';
  const backBtn = document.createElement('button');
  backBtn.type = 'button';
  backBtn.className = 'btn btn--teal';
  backBtn.textContent = '← 편집실로 돌아가기';
  backBtn.addEventListener('click', () => {
    sound.playClick();
    navigate('hub');
  });
  footer.append(backBtn);
  section.append(footer);

  screenRootEl.append(section);
}

/* ---------- 화면 4: 내 사진첩 뷰 ---------- */
function renderAlbumScreen(state) {
  const section = document.createElement('section');
  section.className = 'screen-workspace';
  section.setAttribute('aria-label', '내 사진첩');

  const photosCard = document.createElement('div');
  photosCard.className = 'section-card';
  photosCard.innerHTML = `
    <div class="section-card__head">
      <h2 class="section-card__title">🖼️ 내가 찍은 사진 (${state.photos.length}장)</h2>
      <p class="section-card__sub">2차시 현장 출사에서 찍은 사진들이 자동으로 차곡차곡 저장돼요.</p>
    </div>
  `;

  if (state.photos.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'album-empty';
    empty.innerHTML = `
      <div class="album-empty__icon" aria-hidden="true">📷</div>
      <h3 class="album-empty__title">아직 찍은 사진이 없어요!</h3>
      <p class="album-empty__desc">
        [2차시: 카메라 마스터 &amp; 현장 출사]에서 공원·축제·거리의 멋진 순간을 촬영하면 이곳 사진첩에 모인답니다.
      </p>
      <button type="button" id="btn-go-lesson2" class="btn btn--teal btn--sm">
        2차시 출사 화면 살펴보기 →
      </button>
    `;
    empty.querySelector('#btn-go-lesson2').addEventListener('click', () => {
      sound.playClick();
      navigate('lesson2');
    });
    photosCard.append(empty);
  } else {
    const grid = document.createElement('div');
    grid.className = 'album-grid';
    state.photos.forEach((photo) => {
      const card = document.createElement('article');
      card.className = 'album-card';
      const dateStr = photo.takenAt ? new Date(photo.takenAt).toLocaleDateString('ko-KR') : '';
      card.innerHTML = `
        <img class="album-card__img" src="${photo.dataUrl}" alt="${photo.title || '촬영 사진'}" />
        <div class="album-card__body">
          <div>
            <p class="album-card__title">${photo.title || '내가 찍은 사진'}</p>
            ${photo.memo ? `<p class="album-card__memo">${photo.memo}</p>` : ''}
            <p class="album-card__date">${dateStr}</p>
          </div>
          <button type="button" class="btn btn--secondary btn--sm" data-delete-id="${photo.id}">삭제</button>
        </div>
      `;
      card.querySelector('[data-delete-id]').addEventListener('click', () => {
        sound.playClick();
        removePhoto(photo.id);
        showToast('사진을 사진첩에서 정리했어요.');
      });
      grid.append(card);
    });
    photosCard.append(grid);
  }

  const magazineCard = document.createElement('div');
  magazineCard.className = 'section-card';
  magazineCard.innerHTML = `
    <div class="section-card__head">
      <h2 class="section-card__title">📰 발행한 포토 매거진 (${state.publishedMagazines.length}권)</h2>
      <p class="section-card__sub">3~4차시에서 완성한 나만의 4컷 잡지가 보관되는 공간이에요.</p>
    </div>
  `;

  if (state.publishedMagazines.length === 0) {
    const emptyMag = document.createElement('p');
    emptyMag.className = 'section-card__sub';
    emptyMag.textContent =
      '아직 발행한 잡지가 없어요. 멋진 사진 4장을 모아 첫 번째 잡지를 만들어 보아요!';
    magazineCard.append(emptyMag);
  } else {
    const magGrid = document.createElement('div');
    magGrid.className = 'album-mag-grid';
    state.publishedMagazines.forEach((mag) => {
      const mCard = document.createElement('article');
      mCard.className = 'album-mag-card';
      const pubDate = mag.publishedAt
        ? new Date(mag.publishedAt).toLocaleDateString('ko-KR')
        : '';
      mCard.innerHTML = `
        ${
          mag.thumbDataUrl
            ? `<img class="album-mag-card__img" src="${mag.thumbDataUrl}" alt="${mag.title || '발행 잡지'}" />`
            : ''
        }
        <div class="album-mag-card__body">
          <p class="album-card__title">${mag.title || '나의 4컷 사진 이야기'}</p>
          <p class="album-card__date">${mag.reporterName || '꼬마 기자'} 기자 · ${pubDate}</p>
          <button type="button" class="btn btn--teal btn--sm album-mag-card__dl">💾 PNG 저장</button>
        </div>
      `;
      mCard.querySelector('.album-mag-card__dl').addEventListener('click', async () => {
        sound.playClick();
        showToast('고화질 PNG 잡지를 준비하고 있어요...');
        const fullPng = await renderMagazineToPng({
          title: mag.title,
          reporterName: mag.reporterName,
          themeId: mag.theme,
          cuts: Array.isArray(mag.cuts) ? mag.cuts : [],
        });
        triggerPngDownload(fullPng, mag.title);
        showToast('잡지 이미지를 저장했어요! 💾');
      });
      magGrid.append(mCard);
    });
    magazineCard.append(magGrid);
  }

  const footer = document.createElement('div');
  footer.className = 'workspace-footer';
  const backBtn = document.createElement('button');
  backBtn.type = 'button';
  backBtn.className = 'btn btn--teal';
  backBtn.textContent = '← 편집실로 돌아가기';
  backBtn.addEventListener('click', () => {
    sound.playClick();
    navigate('hub');
  });
  footer.append(backBtn);

  section.append(photosCard, magazineCard, footer);
  screenRootEl.append(section);
}

/* ---------- 전체 화면 렌더러 ---------- */
function renderCurrentScreen() {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }

  const state = getState();
  renderTopBar();
  screenRootEl.innerHTML = '';

  switch (currentScreen) {
    case 'title':
      renderTitleScreen(state);
      break;
    case 'hub':
      renderHubScreen(state);
      break;
    case 'lesson1':
      activeCleanup = mountLesson1(screenRootEl, {
        onNavigate: navigate,
        showToast,
      });
      break;
    case 'lesson2':
      activeCleanup = mountLesson2(screenRootEl, {
        onNavigate: navigate,
        showToast,
      });
      break;
    case 'lesson3_4':
      activeCleanup = mountLesson34(screenRootEl, {
        onNavigate: navigate,
        showToast,
      });
      break;
    case 'album':
      renderAlbumScreen(state);
      break;
    default:
      renderTitleScreen(state);
      break;
  }
}

/* ---------- 초기화 ---------- */
function init() {
  updateMuteButtonUI(sound.isMuted());

  sound.subscribeMute((muted) => {
    updateMuteButtonUI(muted);
  });

  muteBtnEl.addEventListener('click', () => {
    const nextMuted = sound.toggleMute();
    showToast(nextMuted ? '소리를 껐어요.' : '소리를 켰어요!');
  });

  modalCancelEl.addEventListener('click', () => {
    sound.playClick();
    closeConfirmModal();
  });

  modalConfirmEl.addEventListener('click', () => {
    const fn = pendingConfirmAction;
    closeConfirmModal();
    if (fn) fn();
  });

  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) {
      sound.playClick();
      closeConfirmModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalEl.hidden) {
      closeConfirmModal();
    }
  });

  // 비대화형 허브·타이틀·사진첩 화면에서만 상태 변경 시 자동 리렌더
  subscribeState(() => {
    if (currentScreen === 'title' || currentScreen === 'hub' || currentScreen === 'album') {
      renderCurrentScreen();
    }
  });

  renderCurrentScreen();
}

init();
