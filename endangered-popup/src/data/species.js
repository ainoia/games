/**
 * 4학년 미술 학습 게임 「움직이는 멸종 위기 팝업 도감」 생물 데이터
 *
 * 이미지 파일은 생성하지 않고 경로만 미리 정의합니다.
 * 추후 아래 경로에 맞춰 public/assets/ 폴더에 PNG 이미지를 넣어 주세요:
 * - public/assets/outline_otter.png
 * - public/assets/habitat_otter.png
 * - public/assets/outline_squirrel.png
 * - public/assets/habitat_squirrel.png
 * - public/assets/outline_fir.png
 * - public/assets/habitat_fir.png
 */
export const SPECIES = [
  {
    id: 'otter',
    name: '수달',
    habitat: '맑은 하천과 강가 바위틈',
    hints: [
      '발가락 사이의 물갈퀴와 길고 굵은 꼬리의 곡선을 자세히 관찰해 보세요.',
      '물속에서도 젖지 않는 촘촘한 갈색 털의 결을 짧은 선으로 표현해 보세요.',
    ],
    outlineImg: './assets/outline_otter.png',
    bgImg: './assets/habitat_otter.png',
  },
  {
    id: 'squirrel',
    name: '하늘다람쥐',
    habitat: '깊은 산속 침엽수·활엽수림 나무 구멍',
    hints: [
      '앞다리와 뒷다리 사이를 잇는 얇은 비막과 크고 동그란 눈의 비례를 살펴보세요.',
      '부드럽고 복슬복슬한 회갈색 털과 납작하고 넓은 꼬리의 질감을 살려 보세요.',
    ],
    outlineImg: './assets/outline_squirrel.png',
    bgImg: './assets/habitat_squirrel.png',
  },
  {
    id: 'fir',
    name: '구상나무',
    habitat: '한라산·지리산 등 높은 산의 아고산대',
    hints: [
      '위로 곧게 솟은 원뿔 모양의 수형과 층층이 퍼진 가지의 리듬을 찾아보세요.',
      '끝이 살짝 패인 짧은 바늘잎과 위로 달리는 솔방울의 형태를 세밀하게 그려 보세요.',
    ],
    outlineImg: './assets/outline_fir.png',
    bgImg: './assets/habitat_fir.png',
  },
]

export const STEPS = [
  { id: 'explore', number: 1, label: '탐험' },
  { id: 'sketch', number: 2, label: '세밀화' },
  { id: 'popup', number: 3, label: '팝업북' },
  { id: 'exhibit', number: 4, label: '전시 캠페인' },
]
