import { useState } from 'react'
import { playClick, playClueFound, playStepSuccess } from '../utils/sfx'
import './ExploreStep.css'

const ART_CLUES = [
  {
    id: 'mural',
    title: '자연 보호 벽화',
    img: './assets/clue_mural.png',
    fallbackEmoji: '🎨',
    position: { left: '22%', top: '26%' },
    lines: [
      '회색 담장에 초록 잎과 새를 그려 마을 사람들에게 자연의 소중함을 전해요.',
      '벽화처럼 미술은 우리 주변 공간을 따뜻하게 바꾸고 생명을 지키는 마음을 나눠요.',
    ],
  },
  {
    id: 'upcycle',
    title: '업사이클링 꽃 화분',
    img: './assets/clue_upcycle.png',
    fallbackEmoji: '♻️',
    position: { left: '54%', top: '26%' },
    lines: [
      '버려진 페트병과 병뚜껑을 알록달록한 꽃과 화분으로 다시 태어나게 만든 작품이에요.',
      '재활용품을 예술로 표현하면 쓰레기를 줄이고 동식물의 서식지를 깨끗하게 지킬 수 있어요.',
    ],
  },
  {
    id: 'poster',
    title: '생명 사랑 환경 포스터',
    img: './assets/clue_poster.png',
    fallbackEmoji: '🖼️',
    position: { left: '82%', top: '27%' },
    lines: [
      '하트 모양 지구에서 새싹이 돋아나는 그림으로 지구를 아끼는 마음을 담았어요.',
      '한눈에 들어오는 상징과 색감은 많은 사람에게 환경 보호 메시지를 널리 전해 줘요.',
    ],
  },
]

const ZONE_META = {
  otter: {
    zoneLabel: '맑은 하천 구역',
    badgeEmoji: '🦦',
    position: { left: '17%', top: '76%' },
  },
  squirrel: {
    zoneLabel: '깊은 숲 구역',
    badgeEmoji: '🐿️',
    position: { left: '50%', top: '76%' },
  },
  fir: {
    zoneLabel: '높은 산 구역',
    badgeEmoji: '🌲',
    position: { left: '83%', top: '76%' },
  },
}

export function ExploreScene({
  speciesList = [],
  selectedSpeciesId,
  onSelectSpecies,
  foundArtClues = [],
  onChangeFoundArtClues,
  onNextStep,
}) {
  const [mapBgError, setMapBgError] = useState(false)
  const [failedClueImgs, setFailedClueImgs] = useState({})
  const [failedCardIds, setFailedCardIds] = useState({})
  const [activeClue, setActiveClue] = useState(null)
  const [inspectedSpeciesId, setInspectedSpeciesId] = useState(null)

  const totalClues = ART_CLUES.length
  const foundCount = foundArtClues.length
  const allCluesFound = foundCount >= totalClues

  const inspectedSpecies =
    speciesList.find((item) => item.id === inspectedSpeciesId) ?? null

  const handleClueClick = (clue) => {
    if (!foundArtClues.includes(clue.id)) {
      onChangeFoundArtClues?.([...foundArtClues, clue.id])
      playClueFound()
    } else {
      playClick()
    }
    setActiveClue(clue)
  }

  const handleClueImgError = (clueId) => {
    setFailedClueImgs((prev) => ({ ...prev, [clueId]: true }))
  }

  const handleCreateBookClick = () => {
    if (!inspectedSpecies) return
    playStepSuccess()
    onSelectSpecies?.(inspectedSpecies.id)
    onNextStep?.()
  }

  return (
    <section
      id="step-explore"
      className="explore-scene"
      aria-label="1. 탐험 단계"
    >
      <div className="explore-toolbar">
        <div className="explore-toolbar__heading">
          <h2 className="explore-toolbar__title">멸종 위기 서식지 탐험 지도</h2>
          <p className="explore-toolbar__guide">
            지도 속 미술 단서 3개를 찾고, 도감으로 만들 동식물 친구를 선택해
            보세요.
          </p>
        </div>

        <div
          className={`clue-counter${allCluesFound ? ' is-complete' : ''}`}
          aria-live="polite"
        >
          <span className="clue-counter__label">발견한 미술 단서</span>
          <strong className="clue-counter__value">
            {foundCount} / {totalClues}
          </strong>
        </div>
      </div>

      <div className="explore-map-wrap">
        <div
          className={`explore-map${mapBgError ? ' is-fallback' : ''}`}
          role="region"
          aria-label="서식지 탐험 지도"
        >
          {!mapBgError && (
            <img
              src="./assets/map_bg.png"
              alt="하천, 깊은 숲, 높은 산으로 이루어진 서식지 탐험 지도"
              className="explore-map__bg"
              onError={() => setMapBgError(true)}
            />
          )}

          {ART_CLUES.map((clue) => {
            const isFound = foundArtClues.includes(clue.id)
            const useEmoji = Boolean(failedClueImgs[clue.id])

            return (
              <button
                key={clue.id}
                id={`clue-btn-${clue.id}`}
                type="button"
                className={`clue-pin${isFound ? ' is-found' : ''}`}
                style={clue.position}
                onClick={() => handleClueClick(clue)}
                aria-label={`${clue.title} 단서 보기${isFound ? ' (발견 완료)' : ''}`}
              >
                <span className="clue-pin__visual">
                  {useEmoji ? (
                    <span className="clue-pin__emoji" aria-hidden="true">
                      {clue.fallbackEmoji}
                    </span>
                  ) : (
                    <img
                      src={clue.img}
                      alt={clue.title}
                      className="clue-pin__img"
                      onError={() => handleClueImgError(clue.id)}
                    />
                  )}
                </span>
                <span className="clue-pin__tag">
                  {isFound ? '✓ ' : ''}
                  {clue.title}
                </span>
              </button>
            )
          })}

          <div className="zone-cards" aria-label="구역별 동식물 선택">
            {speciesList.map((species) => {
              const meta = ZONE_META[species.id] ?? {
                zoneLabel: '서식지 구역',
                badgeEmoji: '🌿',
              }
              const isInspected = inspectedSpeciesId === species.id
              const isCurrentSelected = selectedSpeciesId === species.id

              return (
                <button
                  key={species.id}
                  id={`species-card-${species.id}`}
                  type="button"
                  className={`zone-card${isInspected ? ' is-inspected' : ''}${
                    isCurrentSelected ? ' is-selected' : ''
                  }`}
                  onClick={() => setInspectedSpeciesId(species.id)}
                  aria-pressed={isInspected}
                >
                  <span className="zone-card__zone">{meta.zoneLabel}</span>
                  <span className="zone-card__main">
                    <span className="zone-card__emoji" aria-hidden="true">
                      {meta.badgeEmoji}
                    </span>
                    <span className="zone-card__name">{species.name}</span>
                  </span>
                  <span className="zone-card__cta">특징 힌트 보기</span>
                </button>
              )
            })}
          </div>

          {activeClue && (
            <div
              className="clue-modal-backdrop"
              role="dialog"
              aria-modal="true"
              aria-labelledby="clue-modal-title"
              onClick={() => setActiveClue(null)}
            >
              <div
                className="clue-modal"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="clue-modal__header">
                  <div className="clue-modal__thumb">
                    {failedClueImgs[activeClue.id] ? (
                      <span
                        className="clue-modal__emoji"
                        aria-hidden="true"
                      >
                        {activeClue.fallbackEmoji}
                      </span>
                    ) : (
                      <img
                        src={activeClue.img}
                        alt={activeClue.title}
                        className="clue-modal__img"
                        onError={() => handleClueImgError(activeClue.id)}
                      />
                    )}
                  </div>
                  <div className="clue-modal__title-box">
                    <span className="clue-modal__kicker">
                      미술 단서 발견 ({foundCount}/{totalClues})
                    </span>
                    <h3 id="clue-modal-title" className="clue-modal__title">
                      {activeClue.title}
                    </h3>
                  </div>
                </div>

                <div className="clue-modal__body">
                  {activeClue.lines.map((line, index) => (
                    <p key={index} className="clue-modal__line">
                      {line}
                    </p>
                  ))}
                </div>

                <div className="clue-modal__footer">
                  <button
                    id="clue-modal-close"
                    type="button"
                    className="explore-btn explore-btn--primary"
                    onClick={() => setActiveClue(null)}
                  >
                    단서 기록하기
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="species-panel" aria-live="polite">
        {inspectedSpecies ? (
          <div className="species-detail">
            {!failedCardIds[inspectedSpecies.id] && (
              <div className="species-detail__card-wrap">
                <img
                  src={`./assets/card_${inspectedSpecies.id}.png`}
                  alt={`${inspectedSpecies.name} 생태 도감 일러스트`}
                  className="species-detail__card-img"
                  onError={() =>
                    setFailedCardIds((prev) => ({
                      ...prev,
                      [inspectedSpecies.id]: true,
                    }))
                  }
                />
              </div>
            )}
            <div className="species-detail__info">
              <div className="species-detail__header">
                <span className="species-detail__zone-pill">
                  {(ZONE_META[inspectedSpecies.id]?.badgeEmoji ?? '🌿') +
                    ' ' +
                    (ZONE_META[inspectedSpecies.id]?.zoneLabel ?? '서식지')}
                </span>
                <h3 className="species-detail__name">
                  {inspectedSpecies.name}
                </h3>
                <span className="species-detail__habitat">
                  서식지: {inspectedSpecies.habitat}
                </span>
              </div>

              <ul className="species-detail__hints">
                {inspectedSpecies.hints.map((hint, index) => (
                  <li key={index} className="species-detail__hint-item">
                    <span className="species-detail__hint-num">
                      힌트 {index + 1}
                    </span>
                    <span>{hint}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="species-detail__actions">
              <button
                id="btn-create-field-guide"
                type="button"
                className="explore-btn explore-btn--accent"
                onClick={handleCreateBookClick}
              >
                이 친구로 도감 만들기 →
              </button>
            </div>
          </div>
        ) : (
          <div className="species-empty">
            <p className="species-empty__text">
              지도 아래의 <strong>수달 · 하늘다람쥐 · 구상나무</strong> 구역
              카드를 클릭하면 세밀화 관찰 힌트를 볼 수 있어요.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default ExploreScene
