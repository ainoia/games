/* 배움 놀이터 배경음악: 게임마다 지어 둔 곡을 그 자리에서 연주해 들려준다 (소리 파일 없음)
   - guide.js가 이 파일을 불러온다. 게임에 따로 넣을 것은 없다.
   - 처음 화면을 누른 뒤부터 나온다. 일시정지하면 함께 멈추고, 일시정지 메뉴의 [배경음악] 버튼으로 끈다.
     끄면 이 태블릿의 다른 게임에서도 꺼진 채로 있다. 게임에 소리 버튼이 있으면 그 버튼을 꺼도 음악이 멈춘다.
   - 새 게임: 아래 SONG에 폴더 이름으로 곡을 더한다. 없으면 basic이 나온다.
     게임이 스스로 음악을 연주하면 OWN에 폴더 이름을 더한다(두 음악이 겹치지 않게).
     게임에 소리 버튼이 있으면 MUTE에 소리가 꺼졌는지 알려 주는 함수를 더한다.
   곡 적는 법: a, b는 가락 8마디씩. C~B는 가온 도부터, c~b는 한 옥타브 위, '는 또 위, z는 쉼표, ^는 올림, _는 내림,
     숫자는 길이(1이 8분음표). ch는 화음 16개, m은 한 마디의 8분음표 수, tr은 조옮김, sw는 통통 튀는 리듬. A A B A로 연주한다. */
(function(){
  var PAGE=typeof document!=='undefined',W=PAGE?window:self,D=PAGE?document:null;if(W.BaeumMusic)return;
  var ME=PAGE&&D.currentScript&&D.currentScript.src||'',K=W.__baeumGameKey||location.pathname.replace(/\/(index\.html)?$/,'').split('/').pop();
  var OWN='toy-symphony imaginary-creature-lab angle-kingdom sentence-detective starlight-library hogisim-art byeolharang climate-machine decimal-fishing dongne drop-kingdom eco-guardian gas-balloon graph-truck gyoryu kkoma-museum magnet-lab nanum pair-cards rule-temple sandeul-village sketch10 sky-architect star-explorer'.split(' ');

  var SONG={
  'lumi-village':{n:'햇살 공방',bpm:82,m:8,tr:0,l:'box',l2:'fl',ac:'arp',dr:'',pad:1,ch:'C Em Am F Dm C F G Am F Em C Dm F G C',a:"e2 z g a2 e2|B2 d2 g4|c2 e2 a2 g2|f3 e c4|a2 f2 d2 f2|e3 g c'4|a2 g2 f2 c2|d2 B2 G4",b:"a2 e2 c2 e2|f2 z a c'4|b2 g2 e2 g2|c'3 b g4|f2 d2 a2 f2|a3 c' f4|g2 d2 B2 d2|c6 z2"},
  'meokbit-studio':{n:'먹빛 공방',bpm:76,m:8,tr:0,l:'plk',l2:'fl',ac:'arp',dr:'soft',
    ch:'C Am F C G Am F C Am F C G F Am G C',
    a:"c2 g2 a2 g2|e2 d2 c3 z|F2 c2 d2 e2|g2 e2 d3 z|G2 d2 e2 g2|a2 e2 c3 z|f2 e2 d2 G2|c6 z2",
    b:"a2 g2 e2 c2|f2 a2 c'3 z|g2 e2 c2 d2|B2 d2 g3 z|f2 c2 a2 f2|e2 a2 g3 z|d2 B2 G2 d2|c6 z2"},
  'basic':{n:'배움 놀이터',bpm:112,m:8,tr:0,l:'mar',l2:'fl',ac:'oom',dr:'pop',
    ch:'C F Am G C F G C Am Em F C Dm Am G G',
    a:"G2 c e g2 e2|a2 f c f4|e2 a e c2 e2|d4 z4|G2 c e g2 c'2|a2 c' a f4|g2 d B d2 f2|e4 z4",
    b:"c'2 a2 e4|b2 g2 e4|a2 f2 c2 f2|g4 z4|f2 d2 A2 d2|e2 c2 A4|d2 g2 b2 a2|g4 z4"},
  /* ---------- 수학 ---------- */
  'angle-racing':{n:'각도 레이싱',bpm:152,m:8,tr:-3,l:'sq',l2:'brs',ac:'eig',dr:'drive',
    ch:'C C F G Am F G G F G Em Am F G C C',
    a:"c2 G c z e2 c|d c2 G4 z|f2 c f z a2 f|g f2 d4 z|e2 c e z a2 e|f e2 c4 z|g2 d g z b2 g|a g f d4 z",
    b:"a2 a g f2 c2|b2 b a g2 d2|g2 g f e2 B2|c2 e a4 z|a2 a g f2 a2|b2 a b d'2 b2|c'4 g2 e2|c4 z4"},
  'gold-city':{n:'황금 도시 경매왕',bpm:100,m:8,tr:0,l:'plk',l2:'fl',ac:'arp',dr:'hand',
    ch:'Am Am G Am F G E E C G Am Em F G Am Am',
    a:"A2 c B A2 E2|A B c d e4|d2 B G B2 d2|c B A G A4|f2 e d c2 f2|g2 f e d4|e2 ^G2 B2 d2|e4 z4",
    b:"g2 e c g2 a2|b2 a g d4|c'2 b a e2 a2|b2 g e B4|a2 f c f2 a2|g2 d B d2 g2|e2 d c B2 A2|A4 z4"},
  'chilsungmon':{n:'칠성몬 go',bpm:128,m:8,tr:-3,l:'sq',l2:'fl',ac:'eig',dr:'pop',
    ch:'C G Am F C G F G Am Em F C F C Dm G',
    a:"G2 c2 d2 e2|d3 B G4|c2 e2 a2 g2|f3 e c4|e2 g2 c'2 b a|g3 d B4|a2 f2 c2 f2|g4 z4",
    b:"e2 a2 a b c'2|b2 g2 e4|f2 a2 a g f2|e2 g2 c4|a2 c'2 a2 f2|g2 e2 c2 e2|d e f g a2 f2|g4 d2 G2"},
  'polygon-kingdom':{n:'다각형 왕국',bpm:104,m:8,tr:-2,l:'plk',l2:'fl',ac:'arp',dr:'hand',
    ch:'C G Am Em F C Dm G Am Em F C Dm Am G G',
    a:"c2 e g e2 c2|B2 d g d4|c2 e a e2 c2|B2 e g e4|a2 f c f2 a2|g2 e c e4|f2 d A d2 f2|g4 z4",
    b:"a2 c' a e2 c2|g2 b g e4|f2 a c' a2 f2|e2 g c' g4|d2 f a f2 d2|c2 e a e4|g2 d B d2 g2|g4 d2 G2"},
  'nemo':{n:'네모 구조대',bpm:138,m:8,tr:-5,l:'brs',l2:'sq',ac:'eig',dr:'march',
    ch:'C F C G Am F G G F G C Am F G C C',
    a:"c2 c2 G c e2|f3 e c4|e2 e2 c e g2|d3 e d4|c2 e2 a2 g e|f3 g a4|g2 f2 d2 B2|g4 z4",
    b:"a3 f c2 f2|b3 g d2 g2|c'3 b g2 e2|a4 e2 c2|f3 g a2 c'2|b3 a g2 d2|e2 g2 c'4|c'4 z4"},
  'polyland':{n:'다각형 땅따먹기',bpm:120,m:8,tr:-4,l:'mar',l2:'plk',ac:'oom',dr:'pop',
    ch:'C Em F G C Em F G Am F C G Am F D G',
    a:"c G c e g2 e2|g2 e B e2 z2|a f c f a2 f2|d g d B G2 z2|c G c e g2 c'2|b2 g e B2 z2|a g f e f2 a2|g2 d2 g2 z2",
    b:"c'2 a e a2 c'2|a2 f c f4|g2 e c e2 g2|b2 g d g4|c' b a e a2 c'2|a g f c f2 a2|d' a ^f a d'2 a2|b2 g4 z2"},
  'linerunner':{n:'꺾은선 러너',bpm:140,m:8,tr:-3,l:'sq',l2:'mar',ac:'eig',dr:'drive',
    ch:'C G Am F C G F G F G C Am F G C C',
    a:"e e z e d c z G|d d z d B G z2|c c z c e a z g|f2 c2 A2 z2|e e z g c' g z e|d d z g b g z2|a g f c f2 a2|g4 z4",
    b:"a2 f a c'2 a2|b2 g b d'2 b2|c'2 g e g2 c'2|a4 e4|f g a f c2 f2|g a b g d2 g2|c' g e g c'2 e'2|c'4 z4"},
  'fraction-pizza':{n:'분수 피자 가게',bpm:176,m:6,tr:0,l:'mnd',l2:'acd',ac:'jig',dr:'tamb',
    ch:'Am Am E Am Dm Am E Am C G C G F C E Am',
    a:"e2 d c B A|e2 f e2 c|B2 c d c B|c2 B A2 E|f2 e d c d|e2 d c2 A|B c B ^G A B|A3 z3",
    b:"g2 e c2 e|g a g d3|e2 g c'2 g|b a b g3|a2 f c2 f|g2 e c2 e|^g2 e B2 d|c2 B A3"},
  /* ---------- 과학 ---------- */
  'bio-lab':{n:'생명과학 연구소',bpm:104,m:8,tr:-3,l:'mar',l2:'ep',ac:'stab',dr:'soft',
    ch:'C E Am F C Am Dm G F C Dm Am F C D G',
    a:"E2 z G c2 z B|B2 z ^G E4|A2 z c e2 d c|A4 z2 F2|E2 z G c2 z e|d c2 A4 z|F2 A2 d2 c A|B2 G4 z2",
    b:"f2 z c A2 c2|e2 z c G4|d2 z A F2 A2|c2 e2 a4|a2 z f c2 f2|g2 z e c4|^f2 d2 A2 d2|g4 z2 G2"},
  'magic-island':{n:'꿈틀꿈틀 마법의 섬',bpm:92,m:6,tr:0,l:'fl',l2:'box',ac:'arp',dr:'',pad:1,
    ch:'C Em F G C Am Dm G F C F C Dm Am D G',
    a:"g4 e2|b4 g2|a2 c'2 a2|g6|e4 g2|c'4 a2|f2 a2 f2|d6",
    b:"c'4 a2|g4 e2|a2 f2 c2|e6|f4 a2|e4 c2|^f2 a2 d'2|b6"},
  /* ---------- 국어: 글을 읽는 데 거슬리지 않게 느리고 성기다 ---------- */
  'story-detective':{n:'이야기 탐정단과 글자 도둑',bpm:98,m:8,tr:-2,sw:1,l:'ep',l2:'fl',ac:'stab',ba:'walk',dr:'brush',
    ch:'Am Am E E Dm Am E Am F C F C Dm Am E E',
    a:"A2 z c e2 z2|a ^g a e c2 z2|B2 z d ^g2 z2|f e d B ^G2 z2|d2 z f a2 z2|g e c A e2 z2|B c B ^G E2 ^G2|A4 z4",
    b:"c'2 a f c2 z2|g2 e c G2 z2|a2 f c A2 c2|e4 z4|f2 d A d2 f2|e2 c A c2 e2|^g2 e B e2 ^g2|b4 z4"},
  'opinion-park':{n:'의견 놀이공원',bpm:160,m:6,tr:0,l:'acd',l2:'box',ac:'waltz',dr:'tri',
    ch:'C C G G Dm G C G F C D G F C G C',
    a:"g2 e2 c2|e2 g2 c'2|b2 g2 d2|g4 z2|f2 d2 A2|d2 f2 b2|c'2 g2 e2|d4 z2",
    b:"a2 b2 a2|g4 e2|^f2 g2 a2|b4 d'2|c'2 a2 f2|g2 e2 c2|d2 f2 b2|c'4 z2"},
  'fog-island':{n:'안개섬 생물 관찰단',bpm:78,m:8,tr:0,l:'fl',l2:'box',ac:'arp',dr:'',pad:1,
    ch:'Am F C G Am F Dm E F C G Am F C Dm E',
    a:"e4 c2 B2|A6 z2|G4 c2 e2|d6 z2|e4 a2 g2|f4 c2 A2|d4 f2 d2|e6 z2",
    b:"a4 f2 c2|g4 e2 c2|d4 g2 b2|a6 z2|c'4 a2 f2|g4 e2 c2|f2 e2 d2 A2|B4 ^G4"},
  'robot-errand':{n:'로봇 심부름',bpm:114,m:8,tr:-3,l:'sq',l2:'mar',ac:'stab',dr:'soft',
    ch:'C C F F G G C G Am Am Em Em F F G G',
    a:"c z c z G z c z|e c z G c2 z2|f z f z c z f z|a f z c f2 z2|g z d z B z d z|g b z g d2 z2|e g z e c z e z|d B z G z4",
    b:"a2 z e c e a2|c' b a e z4|g2 z e B e g2|b a g e z4|f2 z c A c f2|a g f c z4|g2 z d B d g2|b g d B G2 z2"},
  'book-studio':{n:'책 방송국',bpm:94,m:8,tr:-2,sw:1,l:'ep',l2:'plk',ac:'stab',ba:'walk',dr:'brush',
    ch:'C Am Dm G Em Am Dm G F G Em Am Dm G C C',
    a:"G2 E G c3 z|B A G E2 z3|F2 D F A3 z|G F E D2 z3|G2 B G e3 z|d c A E2 z3|F2 A c d2 c A|B2 G4 z2",
    b:"A2 c A f3 z|e d B G2 z3|G2 B e g3 z|e d c A2 z3|d2 f d a2 g f|g f d B2 z3|c2 e g e2 d B|c4 z4"},
  'memory-tower':{n:'기억의 탑',bpm:108,m:8,tr:0,l:'box',l2:'ep',ac:'oom',dr:'soft',
    ch:'Am E Am E F C Dm E C G F C F C E E',
    a:"A2 e A c2 B A|^G2 e ^G B2 z2|c2 e c a2 g e|^g2 e B e2 z2|f2 a f c2 f2|e2 g e c2 z2|d f a f d2 A2|B2 ^G2 E2 z2",
    b:"g2 g e c2 e2|d2 g d B4|a2 a f c2 f2|g2 e2 c4|f a c' a f2 c2|e g c' g e2 c2|B e ^g b ^g2 e2|e4 z4"},
  'chalk-school':{n:'분필 학교',bpm:104,m:8,tr:-5,l:'glk',l2:'fl',ac:'oom',dr:'soft',
    ch:'C F C G C F G C G C G C F C D G',
    a:"c2 c d e2 g2|a2 g e f4|e2 e d c2 e2|d4 z2 G2|c2 c d e2 g2|a2 b c' a4|g2 f2 d2 B2|c4 z4",
    b:"d2 d e d2 B2|e2 d c G4|d2 d e f2 d2|e4 z2 g2|a2 g f a2 c'2|g2 e c e4|^f2 e d a2 ^f2|g4 z4"},
  'rewind-school':{n:'하루 되감기 학교',bpm:112,m:8,tr:0,l:'box',l2:'fl',ac:'oom',dr:'march',
    ch:'C F G C Am F G G C F Em Am F G C C',
    a:"G2 c2 e2 c2|A2 c2 f4|B2 d2 g2 f2|e4 z4|A2 c2 e2 c2|f2 e2 d2 c2|B2 c2 d2 e2|d4 z4",
    b:"e2 g2 c'2 g2|f2 a2 c'4|b2 g2 e2 g2|a4 z4|f2 a2 c'2 a2|g2 b2 d'2 b2|c'2 g2 e2 d2|c4 z4"},
  'heart-train':{n:'마음 우체국 기차',bpm:112,m:8,tr:0,l:'acd',l2:'fl',ac:'oom',dr:'soft',
    ch:'C C F G C Am Dm G F C G C F Am D G',
    a:"c2 e g e2 c2|G2 c e c4|f2 a f c2 A2|B2 d g d4|c2 e g c'2 g2|a2 g e c4|d2 f a f2 d2|g4 z4",
    b:"a2 c' a f2 c2|g2 e c e4|d2 g b g2 d2|e2 g e c4|f2 a c' a2 f2|e2 a c' a4|^f2 a d' a2 ^f2|g4 d2 G2"},
  'letter-island':{n:'우리말 글자 섬',bpm:132,m:6,tr:0,l:'gay',l2:'fl',ac:'drone',dr:'jang',
    ch:'C C F C Am Am G C F C Am G F C G C',
    a:"c3 d2 e|g3 g2 a|a2 c' a2 g|g6|e3 a2 g|e2 d c2 A|d2 e d2 G|c6",
    b:"c'3 a2 g|g2 a e3|a2 g e2 c|d6|a3 c'2 a|g2 e c2 e|d2 e g2 d|c6"},
  'shadow-theater':{n:'그림자 극장',bpm:96,m:6,tr:-2,l:'gay',l2:'fl',ac:'drone',dr:'jang',
    ch:'Am Am G Am C G Em Am C C Am G F C Em Am',
    a:"A3 c2 d|e3 e2 g|d2 e d2 B|A6|c3 e2 g|d2 B G3|e2 d B2 G|A6",
    b:"g3 a2 g|e2 g c'3|a2 g e2 c|d6|a3 c'2 a|g2 e c3|B2 d e2 B|A6"},
  'dino-color':{n:'알록달록 친구들',bpm:108,m:8,tr:0,l:'mar',l2:'box',ac:'oom',dr:'wood',
    ch:'C F C G C F G C F C Dm G Em Am G G',
    a:"c2 e2 g2 e2|f2 a2 g4|e2 g2 e2 c2|d4 z4|c2 e2 g2 e2|f2 a2 c'4|b2 g2 d2 B2|c4 z4",
    b:"a2 f2 c2 f2|g2 e2 c4|f2 d2 A2 d2|B4 G4|g2 e2 B2 e2|a2 e2 c4|d2 e2 f2 a2|g4 z4"},
  'add-color':{n:'덧셈 색칠 다이어리',bpm:92,m:8,tr:2,l:'box',l2:'fl',ac:'arp',dr:'soft',
    ch:'C Em F G C Am Dm G F G Em Am F C Dm G',
    a:"e2 g2 c'2 g2|b2 g2 e4|a2 f2 c2 f2|g4 d4|e2 g2 c'2 e2|c'2 a2 e4|f2 a2 d2 f2|d4 z4",
    b:"a2 c'2 a2 f2|b2 g2 d4|g2 e2 B2 e2|a4 e4|f2 a2 c'2 a2|g2 e2 c4|d2 f2 a2 f2|g4 z4"},
  'story-relay':{n:'문장 무덤 릴레이',bpm:90,m:8,tr:0,l:'box',l2:'ep',ac:'arp',dr:'',pad:1,
    ch:'Am Dm E Am F Dm E E C G Am F C G E E',
    a:"A3 c e4|d3 f a4|^g3 e B4|c3 B A4|f3 a c'4|a3 f d4|e3 ^g b4|e4 z4",
    b:"g3 e c4|d3 g b4|a3 e c4|f3 c A4|e3 g c'4|b3 g d4|B3 e ^g4|e4 z4"},
  /* ---------- 미술: 천천히 떠올리는 오르골 ---------- */
  'memory-pieces':{n:'기억의 조각',bpm:88,m:6,tr:0,l:'box',l2:'fl',ac:'arp',dr:'',pad:1,
    ch:'C Am F G Em Am Dm G F G Em Am F C G C',
    a:"g4 e2|c'4 a2|a2 g f2|d6|g4 b2|a4 e2|f2 a2 f2|g6",
    b:"a4 c'2|b4 g2|g2 e2 b2|a6|c'2 a2 f2|g4 e2|d2 g2 b2|c'6"},
  /* 캐릭터 빌리지: 마을을 거니는 곡, 그리고 축제 때 게임이 직접 트는 곡 */
  'character-village':{n:'캐릭터 빌리지',bpm:108,m:8,tr:-3,sw:1,l:'fl',l2:'mar',ac:'oom',dr:'brush',
    ch:'C Am F G C Em Dm G F G Em Am Dm F G G',
    a:"G2 c e g3 e|a2 g e c4|f2 e d c2 A2|d4 G4|G2 c e g3 a|b2 g e B4|d2 f a g2 f2|d4 z4",
    b:"a2 c' a f2 c2|b2 g d g4|g2 b g e2 g2|a2 e c A4|d2 f d a2 f2|c'2 a f c4|d2 e f g2 b2|g4 z4"},
  'character-village-fest':{n:'캐릭터 축제',bpm:132,m:8,tr:0,l:'brs',l2:'fl',ac:'eig',dr:'march',
    ch:'C G Am Em F C Dm G Am F C G F C G C',
    a:"c2 e g c'2 g2|b2 g d g4|a2 e c a2 c'2|b2 g e g4|a2 f a c'2 a2|g2 e c g4|f2 a f d2 f2|g4 z2 G2",
    b:"c'2 a e a2 c'2|c'2 a f a4|g2 c' g e2 g2|b2 g d b4|a2 c' a f2 a2|g2 e g c'4|d'2 b g b2 d'2|c'4 z4"},
  /* ---------- 사회 ---------- */
  'daegu':{n:'대구 한 바퀴',bpm:116,m:8,tr:-3,sw:1,l:'fl',l2:'mar',ac:'oom',dr:'brush',
    ch:'C Am F G C Am Dm G F G Em Am F Fm C G',
    a:"g3 e c2 e2|a3 e c4|a2 g f c2 f2|g4 z2 d2|g3 e c2 e2|c'3 b a4|f2 a f d2 f2|d4 z4",
    b:"a a z f c2 f2|b b z g d2 g2|g2 e2 B2 e2|c4 z2 e2|f2 a2 c'2 a2|_a2 f2 c4|e2 g2 e2 c2|d2 B2 G4"},
  'town-meeting':{n:'모두의 마을 회의',bpm:100,m:8,tr:-1,l:'plk',l2:'fl',ac:'arp',dr:'soft',
    ch:'C F G C Am Dm G G F C G Am F C G C',
    a:"G2 c2 e3 d|c2 A2 F4|G2 B2 d3 e|e4 z4|e2 a2 a2 g e|f2 d2 A4|B2 d2 g2 f2|d4 z4",
    b:"a2 a g f2 c2|e2 g2 e4|d2 d e g2 d2|c2 e2 a4|a2 c' a f2 a2|g2 e2 c4|d e d B G2 B2|c4 z4"},
  'village-solver':{n:'우리 마을 해결사',bpm:108,m:8,tr:-2,sw:1,l:'fl',l2:'ep',ac:'oom',dr:'brush',
    ch:'C Am F G Em Am Dm G F G Em Am Dm G C C',
    a:"e2 z c G2 c2|e2 d c A4|f2 z c A2 c2|d4 z2 G2|g2 z e B2 e2|a2 g e c4|f2 e d A2 d2|d2 B2 G4",
    b:"a2 f a c'3 a|b2 g d g4|g2 e g b3 g|a2 e c e4|f2 d f a3 f|g2 d B d4|c2 e g e2 d2|c4 z4"},
  /* ---------- 겨울 안전 ---------- */
  'winter-safety':{n:'출동! 겨울 안전 대장',bpm:112,m:8,tr:-3,l:'glk',l2:'mar',ac:'oom',dr:'sleigh',
    ch:'C F C G C F G C F C G C F C D G',
    a:"c2 e2 g4|a2 f2 c4|g2 e2 c2 e2|d4 z4|c2 e2 g4|a2 c'2 a4|g2 f2 d2 B2|c4 z4",
    b:"f2 f2 a2 f2|e2 e2 g4|d2 d2 g2 d2|e2 g2 c'4|a2 a2 c'2 a2|g2 e2 c4|d2 ^f2 a2 ^f2|g4 z4"},
  'safety-lab':{n:'겨울 안전 연구소',bpm:104,m:8,tr:-2,l:'box',l2:'ep',ac:'arp',dr:'sleigh',
    ch:'C G F G C Am F G F C Dm C F Em Dm G',
    a:"e2 g e c2 G2|d2 g d B4|c2 f c A2 c2|B2 d2 G4|e2 g e c'2 b2|a2 e2 c4|f2 a f c2 f2|g4 z4",
    b:"a2 f2 c2 f2|g2 e2 c4|f2 e d A2 d2|e4 z2 g2|a2 b c' a2 f2|g2 b2 e4|f e d c d2 f2|g2 d2 B2 z2"},
  'frost-city':{n:'겨울 도시 수호대',bpm:126,m:8,tr:-3,l:'brs',l2:'glk',ac:'eig',dr:'drive',pad:1,
    ch:'Am F C G Am F Dm E F G Am C F G E E',
    a:"A2 e2 e2 d c|c3 A f4|e2 g2 e2 c2|d3 B G4|A2 e2 a2 b c'|a3 f c4|d2 f2 a2 f2|e4 ^G2 B2",
    b:"f2 a2 c'3 a|b2 g2 d4|e2 a2 c'2 e'2|g4 e2 z2|f2 a2 c'2 a2|b3 g d'4|e'2 b2 ^g2 b2|e4 z4"},
  /* ---------- 함께 놀기 ---------- */
  'gagaball':{n:'가가볼 대작전',bpm:126,m:8,tr:-2,l:'mar',l2:'sq',ac:'stab',dr:'drive',
    ch:'C F C G C F G C Am D Am D F C Dm G',
    a:"c z c e z g z g|a z f c z f a2|g z e c z e g z|d z d e d2 z2|c z c e z g z c'|a z c' a f2 z2|g f d B z G B d|c2 z2 c2 z2",
    b:"a2 e a z e c2|a2 ^f d z ^f a2|c'2 a e z a c'2|b a ^f d z4|a2 f c z f a2|g2 e c z e g2|f e d f a2 f2|g z g z g2 z2"},
  'snowball':{n:'눈싸움 대작전',bpm:144,m:8,tr:-3,l:'glk',l2:'brs',ac:'oom',dr:'sleigh',
    ch:'C Am F G C Am Dm G F F C C D D G G',
    a:"g g e g c'2 g2|a a e a c'4|a a f a c'2 a2|b2 g2 d4|g g e g c'2 e'2|c' b a g e4|f f d f a2 f2|g2 f2 d2 B2",
    b:"a2 f2 c2 f2|a c' a f c4|g2 e2 c2 e2|g c' g e c4|^f2 d2 A2 d2|^f a ^f d A4|g2 b2 d'2 b2|g4 z4"},
  'catchmind':{n:'캐치마인드',bpm:122,m:8,tr:-1,l:'plk',l2:'mar',ac:'oom',dr:'pop',
    ch:'C C G G Dm G C G Am Em F C Dm Am D G',
    a:"e c G c e2 c2|e f e c G2 z2|d B G B d2 B2|d e d B G2 z2|f d A d f2 e d|g f d B G2 B2|c e g e c'2 g2|f d B G z4",
    b:"a2 e2 c e a2|g2 e2 B e g2|f2 c2 A c f2|e4 g2 z2|f e d c d2 A2|e d c B c2 A2|^f2 d ^f a2 ^f2|g2 d2 B2 G2"},
  'omok':{n:'오목 대작전',bpm:84,m:8,tr:0,l:'gay',l2:'fl',ac:'drone',dr:'wood',
    ch:'Am C F Am Dm Am G Am C G Am Em F C G Am',
    a:"A4 c2 d2|e4 g2 e2|c'4 a2 g2|e6 z2|d4 f2 a2|e4 c2 A2|d2 B2 G2 d2|c2 B2 A4",
    b:"g4 e2 g2|d4 B2 d2|c'4 a2 e2|g4 e4|a4 c'2 a2|g4 e2 c2|d2 e2 d2 B2|A6 z2"},
  'rune-forest':{n:'룬의 숲 서바이벌',bpm:134,m:8,tr:-2,l:'plk',l2:'brs',ac:'eig',dr:'drive',pad:1,
    ch:'Am Am F G Am Am F E Dm Am F C Dm Am F E',
    a:"A c e c A2 e2|a2 g e c4|A c f c A2 c2|d2 B2 G4|A c e c e2 a2|c'2 b a e4|f2 e c A2 c2|B2 ^G2 E4",
    b:"d2 f2 a3 f|e2 c2 A4|c2 f2 a3 g|g2 e2 c4|f2 a2 d'3 a|c'2 a2 e4|f2 c2 A2 f2|e4 ^g4"}
  };

  SONG['heart-train-legacy']=SONG['heart-train'];
  SONG['art4-2-7-dancheong']=SONG['meokbit-studio'];
  SONG['endangered-popup']={n:'숲과 강가의 팝업 도감',bpm:86,m:8,tr:0,l:'fl',l2:'box',ac:'arp',dr:'',pad:1,
    ch:'C G Am Em F C Dm G C Em Am F Dm G C C',
    a:"e2 g2 a2 g2|d2 B2 G4|c2 e2 a2 g2|e2 B2 G4|a2 f2 c2 f2|e2 g2 c'4|d2 f2 a2 f2|g4 z4",
    b:"g2 e2 c2 e2|b2 g2 e4|a2 c'2 a2 e2|f2 a2 c'4|a2 f2 d2 f2|g2 d2 B2 d2|e2 g2 c'2 g2|c'6 z2"};
  SONG['photo-magazine']={n:'찰칵! 주니어 포토 매거진',bpm:106,m:8,tr:0,sw:1,l:'mar',l2:'fl',ac:'oom',dr:'brush',
    ch:'C Am F G C Em Dm G F G Em Am Dm F G C',
    a:"G2 c e g2 e2|a2 g e c4|f2 a f c2 A2|d2 B G d4|G2 c e g2 c'2|b2 g e B4|f2 e d c2 A2|g4 z4",
    b:"a2 c' a f2 c2|b2 g d g4|g2 b g e2 g2|a2 e c A4|d2 f a f2 d2|c'2 a f c4|d2 g b g2 d2|c4 z4"};
  SONG['pre-grade1']={n:'매일 30분 예비 초1 스마트 학습지',bpm:94,m:8,tr:0,l:'box',l2:'mar',ac:'arp',dr:'soft',
    ch:'C G Am F C F G C F C Dm G C Am F G',
    a:"c2 e2 g2 e2|d2 B2 G4|c2 e2 a2 g2|f3 e c4|e2 g2 c'2 g2|a2 f2 c4|d2 g2 f2 d2|e4 z4",
    b:"a2 f2 c2 f2|g2 e2 c4|f2 d2 A2 d2|g3 f d4|e2 g2 c'2 g2|a2 e2 c4|f2 a2 g2 d2|c6 z2"};
  SONG['popbeat']={n:'팝비트 리듬!',bpm:124,m:8,tr:0,l:'mar',l2:'sq',ac:'eig',dr:'pop',
    ch:'C G Am F C G F G F G Em Am Dm G C C',
    a:"e2 g2 c'2 g2|b2 g2 d4|a2 e2 c2 e2|f2 a2 c'4|e2 g2 c'2 e'2|d'2 b2 g4|a2 f2 c2 f2|g4 z4",
    b:"a2 c'2 a2 f2|b2 d'2 b2 g2|g2 b2 g2 e2|a4 e4|f2 a2 d'2 a2|g2 b2 d'2 g2|c'2 g2 e2 g2|c'4 z4"};
  SONG['lucky-eco-defense']={n:'운빨 생태계 디펜스',bpm:116,m:8,tr:-2,l:'fl',l2:'mar',ac:'arp',dr:'hand',pad:1,
    ch:'Am F C G Am Dm E Am F C G Am Dm F E Am',
    a:"e2 a2 g2 e2|f3 e c4|e2 g2 c'2 b2|g4 d4|e2 a2 c'2 b2|a2 f2 d4|e2 ^g2 b2 a2|a4 z4",
    b:"a2 c'2 a2 f2|g2 c'2 g2 e2|d2 g2 b2 g2|a2 e2 c4|f2 a2 d'2 a2|c'2 a2 f4|b2 ^g2 e2 ^g2|a6 z2"};
  SONG['fourcut-booth']={n:'찰칵! 내 맘대로 네컷',bpm:114,m:8,tr:0,sw:1,l:'mar',l2:'glk',ac:'oom',dr:'pop',
    ch:'C Am F G C Em F G F G Em Am Dm F G C',
    a:"e2 g c' g2 e2|a2 e c e4|f2 a c' a2 f2|g2 d B d4|e2 g c' e'2 c'2|b2 g e g4|a2 f c f2 a2|g4 z4",
    b:"a2 c' a f2 c2|b2 d' b g4|g2 b g e2 g2|a2 e c e4|f2 a d' a2 f2|a2 c' a f4|g2 d B d2 g2|c'6 z2"};
  SONG['lucky-arbor-day-defense']={n:'운빨 식목일 디펜스',bpm:112,m:8,tr:2,l:'fl',l2:'mar',ac:'arp',dr:'hand',pad:1,
    ch:'C G Am Em F C Dm G C Em F G Am F G C',
    a:"g2 e2 c2 e2|d2 g2 b2 g2|a2 e2 c2 e2|b2 g2 e4|f2 a2 c'2 a2|g2 e2 c4|d2 f2 a2 f2|g4 z4",
    b:"e2 g2 c'2 g2|b2 g2 e4|f2 a2 c'2 a2|d'2 b2 g4|c'2 a2 e2 a2|a2 f2 c2 f2|g2 b2 d'2 b2|c'6 z2"};
  SONG['parents-day-overcooked']={n:'비밀 작전! 깜짝 어버이날 대소동',bpm:124,m:8,tr:2,l:'mar',l2:'glk',ac:'oom',dr:'pop',sw:1,
    ch:'C G Am F C G F G F G Em Am Dm G C G',
    a:"c'2 g e g|b2 g d g|a2 e c e|f2 a c' a|g2 c' e' c'|d'2 b g2|a2 f c' a|g4 z4",
    b:"a2 c' f' c'|b2 d' g' d'|g2 b e' b|a2 c' e' c'|f2 a d' a|g2 b d' b|c'2 g e' c'|g4 z4"};
  SONG['timeslip-may15']={n:'타임슬립! 사라진 5월 15일을 찾아라',bpm:104,m:8,tr:0,l:'glk',l2:'fl',ac:'arp',dr:'hand',pad:1,
    ch:'Am F C G Dm Am E Am F G Em Am Dm E Am Am',
    a:"e2 a2 c'2 b2|a3 g f4|e2 g2 c'2 g2|b2 g2 d4|f2 a2 d'2 c'2|b2 a2 e4|^g2 b2 e'2 b2|a4 z4",
    b:"a2 c'2 f'2 c'2|g2 b2 d'2 b2|e2 g2 b2 g2|a2 c'2 e'4|d2 f2 a2 f2|e2 ^g2 b2 ^g2|a2 c'2 e'2 c'2|a6 z2"};

  /* ---------- 악보 읽기 ---------- */
  var ST={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
  function bars(s){return s.split('|').map(function(b){var t=0,o=[];b.replace(/([\^_]?)([A-Ga-gz])([',]*)(\d*)/g,function(_,x,n,k,d){d=+d||1;
    if(n!=='z'){var u=n.toUpperCase(),p=60+ST[u]+(n!==u?12:0)+(x==='^'?1:x==='_'?-1:0);k.split('').forEach(function(q){p+=q==="'"?12:-12});o.push([t,p,d])}t+=d});o.len=t;return o})}
  function chord(c){var r=ST[c[0]],m=c[1]==='m';return[r,r+(m?3:4),r+7]}

  /* ---------- 연주: 한 바퀴를 미리 계산해 두고 되풀이해 튼다 (게임이 바빠도 끊기지 않게). 계산은 뒤에서(Worker) 한다 ---------- */
  var RATE=24000;
  function synth(k){
    var s=SONG[k]||SONG.basic,e=30/s.bpm,M=s.m,A=bars(s.a),B=bars(s.b),C=s.ch.split(' ').map(chord),form=[[A,0],[A,0],[B,8],[A,0]],L=32*M*e,N=Math.round(L*RATE),ALL=N+Math.ceil(2.4*RATE),dry=new Float32Array(ALL),wet=new Float32Array(ALL),box={},sd=7;
    function rnd(){sd=(sd*16807)%2147483647;return sd/1073741824-1}
    var hz=function(n){return 440*Math.pow(2,(n+s.tr-69)/12)};
    /* 배음을 하나씩 더해 소리 하나를 만든다. P: [배수, 크기, 사그라드는 시간(0이면 그대로)] */
    function add(o,f,P){var n=o.length;P.forEach(function(p){var w=2*Math.PI*f*p[0]/RATE;if(w>2.9)return;var c=Math.cos(w),q=Math.sin(w),x=1,y=0,a=p[1],m=p[2]?Math.exp(-1/(p[2]*RATE)):1,l=p[2]?Math.min(n,p[2]*7*RATE|0):n,t;
      for(var i=0;i<l;i++){o[i]+=y*a;a*=m;t=x*c-y*q;y=x*q+y*c;x=t}})}
    function shape(o,at,len,rel){var n=o.length,a=at*RATE,h=len?Math.max(a,(len-rel*.4)*RATE):n,r=rel*RATE;for(var i=0;i<n;i++){var g=i<a?i/a:1;if(i>h)g*=Math.max(0,1-(i-h)/r);if(!len&&i>n-300)g*=(n-i)/300;o[i]*=g}return o}
    /* 떨림과 꺾기: 읽는 빠르기를 조금씩 바꾼다 */
    function warp(o,fn){var n=o.length,r=new Float32Array(n),p=0;for(var i=0;i<n&&p<n-2;i++){var j=p|0;r[i]=o[j]+(o[j+1]-o[j])*(p-j);p+=fn(i/RATE)}return r}
    function harm(n,f,top,odd,k){var P=[];for(var i=1;i<=n;i+=odd?2:1){var x=f*i/top;P.push([i,k/i/(1+x*x),0])}return P}
    function buf(sec){return new Float32Array(Math.ceil(sec*RATE))}
    var INS={
      mar:function(f){var o=buf(1.1);add(o,f,[[1,1.15,.16],[4,.35,.035],[9.2,.08,.015]]);return shape(o,.003)},
      box:function(f){var o=buf(2.1);add(o,f,[[1,.85,.42],[3,.2,.16],[5.4,.05,.1]]);return shape(o,.003)},
      glk:function(f){var o=buf(1.7);add(o,f,[[1,.8,.3],[2.76,.22,.09],[5.4,.06,.04]]);return shape(o,.002)},
      ep:function(f,len){var o=buf(Math.min(2.2,len+.8));add(o,f,[[1,1,.42],[2,.22,.3],[3,.06,.2],[7,.14,.04]]);return shape(o,.006)},
      plk:function(f){var o=buf(1.3),P=[];for(var i=1;i<=9;i++)P.push([i*(1+.0004*i*i),.75/Math.pow(i,1.15),.3/(1+.55*(i-1))]);add(o,f,P);return shape(o,.002)},
      gay:function(f,len){var o=buf(2),P=[];for(var i=1;i<=10;i++)P.push([i,.8/Math.pow(i,.95)*(i===2?1.25:1),.52/(1+.42*(i-1))]);add(o,f,P);shape(o,.002);
        return warp(o,function(t){var c=len>=3*e&&t>.2&&t<1.1?Math.sin((t-.2)*2*Math.PI*4.6)*.011*Math.min(1,(t-.2)*4):t<.05?.012*(1-t/.05):0;return 1+c})},
      fl:function(f,len){var o=buf(len+.3);add(o,f,[[1,.72,0],[2,.13,0],[3,.075,0],[4,.02,0]]);shape(o,.05,Math.max(.12,len*.94),.14);return len>.45?warp(o,function(t){return 1+.0055*Math.min(1,t*2)*Math.sin(t*33)}):o},
      sq:function(f,len){var o=buf(len+.15);add(o,f,harm(11,f,3000,1,.5));return shape(o,.006,Math.max(.08,len*.8),.07)},
      brs:function(f,len){var o=buf(len+.2),b=buf(len+.2),i;add(o,f*.997,harm(3,f,1500,0,.2));add(o,f*1.0035,harm(3,f,1500,0,.2));add(b,f*.997,harm(9,f,2600,0,.2).slice(3));add(b,f*1.0035,harm(9,f,2600,0,.2).slice(3));for(i=0;i<o.length;i++){var t=i/RATE;o[i]+=b[i]*Math.min(1,t/.08)*(.45+1.1*Math.exp(-t/.18))}return shape(o,.02,Math.max(.1,len*.88),.1)},
      acd:function(f,len){var o=buf(len+.2);add(o,f*.997,harm(8,f,2600,0,.16));add(o,f*1.004,harm(8,f,2600,1,.2));return shape(o,.03,Math.max(.1,len*.9),.09)},
      bass:function(f,len){var o=buf(1.1),t=Math.min(.5,Math.max(.12,len*.6));add(o,f,[[1,1.3,t],[2,.18,t*.6],[3,.13,t*.5],[5,.03,t*.4]]);return shape(o,.007)},
      pad:function(f,len){var o=buf(len+.7);add(o,f*.996,harm(6,f,900,0,.35));add(o,f*1.004,harm(6,f,900,0,.35));return shape(o,.35,len,.6)}};
    function mix(o,t,v,w){var p=Math.round(t*RATE),n=Math.min(o.length,ALL-p),i;for(i=0;i<n;i++)dry[p+i]+=o[i]*v;if(w)for(i=0;i<n;i++)wet[p+i]+=o[i]*v*w}
    function play(ins,n,t,len,v){if(ins==='mnd'){play('plk',n,t,len,v);if(len>=3*e)for(var r=1;r*.09<len*.8;r++)play('plk',n,t+r*.09,.1,v*.45);return}
      var key=ins+n+'_'+Math.round(len*50);mix(box[key]||(box[key]=INS[ins](hz(n),len)),t,v,ins==='bass'?0:1)}
    /* 북소리. s 작은북, h 하이햇, b 솔, j 썰매 방울, d 손북과 장구 채편, m 탬버린: [걸러 낼 높이, 길이, 크기, 높은 소리만] */
    var NZ={s:[1900,.055,.8],h:[7500,.018,.34,1],b:[3200,.05,.4],j:[7000,.05,.75],d:[1100,.03,1],m:[6200,.04,.32,1]};
    function sweep(o,f0,f1,dt,tau,v){var ph=0;for(var i=0;i<o.length;i++){var t=i/RATE;ph+=2*Math.PI*(f1+(f0-f1)*Math.exp(-t/dt))/RATE;o[i]+=Math.sin(ph)*v*Math.exp(-t/tau)}}
    function drum(d){var o;
      if(d==='k'){o=buf(.4);sweep(o,140,50,.035,.075,1);return shape(o,.002)}
      if(d==='K'){o=buf(.7);sweep(o,120,82,.05,.13,1);return shape(o,.003)}
      if(d==='w'){o=buf(.2);add(o,1050,[[1,.7,.025],[2.6,.2,.01]]);return shape(o,.001)}
      if(d==='t'){o=buf(1.4);add(o,3100,[[1,.5,.3],[1.69,.3,.25],[2.6,.15,.15]]);return shape(o,.001)}
      var z=NZ[d],w=2*Math.PI*z[0]/RATE,q=d==='j'?2.5:.8,al=Math.sin(w)/(2*q),c=Math.cos(w),a0=1+al,b0=z[3]?(1+c)/2:al,b1=z[3]?-(1+c):0,b2=z[3]?b0:-al,x1=0,x2=0,y1=0,y2=0;o=buf(z[1]*7);
      for(var i=0;i<o.length;i++){var x=rnd(),y=(b0*x+b1*x1+b2*x2+2*c*y1-(1-al)*y2)/a0;x2=x1;x1=x;y2=y1;y1=y;o[i]=y*z[2]*Math.exp(-i/RATE/z[1])}
      if(d==='s')add(o,190,[[1,.3,.05]]);if(d==='d')add(o,330,[[1,.4,.05]]);if(d==='j')add(o,4300,[[1,.05,.06],[1.31,.04,.05]]);return shape(o,.002)}
    function hit(d,t,v){var o=box['#'+d]||(box['#'+d]=drum(d));mix(o,t,v,/[khm]/.test(d)?0:.5)}
    /* 박자를 시각으로: sw면 뒤 8분음표를 늦춘다 */
    function at(bar,p){var z=s.sw&&Math.floor(p)%2?.3:0;return(bar*M+p+z)*e}
    /* 북 장단: 글자 하나가 8분음표 하나 */
    var DR={pop:['k...k...','..s...s.','hhhhhhhh'],drive:['k..kk...','..s...s.','hhhhhhhh','k.k.k.k.'],soft:['k.......','....b...','h.h.h.h.'],march:['k...k...','..s...ss','h.h.h.h.'],brush:['k.......','..b...b.','h..hh..h'],
      sleigh:['k...k...','..s...s.','jjjjjjjj'],hand:['K..K....','..d..d.d','m...m...'],tamb:['k.....','...d..','m.mm.m'],tri:['k.....','..h.h.','t.....'],jang:['K.....','..d.dd','......'],wood:['w.......','......w.','........']}[s.dr];
    form.forEach(function(F,fi){for(var j=0;j<8;j++){var bar=fi*8+j,h=C[F[1]+j],nx=C[F[1]+(j+1)%8],full=fi>0,r=h[0]>7?h[0]-12:h[0],T=at(bar,0),i;
      F[0][j].forEach(function(n){var ac=n[0]===0?1.08:n[0]%2?.88:1;play(fi===2?s.l2:s.l,n[1],at(bar,n[0]),n[2]*e,.3*ac);
        /* 마지막 A는 악기 둘이 함께 */
        if(fi===3&&n[2]>=2)play(s.l2,n[1]-12,at(bar,n[0]),n[2]*e,.13)});
      /* 화음: 가락 아래 자리에 모은다 */
      var V=h.map(function(x){x=x%12;return 48+(x<4?x+12:x)}).sort(function(a,b){return a-b}),cs=function(p,l,v,ins){V.forEach(function(x){play(ins||'ep',x,at(bar,p),l*e,v)})};
      if(s.pad)V.forEach(function(x){play('pad',x,T,M*e,.045)});
      if(s.ac==='oom'){for(i=2;i<M;i+=4)cs(i,.7,.075,'plk')}
      else if(s.ac==='eig'){for(i=0;i<M;i++)cs(i,.5,i%2?.04:.055,'plk')}
      else if(s.ac==='stab'){cs(s.sw?3:2,1,.075);cs(M-(s.sw?2:3),1,.06)}
      else if(s.ac==='waltz'){cs(2,1,.07,'plk');cs(4,1,.06,'plk')}
      else if(s.ac==='jig'){cs(2,.6,.06,'plk');cs(5,.6,.06,'plk')}
      else if(s.ac==='arp'){var P=[0,1,2,3,2,1,2,1];for(i=0;i<M;i++){var y=P[i%8];play('ep',y>2?V[0]+12:V[y],at(bar,i),1.6*e,.085)}}
      else if(s.ac==='drone'){play('ep',V[0],T,3*e,.08);play('ep',V[2],at(bar,M/2),3*e,.06)}
      /* 베이스 */
      var lo=36+r,v5=lo+7,G;if(s.ba==='walk'){var z=36+(nx[0]>7?nx[0]-12:nx[0]);G=[[0,lo],[2,lo+h[1]-h[0]],[4,v5],[6,z+(z>lo?-1:1)]]}
      else if(s.ac==='eig'&&full)G=[[0,lo],[2,lo],[3,lo],[4,v5],[6,lo],[7,v5]];else if(s.ac==='waltz')G=[[0,j%2?v5:lo]];else if(M===6)G=[[0,lo],[3,s.ac==='arp'||s.ac==='drone'?lo:v5]];else if(s.pad&&s.ac==='arp'||s.ac==='drone')G=[[0,lo]];else G=[[0,lo],[4,v5]];
      G.forEach(function(g,i){play('bass',g[1],at(bar,g[0]),((G[i+1]||[M])[0]-g[0])*e,.2)});
      /* 북: 첫 바퀴는 가볍게 시작한다 */
      if(DR)DR.slice(0,3).forEach(function(p,pi){if(!full&&pi===1&&s.dr!=='jang'&&s.dr!=='hand')return;if(pi===0&&DR[3]&&fi===2)p=DR[3];for(i=0;i<M;i++)if(p[i]!=='.')hit(p[i],at(bar,i),(pi===2?i%2?.1:.15:.3)*(s.dr==='soft'||s.dr==='brush'?.7:1))});
      if(DR&&full&&j===7&&/pop|drive|march/.test(s.dr))[5,6,6.5,7,7.5].forEach(function(p,i){hit('s',at(bar,p),.12+i*.03)})
    }});
    /* 울림: 메아리 넷을 겹치고, 끝의 여운은 처음에 이어 붙여 이음매를 없앤다 */
    var rv=new Float32Array(ALL),i;[[.0297,.74],[.0371,.71],[.0411,.69],[.0437,.67]].forEach(function(q){var D=Math.round(q[0]*RATE),b=new Float32Array(D),p=0,lo=0;for(i=0;i<ALL;i++){var y=b[p];lo+=(y-lo)*.55;b[p]=wet[i]+lo*q[1];rv[i]+=y;if(++p===D)p=0}});
    var D=Math.round(.0051*RATE),b=new Float32Array(D),p=0,W2=s.pad?.13:.075;for(i=0;i<ALL;i++){var y=b[p],x=rv[i]+y*-.6;b[p]=x;rv[i]=y+x*.6;if(++p===D)p=0}
    var o=new Float32Array(N),sq=0,pk=0;for(i=0;i<ALL;i++)o[i%N]+=dry[i]+rv[i]*W2;
    /* 곡마다 크기를 똑같이 맞춘다 */
    for(i=0;i<N;i++)sq+=o[i]*o[i];var g=.1/Math.sqrt(sq/N);for(i=0;i<N;i++){var a=Math.abs(o[i]*g);if(a>pk)pk=a}if(pk>.85)g*=.85/pk;for(i=0;i<N;i++)o[i]*=g;return o}

  if(!PAGE){W.onmessage=function(m){var o=synth(m.data);W.postMessage(o,[o.buffer])};return}
  SONG['flyer-1923']={n:'1923 비밀 전단 배달부',bpm:96,m:8,tr:0,l:'plk',l2:'fl',ac:'arp',dr:'soft',
    ch:'Am Am F G C G Am E F C G Am Dm Am E Am',
    a:"e2 a2 a2 b2|c'4 a4|a2 c'2 f2 a2|g4 d4|e2 g2 c'2 g2|b3 a g4|a2 e2 c2 e2|e6 z2",
    b:"f2 a2 c'2 a2|g2 e2 c4|d2 g2 b2 d'2|c'3 b a4|d2 f2 a2 f2|e2 a2 c'4|b2 ^g2 e2 b2|a6 z2"};
  function render(k){return new Promise(function(ok){var done=false,end=function(o){if(!done){done=true;ok(o)}},here=function(){if(!done)end(synth(k))};
    try{if(!ME)throw 0;var w=new Worker(ME);w.onmessage=function(m){end(m.data);w.terminate()};w.onerror=function(){w.terminate();here()};w.postMessage(k)}catch(x){here()}})}
  function load(c,o){var b=c.createBuffer(1,o.length,RATE);b.getChannelData(0).set(o);return b}

  SONG['tongtong']={n:'통통통 리듬 다리',bpm:104,m:8,tr:0,l:'mar',l2:'fl',ac:'arp',dr:'soft',
    ch:'C G Am F C G F C F C Dm G Am F G C',
    a:"g2 e g c'2 g2|b3 g d4|a2 e a c'2 a2|f3 e f4|g2 e g c'2 e'2|d'3 b g4|a g f a c'2 a2|c'6 z2",
    b:"a2 c' a f2 a2|g3 e c4|f2 a f d2 f2|g4 d4|c'2 a e c'2 a2|a2 f c a4|b2 d' b g2 d2|c'6 z2"};
  SONG['water-drop']={n:'물방울의 여행',bpm:84,m:8,tr:0,l:'box',l2:'fl',ac:'arp',dr:'',pad:1,
    ch:'C Am F G C Em F G Am Em F C Dm G C C',
    a:"e2 g2 c'2 g2|a3 g e4|f2 a2 c'2 a2|g6 z2|e2 g2 c'2 d'2|e'3 d' b4|c'2 a2 f2 a2|g6 z2",
    b:"a2 c'2 e'2 c'2|b3 a g4|f2 a2 c'2 f2|e4 g4|d2 f2 a2 d'2|b2 g2 d2 g2|c'3 g e4|c'6 z2"};
  W.BaeumMusic={songs:SONG,own:OWN,render:render,load:load,rate:RATE,bars:bars,chord:chord};
  if(W.__baeumMusicOff||W.__baeumOwnMusic||OWN.indexOf(K)>=0||!K||K==='games')return;

  /* ---------- 게임에 원래 있던 소리 버튼: true면 꺼진 것 ---------- */
  var ls=function(k){try{return localStorage.getItem(k)}catch(e){return null}},js=function(k){try{return JSON.parse(ls(k))||{}}catch(e){return{}}},txt=function(q,re){return function(){var e=D.querySelector(q);return!!e&&re.test(e.textContent+(e.getAttribute('aria-label')||''))}},zero=function(k){return function(){return/^(0|false)$/.test(ls(k)||'')}};
  var MUTE={
   'tongtong':function(){return!!W.__quiet},
   'water-drop':function(){return!!W.__quiet},
   'timeslip-may15':txt('#btn-sound',/🔇/),
   'parents-day-overcooked':txt('#btn-mute-title',/🔇/),
   'popbeat':function(){return !!W.__popbeatPlaying||!!W.__popbeatMuted},
   'pre-grade1':function(){return!!js('grade1_daily_worksheet_v3').muted},
   'meokbit-studio':function(){return !!W.__meokbitQuiet},
   'photo-magazine':function(){return ls('photo-magazine-mute')==='1'},
   'character-village':function(){return!!W.__cvQuiet},
   'angle-racing':txt('#snd',/켜기/),'bio-lab':function(){return ls('biolab-mute')==='1'},'nemo':function(){return!!js('nemo119').mute},'linerunner':txt('#soundBtn',/🔇/),
   'rewind-school':function(){return!!W.__bandOn||zero('rewsch.snd')()},
   'book-studio':zero('bstudio.snd'),'shadow-theater':function(){return ls('shadow6.snd')==='0'||!!W.__quiet},'chalk-school':zero('chalk4.snd'),'heart-train-legacy':zero('htrain4.snd'),'letter-island':zero('isle4.snd'),'memory-tower':zero('tower6.snd'),'opinion-park':zero('opark.snd'),'robot-errand':zero('robot4.snd'),'story-detective':zero('storydet.snd'),
   'fog-island':zero('fogisland.snd'),'gold-city':zero('goldcity.snd'),'town-meeting':zero('townhall.snd'),'rune-forest':zero('rune-snd'),'frost-city':zero('fc-snd'),
   'magic-island':txt('#bSnd',/켜기/),'village-solver':function(){return!!js('village-solver-v1').mute},'winter-safety':function(){return js('winter-safety-v1').snd===false}}[K]||function(){return false};
  /* menu.js를 쓰지 않는 게임의 일시정지 창: 보이면 음악도 멈춘다 */
  var HOLD={'magic-island':'#pause','village-solver':'#menu'}[K],PREF='baeum-music',LOUD=/^(timeslip-may15|parents-day-overcooked|lucky-arbor-day-defense|fourcut-booth|lucky-eco-defense|popbeat|pre-grade1|photo-magazine|art4-2-7-dancheong|lumi-village|meokbit-studio|story-detective|opinion-park|fog-island|robot-errand|book-studio|memory-tower|chalk-school|letter-island|shadow-theater|heart-train|heart-train-legacy|rewind-school|story-relay|town-meeting)$/.test(K)?.19:.25;
  var ac=null,out=null,src=null,busy=false,touched=false,btn=null;
  var on=function(){return!!HOLD||ls(PREF)!=='0'};
  function want(){if(D.hidden||!on()||MUTE())return false;if(HOLD){var h=D.querySelector(HOLD);if(h&&h.getClientRects().length)return false}return true}
  function sync(){
    if(!touched)return;var w=want();
    if(!w){if(ac&&ac.state==='running'&&!busy){out.gain.cancelScheduledValues(ac.currentTime);out.gain.setValueAtTime(0,ac.currentTime);ac.suspend().catch(function(){})}return}
    if(!ac){var C=W.AudioContext||W.webkitAudioContext;if(!C)return;try{ac=new C()}catch(e){touched=false;return}out=ac.createGain();out.gain.value=0;out.connect(ac.destination)}
    if(!src){if(busy)return;busy=true;render(K).then(function(o){busy=false;src=ac.createBufferSource();src.buffer=load(ac,o);src.loop=true;src.connect(out);src.start();rise();sync()},function(){});return}
    if(ac.state!=='running'){ac.resume().catch(function(){});rise()}}
  function rise(){var t=ac.currentTime;out.gain.cancelScheduledValues(t);out.gain.setValueAtTime(0,t);out.gain.linearRampToValueAtTime(LOUD,t+1.2)}
  ['pointerup','touchend','click','keydown'].forEach(function(t){W.addEventListener(t,function(){if(!touched||ac&&ac.state!=='running'&&!busy){touched=true;sync()}},{capture:true,passive:true})});
  D.addEventListener('visibilitychange',sync);setInterval(sync,500);
  function label(){if(btn)btn.setLabel('배경음악 '+(on()?'끄기':'켜기'))}
  function addBtn(){if(btn||HOLD||!W.BaeumMenu)return;btn=W.BaeumMenu.add('',function(){try{localStorage.setItem(PREF,on()?'0':'1')}catch(e){}label();touched=true;sync()},'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0');label()}
  addBtn();W.addEventListener('baeum-menu-ready',addBtn);
  W.BaeumMusic.state=function(){return{on:on(),mute:MUTE(),playing:!!(src&&ac.state==='running'&&out.gain.value>0),ctx:ac&&ac.state}};W.BaeumMusic.tap=function(){return[ac,out]};
})();
