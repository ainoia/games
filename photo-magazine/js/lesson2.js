/**
 * 《찰칵! 주니어 포토 매거진》 2차시: 카메라 구조 & 현장 출사 촬영
 * - 파트 A: camera_body.png 위 5개 부위 핫스팟 핀 탐색
 * - 파트 B: 공원/운동회/골목 시장 출사지 선택 + 4:3 뷰파인더 패닝·줌·초점·밝기·삼분할선 조작
 * - 3개 출사 미션 완료 시 클리어 처리 + 오프스크린 Canvas JPEG 캡처로 state.js 사진첩 저장
 */

import { mountAssetImage, resolveAssetSrc } from './assets.js';
import { addPhoto, getState, updateState } from './state.js';
import { sound } from './sound.js';

export const CAMERA_PARTS = Object.freeze([
  {
    id: 'lens',
    num: 1,
    icon: '🔍',
    name: '렌즈',
    shortDesc: '빛을 모아 상을 맺히게 함',
    detail:
      '카메라의 눈 역할을 하는 부분이에요! 바깥의 빛을 모아 카메라 안쪽에 선명한 그림(상)을 맺히게 해 준답니다.',
    tip: '렌즈에 손가락 지문이 묻으면 사진이 뿌옇게 나올 수 있으니 조심해요!',
    tx: 50,
    ty: 60,
    pinX: 11,
    pinY: 82,
    elbowX: 28,
    elbowY: 82,
    ringSize: 54,
  },
  {
    id: 'shutter',
    num: 2,
    icon: '👆',
    name: '셔터 버튼',
    shortDesc: '누르는 순간 사진 촬영',
    detail:
      '손가락으로 꾹 누르는 순간 "찰칵!" 하고 빛이 들어오며 지금 보고 있는 장면이 사진으로 저장돼요.',
    tip: '셔터를 누를 때는 카메라가 흔들리지 않도록 양손으로 단단히 잡고 눌러요!',
    tx: 33,
    ty: 38,
    pinX: 11,
    pinY: 20,
    elbowX: 24,
    elbowY: 20,
    ringSize: 34,
  },
  {
    id: 'viewfinder',
    num: 3,
    icon: '🖼️',
    name: '뷰파인더와 화면',
    shortDesc: '구도를 보고 확인하는 창',
    detail:
      '사진에 어떤 모습이 담길지 미리 들여다보고, 주인공의 위치와 구도를 확인하는 작은 창문이에요.',
    tip: '삼분할 구도선을 켜고 뷰파인더를 보면 훨씬 균형 잡힌 사진을 찍을 수 있어요!',
    tx: 52,
    ty: 27,
    pinX: 52,
    pinY: 9,
    elbowX: 52,
    elbowY: 16,
    ringSize: 38,
  },
  {
    id: 'zoom',
    num: 4,
    icon: '🔭',
    name: '줌 레버',
    shortDesc: '멀리 있는 것을 당겨 찍음',
    detail:
      '멀리 있는 동물이나 친구를 크게 당겨서(클로즈업) 찍거나, 넓게 풍경 전체를 담을 때 조절하는 장치예요.',
    tip: '넓은 풍경은 1배로, 주인공의 표정을 강조하고 싶을 때는 2배 이상으로 당겨 보세요!',
    tx: 66,
    ty: 32,
    pinX: 89,
    pinY: 19,
    elbowX: 76,
    elbowY: 19,
    ringSize: 34,
  },
  {
    id: 'focus',
    num: 5,
    icon: '🎯',
    name: '초점 조절 장치',
    shortDesc: '피사체를 선명하게 맞춤',
    detail:
      '흐릿하게 보이는 피사체를 또렷하고 선명하게 맞추는 장치예요. 초점이 딱 맞으면 "삐빅!" 소리가 나요.',
    tip: '찍고 싶은 주인공에 초점을 또렷하게 맞추면 사진의 이야기가 훨씬 잘 전달돼요!',
    tx: 61,
    ty: 53,
    pinX: 89,
    pinY: 80,
    elbowX: 76,
    elbowY: 80,
    ringSize: 36,
  },
]);

export const FIELD_SCENES = Object.freeze([
  {
    id: 'scene_park',
    name: '햇살 가득 공원',
    badge: '자연·동물',
    desc: '시원한 분수대, 나무 위 다람쥐, 소풍 가는 친구들과 연못의 오리를 찾아 찍어 보아요!',
    targetFocus: 68,
    initialFocus: 24,
  },
  {
    id: 'scene_festival',
    name: '신나는 학교 운동회',
    badge: '인물·역동',
    desc: '힘차게 달리는 이어달리기, 줄다리기, 귀여운 사자 탈인형과 응원석의 열기를 담아 보아요!',
    targetFocus: 38,
    initialFocus: 80,
  },
  {
    id: 'scene_street',
    name: '활기찬 골목 시장',
    badge: '생활·풍경',
    desc: '알록달록 과일 가게, 고소한 빵집, 꽃집과 장난감 가게가 늘어선 동네 거리를 담아 보아요!',
    targetFocus: 74,
    initialFocus: 28,
  },
]);

export const SHOOT_MISSIONS = Object.freeze([
  {
    id: 'landscape',
    icon: '🌅',
    title: '삼분할선 켜고 넓게 풍경 찍기',
    ruleText: '삼분할선 ON + 줌 1.3x 이하 + 적정 밝기',
    check: ({ gridOn, zoom, exposureOk }) => gridOn && zoom <= 1.35 && exposureOk,
  },
  {
    id: 'closeup',
    icon: '🔎',
    title: '줌 2배 이상으로 클로즈업 찍기',
    ruleText: '줌 2.0x 이상 + 선명한 초점',
    check: ({ zoom, blurPx }) => zoom >= 2.0 && blurPx <= 1.2,
  },
  {
    id: 'sharpFocus',
    icon: '🎯',
    title: '초점을 선명하게 맞춰 찍기',
    ruleText: '초록 초점 가이드 ON + 적정 밝기',
    check: ({ inFocus, exposureOk }) => inFocus && exposureOk,
  },
]);

const SCENE_MAP = Object.fromEntries(FIELD_SCENES.map((s) => [s.id, s]));
const VF_ASPECT = 4 / 3;

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function calcBlur(focus, targetFocus) {
  const diff = Math.abs(focus - targetFocus);
  if (diff <= 5) return 0;
  return Number(Math.min(8.5, (diff - 5) * 0.18).toFixed(2));
}

function getExposureState(brightness) {
  if (brightness < 85) return { ok: false, label: '너무 어두워요', cls: 'is-warn' };
  if (brightness > 115) return { ok: false, label: '너무 밝아요', cls: 'is-warn' };
  return { ok: true, label: '적정 노출 ✨', cls: 'is-ok' };
}

/**
 * 2차시: 카메라 구조 & 현장 출사 촬영 마운트
 * @param {HTMLElement} container
 * @param {{ onNavigate: (screen: string) => void, showToast?: (msg: string) => void }} callbacks
 * @returns {() => void} cleanup
 */
export function mountLesson2(container, { onNavigate, showToast = () => {} }) {
  const initialState = getState();
  const savedParts = new Set(initialState.lesson2Stats?.exploredParts || []);
  if (initialState.lesson2Stats?.cameraPracticeDone) {
    CAMERA_PARTS.forEach((p) => savedParts.add(p.id));
  }

  const session = {
    // 'parts' (파트 A) | 'scenes' (출사지 선택) | 'viewfinder' (파트 B 촬영)
    phase: 'parts',
    selectedPartId: CAMERA_PARTS[0].id,
    exploredParts: savedParts,

    sceneId: FIELD_SCENES[0].id,
    zoom: 1.0,
    panX: 0.5,
    panY: 0.5,
    focus: FIELD_SCENES[0].initialFocus,
    brightness: 100,
    gridOn: false,
    wasInFocus: false,

    missions: {
      landscape: Boolean(initialState.lesson2Stats?.missions?.landscape),
      closeup: Boolean(initialState.lesson2Stats?.missions?.closeup),
      sharpFocus: Boolean(initialState.lesson2Stats?.missions?.sharpFocus),
    },
    showClearModal: false,
    lastShotFeedback: null, // { photo, newlyCleared: string[] }
    shutterBusy: false,
  };

  let activePanCleanup = null;
  let loadedSceneImg = null;
  let sceneNaturalRatio = 16 / 9;

  function cleanupPan() {
    if (activePanCleanup) {
      activePanCleanup();
      activePanCleanup = null;
    }
  }

  function persistLesson2Progress({ markComplete = false } = {}) {
    updateState((draft) => {
      draft.hasStarted = true;
      draft.lesson2Stats = {
        ...draft.lesson2Stats,
        cameraPracticeDone: session.exploredParts.size >= CAMERA_PARTS.length,
        exploredParts: Array.from(session.exploredParts),
        visitedScenes: Array.from(
          new Set([...(draft.lesson2Stats?.visitedScenes || []), session.sceneId])
        ),
        missions: { ...session.missions },
      };
      if (markComplete) {
        draft.progress.lesson2 = true;
      }
    });
  }

  function allMissionsCleared() {
    return SHOOT_MISSIONS.every((m) => session.missions[m.id]);
  }

  function selectScene(sceneId) {
    const meta = SCENE_MAP[sceneId] || FIELD_SCENES[0];
    session.sceneId = meta.id;
    session.zoom = 1.0;
    session.panX = 0.5;
    session.panY = 0.5;
    session.focus = meta.initialFocus;
    session.brightness = 100;
    session.wasInFocus = false;
    session.lastShotFeedback = null;
    session.phase = 'viewfinder';
    persistLesson2Progress();
    render();
  }

  /* ========================================================================
     파트 A: 카메라 구조 탐색
     ======================================================================== */
  function renderPartsPhase(root) {
    const allExplored = session.exploredParts.size >= CAMERA_PARTS.length;
    const selectedPart =
      CAMERA_PARTS.find((p) => p.id === session.selectedPartId) || CAMERA_PARTS[0];

    const header = document.createElement('div');
    header.className = 'l2-header-bar';
    header.innerHTML = `
      <div class="l2-header-bar__info">
        <span class="l2-pill l2-pill--teal">파트 A · 카메라 구조 탐색</span>
        <strong class="l2-header-bar__title">카메라의 5개 부위를 눌러 역할을 알아봐요!</strong>
      </div>
      <div class="l2-part-progress">
        <span>확인한 부위 <strong>${session.exploredParts.size} / ${CAMERA_PARTS.length}</strong></span>
        <div class="l2-dot-row">
          ${CAMERA_PARTS.map(
            (p) =>
              `<span class="l2-dot ${session.exploredParts.has(p.id) ? 'is-done' : ''}" title="${p.name}">${
                session.exploredParts.has(p.id) ? '✓' : p.num
              }</span>`
          ).join('')}
        </div>
      </div>
    `;

    const layout = document.createElement('div');
    layout.className = 'l2-parts-grid';

    // 왼쪽: camera_body.png + 5개 핫스팟 핀
    const diagramCard = document.createElement('div');
    diagramCard.className = 'l2-camera-card';

    const stage = document.createElement('div');
    stage.className = 'l2-camera-stage';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'l2-camera-stage__img';
    mountAssetImage(imgWrap, 'camera_body', { variant: 'card', fit: 'contain' });
    stage.append(imgWrap);

    // 교과서 도해식 지시선 레이어 (SVG)
    const svgNS = 'http://www.w3.org/2000/svg';
    const linesSvg = document.createElementNS(svgNS, 'svg');
    linesSvg.setAttribute('class', 'l2-callout-lines');
    linesSvg.setAttribute('viewBox', '0 0 100 100');
    linesSvg.setAttribute('preserveAspectRatio', 'none');
    linesSvg.setAttribute('aria-hidden', 'true');

    CAMERA_PARTS.forEach((part) => {
      const visited = session.exploredParts.has(part.id);
      const active = session.selectedPartId === part.id;
      const pts = `${part.pinX},${part.pinY} ${part.elbowX},${part.elbowY} ${part.tx},${part.ty}`;

      // 바깥 흰 테두리 선 (가독성 확보)
      const halo = document.createElementNS(svgNS, 'polyline');
      halo.setAttribute('points', pts);
      halo.setAttribute('class', `l2-callout-halo${active ? ' is-active' : ''}`);
      linesSvg.append(halo);

      // 메인 지시선
      const line = document.createElementNS(svgNS, 'polyline');
      line.setAttribute('points', pts);
      line.setAttribute(
        'class',
        `l2-callout-line${visited ? ' is-visited' : ''}${active ? ' is-active' : ''}`
      );
      linesSvg.append(line);
    });
    stage.append(linesSvg);

    CAMERA_PARTS.forEach((part) => {
      const visited = session.exploredParts.has(part.id);
      const active = session.selectedPartId === part.id;

      // 카메라 실제 부위 위: 작은 포인트 점 + 선택 시 속이 빈 투명 강조 링
      const targetBtn = document.createElement('button');
      targetBtn.type = 'button';
      targetBtn.className = `l2-target-dot${visited ? ' is-visited' : ''}${active ? ' is-active' : ''}`;
      targetBtn.style.left = `${part.tx}%`;
      targetBtn.style.top = `${part.ty}%`;
      targetBtn.style.setProperty('--ring-size', `${part.ringSize}px`);
      targetBtn.dataset.targetId = part.id;
      targetBtn.setAttribute('aria-label', `${part.name} 위치`);
      targetBtn.innerHTML = `<span class="l2-target-dot__core"></span><span class="l2-target-dot__ring" aria-hidden="true"></span>`;
      targetBtn.addEventListener('click', () => handleSelectPart(part.id));
      stage.append(targetBtn);

      // 바깥 여백의 원형 번호 핀 (카메라를 전혀 가리지 않음)
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = `l2-hotspot${visited ? ' is-visited' : ''}${active ? ' is-active' : ''}`;
      pin.style.left = `${part.pinX}%`;
      pin.style.top = `${part.pinY}%`;
      pin.dataset.partId = part.id;
      pin.setAttribute('aria-label', `${part.num}번 ${part.name} 설명 보기`);
      pin.innerHTML = `<span class="l2-hotspot__num">${visited ? '✓' : part.num}</span>`;
      pin.addEventListener('click', () => handleSelectPart(part.id));
      stage.append(pin);
    });

    // 모바일/태블릿에서도 쉽게 누를 수 있는 하단 5개 부위 빠른 버튼
    const quickBar = document.createElement('div');
    quickBar.className = 'l2-part-pills';
    CAMERA_PARTS.forEach((part) => {
      const visited = session.exploredParts.has(part.id);
      const active = session.selectedPartId === part.id;
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `l2-part-pill${visited ? ' is-visited' : ''}${active ? ' is-active' : ''}`;
      pill.textContent = `${visited ? '✓' : `${part.num}.`} ${part.name}`;
      pill.addEventListener('click', () => handleSelectPart(part.id));
      quickBar.append(pill);
    });

    diagramCard.append(stage, quickBar);

    // 오른쪽: 선택한 부위 상세 설명 + 출사 나가기 버튼
    const infoCard = document.createElement('div');
    infoCard.className = 'l2-part-info';
    const isCurrentVisited = session.exploredParts.has(selectedPart.id);
    infoCard.innerHTML = `
      <div class="l2-part-info__top">
        <span class="l2-part-info__icon" aria-hidden="true">${selectedPart.icon}</span>
        <div>
          <span class="l2-part-info__badge">${selectedPart.num}번 장치 ${isCurrentVisited ? '· 확인 완료 ✓' : '· 눌러서 확인해요'}</span>
          <h2 class="l2-part-info__name">${selectedPart.name}</h2>
        </div>
      </div>
      <div class="l2-part-info__short">${selectedPart.shortDesc}</div>
      <p class="l2-part-info__detail">${selectedPart.detail}</p>
      <div class="l2-part-info__tip">
        <strong>💡 꼬마 기자 촬영 꿀팁</strong>
        <p>${selectedPart.tip}</p>
      </div>
      <div class="l2-part-info__cta">
        <button type="button" id="l2-go-field" class="btn ${allExplored ? 'btn--primary' : 'btn--secondary'}" ${allExplored ? '' : 'disabled'}>
          📷 현장으로 출사 나가기 →
        </button>
        <p class="l2-part-info__hint">
          ${
            allExplored
              ? '모든 카메라 장치를 익혔어요! 이제 출사지로 떠나 볼까요?'
              : `아직 확인하지 않은 부위가 ${CAMERA_PARTS.length - session.exploredParts.size}개 남았어요. 핀을 모두 눌러 보세요!`
          }
        </p>
      </div>
    `;

    infoCard.querySelector('#l2-go-field').addEventListener('click', () => {
      if (!allExplored) return;
      sound.playClick();
      session.phase = 'scenes';
      render();
    });

    layout.append(diagramCard, infoCard);
    root.append(header, layout);
  }

  function handleSelectPart(partId) {
    const wasAllDone = session.exploredParts.size >= CAMERA_PARTS.length;
    const isNew = !session.exploredParts.has(partId);
    session.selectedPartId = partId;
    session.exploredParts.add(partId);

    const isNowAllDone = session.exploredParts.size >= CAMERA_PARTS.length;
    if (isNowAllDone && !wasAllDone) {
      sound.playCorrect();
      showToast('카메라 5개 부위 탐색 완료! 이제 현장으로 출사 나갈 수 있어요! 🎉');
    } else if (isNew) {
      sound.playFocusBeep();
    } else {
      sound.playClick();
    }

    persistLesson2Progress();
    render();
  }

  /* ========================================================================
     파트 B-1: 출사지 선택 화면
     ======================================================================== */
  function renderScenesPhase(root) {
    const state = getState();
    const clearedCount = SHOOT_MISSIONS.filter((m) => session.missions[m.id]).length;

    const header = document.createElement('div');
    header.className = 'l2-header-bar';
    header.innerHTML = `
      <div class="l2-header-bar__info">
        <span class="l2-pill l2-pill--coral">파트 B · 현장 출사</span>
        <strong class="l2-header-bar__title">어디로 출사를 나가서 사진을 찍어 볼까요?</strong>
      </div>
      <div class="l2-header-actions">
        <button type="button" id="l2-back-parts" class="btn btn--secondary btn--sm">🔍 카메라 구조 다시 보기</button>
        <button type="button" id="l2-scenes-album" class="btn btn--sun btn--sm">🖼️ 내 사진첩 (${state.photos.length})</button>
      </div>
    `;

    header.querySelector('#l2-back-parts').addEventListener('click', () => {
      sound.playClick();
      session.phase = 'parts';
      render();
    });

    header.querySelector('#l2-scenes-album').addEventListener('click', () => {
      sound.playClick();
      onNavigate('album');
    });

    const missionStrip = document.createElement('div');
    missionStrip.className = 'l2-mission-summary';
    missionStrip.innerHTML = `
      <span>🎯 출사 미션 현황 (${clearedCount} / ${SHOOT_MISSIONS.length})</span>
      <div class="l2-mission-chips">
        ${SHOOT_MISSIONS.map(
          (m) =>
            `<span class="l2-mission-chip ${session.missions[m.id] ? 'is-done' : ''}">${
              session.missions[m.id] ? '✅' : '⬜'
            } ${m.title}</span>`
        ).join('')}
      </div>
    `;

    const grid = document.createElement('div');
    grid.className = 'l2-scene-grid';

    FIELD_SCENES.forEach((scene) => {
      const card = document.createElement('article');
      card.className = 'l2-scene-card';

      const thumb = document.createElement('div');
      thumb.className = 'l2-scene-card__thumb';
      mountAssetImage(thumb, scene.id, { variant: 'card', fit: 'cover' });

      const body = document.createElement('div');
      body.className = 'l2-scene-card__body';
      body.innerHTML = `
        <span class="l2-scene-card__badge">${scene.badge}</span>
        <h3 class="l2-scene-card__name">${scene.name}</h3>
        <p class="l2-scene-card__desc">${scene.desc}</p>
        <button type="button" class="btn btn--teal l2-scene-card__btn" data-scene-id="${scene.id}">
          📸 이곳으로 출사 가기 →
        </button>
      `;

      body.querySelector('[data-scene-id]').addEventListener('click', () => {
        sound.playClick();
        selectScene(scene.id);
      });

      card.append(thumb, body);
      grid.append(card);
    });

    root.append(header, missionStrip, grid);
  }

  /* ========================================================================
     파트 B-2: 4:3 뷰파인더 촬영 스튜디오
     ======================================================================== */
  function captureViewfinderPhoto(sceneImgEl) {
    const sceneMeta = SCENE_MAP[session.sceneId];
    const blurPx = calcBlur(session.focus, sceneMeta.targetFocus);
    const exposure = getExposureState(session.brightness);
    const inFocus = blurPx === 0;

    const outW = 640;
    const outH = 480;
    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');

    if (sceneImgEl && sceneImgEl.naturalWidth > 0 && sceneImgEl.naturalHeight > 0) {
      const imgW = sceneImgEl.naturalWidth;
      const imgH = sceneImgEl.naturalHeight;

      let cropH = imgH / session.zoom;
      let cropW = cropH * VF_ASPECT;
      if (cropW > imgW) {
        cropW = imgW;
        cropH = cropW / VF_ASPECT;
      }

      const maxSrcX = Math.max(0, imgW - cropW);
      const maxSrcY = Math.max(0, imgH - cropH);
      const srcX = session.panX * maxSrcX;
      const srcY = session.panY * maxSrcY;

      // 뷰파인더 CSS 블러/밝기 값을 640x480 출력 크기에 비례 반영
      const canvasBlur = Number((blurPx * 0.85).toFixed(2));
      try {
        ctx.filter = `blur(${canvasBlur}px) brightness(${session.brightness / 100})`;
      } catch {
        // filter 미지원 브라우저 안전 폴백
      }

      ctx.fillStyle = '#18202c';
      ctx.fillRect(0, 0, outW, outH);
      ctx.drawImage(sceneImgEl, srcX, srcY, cropW, cropH, 0, 0, outW, outH);
      ctx.filter = 'none';
    } else {
      // 이미지가 로드되지 않은 예외 상황 안전 처리
      ctx.fillStyle = '#d9e0e8';
      ctx.fillRect(0, 0, outW, outH);
      ctx.fillStyle = '#334155';
      ctx.font = 'bold 24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(sceneMeta.name, outW / 2, outH / 2);
    }

    const dataUrl = canvas.toDataURL('image/jpeg', 0.82);

    const memoTags = [
      `줌 ${session.zoom.toFixed(1)}x`,
      inFocus ? '초점 선명' : '초점 흐림',
      exposure.label.replace(' ✨', ''),
    ];
    if (session.gridOn) memoTags.push('삼분할 구도');

    const saveResult = addPhoto({
      dataUrl,
      sceneKey: sceneMeta.id,
      title: `${sceneMeta.name} 출사 사진`,
      memo: memoTags.join(' · '),
    });

    if (!saveResult.ok) {
      showToast(saveResult.error || '사진을 저장하지 못했어요.');
      return null;
    }

    // 3개 미션 판정
    const metrics = {
      gridOn: session.gridOn,
      zoom: session.zoom,
      blurPx,
      inFocus,
      exposureOk: exposure.ok,
    };

    const wasAlreadyAllCleared = allMissionsCleared();
    const newlyCleared = [];

    SHOOT_MISSIONS.forEach((m) => {
      if (!session.missions[m.id] && m.check(metrics)) {
        session.missions[m.id] = true;
        newlyCleared.push(m.title);
      }
    });

    const isNowAllCleared = allMissionsCleared();
    persistLesson2Progress({ markComplete: isNowAllCleared });

    session.lastShotFeedback = {
      photo: saveResult.photo,
      newlyCleared,
      inFocus,
      exposureOk: exposure.ok,
    };

    if (isNowAllCleared && !wasAlreadyAllCleared) {
      session.showClearModal = true;
      setTimeout(() => sound.playFanfare(), 380);
    } else if (newlyCleared.length > 0) {
      setTimeout(() => sound.playCorrect(), 280);
      showToast(`미션 성공! ${newlyCleared[0]} ✅`);
    } else {
      showToast('찰칵! 내 사진첩에 저장됐어요! 📸');
    }

    return saveResult.photo;
  }

  function renderViewfinderPhase(root) {
    const sceneMeta = SCENE_MAP[session.sceneId] || FIELD_SCENES[0];
    const state = getState();
    const clearedCount = SHOOT_MISSIONS.filter((m) => session.missions[m.id]).length;

    // 상단 스튜디오 바 (출사지 전환 + 미션 진행 + 사진첩 이동)
    const topBar = document.createElement('div');
    topBar.className = 'l2-header-bar';
    topBar.innerHTML = `
      <div class="l2-header-bar__info">
        <span class="l2-pill l2-pill--coral">📸 ${sceneMeta.name}</span>
        <span class="l2-mission-count ${allMissionsCleared() ? 'is-done' : ''}">
          ${allMissionsCleared() ? '🎉 미션 클리어! 자유 촬영 모드' : `출사 미션 ${clearedCount} / ${SHOOT_MISSIONS.length}`}
        </span>
      </div>
      <div class="l2-header-actions">
        <button type="button" id="l2-change-scene" class="btn btn--secondary btn--sm">🗺️ 출사지 바꾸기</button>
        <button type="button" id="l2-open-album" class="btn btn--sun btn--sm">🖼️ 사진첩 확인하기 (${state.photos.length})</button>
      </div>
    `;

    topBar.querySelector('#l2-change-scene').addEventListener('click', () => {
      sound.playClick();
      session.phase = 'scenes';
      render();
    });

    topBar.querySelector('#l2-open-album').addEventListener('click', () => {
      sound.playClick();
      onNavigate('album');
    });

    // 미션 체크리스트 띠
    const missionBar = document.createElement('div');
    missionBar.className = 'l2-mission-bar';
    missionBar.innerHTML = SHOOT_MISSIONS.map(
      (m) => `
        <div class="l2-mission-item ${session.missions[m.id] ? 'is-done' : ''}">
          <span class="l2-mission-item__check">${session.missions[m.id] ? '✅' : '⬜'}</span>
          <div class="l2-mission-item__txt">
            <strong>${m.icon} ${m.title}</strong>
            <small>${m.ruleText}</small>
          </div>
        </div>
      `
    ).join('');

    // 메인 스튜디오 2컬럼 (좌: 4:3 뷰파인더, 우/하: 조작 패널)
    const studio = document.createElement('div');
    studio.className = 'l2-studio';

    // --- 뷰파인더 컬럼 ---
    const vfColumn = document.createElement('div');
    vfColumn.className = 'l2-vf-column';

    const vfShell = document.createElement('div');
    vfShell.className = 'l2-vf-shell';

    const vfFrame = document.createElement('div');
    vfFrame.id = 'l2-vf-frame';
    vfFrame.className = 'l2-vf-frame';
    vfFrame.setAttribute('aria-label', `${sceneMeta.name} 4:3 카메라 뷰파인더 — 드래그하여 구도를 이동하세요`);

    const sceneImg = document.createElement('img');
    sceneImg.className = 'l2-vf-img';
    sceneImg.alt = sceneMeta.name;
    sceneImg.draggable = false;
    sceneImg.src = resolveAssetSrc(sceneMeta.id);

    sceneImg.addEventListener('load', () => {
      loadedSceneImg = sceneImg;
      if (sceneImg.naturalWidth > 0 && sceneImg.naturalHeight > 0) {
        sceneNaturalRatio = sceneImg.naturalWidth / sceneImg.naturalHeight;
      }
      applyViewfinderVisuals();
    });
    if (sceneImg.complete && sceneImg.naturalWidth > 0) {
      loadedSceneImg = sceneImg;
      sceneNaturalRatio = sceneImg.naturalWidth / sceneImg.naturalHeight;
    }

    // 삼분할 구도선 오버레이
    const gridOverlay = document.createElement('div');
    gridOverlay.id = 'l2-vf-grid';
    gridOverlay.className = `l2-vf-grid${session.gridOn ? ' is-on' : ''}`;
    gridOverlay.setAttribute('aria-hidden', 'true');
    gridOverlay.innerHTML = `
      <span class="l2-grid-v l2-grid-v--1"></span>
      <span class="l2-grid-v l2-grid-v--2"></span>
      <span class="l2-grid-h l2-grid-h--1"></span>
      <span class="l2-grid-h l2-grid-h--2"></span>
    `;

    // 중앙 초점 가이드 박스 (선명해지면 초록색 활성화)
    const focusReticle = document.createElement('div');
    focusReticle.id = 'l2-focus-reticle';
    focusReticle.className = 'l2-focus-reticle';
    focusReticle.setAttribute('aria-hidden', 'true');
    focusReticle.innerHTML = `
      <span class="l2-reticle-corner l2-reticle-corner--tl"></span>
      <span class="l2-reticle-corner l2-reticle-corner--tr"></span>
      <span class="l2-reticle-corner l2-reticle-corner--bl"></span>
      <span class="l2-reticle-corner l2-reticle-corner--br"></span>
      <span class="l2-reticle-label" id="l2-reticle-label">AF</span>
    `;

    // HUD 상단/하단 상태 오버레이
    const vfHud = document.createElement('div');
    vfHud.className = 'l2-vf-hud';
    vfHud.innerHTML = `
      <span class="l2-hud-chip" id="l2-hud-zoom">🔍 ${session.zoom.toFixed(1)}x</span>
      <span class="l2-hud-chip" id="l2-hud-focus">초점 맞추기</span>
      <span class="l2-hud-chip" id="l2-hud-exp">☀️ 100%</span>
    `;

    const vfDragTip = document.createElement('div');
    vfDragTip.className = 'l2-vf-tip';
    vfDragTip.textContent = '👆 화면을 드래그해서 구도를 움직여 보세요!';

    const vfFlash = document.createElement('div');
    vfFlash.id = 'l2-vf-flash';
    vfFlash.className = 'l2-vf-flash';

    vfFrame.append(sceneImg, gridOverlay, focusReticle, vfHud, vfDragTip, vfFlash);
    vfShell.append(vfFrame);
    vfColumn.append(vfShell);

    // 방금 찍은 사진 미리보기 필름스트립
    const recentStrip = document.createElement('div');
    recentStrip.className = 'l2-filmstrip';
    const recentPhotos = state.photos.slice(0, 4);
    recentStrip.innerHTML = `
      <div class="l2-filmstrip__head">
        <strong>🎞️ 최근 찍은 사진 (${state.photos.length}장)</strong>
        ${
          session.lastShotFeedback
            ? `<span class="l2-filmstrip__note">${
                session.lastShotFeedback.newlyCleared.length > 0
                  ? `✅ 미션 달성: ${session.lastShotFeedback.newlyCleared.join(', ')}`
                  : '방금 찍은 사진이 사진첩에 저장됐어요!'
              }</span>`
            : '<span class="l2-filmstrip__note">셔터를 누르면 이곳과 사진첩에 저장돼요.</span>'
        }
      </div>
      <div class="l2-filmstrip__list">
        ${
          recentPhotos.length === 0
            ? '<span class="l2-filmstrip__empty">아직 찍은 사진이 없어요. 첫 셔터를 눌러 보세요!</span>'
            : recentPhotos
                .map(
                  (p) => `
                  <div class="l2-film-thumb" title="${p.title} (${p.memo || ''})">
                    <img src="${p.dataUrl}" alt="${p.title}" />
                  </div>
                `
                )
                .join('')
        }
      </div>
    `;
    vfColumn.append(recentStrip);

    // --- 우측/하단 조작 패널 ---
    const controls = document.createElement('div');
    controls.className = 'l2-controls';
    controls.innerHTML = `
      <div class="l2-control-group">
        <div class="l2-control-label">
          <label for="l2-zoom-range">🔭 줌 (확대)</label>
          <strong id="l2-zoom-val">${session.zoom.toFixed(1)}x</strong>
        </div>
        <div class="l2-slider-row">
          <button type="button" class="l2-step-btn" id="l2-zoom-minus" aria-label="축소">−</button>
          <input type="range" id="l2-zoom-range" min="1" max="3" step="0.1" value="${session.zoom}" />
          <button type="button" class="l2-step-btn" id="l2-zoom-plus" aria-label="확대">+</button>
        </div>
        <div class="l2-scale-hints"><span>1.0x 넓게</span><span>2.0x 클로즈업</span><span>3.0x 초근접</span></div>
      </div>

      <div class="l2-control-group">
        <div class="l2-control-label">
          <label for="l2-focus-range">🎯 초점 조절</label>
          <strong id="l2-focus-status" class="l2-status-tag">흐림</strong>
        </div>
        <input type="range" id="l2-focus-range" min="0" max="100" step="1" value="${session.focus}" />
        <div class="l2-scale-hints"><span>가까이</span><span>초록 가이드가 뜨면 선명!</span><span>멀리</span></div>
      </div>

      <div class="l2-control-group">
        <div class="l2-control-label">
          <label for="l2-exp-range">☀️ 밝기 (노출)</label>
          <strong id="l2-exp-status" class="l2-status-tag is-ok">적정 노출 ✨</strong>
        </div>
        <input type="range" id="l2-exp-range" min="55" max="145" step="5" value="${session.brightness}" />
        <div class="l2-scale-hints"><span>어둡게</span><span>적정 (85~115%)</span><span>밝게</span></div>
      </div>

      <div class="l2-toggle-row">
        <button type="button" id="l2-grid-toggle" class="btn ${session.gridOn ? 'btn--teal' : 'btn--secondary'} l2-grid-btn" aria-pressed="${session.gridOn}">
          # 삼분할 구도선 ${session.gridOn ? 'ON' : 'OFF'}
        </button>
      </div>

      <button type="button" id="l2-shutter-btn" class="l2-shutter-btn">
        <span class="l2-shutter-btn__ring"></span>
        <span class="l2-shutter-btn__text">📸 찰칵! 촬영하기</span>
      </button>
    `;

    studio.append(vfColumn, controls);
    root.append(topBar, missionBar, studio);

    // DOM 참조 (60fps 직접 업데이트)
    const zoomRange = controls.querySelector('#l2-zoom-range');
    const zoomVal = controls.querySelector('#l2-zoom-val');
    const focusRange = controls.querySelector('#l2-focus-range');
    const focusStatus = controls.querySelector('#l2-focus-status');
    const expRange = controls.querySelector('#l2-exp-range');
    const expStatus = controls.querySelector('#l2-exp-status');
    const gridToggleBtn = controls.querySelector('#l2-grid-toggle');
    const shutterBtn = controls.querySelector('#l2-shutter-btn');
    const hudZoom = vfHud.querySelector('#l2-hud-zoom');
    const hudFocus = vfHud.querySelector('#l2-hud-focus');
    const hudExp = vfHud.querySelector('#l2-hud-exp');
    const reticleLabel = focusReticle.querySelector('#l2-reticle-label');

    function applyViewfinderVisuals() {
      const displayH = session.zoom * 100;
      const displayW = Math.max(100, session.zoom * (sceneNaturalRatio / VF_ASPECT) * 100);
      const maxLeft = Math.max(0, displayW - 100);
      const maxTop = Math.max(0, displayH - 100);

      const blurPx = calcBlur(session.focus, sceneMeta.targetFocus);
      const inFocus = blurPx === 0;
      const exp = getExposureState(session.brightness);

      sceneImg.style.width = `${displayW.toFixed(3)}%`;
      sceneImg.style.height = `${displayH.toFixed(3)}%`;
      sceneImg.style.left = `${-(session.panX * maxLeft).toFixed(3)}%`;
      sceneImg.style.top = `${-(session.panY * maxTop).toFixed(3)}%`;
      sceneImg.style.filter = `blur(${blurPx}px) brightness(${session.brightness / 100})`;

      // 초록 초점 가이드 연동 + 초점 맞았을 때 비프음 1회
      focusReticle.classList.toggle('is-locked', inFocus);
      reticleLabel.textContent = inFocus ? '초점 OK!' : 'AF';

      if (inFocus && !session.wasInFocus) {
        sound.playFocusBeep();
      }
      session.wasInFocus = inFocus;

      // HUD & 라벨 갱신
      zoomVal.textContent = `${session.zoom.toFixed(1)}x`;
      hudZoom.textContent = `🔍 ${session.zoom.toFixed(1)}x`;

      focusStatus.textContent = inFocus ? '초점 선명! ✓' : blurPx <= 2.2 ? '거의 다 맞았어요!' : '흐려요';
      focusStatus.className = `l2-status-tag ${inFocus ? 'is-ok' : 'is-warn'}`;
      hudFocus.textContent = inFocus ? '🟢 초점 선명' : '⚪ 초점 조절';
      hudFocus.classList.toggle('is-ok', inFocus);

      expStatus.textContent = `${exp.label} (${session.brightness}%)`;
      expStatus.className = `l2-status-tag ${exp.cls}`;
      hudExp.textContent = `☀️ ${session.brightness}%`;
      hudExp.classList.toggle('is-ok', exp.ok);
    }

    // 줌 슬라이더 & +/- 버튼
    const setZoom = (val) => {
      session.zoom = Number(clamp(val, 1, 3).toFixed(1));
      zoomRange.value = String(session.zoom);
      applyViewfinderVisuals();
    };

    zoomRange.addEventListener('input', (e) => setZoom(parseFloat(e.target.value)));
    controls.querySelector('#l2-zoom-minus').addEventListener('click', () => {
      sound.playClick();
      setZoom(session.zoom - 0.2);
    });
    controls.querySelector('#l2-zoom-plus').addEventListener('click', () => {
      sound.playClick();
      setZoom(session.zoom + 0.2);
    });

    // 초점 슬라이더
    focusRange.addEventListener('input', (e) => {
      session.focus = Number(e.target.value);
      applyViewfinderVisuals();
    });

    // 밝기 슬라이더
    expRange.addEventListener('input', (e) => {
      session.brightness = Number(e.target.value);
      applyViewfinderVisuals();
    });

    // 삼분할 구도선 토글
    gridToggleBtn.addEventListener('click', () => {
      sound.playClick();
      session.gridOn = !session.gridOn;
      gridOverlay.classList.toggle('is-on', session.gridOn);
      gridToggleBtn.className = `btn ${session.gridOn ? 'btn--teal' : 'btn--secondary'} l2-grid-btn`;
      gridToggleBtn.setAttribute('aria-pressed', String(session.gridOn));
      gridToggleBtn.textContent = `# 삼분할 구도선 ${session.gridOn ? 'ON' : 'OFF'}`;
    });

    // 셔터 버튼
    shutterBtn.addEventListener('click', () => {
      if (session.shutterBusy) return;
      session.shutterBusy = true;
      sound.playShutter();

      vfFlash.classList.remove('is-flashing');
      void vfFlash.offsetWidth;
      vfFlash.classList.add('is-flashing');

      captureViewfinderPhoto(loadedSceneImg || sceneImg);

      setTimeout(() => {
        session.shutterBusy = false;
        render();
      }, 280);
    });

    // 뷰파인더 포인터 드래그/스와이프 패닝
    const onPanDown = (e) => {
      if (e.button > 0) return;
      e.preventDefault();
      window.getSelection?.()?.removeAllRanges?.();
      document.body.style.userSelect = 'none';
      vfFrame.classList.add('is-panning');
      try {
        vfFrame.setPointerCapture(e.pointerId);
      } catch {
        // 무시
      }
      const startX = e.clientX;
      const startY = e.clientY;
      const startPanX = session.panX;
      const startPanY = session.panY;
      const rect = vfFrame.getBoundingClientRect();

      const onPanMove = (mv) => {
        const displayH = session.zoom * 100;
        const displayW = Math.max(100, session.zoom * (sceneNaturalRatio / VF_ASPECT) * 100);
        const overflowPxX = ((displayW - 100) / 100) * rect.width;
        const overflowPxY = ((displayH - 100) / 100) * rect.height;

        if (overflowPxX > 2) {
          session.panX = clamp(startPanX - (mv.clientX - startX) / overflowPxX, 0, 1);
        }
        if (overflowPxY > 2) {
          session.panY = clamp(startPanY - (mv.clientY - startY) / overflowPxY, 0, 1);
        }
        applyViewfinderVisuals();
      };

      const onPanUp = () => {
        document.body.style.userSelect = '';
        vfFrame.classList.remove('is-panning');
        window.removeEventListener('pointermove', onPanMove);
        window.removeEventListener('pointerup', onPanUp);
        window.removeEventListener('pointercancel', onPanUp);
        activePanCleanup = null;
      };

      window.addEventListener('pointermove', onPanMove, { passive: true });
      window.addEventListener('pointerup', onPanUp);
      window.addEventListener('pointercancel', onPanUp);

      activePanCleanup = onPanUp;
    };

    vfFrame.addEventListener('pointerdown', onPanDown);

    // 초기 뷰파인더 계산 적용
    applyViewfinderVisuals();

    // 3개 미션 완료 축하 모달
    if (session.showClearModal) {
      const overlay = document.createElement('div');
      overlay.className = 'l1-feedback-backdrop';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-labelledby', 'l2-clear-title');

      const dialog = document.createElement('div');
      dialog.className = 'l1-feedback-card l2-clear-card';

      const npcWrap = document.createElement('div');
      npcWrap.className = 'l1-feedback-card__npc';
      mountAssetImage(npcWrap, 'npc_editor', { variant: 'character', compact: true });

      const body = document.createElement('div');
      body.className = 'l1-feedback-card__body';
      body.innerHTML = `
        <div class="l1-stamp-award"><span>📷</span><span>2차시 현장 출사 미션 클리어!</span></div>
        <h3 id="l2-clear-title" class="l1-feedback-card__praise">와! 진짜 프로 사진기자처럼 찍었는걸!</h3>
        <div class="l1-feature-box">
          <strong>🌟 달성한 출사 미션 3가지</strong>
          <p>삼분할 풍경 사진, 2배 클로즈업, 선명한 초점 촬영까지 모두 해냈어요! 원한다면 다른 출사지에서도 자유롭게 사진을 더 찍어 모을 수 있어요.</p>
        </div>
        <div class="l2-clear-actions">
          <button type="button" id="l2-keep-shooting" class="btn btn--primary">📸 자유 촬영 계속하기</button>
          <button type="button" id="l2-clear-album" class="btn btn--sun">🖼️ 사진첩 확인하기</button>
          <button type="button" id="l2-clear-hub" class="btn btn--teal btn--sm">🏢 편집실로 가기</button>
          <button type="button" id="l2-clear-next" class="btn btn--secondary btn--sm">📰 3~4차시 살펴보기</button>
        </div>
      `;

      body.querySelector('#l2-keep-shooting').addEventListener('click', () => {
        sound.playClick();
        session.showClearModal = false;
        render();
      });
      body.querySelector('#l2-clear-album').addEventListener('click', () => {
        sound.playClick();
        session.showClearModal = false;
        onNavigate('album');
      });
      body.querySelector('#l2-clear-hub').addEventListener('click', () => {
        sound.playClick();
        session.showClearModal = false;
        onNavigate('hub');
      });
      body.querySelector('#l2-clear-next').addEventListener('click', () => {
        sound.playClick();
        session.showClearModal = false;
        onNavigate('lesson3_4');
      });

      dialog.append(npcWrap, body);
      overlay.append(dialog);
      root.append(overlay);
      body.querySelector('#l2-keep-shooting').focus();
    }
  }

  /* ---------- 메인 렌더 ---------- */
  function render() {
    cleanupPan();
    container.innerHTML = '';

    const section = document.createElement('section');
    section.className = 'screen-lesson2';
    section.setAttribute('aria-label', '2차시: 카메라 구조 & 현장 출사 촬영');

    if (session.phase === 'parts') {
      renderPartsPhase(section);
    } else if (session.phase === 'scenes') {
      renderScenesPhase(section);
    } else {
      renderViewfinderPhase(section);
    }

    container.append(section);
  }

  render();

  return () => {
    cleanupPan();
  };
}
