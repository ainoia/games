/**
 * 《찰칵! 주니어 포토 매거진》 1차시: 사진의 역할과 특징
 * - 8라운드 사진 역할 분류 (보도·광고·기록·예술) — 드래그 앤 드롭 + 클릭/터치 동시 지원
 * - 정답: 편집장 NPC 칭찬 + 사진 특징 한 줄 설명 팝업 + 스탬프 획득
 * - 오답: 맞춤 힌트 제공 후 재시도
 * - 8라운드 완료 후 OX 퀴즈 3문제
 * - 완료 시 '어린이 기자증' 배지 획득 및 state.js 저장
 */

import { mountAssetImage } from './assets.js';
import { getState, updateState } from './state.js';
import { sound } from './sound.js';

export const ROLE_BASKETS = Object.freeze([
  {
    id: 'news',
    icon: '📰',
    name: '보도',
    desc: '사건·소식을 알리는 사진',
    stampLabel: '보도 스탬프',
    cls: 'l1-basket--news',
  },
  {
    id: 'ad',
    icon: '🛍️',
    name: '광고',
    desc: '물건·행사를 알리는 사진',
    stampLabel: '광고 스탬프',
    cls: 'l1-basket--ad',
  },
  {
    id: 'record',
    icon: '📖',
    name: '기록',
    desc: '소중한 순간을 남기는 사진',
    stampLabel: '기록 스탬프',
    cls: 'l1-basket--record',
  },
  {
    id: 'art',
    icon: '🎨',
    name: '예술',
    desc: '생각과 느낌을 표현하는 사진',
    stampLabel: '예술 스탬프',
    cls: 'l1-basket--art',
  },
]);

const ROLE_MAP = Object.fromEntries(ROLE_BASKETS.map((b) => [b.id, b]));

const PHOTO_CARDS = Object.freeze([
  {
    id: 'role_news_1',
    assetKey: 'role_news_1',
    role: 'news',
    caption: '큰비가 내린 뒤 마을 도로를 함께 치우며 복구하는 현장 소식을 뉴스에 전했어요.',
    praise: '정확해! 생생한 현장 소식을 척척 알아봤구나!',
    feature: '보도 사진은 실제로 일어난 사건과 소식을 빠르고 사실적으로 알려 주는 특징이 있어요.',
    hint: '마을에서 실제로 일어난 복구 현장 소식을 뉴스처럼 알리는 사진이에요. 어떤 바구니일까요?',
  },
  {
    id: 'role_ad_1',
    assetKey: 'role_ad_1',
    role: 'ad',
    caption: '새콤달콤한 딸기 케이크와 음료가 맛있어 보이도록 예쁘게 꾸며 찍었어요.',
    praise: '와, 완벽해! 눈길이 확 가는 광고 사진 맞아요!',
    feature: '광고 사진은 음식이나 물건의 매력이 돋보이도록 색감과 구도를 멋지게 연출해 관심을 끌어요.',
    hint: '음식이 아주 먹음직스럽게 보이도록 꾸며서 손님들에게 소개하는 사진이에요!',
  },
  {
    id: 'role_record_1',
    assetKey: 'role_record_1',
    role: 'record',
    caption: '온 가족이 모여 할머니 생신 케이크의 촛불을 부는 행복한 순간을 남겼어요.',
    praise: '맞았어! 시간이 지나도 꺼내 볼 수 있는 보물 같은 사진이지!',
    feature: '기록 사진은 가족·친구와의 소중한 추억과 기념일을 오래도록 보존해 주는 힘이 있어요.',
    hint: '가족과 함께한 따뜻한 생신 추억을 오래오래 간직하려고 찍은 사진이에요!',
  },
  {
    id: 'role_art_1',
    assetKey: 'role_art_1',
    role: 'art',
    caption: '아침 햇살에 보석처럼 반짝이는 이슬 맺힌 거미줄을 신비롭게 담아냈어요.',
    praise: '우와! 작가의 시선이 담긴 예술 사진을 딱 맞혔어!',
    feature: '예술 사진은 빛, 그림자, 색감과 독특한 구도로 찍는 사람의 생각과 느낌을 표현해요.',
    hint: '물건을 팔거나 소식을 전하기보다, 자연의 아름다움과 신비로운 느낌을 표현한 사진이에요!',
  },
  {
    id: 'role_news_2',
    assetKey: 'role_news_2',
    role: 'news',
    caption: '대회 시상식에서 상을 받은 어린이들을 취재 기자들이 카메라로 촬영하고 있어요.',
    praise: '빙고! 공식 행사와 수상 소식을 전하는 보도 사진이야!',
    feature: '보도 사진은 꾸미지 않고 현장의 모습을 있는 그대로 담아 믿음을 주는 것이 중요해요.',
    hint: '무대 위 수상 소식을 신문과 방송에 알리기 위해 기자들이 취재하는 사진이에요!',
  },
  {
    id: 'role_record_2',
    assetKey: 'role_record_2',
    role: 'record',
    caption: '우리 반 친구들과 고궁으로 현장체험학습을 다녀온 날의 모습을 사진으로 남겼어요.',
    praise: '훌륭해! 학교생활의 소중한 발자취를 남기는 것도 멋진 기록이야!',
    feature: '기록 사진은 체험학습 추억이나 문화유산의 모습을 사실 그대로 남겨 두는 데 큰 도움이 돼요.',
    hint: '반 친구들과 함께 다녀온 현장체험학습의 모습을 오래 기억하려고 남긴 사진이에요!',
  },
  {
    id: 'role_ad_2',
    assetKey: 'role_ad_2',
    role: 'ad',
    caption: '어린이 모델이 환하게 웃으며 손목의 스마트워치를 가리켜 제품을 소개하고 있어요.',
    praise: '대단해! 제품을 돋보이게 알리는 광고 사진을 한눈에 찾아냈네!',
    feature: '광고 사진은 물건의 특징이 잘 보이도록 모델의 표정과 포즈를 연출해 사람들의 관심을 끌어요.',
    hint: '손목에 찬 어린이 스마트워치를 잘 보이게 가리키며 홍보하는 사진이에요!',
  },
  {
    id: 'role_art_2',
    assetKey: 'role_art_2',
    role: 'art',
    caption: '노을빛 그림자가 길게 드리운 골목길에서 기타 치는 음악가의 분위기를 감성적으로 담았어요.',
    praise: '최고야! 따뜻한 빛과 그림자로 마음을 울리는 예술 사진이구나!',
    feature: '예술 사진은 평범한 거리의 풍경도 빛과 구도로 새롭게 바라보며 보는 사람에게 감동을 선물해요.',
    hint: '노을빛과 긴 그림자를 활용해 고요하고 감성적인 느낌을 담아낸 작품 사진이에요!',
  },
]);

const OX_QUESTIONS = Object.freeze([
  {
    id: 'ox_1',
    question: '사진은 눈앞의 사실과 모습을 그대로 기록하는 특징이 있다?',
    answer: true,
    praise: '정답! 사진의 가장 큰 특징을 정확히 알고 있구나!',
    explain: '사진은 렌즈로 빛을 담아 눈앞의 실제 모습을 생생하고 사실적으로 기록할 수 있어요.',
    hint: '우리가 생신 파티 사진이나 고궁 현장체험학습 사진을 찍는 까닭을 떠올려 볼까요?',
  },
  {
    id: 'ox_2',
    question: '광고 사진은 물건이나 행사가 돋보이게 찍는다?',
    answer: true,
    praise: '맞았어! 아주 정확하게 짚어 냈구나!',
    explain: '광고 사진은 보는 사람의 눈길을 끌기 위해 밝은 조명과 구도로 물건·행사의 매력을 돋보이게 찍어요.',
    hint: '딸기 케이크나 어린이 스마트워치 사진을 볼 때 어떤 느낌이 들었는지 생각해 봐요!',
  },
  {
    id: 'ox_3',
    question: '사진은 뉴스 소식을 전할 때만 쓰이고, 생각이나 느낌은 표현할 수 없다?',
    answer: false,
    praise: '정확해! 함정 문제도 거뜬히 통과했네!',
    explain: '사진은 보도뿐 아니라 광고, 소중한 기록, 그리고 나만의 생각과 감정을 표현하는 예술 작품으로도 널리 쓰여요.',
    hint: '방금 4개 바구니(보도·광고·기록·예술)에 나누어 담았던 사진들을 다시 떠올려 볼까요?',
  },
]);

/**
 * 같은 역할이 연속으로 나오지 않도록 카드를 섞습니다.
 */
function buildBalancedDeck() {
  const pool = [...PHOTO_CARDS];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  // 인접 중복 최소화
  for (let i = 1; i < pool.length; i += 1) {
    if (pool[i].role === pool[i - 1].role) {
      const swapIdx = pool.findIndex(
        (item, idx) => idx > i && item.role !== pool[i - 1].role
      );
      if (swapIdx !== -1) {
        [pool[i], pool[swapIdx]] = [pool[swapIdx], pool[i]];
      }
    }
  }
  return pool;
}

/**
 * 1차시: 사진의 역할과 특징 게임 마운트
 * @param {HTMLElement} container
 * @param {{ onNavigate: (screen: string) => void, showToast?: (msg: string) => void }} callbacks
 * @returns {() => void} cleanup
 */
export function mountLesson1(container, { onNavigate, showToast = () => {} }) {
  const deck = buildBalancedDeck();

  const session = {
    phase: 'sorting', // 'sorting' | 'ox' | 'complete'
    roundIndex: 0,
    stamps: [], // 완료된 카드의 role id 배열
    wrongAttempts: 0,
    currentHint: '',
    lastWrongBasket: null,
    sortModal: null, // { card, roleMeta, isLastRound }
    oxIndex: 0,
    oxHint: '',
    oxFeedback: null, // { q, isLast }
    oxWrongAttempts: 0,
  };

  let activeDragCleanup = null;

  function cleanupDrag() {
    if (activeDragCleanup) {
      activeDragCleanup();
      activeDragCleanup = null;
    }
  }

  function completeLesson1() {
    const prev = getState();
    const score = Math.max(60, 100 - (session.wrongAttempts + session.oxWrongAttempts) * 4);
    const earnedAt = prev.badges?.juniorPressCardEarnedAt || new Date().toISOString();

    updateState((draft) => {
      draft.hasStarted = true;
      draft.progress.lesson1 = true;
      draft.lesson1Stats = {
        bestScore: Math.max(draft.lesson1Stats?.bestScore || 0, score),
        clearedCards: PHOTO_CARDS.map((c) => c.id),
        oxCleared: true,
      };
      draft.badges = {
        ...draft.badges,
        juniorPressCard: true,
        juniorPressCardEarnedAt: earnedAt,
      };
    });

    session.phase = 'complete';
    sound.playFanfare();
    render();
    showToast('어린이 기자증 배지를 획득했어요! 🏅');
  }

  /* ---------- 분류 평가 ---------- */
  function evaluateBasket(basketId) {
    if (session.phase !== 'sorting' || session.sortModal) return;
    const card = deck[session.roundIndex];
    if (!card) return;

    if (basketId === card.role) {
      sound.playCorrect();
      session.currentHint = '';
      session.lastWrongBasket = null;
      session.stamps.push(card.role);
      session.sortModal = {
        card,
        roleMeta: ROLE_MAP[card.role],
        isLastRound: session.roundIndex >= deck.length - 1,
      };
      render();
    } else {
      sound.playWrong();
      session.wrongAttempts += 1;
      session.lastWrongBasket = basketId;
      const picked = ROLE_MAP[basketId];
      session.currentHint = `아쉽지만 [${picked.name}] 바구니가 아니에요! 힌트: ${card.hint}`;
      render();

      const wrongEl = container.querySelector(`[data-basket-id="${basketId}"]`);
      if (wrongEl) {
        wrongEl.classList.remove('is-shake');
        void wrongEl.offsetWidth;
        wrongEl.classList.add('is-shake');
      }
    }
  }

  /* ---------- OX 평가 ---------- */
  function evaluateOX(choiceBool) {
    if (session.phase !== 'ox' || session.oxFeedback) return;
    const q = OX_QUESTIONS[session.oxIndex];
    if (!q) return;

    if (choiceBool === q.answer) {
      sound.playCorrect();
      session.oxHint = '';
      session.oxFeedback = {
        q,
        isLast: session.oxIndex >= OX_QUESTIONS.length - 1,
      };
      render();
    } else {
      sound.playWrong();
      session.oxWrongAttempts += 1;
      session.oxHint = `조금 더 생각해 볼까요? 힌트: ${q.hint}`;
      render();
    }
  }

  /* ---------- 포인터 기반 드래그 앤 드롭 (PC 마우스 + 태블릿/모바일 터치) ---------- */
  function attachCardDrag(cardEl, cardData) {
    const onPointerDown = (e) => {
      if (session.sortModal || e.button > 0) return;
      e.preventDefault();

      const startX = e.clientX;
      const startY = e.clientY;
      const cardRect = cardEl.getBoundingClientRect();
      const offsetX = startX - cardRect.left;
      const offsetY = startY - cardRect.top;
      let isDragging = false;
      let ghostEl = null;
      let hoveredBasketId = null;

      const basketEls = Array.from(container.querySelectorAll('.l1-basket'));

      const findHitBasket = (clientX, clientY) => {
        const pad = 12;
        for (const el of basketEls) {
          const r = el.getBoundingClientRect();
          if (
            clientX >= r.left - pad &&
            clientX <= r.right + pad &&
            clientY >= r.top - pad &&
            clientY <= r.bottom + pad
          ) {
            return el.dataset.basketId;
          }
        }
        return null;
      };

      const setHovered = (nextId) => {
        if (hoveredBasketId === nextId) return;
        hoveredBasketId = nextId;
        basketEls.forEach((el) => {
          el.classList.toggle('is-drop-hover', el.dataset.basketId === nextId);
        });
      };

      const createGhost = () => {
        const ghost = document.createElement('div');
        ghost.className = 'l1-drag-ghost';
        const ghostWidth = Math.min(cardRect.width, 280);
        ghost.style.width = `${ghostWidth}px`;
        ghost.innerHTML = `
          <div class="l1-drag-ghost__badge">바구니에 놓아 보세요!</div>
          <p class="l1-drag-ghost__caption">${cardData.caption}</p>
        `;
        document.body.append(ghost);
        return ghost;
      };

      const onPointerMove = (moveEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;

        if (!isDragging && Math.hypot(dx, dy) > 8) {
          isDragging = true;
          cardEl.classList.add('is-dragging');
          ghostEl = createGhost();
        }

        if (isDragging && ghostEl) {
          const x = moveEvent.clientX - Math.min(offsetX, 140);
          const y = moveEvent.clientY - Math.min(offsetY, 64);
          ghostEl.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(-2deg)`;
          setHovered(findHitBasket(moveEvent.clientX, moveEvent.clientY));
        }
      };

      const finish = (upEvent, canceled = false) => {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerCancel);
        activeDragCleanup = null;

        cardEl.classList.remove('is-dragging');
        setHovered(null);
        if (ghostEl) {
          ghostEl.remove();
          ghostEl = null;
        }

        if (canceled) return;

        if (isDragging) {
          const dropId = findHitBasket(upEvent.clientX, upEvent.clientY);
          if (dropId) {
            evaluateBasket(dropId);
          } else {
            sound.playClick();
          }
        } else {
          // 카드를 짧게 탭/클릭한 경우 바구니를 안내
          sound.playClick();
          basketEls.forEach((el) => {
            el.classList.remove('is-nudge');
            void el.offsetWidth;
            el.classList.add('is-nudge');
          });
          showToast('아래 4개 바구니 중 알맞은 곳을 눌러 보세요!');
        }
      };

      const onPointerUp = (upEvent) => finish(upEvent, false);
      const onPointerCancel = (cancelEvent) => finish(cancelEvent, true);

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerCancel);

      activeDragCleanup = () => {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerCancel);
        cardEl.classList.remove('is-dragging');
        setHovered(null);
        if (ghostEl) {
          ghostEl.remove();
          ghostEl = null;
        }
      };
    };

    cardEl.addEventListener('pointerdown', onPointerDown);
  }

  /* ---------- 단계별 렌더링 ---------- */
  function renderSortingPhase(root) {
    const card = deck[session.roundIndex];

    // 상단 진행 헤더 + 스탬프 보드
    const header = document.createElement('div');
    header.className = 'l1-progress-bar';
    header.innerHTML = `
      <div class="l1-progress-bar__info">
        <span class="l1-step-pill">STEP 1 · 사진 분류</span>
        <strong class="l1-round-text">라운드 ${session.roundIndex + 1} / ${deck.length}</strong>
      </div>
      <div class="l1-stamp-row" aria-label="획득한 스탬프 ${session.stamps.length}개">
        ${deck
          .map((_, idx) => {
            const roleId = session.stamps[idx];
            const meta = roleId ? ROLE_MAP[roleId] : null;
            return `
              <span class="l1-stamp-slot ${meta ? 'is-filled' : ''}" title="${meta ? meta.stampLabel : '도전 전'}">
                ${meta ? meta.icon : idx + 1}
              </span>
            `;
          })
          .join('')}
      </div>
    `;

    // 중앙 사진 카드 영역
    const stage = document.createElement('div');
    stage.className = 'l1-stage';

    const cardBox = document.createElement('div');
    cardBox.id = 'l1-photo-card';
    cardBox.className = 'l1-photo-card';
    cardBox.setAttribute('aria-label', `사진 카드: ${card.caption}`);

    const cardTop = document.createElement('div');
    cardTop.className = 'l1-photo-card__head';
    cardTop.innerHTML = `
      <span class="l1-photo-card__num">사진 #${session.roundIndex + 1}</span>
      <span class="l1-photo-card__guide">카드를 끌어다 놓거나 아래 바구니를 눌러요!</span>
    `;

    const imgWrap = document.createElement('div');
    imgWrap.className = 'l1-photo-card__media';
    mountAssetImage(imgWrap, card.assetKey, { variant: 'card' });

    const captionEl = document.createElement('p');
    captionEl.className = 'l1-photo-card__caption';
    captionEl.textContent = card.caption;

    cardBox.append(cardTop, imgWrap, captionEl);
    stage.append(cardBox);

    attachCardDrag(cardBox, card);

    // 오답 힌트 배너
    if (session.currentHint) {
      const hintBanner = document.createElement('div');
      hintBanner.className = 'l1-hint-banner';
      hintBanner.setAttribute('role', 'alert');
      hintBanner.innerHTML = `
        <span class="l1-hint-banner__icon" aria-hidden="true">💡</span>
        <span>${session.currentHint}</span>
      `;
      stage.append(hintBanner);
    }

    // 하단 4개 분류 바구니
    const basketGrid = document.createElement('div');
    basketGrid.className = 'l1-basket-grid';
    basketGrid.setAttribute('role', 'group');
    basketGrid.setAttribute('aria-label', '사진 역할 분류 바구니');

    ROLE_BASKETS.forEach((b, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `l1-basket ${b.cls}`;
      btn.dataset.basketId = b.id;
      btn.innerHTML = `
        <span class="l1-basket__key" aria-hidden="true">${idx + 1}</span>
        <span class="l1-basket__icon" aria-hidden="true">${b.icon}</span>
        <span class="l1-basket__name">${b.name}</span>
        <span class="l1-basket__desc">${b.desc}</span>
      `;
      btn.addEventListener('click', () => evaluateBasket(b.id));
      basketGrid.append(btn);
    });

    root.append(header, stage, basketGrid);

    // 정답 팝업 (편집장 칭찬 + 특징 설명 + 스탬프 획득)
    if (session.sortModal) {
      const { card: solvedCard, roleMeta, isLastRound } = session.sortModal;
      const overlay = document.createElement('div');
      overlay.className = 'l1-feedback-backdrop';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-labelledby', 'l1-fb-title');

      const dialog = document.createElement('div');
      dialog.className = 'l1-feedback-card';

      const npcWrap = document.createElement('div');
      npcWrap.className = 'l1-feedback-card__npc';
      mountAssetImage(npcWrap, 'npc_editor', { variant: 'character', compact: true });

      const body = document.createElement('div');
      body.className = 'l1-feedback-card__body';
      body.innerHTML = `
        <div class="l1-stamp-award">
          <span>${roleMeta.icon}</span>
          <span>${roleMeta.stampLabel} 획득!</span>
        </div>
        <h3 id="l1-fb-title" class="l1-feedback-card__praise">${solvedCard.praise}</h3>
        <div class="l1-feature-box">
          <strong>📌 ${roleMeta.name} 사진의 특징</strong>
          <p>${solvedCard.feature}</p>
        </div>
        <button type="button" id="l1-next-round" class="btn btn--primary l1-feedback-card__btn">
          ${isLastRound ? 'OX 퀴즈 도전하기! →' : '다음 사진 보기 →'}
        </button>
      `;

      dialog.append(npcWrap, body);
      overlay.append(dialog);
      root.append(overlay);

      const nextBtn = body.querySelector('#l1-next-round');
      nextBtn.addEventListener('click', () => {
        sound.playClick();
        session.sortModal = null;
        if (isLastRound) {
          session.phase = 'ox';
        } else {
          session.roundIndex += 1;
        }
        render();
      });
      nextBtn.focus();
    }
  }

  function renderOXPhase(root) {
    const q = OX_QUESTIONS[session.oxIndex];

    const header = document.createElement('div');
    header.className = 'l1-progress-bar';
    header.innerHTML = `
      <div class="l1-progress-bar__info">
        <span class="l1-step-pill l1-step-pill--ox">STEP 2 · 사진 특징 OX 퀴즈</span>
        <strong class="l1-round-text">문제 ${session.oxIndex + 1} / ${OX_QUESTIONS.length}</strong>
      </div>
      <div class="l1-stamp-row">
        ${OX_QUESTIONS.map(
          (_, idx) => `
            <span class="l1-stamp-slot ${idx < session.oxIndex ? 'is-filled' : ''}">
              ${idx < session.oxIndex ? '⭐' : `Q${idx + 1}`}
            </span>
          `
        ).join('')}
      </div>
    `;

    const oxCard = document.createElement('div');
    oxCard.className = 'l1-ox-card';
    oxCard.innerHTML = `
      <div class="l1-ox-card__top">
        <span class="l1-ox-badge">🎉 8장 분류 성공! 마지막 마무리 퀴즈</span>
      </div>
      <h2 class="l1-ox-question">${q.question}</h2>
      <p class="l1-ox-sub">맞다고 생각하면 O, 틀리다고 생각하면 X를 눌러 주세요!</p>
      <div class="l1-ox-actions">
        <button type="button" id="l1-btn-o" class="l1-ox-btn l1-ox-btn--o" aria-label="O 맞아요">
          <span class="l1-ox-btn__mark">O</span>
          <span class="l1-ox-btn__text">맞아요!</span>
        </button>
        <button type="button" id="l1-btn-x" class="l1-ox-btn l1-ox-btn--x" aria-label="X 아니에요">
          <span class="l1-ox-btn__mark">X</span>
          <span class="l1-ox-btn__text">아니에요!</span>
        </button>
      </div>
    `;

    oxCard.querySelector('#l1-btn-o').addEventListener('click', () => evaluateOX(true));
    oxCard.querySelector('#l1-btn-x').addEventListener('click', () => evaluateOX(false));

    if (session.oxHint) {
      const hintBanner = document.createElement('div');
      hintBanner.className = 'l1-hint-banner';
      hintBanner.setAttribute('role', 'alert');
      hintBanner.innerHTML = `
        <span class="l1-hint-banner__icon" aria-hidden="true">💡</span>
        <span>${session.oxHint}</span>
      `;
      oxCard.append(hintBanner);
    }

    root.append(header, oxCard);

    if (session.oxFeedback) {
      const { q: solvedQ, isLast } = session.oxFeedback;
      const overlay = document.createElement('div');
      overlay.className = 'l1-feedback-backdrop';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');

      const dialog = document.createElement('div');
      dialog.className = 'l1-feedback-card';

      const npcWrap = document.createElement('div');
      npcWrap.className = 'l1-feedback-card__npc';
      mountAssetImage(npcWrap, 'npc_editor', { variant: 'character', compact: true });

      const body = document.createElement('div');
      body.className = 'l1-feedback-card__body';
      body.innerHTML = `
        <div class="l1-stamp-award">
          <span>${solvedQ.answer ? '⭕' : '❌'}</span>
          <span>정답은 ${solvedQ.answer ? 'O' : 'X'}!</span>
        </div>
        <h3 class="l1-feedback-card__praise">${solvedQ.praise}</h3>
        <div class="l1-feature-box">
          <strong>📌 알아 두어요</strong>
          <p>${solvedQ.explain}</p>
        </div>
        <button type="button" id="l1-next-ox" class="btn btn--primary l1-feedback-card__btn">
          ${isLast ? '어린이 기자증 받기! 🏅' : '다음 문제 풀기 →'}
        </button>
      `;

      dialog.append(npcWrap, body);
      overlay.append(dialog);
      root.append(overlay);

      const nextBtn = body.querySelector('#l1-next-ox');
      nextBtn.addEventListener('click', () => {
        sound.playClick();
        session.oxFeedback = null;
        if (isLast) {
          completeLesson1();
        } else {
          session.oxIndex += 1;
          render();
        }
      });
      nextBtn.focus();
    }
  }

  function renderCompletePhase(root) {
    const state = getState();
    const earnedDate = new Date(
      state.badges?.juniorPressCardEarnedAt || Date.now()
    ).toLocaleDateString('ko-KR');

    const card = document.createElement('div');
    card.className = 'l1-complete-wrap';

    const pressCard = document.createElement('div');
    pressCard.className = 'press-card';
    pressCard.innerHTML = `
      <div class="press-card__lanyard" aria-hidden="true">PRESS</div>
      <div class="press-card__header">
        <span class="press-card__org">주니어 포토 매거진 공식 인증</span>
        <h2 class="press-card__title">🏅 어린이 기자증</h2>
      </div>
      <div class="press-card__body">
        <div class="press-card__avatar" id="press-card-npc"></div>
        <div class="press-card__details">
          <div class="press-card__row"><span>이름</span><strong>${state.reporterName}</strong></div>
          <div class="press-card__row"><span>등급</span><strong>정식 꼬마 사진기자</strong></div>
          <div class="press-card__row"><span>발급일</span><strong>${earnedDate}</strong></div>
          <div class="press-card__roles">
            <span>📰 보도</span>
            <span>🛍️ 광고</span>
            <span>📖 기록</span>
            <span>🎨 예술</span>
          </div>
        </div>
      </div>
      <p class="press-card__msg">
        축하해요! 사진의 4가지 역할과 특징을 완벽하게 마스터하여 정식 어린이 기자증을 받았어요!<br />
        이제 2차시에서 카메라를 들고 직접 출사를 떠나 볼까요?
      </p>
      <div class="press-card__actions">
        <button type="button" id="l1-go-lesson2" class="btn btn--primary">
          📷 2차시 바로가기 →
        </button>
        <button type="button" id="l1-go-hub" class="btn btn--teal">
          🏢 편집실로 가기
        </button>
        <button type="button" id="l1-retry" class="btn btn--secondary btn--sm">
          🔄 1차시 다시 도전하기
        </button>
      </div>
    `;

    mountAssetImage(pressCard.querySelector('#press-card-npc'), 'badge_press', {
      variant: 'character',
      compact: true,
    });

    pressCard.querySelector('#l1-go-lesson2').addEventListener('click', () => {
      sound.playClick();
      onNavigate('lesson2');
    });

    pressCard.querySelector('#l1-go-hub').addEventListener('click', () => {
      sound.playClick();
      onNavigate('hub');
    });

    pressCard.querySelector('#l1-retry').addEventListener('click', () => {
      sound.playClick();
      const fresh = buildBalancedDeck();
      deck.splice(0, deck.length, ...fresh);
      session.phase = 'sorting';
      session.roundIndex = 0;
      session.stamps = [];
      session.wrongAttempts = 0;
      session.currentHint = '';
      session.lastWrongBasket = null;
      session.sortModal = null;
      session.oxIndex = 0;
      session.oxHint = '';
      session.oxFeedback = null;
      session.oxWrongAttempts = 0;
      render();
    });

    card.append(pressCard);
    root.append(card);
  }

  /* ---------- 키보드 단축키 (1~4, O/X) ---------- */
  const onKeyDown = (e) => {
    if (session.phase === 'sorting' && !session.sortModal) {
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < ROLE_BASKETS.length) {
        evaluateBasket(ROLE_BASKETS[idx].id);
      }
    } else if (session.phase === 'ox' && !session.oxFeedback) {
      const k = e.key.toLowerCase();
      if (k === 'o') evaluateOX(true);
      if (k === 'x') evaluateOX(false);
    }
  };
  window.addEventListener('keydown', onKeyDown);

  /* ---------- 메인 렌더 ---------- */
  function render() {
    cleanupDrag();
    container.innerHTML = '';

    const section = document.createElement('section');
    section.className = 'screen-lesson1';
    section.setAttribute('aria-label', '1차시: 사진의 역할과 특징');

    if (session.phase === 'sorting') {
      renderSortingPhase(section);
    } else if (session.phase === 'ox') {
      renderOXPhase(section);
    } else {
      renderCompletePhase(section);
    }

    container.append(section);
  }

  render();

  return () => {
    cleanupDrag();
    window.removeEventListener('keydown', onKeyDown);
  };
}
