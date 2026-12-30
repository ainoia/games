/**
 * 《찰칵! 주니어 포토 매거진》 3~4차시: 4컷 사진 이야기 만들기
 * - 주제 선택 / 직접 입력 + 기자 이름 입력 + 잡지 테마 컬러 4종 (노랑·민트·스카이블루·핑크)
 * - 기-승-전-결 4컷 편집판 (1컷 시작 · 2컷 전개 · 3컷 절정 · 4컷 마무리)
 * - 내 사진첩 사진 드래그 앤 드롭 또는 클릭 배치, 컷 순서 바꾸기(◀/▶) 및 교체
 * - 컷별 스토리 캡션/말풍선 입력 + 꾸미기 스티커 붙이기
 * - [잡지 발행하기] 팡파르 연출 + 완성 미리보기 + 독자 가상 댓글 4개 + 오프스크린 Canvas PNG 저장
 */

import { mountAssetImage, resolveAssetSrc } from './assets.js';
import { getState, saveMagazine, updateState } from './state.js';
import { sound } from './sound.js';

export const TOPIC_PRESETS = Object.freeze([
  { id: 'town', icon: '🌳', title: '우리 동네의 즐거운 하루' },
  { id: 'sports', icon: '🏃', title: '운동회 날의 이야기' },
  { id: 'alley', icon: '🛍️', title: '골목길 탐방' },
  { id: 'vision', icon: '✨', title: '나의 특별한 시선' },
]);

export const CUT_STAGES = Object.freeze([
  { idx: 0, badge: '1컷 · 시작 (기)', short: '1컷: 시작 🌱', hint: '이야기가 시작되는 장면은 어떤 모습인가요?' },
  { idx: 1, badge: '2컷 · 전개 (승)', short: '2컷: 전개 🌿', hint: '무슨 재미있는 일이 펼쳐졌나요?' },
  { idx: 2, badge: '3컷 · 절정 (전)', short: '3컷: 절정 ✨', hint: '가장 멋지고 깜짝 놀란 순간을 써 보세요!' },
  { idx: 3, badge: '4컷 · 마무리 (결)', short: '4컷: 마무리 🚩', hint: '이야기를 마치는 기분과 느낌을 적어 보세요!' },
]);

export const MAGAZINE_THEMES = Object.freeze({
  yellow: {
    id: 'yellow',
    label: '노랑',
    dot: '#f5b727',
    bgOuter: '#ffe89e',
    bgPaper: '#fffdf4',
    accent: '#f5b727',
    accentDark: '#b87d00',
    badgeBg: '#fff3c2',
    badgeText: '#6f4a00',
    captionBg: '#fff9e3',
    border: '#e5b842',
  },
  mint: {
    id: 'mint',
    label: '민트',
    dot: '#2ab394',
    bgOuter: '#b8eee0',
    bgPaper: '#f7fffc',
    accent: '#239e82',
    accentDark: '#126351',
    badgeBg: '#dcf8f0',
    badgeText: '#115848',
    captionBg: '#ecfaf6',
    border: '#66c9b2',
  },
  sky: {
    id: 'sky',
    label: '스카이블루',
    dot: '#3a95e8',
    bgOuter: '#c2e2ff',
    bgPaper: '#f7fbff',
    accent: '#2e82d4',
    accentDark: '#174f8a',
    badgeBg: '#dfeffe',
    badgeText: '#164b80',
    captionBg: '#eef6ff',
    border: '#7ab7f0',
  },
  pink: {
    id: 'pink',
    label: '핑크',
    dot: '#ec6b9e',
    bgOuter: '#ffd0e3',
    bgPaper: '#fff9fc',
    accent: '#df558c',
    accentDark: '#8c2250',
    badgeBg: '#ffe3ef',
    badgeText: '#87204d',
    captionBg: '#fff0f6',
    border: '#f094ba',
  },
});

export const STICKER_OPTIONS = Object.freeze([
  { id: '', label: '없음' },
  { id: 'sticker_click', label: '찰칵!' },
  { id: 'sticker_wow', label: '와아!' },
  { id: 'sticker_best', label: '최고야!' },
  { id: 'sticker_scoop', label: '오늘의 특종!' },
  { id: 'sticker_great', label: '참 잘했어요' },
  { id: 'sticker_camera', label: '카메라' },
  { id: 'sticker_star', label: '별' },
  { id: 'sticker_sun', label: '해' },
  { id: 'sticker_thumb', label: '엄지척' },
  { id: 'sticker_bird', label: '파랑새' },
]);

function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.onload = () => resolve(img.naturalWidth > 0 ? img : null);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawImageCover(ctx, img, x, y, w, h) {
  if (!img || !img.naturalWidth) return;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (imgRatio > boxRatio) {
    sw = img.naturalHeight * boxRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / boxRatio;
    sy = (img.naturalHeight - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 2) {
  const content = (text || '').trim();
  if (!content) return;
  const chars = Array.from(content);
  const lines = [];
  let line = '';

  for (const ch of chars) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line.length > 0) {
      lines.push(line);
      line = ch;
      if (lines.length >= maxLines) break;
    } else {
      line = test;
    }
  }
  if (lines.length < maxLines && line) {
    lines.push(line);
  }
  if (lines.length === maxLines && chars.join('').length > lines.join('').length) {
    lines[maxLines - 1] = `${lines[maxLines - 1].slice(0, -1)}…`;
  }

  const startY = y - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((ln, i) => {
    ctx.fillText(ln, x, startY + i * lineHeight);
  });
}

/**
 * 완성된 4컷 포토 매거진을 1200×1600 고해상도 PNG DataURL로 합성합니다.
 */
export async function renderMagazineToPng({ title, reporterName, themeId, cuts }) {
  const theme = MAGAZINE_THEMES[themeId] || MAGAZINE_THEMES.yellow;
  const W = 1200;
  const H = 1600;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // 1. 바깥 테마 배경 & 도트 패턴
  ctx.fillStyle = theme.bgOuter;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  for (let py = 24; py < H; py += 48) {
    for (let px = 24; px < W; px += 48) {
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 2. 메인 잡지 종이 카드
  const pad = 42;
  drawRoundedRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 34);
  ctx.fillStyle = theme.bgPaper;
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#242b38';
  ctx.stroke();

  // 3. 상단 매거진 제호 (마스트헤드)
  const headerY = 82;
  drawRoundedRect(ctx, 290, headerY, 620, 48, 24);
  ctx.fillStyle = theme.accent;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#242b38';
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px "Jua", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('주니어 포토 매거진 · 4컷 사진 이야기 특집호', W / 2, headerY + 25);

  // 잡지 제목
  ctx.fillStyle = '#242b38';
  ctx.font = 'bold 54px "Jua", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
  drawWrappedText(ctx, title || '나의 4컷 사진 이야기', W / 2, 196, W - 220, 58, 1);

  // 구분 점선
  ctx.save();
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(96, 250);
  ctx.lineTo(W - 96, 250);
  ctx.stroke();
  ctx.restore();

  // 이미지 사전 로드 (4컷 사진 + 스티커 + 명예 기자증 도장)
  const [photoImgs, stickerImgs, badgeImg] = await Promise.all([
    Promise.all(cuts.map((c) => loadImage(c?.dataUrl || ''))),
    Promise.all(cuts.map((c) => loadImage(c?.sticker ? resolveAssetSrc(c.sticker) : ''))),
    loadImage(resolveAssetSrc('badge_press')),
  ]);

  // 4. 2x2 4컷 그리드 그리기
  const gridLeft = 84;
  const gridTop = 278;
  const colGap = 36;
  const rowGap = 34;
  const cellW = (W - gridLeft * 2 - colGap) / 2; // 498
  const photoH = 374; // 4:3 비율
  const captionH = 112;
  const cellH = photoH + 18 + captionH; // 504

  for (let i = 0; i < 4; i += 1) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = gridLeft + col * (cellW + colGap);
    const y = gridTop + row * (cellH + rowGap);
    const cut = cuts[i];
    const stage = CUT_STAGES[i];

    // 사진 프레임 그림자 & 배경
    drawRoundedRect(ctx, x + 5, y + 6, cellW, photoH, 22);
    ctx.fillStyle = 'rgba(36, 43, 56, 0.14)';
    ctx.fill();

    ctx.save();
    drawRoundedRect(ctx, x, y, cellW, photoH, 22);
    ctx.clip();
    ctx.fillStyle = '#e9edf2';
    ctx.fillRect(x, y, cellW, photoH);

    if (photoImgs[i]) {
      drawImageCover(ctx, photoImgs[i], x, y, cellW, photoH);
    } else {
      ctx.fillStyle = '#7b8799';
      ctx.font = 'bold 26px "Jua", "Malgun Gothic", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('사진을 넣어 주세요', x + cellW / 2, y + photoH / 2);
    }
    ctx.restore();

    // 사진 테두리
    drawRoundedRect(ctx, x, y, cellW, photoH, 22);
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#242b38';
    ctx.stroke();

    // 컷 번호 리본 배지 (좌상단)
    drawRoundedRect(ctx, x + 14, y - 14, 198, 40, 14);
    ctx.fillStyle = theme.badgeBg;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#242b38';
    ctx.stroke();

    ctx.fillStyle = theme.badgeText;
    ctx.font = 'bold 21px "Jua", "Malgun Gothic", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(stage.short, x + 14 + 99, y - 14 + 21);

    // 붙인 스티커 (우상단)
    if (stickerImgs[i]) {
      const sImg = stickerImgs[i];
      const maxS = 112;
      const ratio = sImg.naturalWidth / sImg.naturalHeight;
      const sw = ratio >= 1 ? maxS : maxS * ratio;
      const sh = ratio >= 1 ? maxS / ratio : maxS;
      ctx.drawImage(sImg, x + cellW - sw - 10, y + 10, sw, sh);
    }

    // 하단 스토리 캡션/말풍선 카드
    const capY = y + photoH + 16;
    drawRoundedRect(ctx, x, capY, cellW, captionH, 18);
    ctx.fillStyle = theme.captionBg;
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = theme.border;
    ctx.stroke();

    // 말풍선 꼬리 작은 삼각형
    ctx.beginPath();
    ctx.moveTo(x + 42, capY);
    ctx.lineTo(x + 56, capY - 12);
    ctx.lineTo(x + 70, capY);
    ctx.closePath();
    ctx.fillStyle = theme.captionBg;
    ctx.fill();
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 3;
    ctx.stroke();

    // 캡션 텍스트
    const captionText = cut?.caption?.trim() || `${stage.badge} 장면`;
    ctx.fillStyle = '#242b38';
    ctx.font = 'bold 25px "Jua", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawWrappedText(ctx, captionText, x + cellW / 2, capY + captionH / 2 + 2, cellW - 36, 34, 2);
  }

  // 5. 하단 작성자 리본 & 발행일 + 명예 기자증 인장
  const footY = 1368;
  drawRoundedRect(ctx, 180, footY, 720, 72, 22);
  ctx.fillStyle = theme.badgeBg;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#242b38';
  ctx.stroke();

  const today = new Date().toLocaleDateString('ko-KR');
  const rawAuthor = (reporterName || '꼬마 기자').trim();
  const authorLabel = rawAuthor.endsWith('기자') ? rawAuthor : `${rawAuthor} 기자`;
  ctx.fillStyle = '#242b38';
  ctx.font = 'bold 30px "Jua", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`작성자: ${authorLabel}  ·  발행일 ${today}`, 540, footY + 37);

  ctx.fillStyle = '#6b7280';
  ctx.font = '600 20px "Noto Sans KR", "Malgun Gothic", sans-serif';
  ctx.fillText('초등 4학년 2학기 미술 · 10단원 찰칵! 세상 속으로', 540, footY + 106);

  if (badgeImg) {
    ctx.drawImage(badgeImg, W - 246, footY - 38, 168, 168);
  }

  return canvas.toDataURL('image/png');
}

function buildReaderComments(title, reporterName) {
  const safeTitle = title || '4컷 사진 이야기';
  const rawName = (reporterName || '꼬마 기자').trim();
  const authorLabel = rawName.endsWith('기자') ? rawName : `${rawName} 기자`;
  return [
    {
      avatar: '🎩',
      author: '편집장님',
      role: '주니어 포토 매거진',
      text: `${authorLabel}의 《${safeTitle}》 특집호 정말 최고야! 기-승-전-결 흐름이 한눈에 쏙 들어와서 다음 호도 기대돼!`,
      likes: 28,
    },
    {
      avatar: '👧',
      author: '지우 (4학년 독자)',
      role: '열혈 독자',
      text: '3컷 절정 장면이 너무 생생해서 마치 제가 현장에 같이 있는 것 같았어요! 사진 구도도 진짜 멋져요!',
      likes: 19,
    },
    {
      avatar: '👦',
      author: '도윤 (같은 반 친구)',
      role: '4학년 3반',
      text: '와, 말풍선 이야기랑 사진이 찰떡같이 어울려! 나도 우리 동네 사진 찍어서 4컷 잡지 만들어 보고 싶어졌어!',
      likes: 15,
    },
    {
      avatar: '👩‍🏫',
      author: '담임 선생님',
      role: '미술 수업 응원단',
      text: '스스로 주제를 정하고 4장의 사진으로 멋진 이야기를 완성했네요. 친구들과 함께 전시해서 감상해 보아요! 👏',
      likes: 32,
    },
  ];
}

export function triggerPngDownload(dataUrl, title) {
  const safeName = (title || '주니어포토매거진')
    .replace(/[\\/:*?"<>|]/g, '')
    .trim()
    .slice(0, 30);
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `주니어포토매거진_${safeName || '4컷이야기'}.png`;
  document.body.append(a);
  a.click();
  a.remove();
}

/**
 * 3~4차시: 4컷 사진 이야기 만들기 마운트
 * @param {HTMLElement} container
 * @param {{ onNavigate: (screen: string) => void, showToast?: (msg: string) => void }} callbacks
 * @returns {() => void} cleanup
 */
export function mountLesson34(container, { onNavigate, showToast = () => {} }) {
  const initialState = getState();
  const savedMag = initialState.magazine || {};

  const initialCuts = Array.from({ length: 4 }, (_, i) => {
    const c = Array.isArray(savedMag.cuts) ? savedMag.cuts[i] : null;
    if (!c) return { photoId: '', dataUrl: '', caption: '', sticker: '' };
    return {
      photoId: c.photoId || '',
      dataUrl: c.dataUrl || '',
      caption: c.caption || '',
      sticker: c.sticker || '',
    };
  });

  const firstEmpty = initialCuts.findIndex((c) => !c.dataUrl);

  const draft = {
    title: savedMag.title || TOPIC_PRESETS[0].title,
    reporterName: savedMag.reporterName || initialState.reporterName || '꼬마 기자',
    theme: MAGAZINE_THEMES[savedMag.theme] ? savedMag.theme : 'yellow',
    cuts: initialCuts,
    activeCutIdx: firstEmpty >= 0 ? firstEmpty : 0,
    publishModal: null, // { pngDataUrl, comments, title, reporterName }
    isPublishing: false,
  };

  let activeDragCleanup = null;

  function cleanupDrag() {
    if (activeDragCleanup) {
      activeDragCleanup();
      activeDragCleanup = null;
    }
  }

  function syncDraftToState() {
    updateState((st) => {
      st.hasStarted = true;
      st.reporterName = draft.reporterName.trim() || '꼬마 기자';
      st.magazine = {
        ...st.magazine,
        title: draft.title,
        reporterName: draft.reporterName.trim() || '꼬마 기자',
        theme: draft.theme,
        cuts: draft.cuts.map((c) => (c.dataUrl || c.caption || c.sticker ? { ...c } : null)),
      };
    });
  }

  function placePhotoInCut(cutIdx, photo) {
    if (cutIdx < 0 || cutIdx > 3 || !photo) return;
    sound.playClick();
    draft.cuts[cutIdx] = {
      ...draft.cuts[cutIdx],
      photoId: photo.id,
      dataUrl: photo.dataUrl,
    };
    // 다음 비어 있는 컷으로 자동 포커스 이동
    const nextEmpty = draft.cuts.findIndex((c, idx) => idx > cutIdx && !c.dataUrl);
    const anyEmpty = draft.cuts.findIndex((c) => !c.dataUrl);
    if (nextEmpty >= 0) {
      draft.activeCutIdx = nextEmpty;
    } else if (anyEmpty >= 0) {
      draft.activeCutIdx = anyEmpty;
    } else {
      draft.activeCutIdx = cutIdx;
    }
    syncDraftToState();
    render();
    showToast(`${cutIdx + 1}컷에 사진을 배치했어요!`);
  }

  function swapCuts(idxA, idxB) {
    if (idxA === idxB || idxA < 0 || idxA > 3 || idxB < 0 || idxB > 3) return;
    sound.playClick();
    const tmp = draft.cuts[idxA];
    draft.cuts[idxA] = draft.cuts[idxB];
    draft.cuts[idxB] = tmp;
    draft.activeCutIdx = idxB;
    syncDraftToState();
    render();
    showToast(`${idxA + 1}컷과 ${idxB + 1}컷 순서를 바꿨어요!`);
  }

  function clearCut(idx) {
    sound.playClick();
    draft.cuts[idx] = { photoId: '', dataUrl: '', caption: draft.cuts[idx].caption, sticker: '' };
    draft.activeCutIdx = idx;
    syncDraftToState();
    render();
  }

  async function handlePublish() {
    if (draft.isPublishing) return;
    const missingIdx = draft.cuts.findIndex((c) => !c.dataUrl);
    if (missingIdx >= 0) {
      sound.playWrong();
      draft.activeCutIdx = missingIdx;
      render();
      showToast(`${missingIdx + 1}컷에 사진이 비어 있어요! 4컷 사진을 모두 채워 주세요.`);
      return;
    }

    const finalTitle = draft.title.trim() || TOPIC_PRESETS[0].title;
    const finalName = draft.reporterName.trim() || '꼬마 기자';
    draft.title = finalTitle;
    draft.reporterName = finalName;
    draft.isPublishing = true;
    render();

    try {
      const pngDataUrl = await renderMagazineToPng({
        title: finalTitle,
        reporterName: finalName,
        themeId: draft.theme,
        cuts: draft.cuts,
      });

      // localStorage 용량 보호를 위해 아카이브 썸네일은 480x640 경량 JPEG로 저장
      let thumbDataUrl = '';
      try {
        const fullImg = await loadImage(pngDataUrl);
        if (fullImg) {
          const tc = document.createElement('canvas');
          tc.width = 480;
          tc.height = 640;
          tc.getContext('2d').drawImage(fullImg, 0, 0, 480, 640);
          thumbDataUrl = tc.toDataURL('image/jpeg', 0.74);
        }
      } catch {
        thumbDataUrl = '';
      }

      saveMagazine(
        {
          title: finalTitle,
          reporterName: finalName,
          theme: draft.theme,
          cuts: draft.cuts.map((c) => ({ ...c })),
          published: true,
          publishedAt: new Date().toISOString(),
          thumbDataUrl,
        },
        { archiveIfPublished: true }
      );

      draft.isPublishing = false;
      draft.publishModal = {
        pngDataUrl,
        title: finalTitle,
        reporterName: finalName,
        comments: buildReaderComments(finalTitle, finalName),
      };

      sound.playFanfare();
      render();
      showToast('축하해요! 나만의 4컷 포토 매거진이 발행됐어요! 🎉');
    } catch (err) {
      console.error('[lesson34] publish error:', err);
      draft.isPublishing = false;
      render();
      showToast('잡지 이미지를 만드는 중 문제가 생겼어요. 다시 시도해 주세요.');
    }
  }

  /* ---------- 포인터 드래그 앤 드롭 (사진첩 → 컷, 컷 → 컷) ---------- */
  function attachPhotoDrag(el, payload) {
    const onPointerDown = (e) => {
      if (e.button > 0 || draft.publishModal) return;
      const startX = e.clientX;
      const startY = e.clientY;
      let isDragging = false;
      let ghost = null;
      let hoveredIdx = -1;

      const slotEls = Array.from(container.querySelectorAll('.l34-cut-slot'));

      const findHitCut = (cx, cy) => {
        for (const s of slotEls) {
          const r = s.getBoundingClientRect();
          if (cx >= r.left - 8 && cx <= r.right + 8 && cy >= r.top - 8 && cy <= r.bottom + 8) {
            return Number(s.dataset.cutIdx);
          }
        }
        return -1;
      };

      const setHovered = (nextIdx) => {
        if (hoveredIdx === nextIdx) return;
        hoveredIdx = nextIdx;
        slotEls.forEach((s) => {
          s.classList.toggle('is-drop-target', Number(s.dataset.cutIdx) === nextIdx);
        });
      };

      const onMove = (mv) => {
        if (!isDragging && Math.hypot(mv.clientX - startX, mv.clientY - startY) > 10) {
          isDragging = true;
          document.body.style.userSelect = 'none';
          ghost = document.createElement('div');
          ghost.className = 'l34-drag-ghost';
          ghost.innerHTML = `<img src="${payload.dataUrl}" alt="" /><span>컷에 놓아 배치해요</span>`;
          document.body.append(ghost);
        }
        if (isDragging && ghost) {
          ghost.style.transform = `translate3d(${mv.clientX - 66}px, ${mv.clientY - 50}px, 0) rotate(-3deg)`;
          setHovered(findHitCut(mv.clientX, mv.clientY));
        }
      };

      const finish = (up, canceled = false) => {
        document.body.style.userSelect = '';
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onCancel);
        activeDragCleanup = null;
        setHovered(-1);
        if (ghost) {
          ghost.remove();
          ghost = null;
        }
        if (canceled) return;
        if (isDragging) {
          const targetIdx = findHitCut(up.clientX, up.clientY);
          if (targetIdx >= 0) {
            if (payload.kind === 'photo') {
              placePhotoInCut(targetIdx, payload.photo);
            } else if (payload.kind === 'cut' && targetIdx !== payload.fromIdx) {
              swapCuts(payload.fromIdx, targetIdx);
            }
          }
        }
      };

      const onUp = (up) => finish(up, false);
      const onCancel = (c) => finish(c, true);

      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onCancel);

      activeDragCleanup = () => finish({ clientX: 0, clientY: 0 }, true);
    };

    el.addEventListener('pointerdown', onPointerDown);
  }

  /* ---------- 메인 렌더링 ---------- */
  function render() {
    cleanupDrag();
    container.innerHTML = '';

    const state = getState();
    const photos = state.photos || [];
    const theme = MAGAZINE_THEMES[draft.theme] || MAGAZINE_THEMES.yellow;
    const filledCount = draft.cuts.filter((c) => Boolean(c.dataUrl)).length;

    const section = document.createElement('section');
    section.className = 'screen-lesson34';
    section.setAttribute('aria-label', '3~4차시: 4컷 사진 이야기 만들기');

    // 편집실 책상 배경 (bg_desk.png)
    const backdrop = document.createElement('div');
    backdrop.className = 'screen-backdrop l34-backdrop';
    mountAssetImage(backdrop, 'bg_desk', { variant: 'backdrop' });

    const inner = document.createElement('div');
    inner.className = 'l34-inner';

    // 1. 상단 주제·기자 이름·테마 컬러 설정 패널
    const setupCard = document.createElement('div');
    setupCard.className = 'l34-setup-card';
    setupCard.innerHTML = `
      <div class="l34-setup-top">
        <div class="l34-setup-head">
          <span class="l2-pill l2-pill--coral">3~4차시 · 4컷 포토 매거진 편집실</span>
          <span class="l34-progress-chip ${filledCount === 4 ? 'is-done' : ''}">
            배치한 사진 ${filledCount} / 4컷
          </span>
        </div>
        <div class="l34-theme-picker" role="group" aria-label="잡지 테마 컬러 선택">
          <span class="l34-theme-picker__label">🎨 잡지 색깔:</span>
          ${Object.values(MAGAZINE_THEMES)
            .map(
              (t) => `
              <button
                type="button"
                class="l34-theme-btn ${draft.theme === t.id ? 'is-active' : ''}"
                data-theme-id="${t.id}"
                aria-pressed="${draft.theme === t.id}"
              >
                <span class="l34-theme-dot" style="background:${t.dot}"></span>
                <span>${t.label}</span>
              </button>
            `
            )
            .join('')}
        </div>
      </div>

      <div class="l34-topic-presets" role="group" aria-label="추천 주제 선택">
        <span class="l34-topic-label">📌 추천 주제:</span>
        ${TOPIC_PRESETS.map(
          (tp) => `
            <button
              type="button"
              class="l34-topic-chip ${draft.title === tp.title ? 'is-active' : ''}"
              data-topic-title="${tp.title}"
            >
              ${tp.icon} ${tp.title}
            </button>
          `
        ).join('')}
      </div>

      <div class="l34-inputs-row">
        <label class="l34-field l34-field--title">
          <span>📰 잡지 제목 (직접 쓸 수 있어요)</span>
          <input type="text" id="l34-title-input" maxlength="28" value="${draft.title.replace(/"/g, '&quot;')}" placeholder="예: 우리 동네의 즐거운 하루" />
        </label>
        <label class="l34-field l34-field--name">
          <span>✍️ 기자 이름</span>
          <input type="text" id="l34-name-input" maxlength="12" value="${draft.reporterName.replace(/"/g, '&quot;')}" placeholder="예: 김민준" />
        </label>
      </div>
    `;

    // 테마 버튼 이벤트
    setupCard.querySelectorAll('[data-theme-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playClick();
        draft.theme = btn.dataset.themeId;
        syncDraftToState();
        render();
      });
    });

    // 추천 주제 버튼 이벤트
    setupCard.querySelectorAll('[data-topic-title]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playClick();
        draft.title = btn.dataset.topicTitle;
        syncDraftToState();
        render();
      });
    });

    const titleInput = setupCard.querySelector('#l34-title-input');
    const nameInput = setupCard.querySelector('#l34-name-input');
    titleInput.addEventListener('input', (e) => {
      draft.title = e.target.value;
      const liveTitle = inner.querySelector('#l34-board-title');
      if (liveTitle) liveTitle.textContent = draft.title.trim() || '나의 4컷 사진 이야기';
      syncDraftToState();
    });
    nameInput.addEventListener('input', (e) => {
      draft.reporterName = e.target.value;
      const liveName = inner.querySelector('#l34-board-author');
      if (liveName) {
        const raw = draft.reporterName.trim() || '꼬마 기자';
        liveName.textContent = `작성자: ${raw.endsWith('기자') ? raw : `${raw} 기자`}`;
      }
      syncDraftToState();
    });

    // 2. 메인 편집 레이아웃 (좌: 내 사진첩 트레이 + 스티커 팔레트 / 우: 4컷 편집판)
    const workspace = document.createElement('div');
    workspace.className = 'l34-workspace';

    // --- 좌측: 내 사진첩 트레이 ---
    const tray = document.createElement('aside');
    tray.className = 'l34-tray';
    tray.innerHTML = `
      <div class="l34-tray__head">
        <h2 class="l34-tray__title">🖼️ 내 사진첩 (${photos.length}장)</h2>
        <button type="button" id="l34-shoot-more" class="btn btn--teal btn--sm">📷 사진 더 찍으러 가기</button>
      </div>
      <p class="l34-tray__guide">
        지금 선택된 <strong>${draft.activeCutIdx + 1}컷</strong>에 넣을 사진을 누르거나, 사진 카드를 컷 위로 끌어다 놓으세요!
      </p>
      ${
        photos.length < 4
          ? `<div class="l34-shortage-box">
               <strong>📸 사진이 ${4 - photos.length}장 더 있으면 좋아요!</strong>
               <p>2차시 현장 출사에서 멋진 사진을 찍어 오면 이곳에 자동으로 나타나요.</p>
             </div>`
          : ''
      }
      <div class="l34-photo-list" id="l34-photo-list"></div>
    `;

    tray.querySelector('#l34-shoot-more').addEventListener('click', () => {
      sound.playClick();
      syncDraftToState();
      onNavigate('lesson2');
    });

    const photoListEl = tray.querySelector('#l34-photo-list');
    if (photos.length === 0) {
      photoListEl.innerHTML = `
        <div class="l34-empty-tray">
          <p>아직 찍은 사진이 없어요!</p>
          <button type="button" id="l34-empty-go-shoot" class="btn btn--primary btn--sm">📷 2차시 출사 나가기 →</button>
        </div>
      `;
      photoListEl.querySelector('#l34-empty-go-shoot').addEventListener('click', () => {
        sound.playClick();
        onNavigate('lesson2');
      });
    } else {
      photos.forEach((photo, idx) => {
        const usedAt = draft.cuts.findIndex((c) => c.photoId === photo.id);
        const item = document.createElement('button');
        item.type = 'button';
        item.className = `l34-tray-photo${usedAt >= 0 ? ' is-used' : ''}`;
        item.innerHTML = `
          <img src="${photo.dataUrl}" alt="${photo.title || `사진 ${idx + 1}`}" draggable="false" />
          <span class="l34-tray-photo__label">${photo.title || `사진 #${idx + 1}`}</span>
          ${usedAt >= 0 ? `<span class="l34-tray-photo__used">${usedAt + 1}컷 사용 중</span>` : ''}
        `;
        item.addEventListener('click', () => placePhotoInCut(draft.activeCutIdx, photo));
        attachPhotoDrag(item, { kind: 'photo', photo, dataUrl: photo.dataUrl });
        photoListEl.append(item);
      });
    }

    // 스티커 꾸미기 바 (현재 선택된 컷에 붙이기)
    const activeCut = draft.cuts[draft.activeCutIdx];
    const stickerBox = document.createElement('div');
    stickerBox.className = 'l34-sticker-box';
    stickerBox.innerHTML = `
      <div class="l34-sticker-box__head">
        <strong>✨ ${draft.activeCutIdx + 1}컷 꾸미기 스티커</strong>
        <small>마음에 드는 스티커를 골라 컷을 꾸며 보세요!</small>
      </div>
      <div class="l34-sticker-grid">
        ${STICKER_OPTIONS.map((st) => {
          const isSelected = (activeCut.sticker || '') === st.id;
          if (!st.id) {
            return `<button type="button" class="l34-sticker-btn ${isSelected ? 'is-active' : ''}" data-sticker-id="">없음</button>`;
          }
          return `
            <button type="button" class="l34-sticker-btn ${isSelected ? 'is-active' : ''}" data-sticker-id="${st.id}" title="${st.label}">
              <img src="${resolveAssetSrc(st.id)}" alt="${st.label}" />
            </button>
          `;
        }).join('')}
      </div>
    `;

    stickerBox.querySelectorAll('[data-sticker-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playClick();
        draft.cuts[draft.activeCutIdx].sticker = btn.dataset.stickerId;
        syncDraftToState();
        render();
      });
    });

    tray.append(stickerBox);

    // --- 우측: 테마 적용된 4컷 잡지 편집판 ---
    const board = document.createElement('div');
    board.className = 'l34-board';
    board.style.setProperty('--mag-outer', theme.bgOuter);
    board.style.setProperty('--mag-paper', theme.bgPaper);
    board.style.setProperty('--mag-accent', theme.accent);
    board.style.setProperty('--mag-accent-dark', theme.accentDark);
    board.style.setProperty('--mag-badge-bg', theme.badgeBg);
    board.style.setProperty('--mag-badge-text', theme.badgeText);
    board.style.setProperty('--mag-caption-bg', theme.captionBg);
    board.style.setProperty('--mag-border', theme.border);

    board.innerHTML = `
      <div class="l34-board__paper">
        <div class="l34-board__masthead">
          <span class="l34-board__issue">주니어 포토 매거진 · 4컷 사진 이야기 특집호</span>
          <h2 class="l34-board__title" id="l34-board-title">${draft.title.trim() || '나의 4컷 사진 이야기'}</h2>
        </div>
        <div class="l34-cut-grid" id="l34-cut-grid"></div>
        <div class="l34-board__footer">
          <span class="l34-board__author" id="l34-board-author">작성자: ${(() => {
            const raw = draft.reporterName.trim() || '꼬마 기자';
            return raw.endsWith('기자') ? raw : `${raw} 기자`;
          })()}</span>
          <button type="button" id="l34-publish-btn" class="btn btn--primary l34-publish-btn" ${draft.isPublishing ? 'disabled' : ''}>
            ${draft.isPublishing ? '⏳ 잡지 인쇄 중...' : '📰 잡지 발행하기!'}
          </button>
        </div>
      </div>
    `;

    const cutGridEl = board.querySelector('#l34-cut-grid');
    CUT_STAGES.forEach((stage) => {
      const cut = draft.cuts[stage.idx];
      const isActive = draft.activeCutIdx === stage.idx;

      const slot = document.createElement('div');
      slot.className = `l34-cut-slot${isActive ? ' is-active' : ''}${cut.dataUrl ? ' has-photo' : ''}`;
      slot.dataset.cutIdx = String(stage.idx);

      slot.innerHTML = `
        <div class="l34-cut-slot__bar">
          <span class="l34-cut-slot__badge">${stage.short}</span>
          <div class="l34-cut-slot__tools">
            <button type="button" class="l34-mini-btn" data-move-left="${stage.idx}" ${stage.idx === 0 ? 'disabled' : ''} title="앞 컷과 순서 바꾸기" aria-label="앞 컷과 순서 바꾸기">◀</button>
            <button type="button" class="l34-mini-btn" data-move-right="${stage.idx}" ${stage.idx === 3 ? 'disabled' : ''} title="뒤 컷과 순서 바꾸기" aria-label="뒤 컷과 순서 바꾸기">▶</button>
            ${
              cut.dataUrl
                ? `<button type="button" class="l34-mini-btn l34-mini-btn--danger" data-clear-cut="${stage.idx}" title="사진 비우기" aria-label="사진 비우기">✕</button>`
                : ''
            }
          </div>
        </div>
        <div class="l34-cut-frame" data-select-cut="${stage.idx}">
          ${
            cut.dataUrl
              ? `<img class="l34-cut-frame__img" src="${cut.dataUrl}" alt="${stage.badge} 사진" draggable="false" />`
              : `<div class="l34-cut-frame__empty">
                   <span aria-hidden="true">📷</span>
                   <strong>${isActive ? '여기에 사진을 넣어 주세요!' : '눌러서 사진 선택'}</strong>
                 </div>`
          }
          ${
            cut.sticker
              ? `<img class="l34-cut-frame__sticker" src="${resolveAssetSrc(cut.sticker)}" alt="스티커" />`
              : ''
          }
        </div>
        <div class="l34-caption-box">
          <input
            type="text"
            class="l34-caption-input"
            data-caption-idx="${stage.idx}"
            maxlength="48"
            value="${(cut.caption || '').replace(/"/g, '&quot;')}"
            placeholder="${stage.hint}"
            aria-label="${stage.badge} 이야기 캡션"
          />
        </div>
      `;

      const frameEl = slot.querySelector('[data-select-cut]');
      frameEl.addEventListener('click', () => {
        sound.playClick();
        draft.activeCutIdx = stage.idx;
        render();
      });

      if (cut.dataUrl) {
        attachPhotoDrag(frameEl, { kind: 'cut', fromIdx: stage.idx, dataUrl: cut.dataUrl });
      }

      slot.querySelector('[data-move-left]')?.addEventListener('click', (e) => {
        e.stopPropagation();
        swapCuts(stage.idx, stage.idx - 1);
      });
      slot.querySelector('[data-move-right]')?.addEventListener('click', (e) => {
        e.stopPropagation();
        swapCuts(stage.idx, stage.idx + 1);
      });
      slot.querySelector('[data-clear-cut]')?.addEventListener('click', (e) => {
        e.stopPropagation();
        clearCut(stage.idx);
      });

      const capInput = slot.querySelector('[data-caption-idx]');
      capInput.addEventListener('focus', () => {
        if (draft.activeCutIdx !== stage.idx) {
          draft.activeCutIdx = stage.idx;
          container.querySelectorAll('.l34-cut-slot').forEach((el) => {
            el.classList.toggle('is-active', Number(el.dataset.cutIdx) === stage.idx);
          });
        }
      });
      capInput.addEventListener('input', (e) => {
        draft.cuts[stage.idx].caption = e.target.value;
        syncDraftToState();
      });

      cutGridEl.append(slot);
    });

    board.querySelector('#l34-publish-btn').addEventListener('click', handlePublish);

    workspace.append(tray, board);
    inner.append(setupCard, workspace);
    section.append(backdrop, inner);

    // 3. 발행 완료 미리보기 + 독자 가상 댓글 + PNG 이미지 저장 모달
    if (draft.publishModal) {
      const { pngDataUrl, title: pubTitle, comments } = draft.publishModal;
      const overlay = document.createElement('div');
      overlay.className = 'l34-publish-backdrop';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-labelledby', 'l34-pub-heading');

      const modal = document.createElement('div');
      modal.className = 'l34-publish-modal';
      modal.innerHTML = `
        <div class="l34-publish-modal__head">
          <div>
            <span class="l1-stamp-award">🎉 특집호 발행 완료!</span>
            <h2 id="l34-pub-heading" class="l34-publish-modal__title">《주니어 포토 매거진 - 4컷 이야기 특집》</h2>
          </div>
          <button type="button" id="l34-close-pub" class="btn btn--secondary btn--sm">✕ 닫기</button>
        </div>

        <div class="l34-publish-grid">
          <div class="l34-publish-preview">
            <img src="${pngDataUrl}" alt="${pubTitle} 완성 잡지 미리보기" />
          </div>

          <div class="l34-publish-side">
            <div class="l34-publish-actions">
              <button type="button" id="l34-download-png" class="btn btn--primary">
                💾 이미지로 저장하기 (PNG)
              </button>
              <button type="button" id="l34-pub-hub" class="btn btn--teal">
                🏢 편집실로 가기
              </button>
              <button type="button" id="l34-pub-album" class="btn btn--sun btn--sm">
                🖼️ 내 사진첩에서 보기
              </button>
              <button type="button" id="l34-pub-edit" class="btn btn--secondary btn--sm">
                ✏️ 잡지 더 꾸미기
              </button>
            </div>

            <div class="l34-comments-box">
              <h3 class="l34-comments-box__title">💬 독자 반응 댓글 (${comments.length})</h3>
              <ul class="l34-comments-list">
                ${comments
                  .map(
                    (cm) => `
                    <li class="l34-comment-item">
                      <div class="l34-comment-item__top">
                        <span class="l34-comment-item__who">${cm.avatar} <strong>${cm.author}</strong> <small>${cm.role}</small></span>
                        <span class="l34-comment-item__likes">❤️ ${cm.likes}</span>
                      </div>
                      <p class="l34-comment-item__text">${cm.text}</p>
                    </li>
                  `
                  )
                  .join('')}
              </ul>
            </div>
          </div>
        </div>
      `;

      modal.querySelector('#l34-download-png').addEventListener('click', () => {
        sound.playClick();
        triggerPngDownload(pngDataUrl, pubTitle);
        showToast('잡지 이미지를 PNG 파일로 저장했어요! 💾');
      });

      const closeModal = () => {
        sound.playClick();
        draft.publishModal = null;
        render();
      };

      modal.querySelector('#l34-close-pub').addEventListener('click', closeModal);
      modal.querySelector('#l34-pub-edit').addEventListener('click', closeModal);
      modal.querySelector('#l34-pub-hub').addEventListener('click', () => {
        sound.playClick();
        draft.publishModal = null;
        onNavigate('hub');
      });
      modal.querySelector('#l34-pub-album').addEventListener('click', () => {
        sound.playClick();
        draft.publishModal = null;
        onNavigate('album');
      });

      overlay.append(modal);
      section.append(overlay);
      modal.querySelector('#l34-download-png').focus();
    }

    container.append(section);
  }

  render();

  return () => {
    cleanupDrag();
  };
}
