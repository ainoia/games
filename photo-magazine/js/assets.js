/**
 * 《찰칵! 주니어 포토 매거진》 중앙 이미지 에셋 관리 모듈
 * - 모든 외부 이미지 경로를 한곳에서 관리합니다.
 * - 이미지 파일이 아직 없을 때는 깨진 아이콘 대신
 *   파일명과 용도가 적힌 깔끔한 회색 플레이스홀더 카드를 표시합니다.
 */

export const ASSETS = Object.freeze({
  bg_title: {
    key: 'bg_title',
    path: 'assets/images/bg_title.png',
    filename: 'bg_title.png',
    usage: '타이틀 화면 배경 일러스트',
    category: '배경',
  },
  bg_office: {
    key: 'bg_office',
    path: 'assets/images/bg_office.png',
    filename: 'bg_office.png',
    usage: '잡지사 편집실 메인 허브 배경',
    category: '배경',
  },
  npc_editor: {
    key: 'npc_editor',
    path: 'assets/images/npc_editor.png',
    filename: 'npc_editor.png',
    usage: '친절한 편집장 캐릭터',
    category: '캐릭터',
  },
  camera_body: {
    key: 'camera_body',
    path: 'assets/images/camera_body.png',
    filename: 'camera_body.png',
    usage: '2차시 카메라 본체 일러스트',
    category: '소품',
  },
  role_news_1: {
    key: 'role_news_1',
    path: 'assets/images/role_news_1.png',
    filename: 'role_news_1.png',
    usage: '1차시 보도·전달 사진 카드 1',
    category: '사진 카드',
  },
  role_news_2: {
    key: 'role_news_2',
    path: 'assets/images/role_news_2.png',
    filename: 'role_news_2.png',
    usage: '1차시 보도·전달 사진 카드 2',
    category: '사진 카드',
  },
  role_ad_1: {
    key: 'role_ad_1',
    path: 'assets/images/role_ad_1.png',
    filename: 'role_ad_1.png',
    usage: '1차시 광고·홍보 사진 카드 1',
    category: '사진 카드',
  },
  role_ad_2: {
    key: 'role_ad_2',
    path: 'assets/images/role_ad_2.png',
    filename: 'role_ad_2.png',
    usage: '1차시 광고·홍보 사진 카드 2',
    category: '사진 카드',
  },
  role_record_1: {
    key: 'role_record_1',
    path: 'assets/images/role_record_1.png',
    filename: 'role_record_1.png',
    usage: '1차시 기록·보존 사진 카드 1',
    category: '사진 카드',
  },
  role_record_2: {
    key: 'role_record_2',
    path: 'assets/images/role_record_2.png',
    filename: 'role_record_2.png',
    usage: '1차시 기록·보존 사진 카드 2',
    category: '사진 카드',
  },
  role_art_1: {
    key: 'role_art_1',
    path: 'assets/images/role_art_1.png',
    filename: 'role_art_1.png',
    usage: '1차시 예술·표현 사진 카드 1',
    category: '사진 카드',
  },
  role_art_2: {
    key: 'role_art_2',
    path: 'assets/images/role_art_2.png',
    filename: 'role_art_2.png',
    usage: '1차시 예술·표현 사진 카드 2',
    category: '사진 카드',
  },
  scene_park: {
    key: 'scene_park',
    path: 'assets/images/scene_park.png',
    filename: 'scene_park.png',
    usage: '2차시 출사 현장 배경 (공원)',
    category: '출사 현장',
  },
  scene_festival: {
    key: 'scene_festival',
    path: 'assets/images/scene_festival.png',
    filename: 'scene_festival.png',
    usage: '2차시 출사 현장 배경 (축제)',
    category: '출사 현장',
  },
  scene_street: {
    key: 'scene_street',
    path: 'assets/images/scene_street.png',
    filename: 'scene_street.png',
    usage: '2차시 출사 현장 배경 (거리)',
    category: '출사 현장',
  },
  bg_desk: {
    key: 'bg_desk',
    path: 'assets/images/bg_desk.png',
    filename: 'bg_desk.png',
    usage: '3~4차시 잡지 편집 책상 배경',
    category: '배경',
  },
  magazine_template: {
    key: 'magazine_template',
    path: 'assets/images/magazine_template.png',
    filename: 'magazine_template.png',
    usage: '3~4차시 4컷 사진 이야기 특집호 템플릿',
    category: '잡지 템플릿',
  },
  badge_press: {
    key: 'badge_press',
    path: 'assets/images/badge_press.png',
    filename: 'badge_press.png',
    usage: '어린이 명예 사진기자증 배지 일러스트',
    category: '배지',
  },
  stickers_sheet: {
    key: 'stickers_sheet',
    path: 'assets/images/stickers_sheet.png',
    filename: 'stickers_sheet.png',
    usage: '3~4차시 잡지 꾸미기 스티커 시트',
    category: '스티커',
  },
  sticker_click: {
    key: 'sticker_click',
    path: 'assets/images/stickers/sticker_click.png',
    filename: 'sticker_click.png',
    usage: '스티커: 찰칵! 말풍선',
    category: '스티커',
  },
  sticker_wow: {
    key: 'sticker_wow',
    path: 'assets/images/stickers/sticker_wow.png',
    filename: 'sticker_wow.png',
    usage: '스티커: 와아! 말풍선',
    category: '스티커',
  },
  sticker_best: {
    key: 'sticker_best',
    path: 'assets/images/stickers/sticker_best.png',
    filename: 'sticker_best.png',
    usage: '스티커: 최고야!',
    category: '스티커',
  },
  sticker_scoop: {
    key: 'sticker_scoop',
    path: 'assets/images/stickers/sticker_scoop.png',
    filename: 'sticker_scoop.png',
    usage: '스티커: 오늘의 특종!',
    category: '스티커',
  },
  sticker_great: {
    key: 'sticker_great',
    path: 'assets/images/stickers/sticker_great.png',
    filename: 'sticker_great.png',
    usage: '스티커: 참 잘했어요',
    category: '스티커',
  },
  sticker_camera: {
    key: 'sticker_camera',
    path: 'assets/images/stickers/sticker_camera.png',
    filename: 'sticker_camera.png',
    usage: '스티커: 노란 카메라',
    category: '스티커',
  },
  sticker_star: {
    key: 'sticker_star',
    path: 'assets/images/stickers/sticker_star.png',
    filename: 'sticker_star.png',
    usage: '스티커: 반짝이는 별',
    category: '스티커',
  },
  sticker_sun: {
    key: 'sticker_sun',
    path: 'assets/images/stickers/sticker_sun.png',
    filename: 'sticker_sun.png',
    usage: '스티커: 웃는 해',
    category: '스티커',
  },
  sticker_thumb: {
    key: 'sticker_thumb',
    path: 'assets/images/stickers/sticker_thumb.png',
    filename: 'sticker_thumb.png',
    usage: '스티커: 엄지척',
    category: '스티커',
  },
  sticker_bird: {
    key: 'sticker_bird',
    path: 'assets/images/stickers/sticker_bird.png',
    filename: 'sticker_bird.png',
    usage: '스티커: 파랑새',
    category: '스티커',
  },
});

export const IMAGE_PATHS = Object.freeze(
  Object.fromEntries(Object.entries(ASSETS).map(([key, item]) => [key, item.path]))
);

/**
 * 에셋 메타데이터 조회
 * @param {string} key
 */
export function getAsset(key) {
  return ASSETS[key] || null;
}

/**
 * 에셋의 실제 로딩 URL을 반환합니다.
 * @param {string} key
 */
export function resolveAssetSrc(key) {
  return ASSETS[key]?.path || '';
}

/**
 * 이미지 파일이 없을 때 표시할 깔끔한 회색 플레이스홀더 엘리먼트를 생성합니다.
 * @param {{ path: string, filename: string, usage: string, category?: string }} asset
 * @param {{ variant?: 'card'|'backdrop'|'character', compact?: boolean }} [options]
 * @returns {HTMLElement}
 */
export function createPlaceholderCard(asset, options = {}) {
  const { variant = 'card', compact = false } = options;
  const box = document.createElement('div');
  box.className = `asset-placeholder asset-placeholder--${variant}${compact ? ' is-compact' : ''}`;
  box.setAttribute('role', 'img');
  box.setAttribute('aria-label', `${asset.usage} (${asset.path})`);

  const inner = document.createElement('div');
  inner.className = 'asset-placeholder__card';

  const badge = document.createElement('span');
  badge.className = 'asset-placeholder__badge';
  badge.textContent = asset.category ? `${asset.category} 이미지 자리` : '이미지 자리';

  const fileEl = document.createElement('code');
  fileEl.className = 'asset-placeholder__file';
  fileEl.textContent = asset.path;

  const usageEl = document.createElement('p');
  usageEl.className = 'asset-placeholder__usage';
  usageEl.textContent = asset.usage;

  inner.append(badge, fileEl, usageEl);
  box.append(inner);
  return box;
}

/**
 * 지정한 컨테이너에 외부 이미지를 렌더링하고,
 * 파일이 없거나 로드에 실패하면 회색 플레이스홀더 카드로 안전하게 대체합니다.
 *
 * @param {HTMLElement} container
 * @param {string} key - ASSETS에 등록된 키
 * @param {{
 *   variant?: 'card'|'backdrop'|'character',
 *   compact?: boolean,
 *   fit?: 'cover'|'contain',
 *   alt?: string,
 *   className?: string,
 * }} [options]
 */
export function mountAssetImage(container, key, options = {}) {
  if (!container) return;
  const asset = getAsset(key);
  container.innerHTML = '';

  if (!asset) {
    const unknown = createPlaceholderCard(
      { path: `unknown:${key}`, filename: key, usage: '등록되지 않은 이미지 키', category: '안내' },
      options
    );
    container.append(unknown);
    return;
  }

  const {
    variant = 'card',
    compact = false,
    fit = variant === 'character' ? 'contain' : 'cover',
    alt = asset.usage,
    className = '',
  } = options;

  const slot = document.createElement('div');
  slot.className = `asset-slot asset-slot--${variant}${className ? ` ${className}` : ''}`;
  slot.dataset.assetKey = key;

  const placeholder = createPlaceholderCard(asset, { variant, compact });

  const img = document.createElement('img');
  img.className = `asset-slot__img asset-slot__img--${fit}`;
  img.alt = alt;
  img.decoding = 'async';
  img.loading = 'eager';

  const showImage = () => {
    img.hidden = false;
    placeholder.hidden = true;
    slot.classList.add('is-loaded');
    slot.classList.remove('is-missing');
  };

  const showPlaceholder = () => {
    img.hidden = true;
    placeholder.hidden = false;
    slot.classList.remove('is-loaded');
    slot.classList.add('is-missing');
  };

  img.addEventListener('load', () => {
    if (img.naturalWidth > 0) {
      showImage();
    } else {
      showPlaceholder();
    }
  });

  img.addEventListener('error', showPlaceholder);

  slot.append(placeholder, img);
  container.append(slot);

  // src 할당은 이벤트 리스너 등록 이후에 수행
  img.src = resolveAssetSrc(key) || asset.path;

  if (img.complete) {
    if (img.naturalWidth > 0) {
      showImage();
    } else {
      showPlaceholder();
    }
  }
}

/**
 * 여러 에셋의 로드 가능 여부를 비동기로 확인합니다.
 * @param {string[]} [keys]
 * @returns {Promise<Record<string, boolean>>}
 */
export async function checkAssetsAvailability(keys = Object.keys(ASSETS)) {
  const entries = await Promise.all(
    keys.map(
      (key) =>
        new Promise((resolve) => {
          const asset = getAsset(key);
          if (!asset) {
            resolve([key, false]);
            return;
          }
          const probe = new Image();
          probe.onload = () => resolve([key, probe.naturalWidth > 0]);
          probe.onerror = () => resolve([key, false]);
          probe.src = asset.path;
        })
    )
  );
  return Object.fromEntries(entries);
}
