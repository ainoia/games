import { useEffect, useRef, useState } from 'react'
import {
  playCelebration,
  playClick,
  playHeartSign,
  playStepSuccess,
} from '../utils/sfx'
import './ExhibitionStep.css'

const RECOMMENDED_SLOGANS = {
  otter: [
    '맑은 하천을 지켜 수달이 헤엄치는 강을 지켜요!',
    '쓰레기 줍기로 수달의 소중한 보금자리를 지켜주세요!',
    '우리 반의 작은 실천으로 멸종 위기 수달을 지켜요!',
  ],
  squirrel: [
    '오래된 숲을 지켜 하늘다람쥐가 날아다니게 해주세요!',
    '나무 한 그루를 아껴 하늘다람쥐의 집을 지켜요!',
    '밤하늘을 나는 하늘다람쥐, 우리가 함께 지켜요!',
  ],
  fir: [
    '지구를 시원하게 지켜 한라산 구상나무를 살려요!',
    '에너지를 아껴 푸른 구상나무 숲을 지켜주세요!',
    '우리나라에만 사는 구상나무, 다 함께 지켜요!',
  ],
}

const NPC_VISITORS = [
  {
    id: 'student1',
    name: '민지 (4학년 친구)',
    img: './assets/npc_student1.png',
    fallbackEmoji: '👧',
    slotClass: 'npc-slot--left',
    makeSpeech: (speciesName) =>
      `우와, ${speciesName} 세밀화가 진짜 살아 있는 것 같아! 나도 서명할래!`,
    makeGuestbook: (speciesName) =>
      `입체 팝업북이 너무 신기해요! ${speciesName} 서식지를 꼭 지켜요 💚`,
  },
  {
    id: 'student2',
    name: '준호 (4학년 친구)',
    img: './assets/npc_student2.png',
    fallbackEmoji: '👦',
    slotClass: 'npc-slot--right',
    makeSpeech: (_speciesName, sloganText) =>
      `“${sloganText}” 문구가 마음에 쏙 들어! 오늘부터 실천할게!`,
    makeGuestbook: (speciesName) =>
      `우리 반 복도 전시 최고! ${speciesName}와 함께 사는 자연을 지킬게요 🌿`,
  },
  {
    id: 'teacher',
    name: '담임 선생님',
    img: './assets/npc_teacher.png',
    fallbackEmoji: '👩‍🏫',
    slotClass: 'npc-slot--center',
    makeSpeech: (speciesName) =>
      `정성껏 관찰해 그린 ${speciesName} 도감과 멋진 캠페인, 정말 감동이에요!`,
    makeGuestbook: () =>
      '작은 그림과 팝업북이 학교를 푸르게 바꾸는 멋진 생태 캠페인이 되었네요 👍',
  },
]

export function CampaignScene({
  selectedSpecies,
  sketchDataUrl,
  popupItems = [],
  slogan = '',
  onChangeSlogan,
  signatures = [],
  onChangeSignatures,
  onRestart,
}) {
  const timersRef = useRef([])
  const [isExhibiting, setIsExhibiting] = useState(false)
  const [failedImgs, setFailedImgs] = useState({})

  const speciesId = selectedSpecies?.id ?? 'otter'
  const speciesName = selectedSpecies?.name ?? '멸종 위기 생물'
  const recommendations =
    RECOMMENDED_SLOGANS[speciesId] ?? RECOMMENDED_SLOGANS.otter
  const displaySlogan = slogan.trim() || recommendations[0]

  const totalVisitors = NPC_VISITORS.length
  const signedCount = signatures.length
  const isAllSigned = signedCount >= totalVisitors
  const visibleNpcIds = new Set(signatures.map((sig) => sig.id))

  const sketchFallbackSrc = selectedSpecies?.id
    ? `./assets/card_${selectedSpecies.id}.png`
    : selectedSpecies?.outlineImg ?? ''
  const exhibitionSketchSrc = sketchDataUrl || sketchFallbackSrc

  const markImgFailed = (src) => {
    if (!src) return
    setFailedImgs((prev) => (prev[src] ? prev : { ...prev, [src]: true }))
  }

  const clearScheduledTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id))
      timersRef.current = []
    }
  }, [])

  const handleStartExhibition = () => {
    clearScheduledTimers()
    playStepSuccess()
    const activeSlogan = slogan.trim() || recommendations[0]
    if (!slogan.trim()) {
      onChangeSlogan?.(activeSlogan)
    }

    onChangeSignatures?.([])
    setIsExhibiting(true)

    const delays = [420, 1700, 2980]
    const accumulated = []
    NPC_VISITORS.forEach((npc, index) => {
      const timerId = window.setTimeout(() => {
        const entry = {
          id: npc.id,
          name: npc.name,
          speech: npc.makeSpeech(speciesName, activeSlogan),
          message: npc.makeGuestbook(speciesName, activeSlogan),
        }
        accumulated.push(entry)
        onChangeSignatures?.([...accumulated])
        if (index === NPC_VISITORS.length - 1) {
          setIsExhibiting(false)
          playCelebration()
        } else {
          playHeartSign()
        }
      }, delays[index])
      timersRef.current.push(timerId)
    })
  }

  const handleRestartClick = () => {
    clearScheduledTimers()
    setIsExhibiting(false)
    onRestart?.()
  }

  const hallwaySrc = './assets/hallway_bg.png'
  const hallwayFailed = Boolean(failedImgs[hallwaySrc])
  const bgSrc = selectedSpecies?.bgImg ?? ''
  const bgFailed = Boolean(bgSrc && failedImgs[bgSrc])

  return (
    <section
      id="step-exhibit"
      className={`campaign-scene${isAllSigned ? ' is-celebrating' : ''}`}
      aria-label="4. 전시 캠페인 단계"
    >
      {/* 상단 타이틀 & 서명(하트) 카운트 */}
      <div className="campaign-topbar">
        <div className="campaign-topbar__heading">
          <h2 className="campaign-topbar__title">
            학교 복도 {speciesName} 보호 전시 캠페인
          </h2>
          <p className="campaign-topbar__guide">
            캠페인 슬로건을 정하고 전시를 시작하면 친구들과 선생님이 찾아와
            하트 서명과 방명록을 남겨줘요!
          </p>
        </div>

        <div className="campaign-topbar__status">
          <span
            id="signature-heart-counter"
            className={`heart-pill${isAllSigned ? ' is-complete' : ''}`}
            aria-live="polite"
          >
            ♥ 서명 {signedCount} / {totalVisitors}
          </span>
        </div>
      </div>

      {/* 서명 3/3 달성 축하 배너 */}
      {isAllSigned && (
        <div
          id="campaign-celebration-banner"
          className="celebration-banner"
          role="status"
          aria-live="polite"
        >
          <div className="celebration-banner__text">
            <span className="celebration-banner__badge">
              🌿 생태 캠페인 대성공!
            </span>
            <strong className="celebration-banner__title">
              축하해요! {speciesName} 보호 서명 {signedCount}개가 모두 모여
              복도가 푸르게 빛나고 있어요!
            </strong>
          </div>
          <button
            id="btn-restart-game"
            type="button"
            className="campaign-btn campaign-btn--restart"
            onClick={handleRestartClick}
          >
            ↺ 처음부터 다시 하기
          </button>
        </div>
      )}

      {/* 학교 복도 전시장 무대 */}
      <div
        id="hallway-stage"
        className={`hallway-stage${isAllSigned ? ' is-bright-green' : ''}`}
      >
        {!hallwayFailed ? (
          <img
            src={hallwaySrc}
            alt="학교 복도 전시장 배경"
            className="hallway-stage__bg"
            draggable={false}
            onError={() => markImgFailed(hallwaySrc)}
          />
        ) : (
          <div className="hallway-stage__bg-fallback" aria-hidden="true" />
        )}

        <div className="hallway-stage__eco-glow" aria-hidden="true" />

        {/* 코르크 게시판 위 캠페인 슬로건 현수막 + 작품 2종 나란히 전시 */}
        <div className="exhibit-display">
          <div className="exhibit-banner">
            <span className="exhibit-banner__kicker">
              4학년 생태 미술 캠페인
            </span>
            <p id="exhibit-slogan-text" className="exhibit-banner__slogan">
              “{displaySlogan}”
            </p>
          </div>

          <div className="exhibit-works">
            {/* 왼쪽: 3단계 펼친 팝업북 */}
            <div className="exhibit-card exhibit-card--popup">
              <span className="exhibit-card__label">펼친 팝업북</span>
              <div className="mini-popup-book">
                {bgSrc && !bgFailed ? (
                  <img
                    src={bgSrc}
                    alt={`${speciesName} 팝업북 배경`}
                    className="mini-popup-book__bg"
                    draggable={false}
                    onError={() => markImgFailed(bgSrc)}
                  />
                ) : (
                  <div className="mini-popup-book__bg-fallback">
                    {selectedSpecies?.habitat ?? '서식지'}
                  </div>
                )}

                <div className="mini-popup-book__items">
                  {popupItems.map((item) => {
                    const useEmoji = !item.img || Boolean(failedImgs[item.img])
                    return (
                      <div
                        key={item.id}
                        className={`mini-popup-item mini-popup-item--${item.layer}${
                          item.kind === 'sketch'
                            ? ' mini-popup-item--sketch'
                            : ''
                        }`}
                        style={{ left: `${item.x}%`, top: `${item.y}%` }}
                      >
                        {useEmoji ? (
                          <span className="mini-popup-item__emoji">
                            {item.fallbackEmoji ?? '🌿'}
                          </span>
                        ) : (
                          <img
                            src={item.img}
                            alt={item.label}
                            className="mini-popup-item__img"
                            draggable={false}
                            onError={() => markImgFailed(item.img)}
                          />
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* 오른쪽: 2단계 세밀화 액자 */}
            <div className="exhibit-card exhibit-card--sketch">
              <span className="exhibit-card__label">
                {sketchDataUrl ? '내 세밀화' : `${speciesName} 도감`}
              </span>
              <div className="exhibit-sketch-frame">
                {exhibitionSketchSrc && !failedImgs[exhibitionSketchSrc] ? (
                  <img
                    src={exhibitionSketchSrc}
                    alt={`${speciesName} 세밀화 전시 작품`}
                    className="exhibit-sketch-frame__img"
                    draggable={false}
                    onError={() => markImgFailed(exhibitionSketchSrc)}
                  />
                ) : (
                  <span className="exhibit-sketch-frame__empty">🎨</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 차례로 등장하는 관람객 NPC 3명 + 말풍선 */}
        <div className="npc-layer" aria-live="polite">
          {NPC_VISITORS.map((npc) => {
            if (!visibleNpcIds.has(npc.id)) return null
            const sigEntry = signatures.find((s) => s.id === npc.id)
            const speechText =
              sigEntry?.speech ?? npc.makeSpeech(speciesName, displaySlogan)
            const useEmoji = Boolean(failedImgs[npc.img])

            return (
              <div
                key={npc.id}
                id={`npc-${npc.id}`}
                className={`npc-visitor ${npc.slotClass}`}
              >
                <div className="npc-bubble">
                  <span className="npc-bubble__heart" aria-hidden="true">
                    ♥
                  </span>
                  <p className="npc-bubble__text">{speechText}</p>
                </div>
                <div className="npc-figure">
                  {useEmoji ? (
                    <span className="npc-figure__emoji" aria-label={npc.name}>
                      {npc.fallbackEmoji}
                    </span>
                  ) : (
                    <img
                      src={npc.img}
                      alt={npc.name}
                      className="npc-figure__img"
                      draggable={false}
                      onError={() => markImgFailed(npc.img)}
                    />
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 캠페인 슬로건 입력 & 추천 문구 + 전시 시작하기 */}
      <div className="campaign-controls">
        <div className="slogan-box">
          <label htmlFor="campaign-slogan-input" className="slogan-box__label">
            캠페인 슬로건 만들기
          </label>
          <div className="slogan-box__row">
            <input
              id="campaign-slogan-input"
              type="text"
              className="slogan-input"
              maxLength={48}
              value={slogan}
              onChange={(e) => onChangeSlogan?.(e.target.value)}
              placeholder={`예: ${recommendations[0]}`}
            />
            <button
              id="btn-start-exhibition"
              type="button"
              className="campaign-btn campaign-btn--primary"
              disabled={isExhibiting}
              onClick={handleStartExhibition}
            >
              {isExhibiting
                ? '관람객이 오는 중...'
                : isAllSigned
                  ? '🎉 전시 다시 보기'
                  : '📢 전시 시작하기'}
            </button>
          </div>

          <div
            className="slogan-chips"
            role="group"
            aria-label="추천 캠페인 문구"
          >
            {recommendations.map((rec, idx) => {
              const isSelected = slogan === rec
              return (
                <button
                  key={idx}
                  id={`slogan-rec-${idx + 1}`}
                  type="button"
                  className={`slogan-chip${isSelected ? ' is-active' : ''}`}
                  onClick={() => {
                    playClick()
                    onChangeSlogan?.(rec)
                  }}
                >
                  추천 {idx + 1}. {rec}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* 방명록 카드 목록 */}
      <div className="guestbook-panel" aria-live="polite">
        <div className="guestbook-panel__header">
          <h3 className="guestbook-panel__title">
            전시 방명록 &amp; 응원 하트
          </h3>
          <span className="guestbook-panel__count">
            ♥ {signedCount} / {totalVisitors}명 참여
          </span>
        </div>

        {signatures.length === 0 ? (
          <p className="guestbook-empty">
            슬로건을 고르고 <strong>[전시 시작하기]</strong>를 누르면 친구들과
            선생님의 하트 서명과 방명록이 여기에 쌓여요!
          </p>
        ) : (
          <ul className="guestbook-list">
            {signatures.map((sig) => (
              <li key={sig.id} className="guestbook-item">
                <span className="guestbook-item__heart" aria-hidden="true">
                  ♥
                </span>
                <div className="guestbook-item__body">
                  <strong className="guestbook-item__author">{sig.name}</strong>
                  <p className="guestbook-item__msg">{sig.message}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default CampaignScene
