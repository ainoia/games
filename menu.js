/* 배움 놀이터 공통 메뉴: 전체 화면과 일시정지
   쓰는 법: 게임 index.html의 <head> 안 맨 앞에 <script src="../menu.js"></script> 한 줄을 넣는다.
   - 오른쪽 위에 전체 화면, 일시정지 버튼이 생기고, 일시정지를 누르면 이어서 하기 / 배경음악 끄기 / 이 게임 첫 화면으로 / 배움 놀이터로 가 나온다.
   - 배경음악은 music.js가 맡는다(guide.js가 불러온다). 새 게임의 곡은 music.js의 SONG에 폴더 이름으로 더한다.
   - 혼자 할 때는 게임 시간을 실제로 멈춘다. 친구와 함께 할 때는 멈추지 않는다.
   - 게임의 글씨나 버튼과 겹치면 빈자리로 옮긴다.
   - 새 게임은 아래 TH에 폴더 이름으로 색을 더하면 된다. 없으면 기본 모양이 나온다.
   - 게임에서 window.__baeumMulti = () => 함께 하는 중이면 true 를 알려 주면 더 정확하다. 없으면 연결된 줄이 있는지로 짐작한다. */
(function(){
  if(window.__baeumMenu)return;window.__baeumMenu=true;
  var D=document,R=D.documentElement,W=window,me=D.currentScript;
  var BASE=new URL('./',me?me.src:'https://ainoia.github.io/games/').href,HUB=W.__baeumHub||BASE,K=W.__baeumGameKey||location.pathname.replace(/\/(index\.html)?$/,'').split('/').pop();

  /* 게임 설명 버튼 (guide.js) */
  (function(){var g=D.createElement('script');g.src=BASE+'guide.js'+(K==='tongtong'?'?v=tongtong-20270102':K==='toy-symphony'?'?v=toy-symphony-2':K==='water-drop'?'?v=water-drop-20270101b':K==='flyer-1923'?'?v=flyer-1923-20270101b':K==='timeslip-may15'?'?v=timeslip-may15-20261231':K==='parents-day-overcooked'?'?v=parents-day-overcooked-20261231':['heart-train','heart-train-legacy'].includes(K)?'?v=heart-train-20261231':K==='lucky-arbor-day-defense'?'?v=lucky-arbor-day-defense-20261231':K==='fourcut-booth'?'?v=fourcut-booth-20261231-r2':K==='lucky-eco-defense'?'?v=lucky-eco-defense-20261230':K==='popbeat'?'?v=popbeat-20261230':K==='pre-grade1'?'?v=pre-grade1-20261230':K==='photo-magazine'?'?v=photo-magazine-20261230':K==='sentence-detective'?'?v=sentence-final-r1':K==='gas-balloon'?'?v=gas-balloon-20261229-r10':K==='endangered-popup'?'?v=endangered-popup-20261229':['starlight-library','art-street'].includes(K)?'?v=20261229-library-art':K==='art4-2-7-dancheong'?'?v=dancheong-v3-20261229':K==='meokbit-studio'?'?v=meokbit-20261230-final':['angle-kingdom','sentence-detective','starlight-library'].includes(K)?'?v=three-games-20261228-r2':'');(D.head||R).appendChild(g)})();

  /* ---------- 시간 멈추기 ---------- */
  var nST=W.setTimeout.bind(W),nCT=W.clearTimeout.bind(W),nSI=W.setInterval.bind(W),nRA=W.requestAnimationFrame.bind(W),nCR=W.cancelAnimationFrame.bind(W),nPN=performance.now.bind(performance),nDN=Date.now.bind(Date);
  var frozen=false,at=0,off=0,tm=new Map(),rf=new Map(),id=1e6,socks=[],peers=[],acs=[],held=null;
  var gone=function(){return off+(frozen?nPN()-at:0)};
  function arm(k,t,ms){t.due=nPN()+ms;t.n=nST(function(){if(t.every!=null)arm(k,t,t.every);else tm.delete(k);t.f.apply(W,t.a)},ms)}
  function add(f,ms,every,a){if(typeof f!=='function')f=new Function(f);ms=Math.max(0,+ms||0);var k=++id,t={f:f,a:a,every:every?Math.max(4,ms):null,left:null};tm.set(k,t);if(frozen)t.left=ms;else arm(k,t,ms);return k}
  W.setTimeout=function(f,ms){return add(f,ms,false,[].slice.call(arguments,2))};
  W.setInterval=function(f,ms){return add(f,ms,true,[].slice.call(arguments,2))};
  W.clearTimeout=W.clearInterval=function(k){var t=tm.get(k);if(t){nCT(t.n);tm.delete(k)}else nCT(k)};
  function fire(k,f){var r={f:f};rf.set(k,r);r.n=nRA(function(ts){if(frozen)return;rf.delete(k);f(ts-off)})}
  W.requestAnimationFrame=function(f){var k=++id;if(frozen)rf.set(k,{f:f});else fire(k,f);return k};
  W.cancelAnimationFrame=function(k){var r=rf.get(k);if(r){if(r.n)nCR(r.n);rf.delete(k)}else nCR(k)};
  try{performance.now=function(){return nPN()-gone()}}catch(e){}
  Date.now=function(){return Math.round(nDN()-gone())};
  /* 친구와 연결된 줄이 있는지, 소리가 나는지 알아 둔다 */
  function watch(n,list){var C=W[n];if(!C)return;try{var N=class extends C{constructor(){super(...arguments);list.push(this)}};Object.defineProperty(N,'name',{value:n});W[n]=N}catch(e){}}
  watch('WebSocket',socks);watch('RTCPeerConnection',peers);watch('AudioContext',acs);watch('webkitAudioContext',acs);
  function multi(){if(W.__baeumMulti){try{return!!W.__baeumMulti()}catch(e){return true}}
    return socks.some(function(s){return s.readyState<2})||peers.some(function(c){return c.connectionState==='connected'})}
  function freeze(){if(frozen)return;frozen=true;at=nPN();
    tm.forEach(function(t){nCT(t.n);t.left=Math.max(0,t.due-at)});rf.forEach(function(r){if(r.n)nCR(r.n);r.n=0});
    held={ac:acs.filter(function(a){return a.state==='running'}),md:[].filter.call(D.querySelectorAll('audio,video'),function(m){return!m.paused}),an:D.getAnimations?D.getAnimations().filter(function(a){return a.playState==='running'}):[]};
    held.ac.forEach(function(a){a.suspend().catch(function(){})});held.md.forEach(function(m){m.pause()});held.an.forEach(function(a){try{a.pause()}catch(e){}})}
  function thaw(){if(!frozen)return;off+=nPN()-at;frozen=false;
    tm.forEach(function(t,k){if(t.left!=null){var l=t.left;t.left=null;arm(k,t,l)}});var q=[];rf.forEach(function(r,k){q.push([k,r.f])});rf.clear();q.forEach(function(x){fire(x[0],x[1])});
    held.ac.forEach(function(a){a.resume().catch(function(){})});held.md.forEach(function(m){m.play().catch(function(){})});held.an.forEach(function(a){try{a.play()}catch(e){}});held=null}

  /* ---------- 게임별 모양 ----------
     bg 판, bd 판 테두리, ink 글씨, tt 제목, p 이어서 하기, b 나머지 버튼, ic 그림, r 둥글기, v 뒤 배경, f 글씨체
     own: 게임에 원래 있던 일시정지 버튼. self: 게임이 스스로 멈추고 버튼도 스스로 갖고 있음 */
  var J='Jua,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',
   TH={
   'gas-balloon':{bg:'#fff8ea',bd:'3px solid #e4d3b4',ink:'#3b3350',tt:'#9a5736',p:'background:#d9503f;color:white;border:2px solid #a83426',b:'background:#fff8ea;border:2px solid #d9bf8e',ic:'#3b3350',r:16,f:J},
   'meokbit-studio':{bg:'#fff9ed',bd:'3px solid #917452',ink:'#273d35',tt:'#a34430',p:'background:#285e50;color:#fff9ed;border:1px solid #1c493e',b:'background:#fff9ed;border:1px solid #b8a58a',ic:'#285e50',r:15,v:'rgba(28,43,37,.65)'},
   'imaginary-creature-lab':{bg:'#fcf9ef',bd:'3px solid #80a488',ink:'#244e40',tt:'#245d4b',p:'background:#245d4b;color:white;border:0',b:'background:#fffdf4;border:2px solid #a4b69d',ic:'#245d4b',r:18},
   'angle-racing':{bg:'#fff6e0',bd:'5px solid #3d3654',ink:'#3d3654',tt:'#ee6f8c',p:'background:#ff9fb2;border:4px solid #3d3654;color:#3d3654',b:'background:#fff;border:4px solid #3d3654',ic:'#3d3654',r:18},
   'byeolharang':{bg:'#f6e3bd',bd:'5px solid #6b3323',ink:'#3b1d17',tt:'#b8402c',p:'background:#b8402c;color:#fff6e0;border:0',b:'background:#fff6dd;border:3px solid #a67a4c',ic:'#b8402c',r:16},
   'catchmind':{bg:'#fff',bd:'0',ink:'#6b4a55',tt:'#ff7fa6',p:'background:#ffbdd2;color:#7a2c48;border:0;box-shadow:0 5px 0 #f09ab6',b:'background:#e3f7ee;border:0;color:#2f6b52;box-shadow:0 5px 0 #bfe6d4',ic:'#3f9a74',r:26},
   'star-explorer':{bg:'#fff8e6',bd:'3px solid #ffcf5c',ink:'#1d2550',tt:'#3b4fa8',p:'background:#ffcf5c;color:#3a2803;border:0;box-shadow:0 4px 0 #c98f1a',b:'background:#fff;border:2px solid #d8caa0',ic:'#2f8f9d',r:20,v:'rgba(6,10,32,.72)'},
   'eco-guardian':{bg:'#fffaec',bd:'2px solid #b98f3f',ink:'#3a2c1c',tt:'#2c5236',p:'background:#4a8a45;color:#fff;border:0;box-shadow:0 3px 0 #2f6130',b:'background:#fff;border:2px solid #cdb27a',ic:'#4a8a45',r:18,v:'rgba(64,48,24,.5)',f:'"Gowun Batang","Noto Serif KR",serif'},
   'chilsungmon':{bg:'#202b5e',bd:'4px solid #ffd23f',ink:'#fff',tt:'#ffd23f',p:'background:#ffd23f;color:#1d2552;border:0',b:'background:#8fe3ff;color:#1d2552;border:0',ic:'#1d2552',r:20,v:'rgba(8,12,40,.66)'},
   'climate-machine':{bg:'#ffffff',bd:'4px solid #2a1c3a',ink:'#2a1c3a',tt:'#b5340f',p:'background:#e4481f;color:#fff;border:0;box-shadow:inset 0 -6px 0 #a92f10,0 0 0 4px #2a1c3a',b:'background:#eef0fa;border:4px solid #2a1c3a',ic:'#1a9c96',r:4},
   'daegu':{bg:'#fffaf0',bd:'4px solid #7fa05f',ink:'#4a3524',tt:'#3f7d3a',p:'background:#d9533b;color:#fff;border:0;box-shadow:0 5px 0 #a93824',b:'background:#f3ead2;border:2px solid #d9c79c',ic:'#3f7d3a',r:18},
   'fog-island':{bg:'#fbfcf8',bd:'4px solid #143f66',ink:'#143f66',tt:'#1c6a55',p:'background:#1f5f94;color:#fff;border:0;box-shadow:0 5px 0 #143f66',b:'background:#fff;border:2px solid #9ab3c6',ic:'#2f7d6b',r:18},
   'fraction-pizza':{bg:'#fdf3e1',bd:'0',ink:'#5a2e1c',tt:'#d9482f',p:'background:#e2533a;color:#fff;border:0;box-shadow:0 5px 0 #b23a25',b:'background:#fff;border:0;box-shadow:0 5px 0 #ead6b8',ic:'#2f9a55',r:22},
   'frost-city':{bg:'#f4f8ff',bd:'4px solid #3b8bff',ink:'#16234f',tt:'#1f5fc4',p:'background:#ffc53d;color:#3a2503;border:0;box-shadow:0 5px 0 #b87a10',b:'background:#dfe9ff;border:2px solid #8aa0dd',ic:'#3b8bff',r:18,v:'rgba(7,13,38,.8)'},
   'gagaball':{bg:'#fff',bd:'5px solid #cdbcff',ink:'#5b4a7a',tt:'#ff5fa2',p:'background:#ff6fae;color:#fff;border:0;box-shadow:0 5px 0 #d94e8c',b:'background:#fff4cf;border:0;color:#6a4b12;box-shadow:0 5px 0 #f0cf74',ic:'#ff5fa2',r:28},
   'gold-city':{bg:'#fff8e9',bd:'4px solid #b5472f',ink:'#4a2f1d',tt:'#a8391f',p:'background:#b5472f;color:#fff;border:0;box-shadow:0 4px 0 #7f2d1c',b:'background:#fff;border:2px solid #cdb07d',ic:'#2f7f78',r:18},
   'linerunner':{bg:'#f4faff',bd:'4px solid #9cccf3',ink:'#24425f',tt:'#2f6fc4',p:'background:#ff8a3d;color:#fff;border:0;box-shadow:0 5px 0 #d4692a',b:'background:#fff;border:3px solid #bfe0fb',ic:'#2f6fc4',r:18},
   'nanum':{bg:'#fffaf0',bd:'5px solid #0e4a5c',ink:'#12323c',tt:'#0e4a5c',p:'background:#ff6b57;color:#2b0f0a;border:0;box-shadow:0 5px 0 #d94a38',b:'background:#d9e8e4;border:0;box-shadow:0 5px 0 #b4cdc7',ic:'#0e4a5c',r:18,v:'rgba(8,50,63,.78)'},
   'omok':{bg:'#f0cf93',bd:'8px solid #c48f45',ink:'#3a2a16',tt:'#3a2a16',p:'background:#262626;color:#fff;border:0;border-radius:40px',b:'background:#fffdf7;border:2px solid #cdb98f;border-radius:40px',ic:'#3a2a16',r:12},
   'pair-cards':{bg:'#f2e0b8',bd:'6px double #a8772c',ink:'#4a2c14',tt:'#5a3414',p:'background:#1f4f86;color:#fff3d6;border:2px solid #d9ac55',b:'background:#fff6e0;border:2px solid #b98a3a',ic:'#a8772c',r:10,f:'Hahmlet,"Noto Serif KR",serif'},
   'polygon-kingdom':{bg:'#fff8e8',bd:'5px solid #43294a',ink:'#43294a',tt:'#d9443c',p:'background:#d9443c;color:#fff;border:3px solid #43294a;box-shadow:0 5px 0 #43294a',b:'background:#fff;border:2px solid #43294a',ic:'#7762b8',r:18,v:'rgba(47,27,54,.62)',f:'"Do Hyeon","Apple SD Gothic Neo","Noto Sans KR",sans-serif'},
   'memory-pieces':{bg:'#fffdfb',bd:'5px solid #3d2f5b',ink:'#3d2f5b',tt:'#c93a56',p:'background:#e4506a;color:#fff;border:3px solid #3d2f5b;box-shadow:0 5px 0 #3d2f5b',b:'background:#f3eefb;border:2px solid #3d2f5b',ic:'#1f8a80',r:20,v:'rgba(48,32,84,.66)'},
   'character-village':{bg:'#fff',bd:'5px solid #322b5f',ink:'#322b5f',tt:'#c93d30',p:'background:#d9483b;color:#fff;border:3px solid #322b5f;box-shadow:0 5px 0 #322b5f',b:'background:#efecff;border:2px solid #322b5f',ic:'#1f8a74',r:17,v:'rgba(50,43,95,.62)',f:'Jua,"Apple SD Gothic Neo","Noto Sans KR",sans-serif'},
   'hogisim-art':{bg:'#f9f1e1',bd:'3px solid #1f2b2a',ink:'#1f2b2a',tt:'#8c2819',p:'background:#bf3d29;color:#fff8ea;border:2px solid #c08a33;box-shadow:0 5px 0 #8c2819',b:'background:#fffaf0;border:2px solid #c08a33',ic:'#143d3a',r:12,v:'rgba(14,36,34,.66)',f:'"Gowun Dodum","Apple SD Gothic Neo","Noto Sans KR",sans-serif'},
   'polyland':{bg:'#fffdf8',bd:'0',ink:'#5a4636',tt:'#e8683f',p:'background:#3dbb74;color:#fff;border:0;box-shadow:0 5px 0 #2c9259',b:'background:#fff3e2;border:0;box-shadow:0 5px 0 #ecd5b6',ic:'#4a9be0',r:20},
   'rune-forest':{bg:'#f3e4bf',bd:'5px solid #c9973a',ink:'#3a2a52',tt:'#4a2f96',p:'background:#5b3fb0;color:#fff;border:2px solid #e8c15f',b:'background:#fff8e2;border:2px solid #c9973a',ic:'#5b3fb0',r:14,v:'rgba(10,6,24,.72)'},
   'sandeul-village':{bg:'#fffef8',bd:'4px solid #1d5f86',ink:'#17324a',tt:'#23774a',p:'background:#1d5f86;color:#fff;border:0;box-shadow:0 4px 0 #113f5c',b:'background:#fff;border:2px solid #a9bdc7',ic:'#c98a12',r:18},
   'sketch10':{bg:'#fffef9',bd:'3px solid #222',ink:'#222',tt:'#e0392b',p:'background:#ffd23f;color:#222;border:3px solid #222;border-radius:14px 40px 12px 44px/40px 12px 44px 14px',b:'background:#fff;border:3px solid #222;border-radius:40px 12px 44px 14px/12px 44px 14px 40px',ic:'#222',r:4},
   'snowball':{bg:'#fff',bd:'5px solid #a9cdee',ink:'#1f3f66',tt:'#2b6cb0',p:'background:#ffc93c;color:#4a3300;border:0;box-shadow:0 5px 0 #d9a01f',b:'background:#e8f3ff;border:0;box-shadow:0 5px 0 #bcd8f2',ic:'#2b6cb0',r:24},
   'robot-errand':{bg:'#fff3e4',bd:'4px solid #d3b190',ink:'#3b2a3f',tt:'#d6521a',p:'background:#2f5bd0;color:#fff;border:0;box-shadow:0 5px 0 #1f3f96',b:'background:#fffaf3;border:2px solid #d3b190',ic:'#2f5bd0',r:22},
   'book-studio':{bg:'#fff9ee',bd:'4px solid #3a2436',ink:'#3a2436',tt:'#c8375d',p:'background:#c8375d;color:#fff;border:0;box-shadow:0 5px 0 #8a2140',b:'background:#fff;border:2px solid #b89aa5',ic:'#2f7560',r:20},
   'memory-tower':{bg:'#f3f0fb',bd:'5px solid #17142b',ink:'#1f1b3a',tt:'#5a2fb8',p:'background:#ffc93c;color:#1f1b3a;border:3px solid #17142b;box-shadow:0 4px 0 #17142b',b:'background:#fff;border:3px solid #17142b',ic:'#5a2fb8',r:14,v:'rgba(20,16,48,.72)'},
   'rewind-school':{bg:'#fffaf0',bd:'4px solid #c98f1f',ink:'#3a1d14',tt:'#d5332a',p:'background:#d5332a;color:#fff;border:0;box-shadow:0 5px 0 #8a1712',b:'background:#fff;border:2px solid #c98f1f',ic:'#d5332a',r:18},
   'heart-train':{bg:'#fff8e8',bd:'5px solid #fff',ink:'#24344f',tt:'#cf3f2c',p:'background:#cf3f2c;color:#fff;border:3px solid #fff;box-shadow:0 4px 0 #8f2618',b:'background:#fff;border:2px solid #c9b78f;box-shadow:0 3px 0 #b7a377',ic:'#2f6f9f',r:16,v:'rgba(24,38,62,.6)'},
   'shadow-theater':{bg:'#fff6e2',bd:'5px solid #f2b632',ink:'#2b1512',tt:'#a51f2b',p:'background:#f2b632;color:#2b1512;border:3px solid #2b1512;box-shadow:0 5px 0 #a8720f',b:'background:#fff;border:2px solid #2b1512',ic:'#a51f2b',r:18,v:'rgba(29,6,9,.76)'},
   'dino-color':{bg:'#fffdf7',bd:'5px solid #3a2a22',ink:'#3a2a22',tt:'#e2502f',p:'background:#ff6b4a;color:#fff;border:3px solid #3a2a22;box-shadow:0 5px 0 #3a2a22',b:'background:#fff3cf;border:2px solid #3a2a22',ic:'#2f9e4a',r:22,v:'rgba(58,42,34,.6)'},
   'add-color':{bg:'#fff',bd:'4px solid #2f2842',ink:'#2f2842',tt:'#d23058',p:'background:#e8456b;color:#fff;border:3px solid #2f2842;box-shadow:0 5px 0 #2f2842',b:'background:#e7f1fb;border:2px solid #2f2842',ic:'#2f9d84',r:20,v:'rgba(47,40,66,.6)'},
   'letter-island':{bg:'#fbf5e6',bd:'5px solid #2a2622',ink:'#2a2622',tt:'#2c6a50',p:'background:#c23b26;color:#fff;border:3px solid #2a2622;box-shadow:0 5px 0 #7d2113',b:'background:#fffaf0;border:2px solid #2a2622',ic:'#2a2622',r:18,v:'rgba(42,38,34,.7)'},
   'chalk-school':{bg:'#fffdf4',bd:'5px solid #b9834f',ink:'#25323d',tt:'#1f6b4f',p:'background:#ffd447;color:#25323d;border:3px solid #25323d;box-shadow:0 5px 0 #c9930f',b:'background:#fff;border:2px solid #25323d',ic:'#1f6b4f',r:18,v:'rgba(14,32,26,.7)'},
   'opinion-park':{bg:'#fffdf6',bd:'4px solid #26324f',ink:'#26324f',tt:'#e2402a',p:'background:#e2402a;color:#fff;border:0;box-shadow:0 5px 0 #a32716',b:'background:#fff;border:2px solid #9fabc6',ic:'#1f8fb5',r:18},
   'story-detective':{bg:'#fbf3df',bd:'4px solid #33405a',ink:'#33251f',tt:'#c9402b',p:'background:#c9402b;color:#fff;border:0;box-shadow:0 5px 0 #86230f',b:'background:#fff;border:2px solid #c8ad7c',ic:'#7a4fb0',r:16},
   'story-relay':{bg:'#17493a',bd:'4px solid #ffd95a',ink:'#fff',tt:'#ffe48a',p:'background:#ffd23f;color:#20432f;border:0',b:'background:#f3ead0;color:#20432f;border:0',ic:'#20432f',r:14,v:'rgba(6,24,18,.66)'}};
  TH['art4-2-7-dancheong']={bg:'#f8e8c9',bd:'4px solid #af8b55',ink:'#28584d',tt:'#2c5747',p:'background:#f3ca76;color:#362614;border:2px solid #a97b3b',b:'background:#fff2dc;border:2px solid #b89a61',ic:'#28584d',r:16,v:'rgba(7,27,22,.79)'};
  TH['art-street']={bg:'#fffaf0',bd:'4px solid #362b40',ink:'#362b40',tt:'#2e8074',p:'background:#2ec4b6;color:#233c35;border:2px solid #362b40',b:'background:#fff5da;border:2px solid #362b40',ic:'#2e8074',r:18};
  TH['starlight-library']={bg:'#fff9e9',bd:'4px solid #2d6570',ink:'#18363a',tt:'#2d6570',p:'background:#2d6570;color:#fff;border:2px solid #b89153;box-shadow:0 4px 0 #18363a',b:'background:#fff9e9;border:2px solid #dbcba8',ic:'#2d6570',r:18,v:'rgba(20,45,49,.72)'};
  TH['angle-kingdom']={bg:'#fff8e8',bd:'5px solid #75421e',ink:'#4f2e16',tt:'#a14a27',p:'background:#9b5a28;color:#fff;border:3px solid #75421e;box-shadow:0 5px 0 #603718',b:'background:#fff8e8;border:2px solid #ad8050',ic:'#75421e',r:18,v:'rgba(52,31,18,.68)'};
  TH['sentence-detective']={bg:'#fff9e9',bd:'4px solid #345848',ink:'#234c45',tt:'#345848',p:'background:#345848;color:#fff;border:2px solid #b89153;box-shadow:0 4px 0 #213e34',b:'background:#fff;border:2px solid #b89153',ic:'#345848',r:18,v:'rgba(23,62,56,.68)'};
  TH['endangered-popup']={bg:'#fbf8f1',bd:'4px solid #2f5e46',ink:'#21372c',tt:'#2f5e46',p:'background:#2f5e46;color:#fff;border:0;box-shadow:0 4px 0 #1f4030',b:'background:#fff;border:2px solid #c9bfa9',ic:'#2f5e46',r:16,v:'rgba(20,38,29,.62)'};
  TH['photo-magazine']={bg:'#fffaf0',bd:'4px solid #242b38',ink:'#242b38',tt:'#e85a47',p:'background:#e85a47;color:#fff;border:2px solid #c43f2d;box-shadow:0 4px 0 #c43f2d',b:'background:#fff;border:2px solid #c8b694',ic:'#1d7c7a',r:18,v:'rgba(24,30,42,.62)'};
  TH['pre-grade1']={bg:'#f5faff',bd:'4px solid #38bdf8',ink:'#1e293b',tt:'#0284c7',p:'background:#0ea5e9;color:#fff;border:2px solid #0284c7;box-shadow:0 4px 0 #0369a1',b:'background:#fff;border:2px solid #bae6fd',ic:'#0284c7',r:18,v:'rgba(15,23,42,.58)'};
  TH['popbeat']={bg:'#1e1348',bd:'3px solid #fde047',ink:'#ffffff',tt:'#fde047',p:'background:#ec4899;color:#ffffff;border:2px solid #fbcfe8;box-shadow:0 4px 0 #9d174d',b:'background:#2b1b66;color:#ffffff;border:2px solid #8b7ae8',ic:'#fde047',r:18,v:'rgba(8,5,26,.78)'};
  TH['lucky-eco-defense']={bg:'#1a2a1c',bd:'3px solid #c99d56',ink:'#f7f3e4',tt:'#ffe066',p:'background:#4aa832;color:#ffffff;border:2px solid #c8ff9e;box-shadow:0 4px 0 #235916',b:'background:#243926;color:#f7f3e4;border:2px solid #8c7042',ic:'#7ce843',r:16,v:'rgba(7,15,9,.76)'};
  TH['fourcut-booth']={bg:'#fff8f3',bd:'4px solid #ff5c8a',ink:'#27272a',tt:'#e11d48',p:'background:#ff5c8a;color:#ffffff;border:2px solid #e11d48;box-shadow:0 4px 0 #be123c',b:'background:#ffffff;color:#27272a;border:2px solid #fbcfe8',ic:'#ff5c8a',r:18,v:'rgba(39,39,42,.58)'};
  TH['lucky-arbor-day-defense']={bg:'#261a10',bd:'3px solid #d5aa58',ink:'#f9efe0',tt:'#ffe066',p:'background:#2e9e5b;color:#ffffff;border:2px solid #86efac;box-shadow:0 4px 0 #1b6638',b:'background:#3d2717;color:#f9efe0;border:2px solid #b58d4b',ic:'#86efac',r:16,v:'rgba(10,18,11,.76)'};
  TH['parents-day-overcooked']={bg:'#fff8ec',bd:'4px solid #3d2b1f',ink:'#3d2b1f',tt:'#ff5a5f',p:'background:#ff5a5f;color:#ffffff;border:3px solid #3d2b1f;box-shadow:0 4px 0 #3d2b1f',b:'background:#fffdf7;color:#3d2b1f;border:2px solid #3d2b1f;box-shadow:0 3px 0 #c9b296',ic:'#ff5a5f',r:18,v:'rgba(44,30,22,.66)'};
  TH['timeslip-may15']={bg:'#0d1220',bd:'3px solid #f5c065',ink:'#f7f9fc',tt:'#ffe19c',p:'background:#e85d75;color:#ffffff;border:2px solid #ff9cb0;box-shadow:0 4px 0 #8a2338',b:'background:#172038;color:#f7f9fc;border:2px solid #f5c065',ic:'#f5c065',r:16,v:'rgba(5,8,18,.78)'};
  TH['flyer-1923']={bg:'#f8ead0',bd:'4px solid #5a3a22',ink:'#3a2618',tt:'#a04a24',p:'background:#ffcf4a;color:#3a2618;border:3px solid #5a3a22',b:'background:#fff6df;color:#3a2618;border:3px solid #5a3a22',ic:'#5a3a22',r:18};
  TH['toy-symphony']={bg:'#fff6df',bd:'4px solid #d9a441',ink:'#3a2a52',tt:'#5a3fa0',p:'background:#ffc93c;color:#3a2a52;border:3px solid #3a2a52',b:'background:#fff;border:2px solid #b8a5d8',ic:'#5a3fa0',r:18,v:'rgba(13,16,48,.75)'};
  TH['tongtong']={bg:'#fff8e8',bd:'4px solid #a9875a',ink:'#4a3222',tt:'#8a603a',p:'background:#f7c653;color:#4a3222;border:3px solid #8a603a',b:'background:#fffaf0;border:2px solid #c9a77a',ic:'#8a603a',r:18,v:'rgba(40,60,55,.62)'};
  TH['water-drop']={bg:'#f7fcfd',bd:'4px solid #1f7a8c',ink:'#23404a',tt:'#1f7a8c',p:'background:#1f7a8c;color:#fff;border:0;box-shadow:0 5px 0 #14525f',b:'background:#fff;border:2px solid #8dbac5',ic:'#1f7a8c',r:18,v:'rgba(20,50,62,.62)'};
  TH['angle-racing'].own='#pz';TH['rune-forest'].own='#pauseB';TH.byeolharang.self=true;
  /* near: 게임이 오른쪽 위에 직접 만든 버튼. 전체 화면, 일시정지 버튼과 같은 모양으로 입히고 나란히 세운다
     after: 게임 버튼을 전체 화면 버튼의 왼쪽에 둔다(없으면 오른쪽). css: 그 게임에만 더할 모양 */
  TH.nanum.near='.top>button';TH.nanum.after=true;TH.nanum.css='body.menu .top{padding-right:114px!important}';
  TH.linerunner.near='#soundBtn';TH.linerunner.css='@media(max-width:560px){header:has(#hud:not([hidden])){flex-wrap:wrap}header:has(#hud:not([hidden])) #title{flex:1 1 0;min-width:0;padding-right:104px}#hud:not([hidden]){order:9;flex:1 0 100%;justify-content:flex-end}}';TH['pair-cards'].near='.snd .ic';TH['pair-cards'].css='.snd{gap:6px!important}';
  TH['frost-city'].near='.tbtn';TH['frost-city'].after=true;
  TH['heart-train-legacy']=TH['heart-train'];
  var T=TH[K]||{bg:'#fffaf0',bd:'4px solid #8a6a4a',ink:'#3b2a20',tt:'#c9452f',p:'background:#c9452f;color:#fff;border:0',b:'background:#fff;border:2px solid #d8b98a',ic:'#c9452f',r:18};

  function build(){
    var fsOk=D.fullscreenEnabled||D.webkitFullscreenEnabled,cur=function(){return D.fullscreenElement||D.webkitFullscreenElement},say=function(n){W.dispatchEvent(new Event('baeum-menu-'+n))};
    var bw=fsOk?98:46,host=D.createElement('div');host.id='baeum-menu';host.style.cssText='all:initial;position:fixed;pointer-events:none;z-index:2147483000;right:10px;top:8px;width:'+bw+'px;height:46px';
    var s=host.attachShadow({mode:'open'});
    s.innerHTML='<style>*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}[hidden]{display:none!important}button{cursor:pointer;touch-action:manipulation}button:focus-visible{outline:4px solid #f0b93a;outline-offset:2px}svg{display:block;pointer-events:none;flex:none}'
     +'.o,#v{pointer-events:auto}#w{display:flex;gap:6px}.o{width:46px;height:46px;display:grid;place-items:center;padding:0;border-radius:'+Math.min(16,Math.max(8,T.r-6))+'px;background:'+T.bg+';color:'+T.ink+';border:2px solid '+T.ink+';opacity:.94}'
     +'#v{position:fixed;inset:0;background:'+(T.v||'rgba(25,18,14,.55)')+';display:grid;place-items:center;padding:14px;overflow:auto}#c{width:min(400px,100%);background:'+T.bg+';border:'+T.bd+';border-radius:'+T.r+'px;padding:18px;color:'+T.ink+';text-align:center;word-break:keep-all}#c,#c button{font:500 20px/1.4 '+(T.f||J)+'}'
     +'.g{display:grid;gap:11px}h2{margin:0 0 2px;font:500 27px/1.2 '+(T.f||J)+';color:'+T.tt+'}p{margin:2px 0 6px}small{font-size:17px}'
     +'#c button{display:flex;align-items:center;gap:14px;width:100%;min-height:58px;padding:8px 18px;border-radius:'+Math.max(6,T.r-4)+'px;color:'+T.ink+';text-align:left;'+T.b+'}@media(max-height:430px){#c{padding:12px 16px}.g{gap:7px}#c button{min-height:46px;padding:4px 16px}}#c button:active{transform:translateY(2px)}#c .x{justify-content:center;'+T.p+'}</style>'
     +'<div id="w"><button class="o" id="f"></button><button class="o" id="h" aria-label="일시정지"><svg viewBox="0 0 24 24" width="24" height="24"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg></button></div>'
     +'<div id="v" hidden><div id="c" role="dialog" aria-modal="true" aria-labelledby="tl"><div id="m" class="g"><h2 id="tl"></h2><small id="nt" hidden>친구들은 계속하고 있어요.</small><button class="x" id="x">이어서 하기</button><button id="g"></button><button id="b"></button></div><div id="q" class="g" hidden><p id="t"></p><button class="x" id="n">아니요, 계속할래요</button><button id="y" style="justify-content:center">네, 갈래요</button></div></div></div>';
    var RD=Math.min(16,Math.max(8,T.r-6));
    if(T.near){var ns=D.createElement('style'),N=T.near;ns.textContent=N+'{box-sizing:border-box!important;height:46px!important;min-height:0!important;min-width:46px!important;margin:0!important;padding:0 13px!important;border-radius:'+RD+'px!important;background:'+T.bg+'!important;color:'+T.ink+'!important;border:2px solid '+T.ink+'!important;box-shadow:none!important;opacity:.94;font-size:18px!important;line-height:1!important;white-space:nowrap}'
      +N+':has(>svg:only-child),'+N+'[data-bm]{width:46px!important;padding:0!important}'
      +N+'[data-bm]{font-size:0!important;background:'+T.bg+' var(--bm) center/24px no-repeat!important}'+(T.css||'');D.head.appendChild(ns)}
    /* 그림 글자(🔊)로 된 소리 버튼은 다른 버튼처럼 선 그림으로 바꾼다 */
    function speaker(b){var x=b.textContent.trim(),on=/🔊/.test(x);if(!on&&!/🔇/.test(x))return;var k=on?'1':'0';if(b.dataset.bm===k)return;b.dataset.bm=k;
      if(!b.getAttribute('aria-label'))b.setAttribute('aria-label','소리 켜고 끄기');
      b.style.setProperty('--bm','url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="'+T.ink+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path fill="'+T.ink+'" d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="'+(on?'M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11':'M16 9.5l5 5M21 9.5l-5 5')+'"/></svg>')+'")');
      if(!b.__bq){b.__bq=1;b.addEventListener('click',function(){nST(function(){speaker(b)},0)})}}
    function mine(){if(!T.near)return[];return[].filter.call(D.querySelectorAll(T.near),function(e){speaker(e);var r=e.getBoundingClientRect();if(!r.width||r.top<4||r.top>140||r.right<innerWidth*.4||getComputedStyle(e).visibility==='hidden')return false;
      var h=D.elementsFromPoint(r.left+r.width/2,r.top+r.height/2).filter(function(q){return q!==host&&q.id!=='baeum-guide'})[0];return!h||h===e||e.contains(h)||h.contains(e)}).map(function(e){return e.getBoundingClientRect()})}
    var $=function(i){return s.getElementById(i)},svg=function(d,c,z){return'<svg viewBox="0 0 24 24" width="'+z+'" height="'+z+'" fill="none" stroke="'+c+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'};
    $('g').innerHTML=svg('M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5',T.ic,28)+'이 게임 첫 화면으로';$('b').innerHTML=svg('M3 11.5 12 4l9 7.5M6 9.5V20h12V9.5M10 20v-6h4v6',T.ic,28)+'배움 놀이터로';
    if(!fsOk)$('f').hidden=true;
    var open=false,go=null,fsB=null;
    function ui(){var on=!!cur(),l=on?'전체 화면 끄기':'전체 화면',d=on?'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5':'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5';[$('f'),fsB].forEach(function(b){if(b){b.innerHTML=svg(d,'currentColor',24);b.setAttribute('aria-label',l)}})}
    function page(q){$('m').hidden=q;$('q').hidden=!q}
    function show(){if(open)return;open=true;var m=!T.self&&multi();$('tl').textContent=m?'메뉴':'일시정지';$('nt').hidden=!m;page(false);$('v').hidden=false;host.style.visibility='visible';$('w').style.visibility='hidden';say('open');if(!m&&!T.self)freeze();$('x').focus({preventScroll:true})}
    function hide(){if(!open)return;open=false;$('v').hidden=true;$('w').style.visibility='';if(D.activeElement===host)host.blur();thaw();say('close');place()}
    function full(){try{var r=cur()?(D.exitFullscreen||D.webkitExitFullscreen).call(D):(R.requestFullscreen||R.webkitRequestFullscreen).call(R);if(r&&r.catch)r.catch(function(){})}catch(e){}}
    function ask(t,fn){go=fn;$('t').textContent=t;page(true);$('n').focus({preventScroll:true})}
    $('h').onclick=show;$('x').onclick=$('n').onclick=hide;$('f').onclick=function(){full();$('f').blur()};
    $('g').onclick=function(){ask('하던 놀이를 그만두고 이 게임의 첫 화면으로 갈까요?',function(){history.replaceState(null,'',location.pathname);location.reload()})};
    $('b').onclick=function(){ask('하던 놀이를 그만두고 배움 놀이터로 갈까요?',function(){location.href=HUB})};
    $('y').onclick=function(){var f=go;go=null;if(f){say('leave');nST(f,T.self?350:30)}};
    ['pointerdown','pointerup','pointermove','mousedown','mouseup','touchstart','touchmove','touchend','click'].forEach(function(t){host.addEventListener(t,function(e){e.stopPropagation()},{passive:true})});
    ['keydown','keyup','keypress'].forEach(function(t){W.addEventListener(t,function(e){if(!open)return;e.stopImmediatePropagation();if(t==='keydown'&&e.key==='Escape')hide()},true)});

    /* ---------- 버튼 자리: 글씨, 버튼, 그림과 겹치지 않는 곳을 오른쪽 위부터 찾는다 ---------- */
    var spot=null,bad=0,SEL='button,a,input,select,textarea,label,img,svg,canvas,b,i,span,p,h1,h2,h3,td,th,li,div,small,strong';
    function rects(){var w=innerWidth,h=innerHeight,o=[];D.querySelectorAll(SEL).forEach(function(e){
        if(e===host||e===fsB||T.near&&e.closest(T.near))return;var r=e.getBoundingClientRect();if(!r.width||!r.height||r.top>190||r.bottom<0||r.right<w*.4||r.left>w)return;
        var act=/^(BUTTON|A|INPUT|SELECT|TEXTAREA|LABEL|IMG|svg|CANVAS)$/.test(e.tagName),tx=false;if(!act)for(var n=e.firstChild;n;n=n.nextSibling)if(n.nodeType===3&&n.data.trim()){tx=true;break}
        if(!act&&!tx||r.width>w*.45&&r.height>h*.3)return;var c=getComputedStyle(e);if(c.visibility==='hidden'||+c.opacity<.05)return;
        if(tx){var g=D.createRange();g.selectNodeContents(e);r=g.getBoundingClientRect()}
        /* 글씨를 감싼 작은 상자(점수판, 배지)가 있으면 상자째로 피한다 */
        for(var q=e,z=0;q&&q!==D.body&&z<4;q=q.parentElement,z++){var Q=q.getBoundingClientRect();if(Q.width>w*.3||Q.height>96)break;var y=q===e?c:getComputedStyle(q);if(!/, 0\)$|transparent/.test(y.backgroundColor)||y.backgroundImage!=='none'||parseFloat(y.borderTopWidth)>0)r=Q}
        o.push(r)});return o}
    function place(){if(open||T.self||W.__baeumNativeToolbar)return;
      /* Games with a reserved toolbar row opt out of collision-based relocation. */
      if(W.__baeumFixedToolbar){host.style.right='10px';host.style.top=(W.matchMedia('(min-width:900px)').matches?12:8)+'px';return;}
      if(T.own){var b=D.querySelector(T.own),vis=b&&b.getClientRects().length>0;
        if(vis&&fsOk&&!fsB){fsB=b.cloneNode(false);fsB.removeAttribute('id');var c=getComputedStyle(b);['width','height','background','border','borderRadius','color'].forEach(function(k){fsB.style[k]=c[k]});fsB.style.display='grid';fsB.style.placeItems='center';fsB.style.padding='0';fsB.style.pointerEvents='auto';fsB.onclick=function(e){e.stopPropagation();full()};b.parentNode.insertBefore(fsB,b);ui()}
        if(b&&!b.__bm){b.__bm=1;b.addEventListener('click',function(e){e.stopImmediatePropagation();e.preventDefault();show()},true)}
        host.style.visibility=vis?'hidden':'visible';if(vis)return}
      var L=rects(),w=innerWidth,hit=function(p){var x=w-p[0]-bw,y=p[1],n=0;L.forEach(function(r){if(r.left<x+bw+3&&r.right>x-3&&r.top<y+49&&r.bottom>y-3)n++});return n};
      var best=null,bn=1e9;for(var y=8;y<=128&&bn;y+=10)for(var r=10;r<=w*.5;r+=8){var n=hit([r,y]);if(n<bn){bn=n;best=[r,y];if(!n)break}}
      /* 게임 버튼 바로 옆자리가 비어 있으면 거기에 같은 높이로 선다. 비어 있지 않으면 게임 버튼을 피한 자리를 쓴다 */
      var G=mine();if(G.length){var cw=R.clientWidth,l=1e9,rt=0,tp=G[0].top;G.forEach(function(q){l=Math.min(l,q.left);rt=Math.max(rt,q.right)});var c=T.after?cw-rt-6-bw:cw-l+6;
        if(c>=4&&cw-c-bw>=4&&!hit([c,tp]))best=[c,tp];else{G.forEach(function(q){L.push(q)});bn=1e9;for(y=8;y<=128&&bn;y+=10)for(r=10;r<=w*.5;r+=8){n=hit([r,y]);if(n<bn){bn=n;best=[r,y];if(!n)break}}}}
      if(!spot||best[0]!==spot[0]||best[1]!==spot[1]){if(spot&&++bad<2)return;spot=best;host.style.right=best[0]+'px';host.style.top=best[1]+'px'}bad=0}
    ['fullscreenchange','webkitfullscreenchange'].forEach(function(t){D.addEventListener(t,function(){ui();nST(function(){W.dispatchEvent(new Event('resize'));place()},150)})});
    W.addEventListener('resize',function(){nST(place,60)});
    if(T.self||W.__baeumNativeToolbar)$('w').style.display='none';
    W.BaeumMenu={open:show,close:hide,full:full,add:function(t,fn,ico){var b=D.createElement('button');if(ico){b.setLabel=function(x){b.innerHTML=svg(ico,T.ic,28)+x};b.setLabel(t)}else{b.textContent=t;b.style.justifyContent='center'}b.onclick=function(){fn(b,hide)};if(ico)$('m').insertBefore(b,$('g'));else $('m').appendChild(b);return b}};
    ui();R.appendChild(host);place();nST(place,400);nSI(place,700);say('ready');
  }
  if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',build);else build();
})();
