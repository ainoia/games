'use strict';
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],PI=Math.PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mk=Line.mk,INK='#2f2842',N=20;
window.__baeumMulti=()=>false;
const ico=(p,s=34,w=2.6)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I={pencil:'<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M13.5 6.5l4 4"/>',book:'<path d="M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14"/>',pic:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M4 18l6-5 4 3 3-3 4 4"/>',home:'<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',undo:'<path d="M8 5L4 9l4 4"/><path d="M4 9h10a5 5 0 0 1 0 10H9"/>',plus:'<circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6M10 7v6M7 10h6"/>',minus:'<circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6M7 10h6"/>',move:'<path d="M12 3v18M3 12h18M12 3l-2.5 2.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5"/>',erase:'<path d="M8 20h12M5 16l9-11 6 5-8 10H9z"/><path d="M9.5 10.5l6 5"/>',save:'<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M4 20h16"/>'};

/* ---------- 소리 ---------- */
let ac=null,scr=null;
function audio(){if(!ac)try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}if(ac.state==='suspended')ac.resume().catch(()=>{})}
function tone(f,t,d,v,type='triangle',f2=f){if(!ac)return;const o=ac.createOscillator(),q=ac.createGain(),T=ac.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,T);o.frequency.exponentialRampToValueAtTime(f2,T+d);q.gain.setValueAtTime(0,T);q.gain.linearRampToValueAtTime(v,T+.012);q.gain.exponentialRampToValueAtTime(.0008,T+d);o.connect(q).connect(ac.destination);o.start(T);o.stop(T+d+.03)}
const nt=n=>523*2**(n/12),S={ok:()=>[0,4,7].forEach((n,i)=>tone(nt(n),i*.07,.3,.12)),no:()=>tone(300,0,.22,.1,'sine',230),yay:()=>[0,4,7,12,7,12,16].forEach((n,i)=>tone(nt(n),i*.11,.45,.12)),tap:()=>tone(660,0,.08,.07,'sine',880),bead:i=>tone(nt(i),0,.16,.08)};
function scratch(v){if(!ac)return;if(!scr){const n=ac.sampleRate,b=ac.createBuffer(1,n,n),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(.6+.4*Math.sin(i/n*2*PI*19));const s=ac.createBufferSource(),f=ac.createBiquadFilter(),q=ac.createGain();s.buffer=b;s.loop=true;f.type='bandpass';f.frequency.value=2700;f.Q.value=.7;q.gain.value=0;s.connect(f).connect(q).connect(ac.destination);s.start();scr=q}scr.gain.setTargetAtTime(Math.min(.07,v),ac.currentTime,.03)}
addEventListener('pointerdown',audio,true);

/* ---------- 이 기기에 남기기 ---------- */
let db=null,broken=false;const ready=new Promise(ok=>{try{const r=indexedDB.open('add-color-1',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{db=r.result;ok()};r.onerror=r.onblocked=()=>ok();setTimeout(ok,1500)}catch(e){ok()}});
const tx=(m,f)=>new Promise(ok=>{if(!db)return ok(null);try{const t=db.transaction('kv',m),r=f(t.objectStore('kv'));t.oncomplete=()=>ok(r&&r.result===undefined?true:r&&r.result);t.onerror=t.onabort=()=>{if(m==='readwrite')broken=true;ok(null)}}catch(e){ok(null)}});
const put=(k,v)=>tx('readwrite',s=>v==null?s.delete(k):s.put(v,k));
const LS='add-color';let st={};try{st=JSON.parse(localStorage.getItem(LS))||{}}catch(e){}
const keep=()=>{try{localStorage.setItem(LS,JSON.stringify(st))}catch(e){}};
const img=u=>new Promise(ok=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=u});
let pics=[],works=[];/* pics:{id,src,own} works:{key,pic,paint,thumb,t,done} */
async function loadAll(){pics=PICS.map(p=>({...p}));await ready;const ks=await tx('readonly',s=>s.getAllKeys()),vs=await tx('readonly',s=>s.getAll());if(Array.isArray(ks))ks.forEach((k,i)=>{k=String(k);if(k.startsWith('p:'))pics.push({id:k,src:vs[i].src,own:true});else if(k.startsWith('w:')&&!works.some(w=>w.key===k))works.push({key:k,...vs[i]})});works.sort((a,b)=>b.t-a.t);if(mode==='title')title()}
const parts=new Map();/* 칸을 나눈 도안. 크기가 커서 마지막 것만 둔다 */
async function part(id){if(parts.has(id))return parts.get(id);const p=pics.find(p=>p.id===id);if(!p)return null;const i=await img(p.src);if(!i)return null;await new Promise(r=>setTimeout(r,30));const R=Line.build(i);R.id=id;R.masks=new Map();parts.clear();parts.set(id,R);return R}

/* ---------- 화면 ---------- */
let mode='title';
function go(m){if(mode==='color'&&m!=='color')leave();mode=m;for(const k of['title','math','color','book','pics'])$('#'+k).hidden=k!==m;$('#open').hidden=true;$('#dlg').hidden=true;$('#home').hidden=m==='title';scratch(0);if(m==='title')title();if(m==='book')book();if(m==='pics')drawer();fit()}
$('#home').innerHTML=ico(I.home,26)+'처음';$('#home').onclick=()=>{S.tap();go('title')};
$('#toBook').innerHTML=ico(I.book)+'내 그림첩';$('#toPics').innerHTML=ico(I.pic)+'내 도안 불러오기';$('#load').innerHTML=ico(I.pic)+'그림 고르기';$('#paintgo').innerHTML=ico(I.pencil)+'색칠하러 가기';
$('#toBook').onclick=()=>{S.tap();go('book')};$('#toPics').onclick=()=>{S.tap();go('pics')};
const hasQuiz=()=>Array.isArray(st.q)&&st.q.length===N&&Array.isArray(st.o)&&st.o.length===N&&pics.some(p=>p.id===st.pic);
function title(){const none=!pics.length,on=hasQuiz();
  $('#msg').textContent=none?'먼저 색칠할 도안을 넣어 주세요.':on?st.i>=N?'덧셈을 다 풀었어요. 색칠을 시작해요!':st.i?`${st.i}문제 풀었어요. 이어서 하거나 새로 시작해요.`:'이어서 하거나 새로 시작해요.':'덧셈 20문제를 풀면 도안이 나타나요!';
  $('#start').innerHTML=ico(I.pencil,40)+(on?'이어하기':'새로 시작하기');$('#start').disabled=none;$('#start').classList.toggle('go',!none);$('#newStart').hidden=!on;$('#toPics').classList.toggle('go',none);$('#toPics').classList.toggle('y',none);$('#toBook').hidden=!works.length}
$('#newStart').innerHTML=ico(I.undo,34)+'새로 시작하기';
$('#start').onclick=()=>{S.tap();begin()};
$('#newStart').onclick=()=>{if(!hasQuiz())return;S.tap();dlg('<p>새로 시작할까요?<br>지금 풀고 있는 덧셈만 처음부터 시작해요.<br>내 그림첩과 도안은 그대로 남아요.</p><div class="row"><button class="b" data-x>취소</button><button class="b r" id="confirmFresh">새로 시작하기</button></div>');
  $('#confirmFresh').onclick=()=>{S.tap();$('#dlg').hidden=true;begin(true)}};

/* ---------- 덧셈 20문제 ---------- */
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* 합 10까지 8문제, 받아올림 12문제. 앞쪽은 쉽게, 같은 문제는 나오지 않게 */
function quiz(){const A=[],B=[];for(let a=1;a<10;a++)for(let b=1;b<10;b++)(a+b>10?B:A).push([a,b]);const pick=(L,n)=>{const o=[],seen=new Set;for(const p of shuf(L)){const k=Math.min(...p)+'+'+Math.max(...p);if(seen.has(k))continue;seen.add(k);o.push(p);if(o.length===n)break}return o};
  const e=pick(A.filter(([a,b])=>a+b>3),8),h=pick(B,12);return[...e.slice(0,4),...shuf([...e.slice(4),...h])]}
let R=null,ink=[],cur=null,read=null,miss=0,wipes=0,busy=false,keyed=null,penAt=-1e9,padIdle=0;
async function begin(fresh=false){if(!pics.length)return;
  if(fresh||!hasQuiz()){const prev=st.pic,n={};works.forEach(w=>n[w.pic]=(n[w.pic]||0)+1);const pool=fresh&&pics.length>1?pics.filter(p=>p.id!==prev):pics,m=Math.min(...pool.map(p=>n[p.id]||0)),L=pool.filter(p=>(n[p.id]||0)===m);
    st={q:quiz(),i:0,pic:L[Math.random()*L.length|0].id,o:shuf([...Array(N).keys()])};keep()}
  const session=st;R=null;busy=false;go('math');$('#tiles').innerHTML=Array(N).fill(`<i><svg viewBox="0 0 24 24"><path d="M12 20C2 13 4 5 9 5c2 0 3 2 3 2s1-2 3-2c5 0 7 8-3 15z" fill="#fff"/></svg></i>`).join('');ask();
  const partResult=await part(session.pic);if(mode!=='math'||st!==session)return;R=partResult;
  if(!R){const p=pics.find(p=>p.id===session.pic);pics=pics.filter(q=>q!==p);st={};keep();go('title');dlg('<p>이 도안 그림을 열지 못했어요.</p><div class="row"><button class="b r" data-x>닫기</button></div>');return}
  paintCard();fit()}

function paintCard(){if(!R)return;const c=$('#card canvas'),k=900/R.w;c.width=900;c.height=R.h*k;c.getContext('2d').drawImage(R.line,0,0,900,R.h*k)}
function ask(){$$('#tiles i').forEach((t,k)=>t.classList.toggle('off',st.o.indexOf(k)<st.i));$('#cnt').innerHTML=st.i>=N?'다 풀었어요!':`<b>${st.i+1}</b> / ${N} 문제`;miss=wipes=0;keyed=null;keys(false);$('#swap').hidden=true;$('#hint').hidden=true;clearInk();if(st.i>=N)return finish();eq()}
function eq(txt='',cls=''){const[a,b]=st.q[Math.min(st.i,N-1)];$('#eq').innerHTML=`<span class="a">${a}</span>+<span class="c">${b}</span>=<span class="ans ${cls}">${txt}</span>`}
function say(t){$('#say').textContent=t;drawPad()}
function clearInk(){ink=[];cur=null;read=null;keyed=keyed==null?null:'';$('#ok').disabled=true;$('#ok').classList.remove('go');if(st.q&&st.i<N)eq();say('');drawPad()}

/* 글씨 쓰는 칸: 네모 공책처럼 십의 자리와 일의 자리 */
const pad=$('#pad'),pg=pad.getContext('2d');let PB=[];
function drawPad(){const r=pad.getBoundingClientRect();if(!r.width)return;const D=Math.min(2,devicePixelRatio||1);if(pad.width!==Math.round(r.width*D)||pad.height!==Math.round(r.height*D)){const s=PB[0]&&PB[0].s;pad.width=Math.round(r.width*D);pad.height=Math.round(r.height*D);if(s)ink=[]}
  const g=pg,W=r.width,H=r.height;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);/* 낮은 화면에서는 안내 글이 '십', '일' 자리에 나온다 */const low=H<280,lab=30,bot=low?4:40,s=Math.min((W-8)/2,H-lab-bot,360),x0=(W-s*2)/2,y0=lab+(H-lab-bot-s)/2;$('#say').style.cssText=low?'top:0;bottom:auto':'';PB=[0,1].map(i=>({x:x0+i*s,y:y0,s}));
  g.lineJoin=g.lineCap='round';for(const[i,b]of PB.entries()){g.fillStyle='#fdfbff';g.fillRect(b.x,b.y,s,s);g.strokeStyle='#d5cdea';g.lineWidth=2;g.setLineDash([7,8]);g.beginPath();g.moveTo(b.x+s/2,b.y+6);g.lineTo(b.x+s/2,b.y+s-6);g.moveTo(b.x+6,b.y+s/2);g.lineTo(b.x+s-6,b.y+s/2);g.stroke();g.setLineDash([]);if(!low||!$('#say').textContent){g.fillStyle='#6a6082';g.font='22px Jua,sans-serif';g.textAlign='center';g.fillText(i?'일':'십',b.x+s/2,b.y-9)}}
  g.strokeStyle='#7f73a3';g.lineWidth=3;g.strokeRect(x0,y0,s*2,s);g.beginPath();g.moveTo(x0+s,y0);g.lineTo(x0+s,y0+s);g.stroke();
  g.strokeStyle=INK;g.lineWidth=Math.max(6,s*.05);for(const k of cur?[...ink,cur.p]:ink){g.beginPath();k.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));if(k.length<2)g.lineTo(k[0].x+.1,k[0].y);g.stroke()}
  if(!ink.length&&!cur&&!seenHand()){/* 처음 한 번만 어디에 쓰는지 보여 준다 */g.fillStyle='#8a7fae';g.font='24px Jua,sans-serif';g.textAlign='center';g.fillText('여기에 답을 써요',x0+s,y0+s*.5+8)}}
/* 펜을 쓴 지 15초가 안 됐으면 손은 칠하지 않는다. 펜을 내려놓으면 다시 손가락으로 할 수 있다 */
const penOn=()=>performance.now()-penAt<15000,seenHand=()=>st.i>0||miss>0;
const padXY=e=>{const r=pad.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
pad.addEventListener('pointerdown',e=>{if(e.pointerType==='pen')penAt=performance.now();if(busy||cur||(penOn()&&e.pointerType==='touch'))return;e.preventDefault();try{pad.setPointerCapture(e.pointerId)}catch(x){}cur={id:e.pointerId,p:[padXY(e)]};$('#ok').classList.remove('go');clearTimeout(padIdle);drawPad()});
pad.addEventListener('pointermove',e=>{if(!cur||cur.id!==e.pointerId)return;for(const q of e.getCoalescedEvents&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e])cur.p.push(padXY(q));drawPad()});
const padUp=e=>{if(!cur||cur.id!==e.pointerId)return;const p=cur.p;cur=null;let l=0;for(let i=1;i<p.length;i++)l+=Math.hypot(p[i].x-p[i-1].x,p[i].y-p[i-1].y);if(l>PB[0].s*.06)ink.push(p);drawPad();if(ink.length)look()};
pad.addEventListener('pointerup',padUp);pad.addEventListener('pointercancel',padUp);
/* 획을 숫자별로 나눈다. 한 칸에 두 숫자를 나란히 써도 알아본다 */
function groups(){const mx=k=>k.reduce((a,p)=>a+p.x,0)/k.length,mid=PB[1].x,L=ink.filter(k=>mx(k)<mid),Q=ink.filter(k=>mx(k)>=mid);if(L.length&&Q.length)return[L,Q];const G=[];for(const k of ink){const xs=k.map(p=>p.x),ys=k.map(p=>p.y);let g={a:Math.min(...xs),b:Math.max(...xs),t:Math.min(...ys),d:Math.max(...ys),k:[k]};for(let i=G.length-1;i>=0;i--){const h=G[i];if(g.a<h.b+PB[0].s*.03&&h.a<g.b+PB[0].s*.03){g={a:Math.min(g.a,h.a),b:Math.max(g.b,h.b),t:Math.min(g.t,h.t),d:Math.max(g.d,h.d),k:[...h.k,...g.k]};G.splice(i,1)}}G.push(g)}
  const H=Math.max(...G.map(g=>g.d-g.t));if(G.length===2&&G.every(g=>g.d-g.t>H*.5)){G.sort((p,q)=>p.a-q.a);return G.map(g=>g.k)}return[ink]}
function look(){const[a,b]=st.q[st.i],w=String(a+b),G=groups();let sure=1;
  /* 비슷하게 보이는 글씨는 아이에게 유리하게 읽는다: 잘못 읽어서 틀리는 일이 없게 */
  const s=G.map((g,i)=>{const p=Digit.read(g);let m=p.indexOf(Math.max(...p));if(G.length===w.length&&p[+w[i]]>.2)m=+w[i];else sure=Math.min(sure,p[m]);return m}).join('');
  read=sure<.42?null:s;if(read==null){eq('?');say('숫자를 또박또박 다시 써 볼까요?');$('#ok').disabled=true;$('#swap').hidden=false;return}
  eq(String(+s));say('');$('#ok').disabled=false;clearTimeout(padIdle);padIdle=setTimeout(()=>{if(read!=null&&!busy)$('#ok').classList.add('go')},900)}
$('#wipe').onclick=()=>{if(busy)return;S.tap();if((ink.length||keyed)&&++wipes>=2)$('#swap').hidden=false;clearInk()};
function keys(on){$('#keys').hidden=!on;pad.style.visibility=on?'hidden':'';$('#swap').textContent=on?'손으로 쓰기':'숫자판'}
$('#keys').innerHTML=[1,2,3,4,5,6,7,8,9,0].map(n=>`<button class="b" data-n="${n}">${n}</button>`).join('');
$('#swap').onclick=()=>{if(busy)return;S.tap();const on=$('#keys').hidden;keyed=on?'':null;clearInk();keys(on)};
$('#keys').onclick=e=>{const b=e.target.closest('[data-n]');if(!b||busy)return;S.tap();keyed=((keyed||'')+b.dataset.n).replace(/^0+(?=.)/,'').slice(-2);read=keyed;eq(keyed);$('#ok').disabled=false;$('#ok').classList.add('go')};
$('#ok').onclick=()=>{if(busy||read==null)return;const session=st,[a,b]=st.q[st.i],v=+read;$('#ok').classList.remove('go');
  if(v===a+b){busy=true;eq(v,'ok');S.ok();$('#ok').disabled=true;$('#hint').hidden=true;const t=$$('#tiles i')[st.o[st.i]];t.classList.add('off');const r=t.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,14);say('맞았어요!');st.i++;keep();$('#cnt').innerHTML=`<b>${st.i}</b>조각 열었어요`;setTimeout(()=>{if(st!==session)return;busy=false;if(mode==='math')ask()},1050);return}
  miss++;S.no();busy=true;eq(v,'no');setTimeout(()=>{if(st!==session)return;busy=false;if(mode!=='math')return;clearInk();say('구슬을 보고 다시 써 봐요');hint(a,b,miss)},650)};

/* 구슬 힌트. 1: 두 수를 따로 보여 준다. 2부터: 구슬을 옮겨 10을 먼저 채운다 */
let hintN=0;
function hint(a,b,lv){const me=++hintN,H=$('#hint');H.hidden=false;const up=H.offsetHeight>H.offsetWidth*.95,ps=46,fw=ps*5+16,fh=ps*2+16;
  const F=[[8,8],up?[8,fh+30]:[fw+34,8]],VW=up?fw+16:fw*2+42,VH=up?fh*2+46:fh+16,pos=(f,i)=>[F[f][0]+8+ps/2+i%5*ps,F[f][1]+8+ps/2+(i/5|0)*ps];
  const frame=([x,y])=>`<g fill="#fff" stroke="${INK}" stroke-width="3"><rect x="${x}" y="${y}" width="${fw}" height="${fh}" rx="10"/><path d="M${x+8+ps} ${y}v${fh}M${x+8+ps*2} ${y}v${fh}M${x+8+ps*3} ${y}v${fh}M${x+8+ps*4} ${y}v${fh}M${x} ${y+fh/2}h${fw}" stroke="#c9c0de" stroke-width="2"/></g>`;
  const bead=(f,i,c,k)=>{const[x,y]=pos(f,i);return`<g class="bd" data-k="${k}" style="transform:translate(${x}px,${y}px)"><circle r="18" fill="${c}" stroke="${INK}" stroke-width="2.6"/><circle cx="-6" cy="-6" r="4.5" fill="#fff" opacity=".75"/></g>`};
  let s='';for(let i=0;i<a;i++)s+=bead(0,i,'#f0668a','a'+i);for(let i=0;i<b;i++)s+=bead(1,i,'#5b97ee','b'+i);
  $('#beads').innerHTML=`<svg viewBox="0 0 ${VW} ${VH}">${frame(F[0])}${frame(F[1])}${s}</svg>`;const p=$('#hint p');p.textContent='구슬은 모두 몇 개일까요?';
  if(lv<2)return;
  /* 더 큰 쪽에 모은다 */
  const big=a>=b?0:1,hi=Math.max(a,b),lo=Math.min(a,b),mv=Math.min(lo,10-hi),from=big?'a':'b',q=k=>H.querySelector(`[data-k="${from}${k}"]`),run=(f,t)=>setTimeout(()=>{if(me===hintN&&!H.hidden)f()},t);
  p.textContent=a+b>=10?`${hi}에 몇 개를 더하면 10이 될까요?`:'한쪽으로 모아 볼까요?';
  for(let i=0;i<mv;i++)run(()=>{const e=q(lo-1-i),[x,y]=pos(big,hi+i);e.style.transform=`translate(${x}px,${y}px)`;S.bead(i)},1300+i*420);
  run(()=>{p.textContent=a+b>10?`10이 되었어요! 10이랑 ${lo-mv}은 얼마일까요?`:a+b===10?'한 판이 꽉 찼어요. 모두 몇 개일까요?':'모두 몇 개인지 세어 봐요.'},1700+mv*420)}

async function finish(){const session=st;busy=true;const r=R||await part(session.pic);if(st!==session||mode!=='math')return;
  setTimeout(()=>{if(st!==session||mode!=='math')return;busy=false;if(!r)return;const c=$('#open canvas'),k=1000/r.w;c.width=1000;c.height=r.h*k;c.getContext('2d').drawImage(r.line,0,0,1000,r.h*k);$('#open').hidden=false;S.yay();for(let i=0;i<4;i++)setTimeout(()=>{if(st===session&&mode==='math')burst(innerWidth*(.2+.2*i),innerHeight*.35,26)},i*170)},500)}

$('#paintgo').onclick=()=>{S.tap();const w={key:'w:'+Date.now(),pic:st.pic,paint:null,thumb:null,t:Date.now(),done:false};works.unshift(w);st={};keep();openWork(w)};

/* ---------- 색칠하기 ---------- */
const COL=['#d8263f','#f0567c','#f79ab4','#fcd0dc','#f2701f','#fba35c','#fdc9a0','#fbe3cd','#f5bd0c','#ffdf5a','#fff0ab','#8a5a34','#2f8a48','#6fbd4a','#bfe3a0','#c49a6c','#1c9a98','#7fd3cb','#c4ece6','#7d7a88','#2453b8','#5d9be8','#b5d6f7','#2f2a38','#6a3fb0','#a883dd','#dccbf3','#ffffff'];
const NAME=['빨강','진분홍','분홍','연분홍','주황','연주황','복숭아','살구','노랑','밝은 노랑','연노랑','갈색','초록','풀색','연두','황토','청록','민트','연민트','회색','파랑','하늘','연하늘','검정','보라','연보라','라벤더','하양'];
/* 색 묶음 다섯: 기본, 연한 색, 진한 색, 살구·갈색·회색, 내 색(직접 만든 색 28개까지) */
const hsl=(h,s,l)=>{const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
const HU=[352,8,22,36,48,66,95,140,168,190,212,234,268,312],two=(s,a,b)=>HU.flatMap((_,i)=>i%2?[]:[hsl(HU[i],s,a),hsl(HU[i+1],s,a),hsl(HU[i],s,b),hsl(HU[i+1],s,b)]);
const SKIN='#fff1e6 #ffe3d0 #ffd6ba #f9c6a3 #f2b48c #e5a178 #d68f63 #c47c52 #f7e7d3 #ead0ae #d9b68a #c49a6a #b08050 #96683c #7c522c #5f3d20 #a55a3c #8a4430 #6e3224 #4e2319 #f4f2f5 #dedbe2 #c3bfca #a5a0ae #85808f #67626f #494551 #1f1b26'.split(' ');
const SETS=[COL,two(.78,.8,.9),two(.72,.44,.3),SKIN,null],SN=['기본 색','연한 색','진한 색','살구, 갈색, 회색','내 색'],PIE=[['#f0567c','#ffdf5a','#6fbd4a','#5d9be8'],['#f9bccb','#fdeeb0','#c4ecd8','#c9d8fa'],['#a11f3b','#a8790f','#1f6e44','#27418f'],['#ffd6ba','#c49a6a','#6e3224','#85808f']];
let mine=[];try{mine=(JSON.parse(localStorage.getItem(LS+'-mine'))||[]).filter(c=>/^#[0-9a-f]{6}$/.test(c)).slice(-28)}catch(e){}
let set=0,col=COL[1],wide=9,tool='pen',W=null,base=null,live=null,sm=null,bg,lg,sg,view={s:1,x:0,y:0},fitS=1,box={w:1,h:1},undo=[],dirty=false,changed=false,stroke=null;
$('#pal').innerHTML='<div id="tabs">'+SN.map((n,i)=>`<button data-g="${i}" aria-label="${n}"><svg viewBox="0 0 24 24">${PIE[i]?PIE[i].map((c,k)=>`<path d="M12 12V2A10 10 0 0 1 22 12z" fill="${c}" transform="rotate(${k*90} 12 12)"/>`).join(''):`<circle cx="12" cy="12" r="10" fill="#fff" stroke="${INK}" stroke-width="1.6" stroke-dasharray="3 2.2"/><path d="M12 7v10M7 12h10" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`}</svg></button>`).join('')+'</div><div id="sw"></div>';
function swatches(){const L=SETS[set]||mine;$('#sw').innerHTML=L.map((c,i)=>`<button data-c="${c}" aria-label="${set?SN[set]+' '+(i+1):NAME[i]}" style="background:${c}"></button>`).join('')+(set===4&&mine.length<28?`<button data-mix aria-label="색 만들기">${ico('<path d="M12 5v14M5 12h14"/>',26,3)}</button>`:'')}
/* 색 만들기: 무지개 줄에서 색을 고르고 네모에서 진하기를 고른다 */
function mixer(){let H=330,S=.8,V=.95;const hex=()=>{const l=V*(1-S/2),m=Math.min(l,1-l);return hsl(H,m?(V-l)/m:0,l)};
  dlg(`<p>원하는 색을 만들어요</p><div id="mix"><canvas id="sv" width="300" height="200"></canvas><canvas id="hu" width="300" height="40"></canvas><div id="mixc"></div></div><div class="row"><button class="b" data-x>그만두기</button><button class="b r" id="mixok">이 색 넣기</button></div>`);
  const a=$('#sv'),b=$('#hu'),x=a.getContext('2d'),y=b.getContext('2d'),dot=(g,X,Y)=>{g.beginPath();g.arc(X,Y,11,0,7);g.lineWidth=6;g.strokeStyle='#fff';g.stroke();g.lineWidth=2.5;g.strokeStyle=INK;g.stroke()};
  const pt=()=>{let k=x.createLinearGradient(0,0,300,0);k.addColorStop(0,'#fff');k.addColorStop(1,`hsl(${H},100%,50%)`);x.fillStyle=k;x.fillRect(0,0,300,200);k=x.createLinearGradient(0,0,0,200);k.addColorStop(0,'rgba(0,0,0,0)');k.addColorStop(1,'#000');x.fillStyle=k;x.fillRect(0,0,300,200);dot(x,clamp(S*300,12,288),clamp((1-V)*200,12,188));
    k=y.createLinearGradient(0,0,300,0);for(let i=0;i<=12;i++)k.addColorStop(i/12,`hsl(${i*30},95%,55%)`);y.fillStyle=k;y.fillRect(0,0,300,40);dot(y,clamp(H/360*300,12,288),20);$('#mixc').style.background=hex()};
  const drag=(c,f)=>{const m=e=>{const r=c.getBoundingClientRect();f(clamp((e.clientX-r.left)/r.width,0,1),clamp((e.clientY-r.top)/r.height,0,1));pt()};c.onpointerdown=e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(q){}m(e);c.onpointermove=m};c.onpointerup=c.onpointercancel=()=>c.onpointermove=null};
  drag(a,(u,v)=>{S=u;V=1-v});drag(b,u=>{H=Math.min(359,u*360)});pt();
  $('#mixok').onclick=()=>{const c=hex();if(!mine.includes(c))mine.push(c);try{localStorage.setItem(LS+'-mine',JSON.stringify(mine))}catch(e){}col=c;tool='pen';$('#dlg').hidden=true;S0();swatches();tools()}}
const S0=()=>S.bead(7);
$('#tool').innerHTML='<button class="t" data-t="wide" aria-label="펜 굵기"><svg viewBox="0 0 24 24"><path id="wp" d="M4 16Q8 6 12 12t8-4" fill="none" stroke-linecap="round"/></svg><span>굵기</span></button>'+[['erase','지우개'],['undo','되돌리기'],['plus','크게 보기'],['minus','작게 보기'],['move','그림 옮기기']].map(([k,n])=>`<button class="t" data-t="${k}" aria-label="${n}">${ico(I[k],30,2.3)}</button>`).join('')+'<button class="t" id="fin">완성!</button>';
/* 색연필 결: 종이 자리마다 진하기가 달라 덧칠할수록 메워진다 */
let grain=null;const pats={};
function pencil(c){if(pats[c])return pats[c];const n=256;if(!grain){const L=k=>{const m=n/k,r=Float32Array.from({length:m*m},Math.random);return(x,y)=>{const u=x/k,v=y/k,i=u|0,j=v|0,f=u-i,h=v-j,a=(p,q)=>r[(q%m)*m+p%m];return(a(i,j)*(1-f)+a(i+1,j)*f)*(1-h)+(a(i,j+1)*(1-f)+a(i+1,j+1)*f)*h}},A=L(2),B=L(4),C=L(32);grain=new Uint8Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=A(x,y)*.5+B(x,y)*.38+C(x,y)*.12;grain[y*n+x]=255*clamp((v-.2)*2.1,.3,1)}}
  const t=mk(n,n),x=t.getContext('2d'),I=x.createImageData(n,n),q=parseInt(c.slice(1),16);for(let i=0;i<n*n;i++){I.data[i*4]=q>>16;I.data[i*4+1]=q>>8&255;I.data[i*4+2]=q&255;I.data[i*4+3]=grain[i]}x.putImageData(I,0,0);return pats[c]=lg.createPattern(t,'repeat')}
const maskOf=k=>{let m=R.masks.get(k);if(!m){if(R.masks.size>10)R.masks.delete(R.masks.keys().next().value);m=Line.mask(R,k);R.masks.set(k,m)}return m};
async function openWork(w){go('color');W=null;$('#fin').disabled=true;busyNote(true);const r=await part(w.pic);if(mode!=='color')return;busyNote(false);if(!r){dlg('<p>이 그림의 도안이 이 기기에 없어요.</p><div class="row"><button class="b r" data-x>닫기</button></div>');return go('book')}
  R=r;base=mk(R.w,R.h);live=mk(R.w,R.h);sm=mk(R.w,R.h);bg=base.getContext('2d');lg=live.getContext('2d');sg=sm.getContext('2d');for(const k in pats)delete pats[k];sg.lineCap='round';sg.strokeStyle='#000';undo=[];changed=false;stroke=null;ptr.clear();if(w.paint){const i=await img(w.paint);if(i)bg.drawImage(i,0,0,R.w,R.h)}if(mode!=='color')return;W=w;$('#fin').disabled=false;$('#widep').hidden=true;swatches();fit();whole();tools()}
let note=false;function busyNote(v){note=v;dirty=true}
function tools(){$$('#sw [data-c]').forEach(b=>b.setAttribute('aria-pressed',tool!=='erase'&&b.dataset.c===col));$$('#tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===set));$('[data-t=wide]').setAttribute('aria-pressed',!$('#widep').hidden);$('#wp').style.cssText=`stroke:${INK};stroke-width:${clamp(wide*.36,1.2,9)}`;$('[data-t=erase]').setAttribute('aria-pressed',tool==='erase');$('[data-t=move]').setAttribute('aria-pressed',tool==='move');$('[data-t=undo]').disabled=!undo.length;$('[data-t=minus]').disabled=view.s<=fitS*1.01;$('[data-t=plus]').disabled=view.s>=fitS*7.9}
$('#pal').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.g){set=+b.dataset.g;S.tap();swatches();if(set===4&&!mine.length)mixer();return tools()}if('mix'in b.dataset){S.tap();return mixer()}col=b.dataset.c;tool='pen';S.bead([0,2,4,5,7,9,11,12][[...b.parentNode.children].indexOf(b)%8]);tools();preview()};
/* 펜 굵기: 밀어서 고르고, 지금 색으로 미리 보여 준다. 화면에 보이는 크기라서 확대하면 더 가늘게 칠할 수 있다 */
const WR=$('#wr');WR.oninput=()=>{wide=Math.round(1.5*Math.pow(24,WR.value/100)*10)/10;preview();tools()};WR.value=Math.log(wide/1.5)/Math.log(24)*100;
function preview(){const c=$('#wc'),x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.lineCap='round';x.lineWidth=wide*2*c.width/260;x.strokeStyle=tool==='erase'?'#c9c3d6':lg?pencil(col):col;x.beginPath();x.moveTo(c.width*.18,c.height*.56);x.quadraticCurveTo(c.width*.4,c.height*.3,c.width*.5,c.height*.5);x.quadraticCurveTo(c.width*.62,c.height*.72,c.width*.82,c.height*.44);x.stroke()}
$('#widep').addEventListener('click',e=>{if(e.target.closest('button')){$('#widep').hidden=true;S.tap();tools()}});
$('#tool').onclick=e=>{const b=e.target.closest('button');if(!b||!W)return;if(b.id==='fin')return done();S.tap();if(b.dataset.t!=='wide')$('#widep').hidden=true;switch(b.dataset.t){case'wide':$('#widep').hidden=!$('#widep').hidden;preview();break;case'erase':tool=tool==='erase'?'pen':'erase';break;case'move':tool=tool==='move'?'pen':'move';break;case'plus':zoom(1.6,box.w/2,box.h/2);break;case'minus':zoom(1/1.6,box.w/2,box.h/2);break;case'undo':{const u=undo.pop();if(u){bg.clearRect(u.x,u.y,u.c.width,u.c.height);bg.drawImage(u.c,u.x,u.y);changed=dirty=true}}}tools()};
function whole(){fitS=Math.min(box.w/R.w,box.h/R.h)*.97;view={s:fitS,x:(box.w-R.w*fitS)/2,y:(box.h-R.h*fitS)/2};dirty=true}
function hold(){for(const[a,b,k]of[['x','w',R.w],['y','h',R.h]]){const z=k*view.s;view[a]=z<=box[b]?(box[b]-z)/2:clamp(view[a],box[b]-z-20,20)}dirty=true}
function zoom(f,x,y){const s=clamp(view.s*f,fitS,fitS*8);f=s/view.s;view.x=x-(x-view.x)*f;view.y=y-(y-view.y)*f;view.s=s;hold();tools()}
const cv=$('#cv'),g=cv.getContext('2d'),ptr=new Map();
function draw(){const D=cv.width/box.w;g.setTransform(1,0,0,1,0,0);g.fillStyle='#e4ebf4';g.fillRect(0,0,cv.width,cv.height);if(note||!W){g.setTransform(D,0,0,D,0,0);g.fillStyle=INK;g.font='28px Jua,sans-serif';g.textAlign='center';g.fillText('도안을 꺼내는 중이에요',box.w/2,box.h/2);return}
  g.setTransform(view.s*D,0,0,view.s*D,view.x*D,view.y*D);g.imageSmoothingQuality='high';g.fillStyle='#fff';g.fillRect(0,0,R.w,R.h);g.drawImage(base,0,0);if(stroke&&!stroke.er){g.globalAlpha=OP;g.drawImage(live,0,0);g.globalAlpha=1}g.drawImage(R.line,0,0)}
const OP=.86,xy=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left-cv.clientLeft,y:e.clientY-r.top}},doc=p=>[(p.x-view.x)/view.s,(p.y-view.y)/view.s];
const rad=e=>wide*(e.pointerType==='pen'&&e.pressure?.55+.9*e.pressure:1)/view.s;
function start(e,p){const[x,y]=doc(p),X=x|0,Y=y|0;if(X<0||Y<0||X>=R.w||Y>=R.h)return;let k=R.map[Y*R.w+X];
  /* 까만 선 위를 눌렀으면 그 선에 가장 가까운 칸 */
  if(!k)return;const b=R.box[k],c=mk(b[2]-b[0]+1,b[3]-b[1]+1);c.getContext('2d').drawImage(base,-b[0],-b[1]);
  stroke={id:e.pointerId,k,b,x,y,r:rad(e),er:tool==='erase',u:{x:b[0],y:b[1],c},n:0,t:performance.now(),d:[1e9,1e9,-1,-1]};seg(x,y,stroke.r)}
function seg(x,y,r){const s=stroke,b=s.b,m=maskOf(s.k),R0=Math.max(r,s.r)+2,x0=Math.max(b[0],Math.floor(Math.min(x,s.x)-R0)),y0=Math.max(b[1],Math.floor(Math.min(y,s.y)-R0)),x1=Math.min(b[2]+1,Math.ceil(Math.max(x,s.x)+R0)),y1=Math.min(b[3]+1,Math.ceil(Math.max(y,s.y)+R0));
  sg.lineWidth=r*2;sg.beginPath();sg.moveTo(s.x,s.y);sg.lineTo(x+.01,y);sg.stroke();const d=s.d;d[0]=Math.min(d[0],Math.min(x,s.x)-R0);d[1]=Math.min(d[1],Math.min(y,s.y)-R0);d[2]=Math.max(d[2],Math.max(x,s.x)+R0);d[3]=Math.max(d[3],Math.max(y,s.y)+R0);s.x=x;s.y=y;s.r=r;s.n++;if(x1<=x0||y1<=y0)return;
  const w=x1-x0,h=y1-y0;lg.save();lg.beginPath();lg.rect(x0,y0,w,h);lg.clip();lg.clearRect(x0,y0,w,h);lg.drawImage(sm,x0,y0,w,h,x0,y0,w,h);if(!s.er){lg.globalCompositeOperation='source-in';lg.fillStyle=pencil(col);lg.fillRect(x0,y0,w,h)}lg.globalCompositeOperation='destination-in';lg.drawImage(m,b[0],b[1]);lg.restore();
  if(s.er){bg.save();bg.globalCompositeOperation='destination-out';bg.drawImage(live,x0,y0,w,h,x0,y0,w,h);bg.restore()}dirty=true}
function stop(ok){const s=stroke;if(!s)return;if(ok&&!s.er){bg.globalAlpha=OP;bg.drawImage(live,0,0);bg.globalAlpha=1}if(!ok&&s.er){bg.clearRect(s.u.x,s.u.y,s.u.c.width,s.u.c.height);bg.drawImage(s.u.c,s.u.x,s.u.y)}
  if(ok){undo.push(s.u);let a=0;for(const u of undo)a+=u.c.width*u.c.height;while(undo.length>1&&(undo.length>40||a>18e6)){const u=undo.shift();a-=u.c.width*u.c.height}changed=true}
  const d=s.d,q=[Math.floor(d[0])-1,Math.floor(d[1])-1,Math.ceil(d[2]-d[0])+3,Math.ceil(d[3]-d[1])+3];sg.clearRect(...q);lg.clearRect(...q);stroke=null;scratch(0);dirty=true;tools()}
cv.addEventListener('pointerdown',e=>{if(!W)return;if(!$('#widep').hidden){$('#widep').hidden=true;tools()}e.preventDefault();const p=xy(e);if(e.pointerType==='pen'){penAt=performance.now();for(const[k,v]of ptr)if(v.k==='touch')ptr.delete(k)}
  /* 펜을 쓰는 동안 닿은 손바닥은 칠하지도 움직이지도 않는다 */
  else if(e.pointerType==='touch'&&performance.now()-penAt<500)return;
  try{cv.setPointerCapture(e.pointerId)}catch(x){}ptr.set(e.pointerId,{...p,k:e.pointerType});
  if(ptr.size===2){if(stroke)stop(stroke.n>8);return}if(ptr.size>2)return;if(tool==='move'||e.button===1)return;if(e.pointerType==='touch'&&penOn())return;start(e,p)});
cv.addEventListener('pointermove',e=>{const o=ptr.get(e.pointerId);if(!o||!W)return;const p=xy(e);if(e.pointerType==='pen')penAt=performance.now();
  if(stroke&&stroke.id===e.pointerId){const L=e.getCoalescedEvents&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e];let l=0;for(const q of L){const[x,y]=doc(xy(q));l+=Math.hypot(x-stroke.x,y-stroke.y)*view.s;seg(x,y,rad(q))}scratch(l*.006)}
  else if(ptr.size===2){const q=[...ptr].find(([k])=>k!==e.pointerId)[1],d0=Math.hypot(o.x-q.x,o.y-q.y),d1=Math.hypot(p.x-q.x,p.y-q.y),mx=(p.x+q.x)/2,my=(p.y+q.y)/2;view.x+=(p.x-o.x)/2;view.y+=(p.y-o.y)/2;zoom(d0>4?d1/d0:1,mx,my)}
  else if(ptr.size===1&&tool==='move'){view.x+=p.x-o.x;view.y+=p.y-o.y;hold()}
  o.x=p.x;o.y=p.y});
const up=e=>{if(stroke&&stroke.id===e.pointerId)stop(e.type!=='pointercancel'||stroke.n>8);ptr.delete(e.pointerId)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{if(!W)return;e.preventDefault();const p=xy(e);zoom(Math.exp(-e.deltaY*.0016),p.x,p.y)},{passive:false});
setInterval(()=>scratch(0),140);
/* 남기기: 칠한 층과 작은 그림 */
const enc=(c,t='image/webp',q=.92)=>{const u=c.toDataURL(t,q);return u.startsWith('data:'+t)?u:c.toDataURL('image/png')};
function shot(k){const c=mk(Math.round(R.w*k),Math.round(R.h*k)),x=c.getContext('2d');x.imageSmoothingQuality='high';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(base,0,0,c.width,c.height);x.drawImage(R.line,0,0,c.width,c.height);return c}
function keepWork(){if(!W||W.thumb&&!changed)return;changed=false;W.paint=enc(base);W.thumb=enc(shot(700/R.w));W.t=Date.now();const{key,...v}=W;put(key,v)}
function leave(){if(!W)return;if(stroke)stop(true);keepWork();works.sort((a,b)=>b.t-a.t);W=null}
setInterval(()=>{if(changed&&!stroke&&ptr.size===0)keepWork()},8000);
addEventListener('pagehide',()=>{if(W)keepWork()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&W)keepWork()});
function done(){W.done=true;changed=true;const w=W;go('book');S.yay();for(let i=0;i<4;i++)setTimeout(()=>burst(innerWidth*(.2+.2*i),innerHeight*.4,24),i*170);show(w,true)}

/* ---------- 그림첩, 도안 서랍 ---------- */
function dlg(h){$('#box').innerHTML=h;$('#dlg').hidden=false}
$('#dlg').onclick=e=>{if(e.target===$('#dlg')||e.target.closest('[data-x]')){$('#dlg').hidden=true}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
function book(){$('#bookp').textContent=works.length?'그림을 누르면 이어서 칠하거나 사진으로 저장할 수 있어요.':'아직 그림이 없어요. 덧셈 20문제를 풀고 첫 그림을 칠해 봐요!';$('#bookg').innerHTML=works.map((w,i)=>`<button class="it" data-i="${i}" aria-label="그림 ${i+1}">${w.thumb?`<img src="${esc(w.thumb)}" alt="">`:ico(I.pencil,60)}${w.done?'':'<span class="tag">칠하는 중</span>'}</button>`).join('')}
$('#bookg').onclick=e=>{const b=e.target.closest('[data-i]');if(b){S.tap();show(works[+b.dataset.i])}};
function show(w,fresh){dlg(`${fresh?'<p>그림첩에 넣었어요!</p>':''}${w.thumb?`<img src="${esc(w.thumb)}" alt="내가 칠한 그림">`:''}<div class="row"><button class="b" data-a="on">${ico(I.pencil,28)}이어서 칠하기</button><button class="b y" data-a="save">${ico(I.save,28)}사진으로 저장</button>${fresh?`<button class="b r" data-a="next">새 도안 열기</button>`:`<button class="b" data-a="del">버리기</button>`}<button class="b" data-x>닫기</button></div>`);let arm=false;
  $('#box').querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{S.tap();const a=b.dataset.a;if(a==='on'){openWork(w)}else if(a==='next'){begin()}else if(a==='del'){if(!arm){arm=true;b.textContent='정말 버리기';b.classList.add('r');return}works=works.filter(q=>q!==w);put(w.key,null);go('book')}
    else{b.disabled=true;const r=await part(w.pic);if(r){const pi=w.paint&&await img(w.paint),c=mk(r.w,r.h),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,r.w,r.h);if(pi)x.drawImage(pi,0,0,r.w,r.h);x.drawImage(r.line,0,0);c.toBlob(q=>{const l=document.createElement('a');l.href=URL.createObjectURL(q);l.download='my-coloring.png';document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),9e3)},'image/png')}b.disabled=false}})}
function drawer(){$('#picg').innerHTML=pics.map((p,i)=>`<button class="it" data-i="${i}" aria-label="도안 ${i+1}"><img src="${esc(p.src)}" alt=""></button>`).join('')}
$('#load').onclick=()=>{S.tap();$('#file').click()};
$('#file').onchange=async e=>{const F=[...e.target.files];e.target.value='';let ok=0,bad=0,few=0;dlg('<p>도안을 읽고 있어요.</p>');for(const f of F){const u=URL.createObjectURL(f),i=await img(u);if(!i||!i.width){bad++;URL.revokeObjectURL(u);continue}
    await new Promise(r=>setTimeout(r,40));const c=Line.gray(i),src=enc(c,'image/webp',.93);URL.revokeObjectURL(u);const j=await img(src),n=j?Line.build(j).n:0;if(n<4){few++;continue}const id='p:'+Date.now()+'-'+ok;pics.push({id,src,own:true});const r=await put(id,{src});ok++;if(!r)broken=true}
  drawer();dlg(`<p>${ok?`도안 ${ok}장을 넣었어요.`:'넣은 도안이 없어요.'}${bad?`<br>${bad}장은 그림 파일이 아니라서 열지 못했어요.`:''}${few?`<br>${few}장은 칸을 찾지 못했어요. 흰 바탕에 까만 선 그림으로 골라 주세요.`:''}${broken?'<br>이 기기에 남기지 못해서, 창을 닫으면 사라져요.':''}</p><div class="row"><button class="b r" data-x>좋아요</button></div>`)};
$('#picg').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;S.tap();const p=pics[+b.dataset.i],used=works.some(w=>w.pic===p.id);dlg(`<img src="${esc(p.src)}" alt=""><div class="row">${p.own?`<button class="b" id="pdel">서랍에서 빼기</button>`:''}<button class="b r" data-x>닫기</button></div>`);
  if(p.own){let arm=false;$('#pdel').onclick=()=>{if(!arm){arm=true;$('#pdel').textContent=used?'칠한 그림도 함께 지우기':'정말 빼기';$('#pdel').classList.add('y');return}pics=pics.filter(q=>q!==p);put(p.id,null);works.filter(w=>w.pic===p.id).forEach(w=>put(w.key,null));works=works.filter(w=>w.pic!==p.id);if(st.pic===p.id){st={};keep()}parts.delete(p.id);go('pics')}}};

/* ---------- 크기, 반짝이 ---------- */
function fit(){const L=innerWidth>innerHeight,de=document.documentElement.style;
  if(mode==='math'){const w=$('#cardwrap'),r=w.getBoundingClientRect(),q=R?R.w/R.h:1.2,cw=L?r.width:r.width-118,ch=L?r.height-50:r.height,k=Math.min(cw,ch*q);$('#card').style.width=k+'px';$('#card').style.height=k/q+'px';drawPad()}
  if(mode==='color'){if(L){const h=innerHeight-62-8-18;de.setProperty('--p',clamp((h-7*5)/8,26,54)+'px');const pair=h<7*50;de.setProperty('--tc',pair?2:1);de.setProperty('--t',(pair?clamp((h-4*5)/5,40,64):clamp((h-6*5)/7,48,72))+'px')}else{de.setProperty('--p',clamp((innerWidth-34-6*5)/7,30,innerHeight>900?66:44)+'px');de.setProperty('--t',(innerWidth>600?clamp((innerWidth-74)/9,44,76):clamp((innerWidth-54)/5,44,54))+'px')}
    const r=$('#stage').getBoundingClientRect(),D=Math.min(2,devicePixelRatio||1),old=fitS,z=view.s/fitS;box={w:r.width-6,h:r.height-6};cv.width=Math.round(box.w*D);cv.height=Math.round(box.h*D);if(W&&R){fitS=Math.min(box.w/R.w,box.h/R.h)*.97;if(old!==fitS){view.s=fitS*z}hold()}dirty=true}
  const f=$('#fx');f.width=innerWidth;f.height=innerHeight}
addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>drawPad());
let bits=[],lt=0;const fx=$('#fx').getContext('2d');
function burst(x,y,n){for(let i=0;i<n;i++){const a=Math.random()*2*PI,v=80+Math.random()*240;bits.push({x,y,u:Math.cos(a)*v,v:Math.sin(a)*v-90,r:5+Math.random()*7,c:['#e8456b','#ffd95a','#5d9be8','#2f9d84','#a883dd','#fff'][i%6],t:0,d:.7+Math.random()*.6,a:Math.random()*6})}}
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-lt)/1000||0);lt=t;if(dirty&&mode==='color'){dirty=false;draw()}if(bits.length||fx.on){fx.clearRect(0,0,innerWidth,innerHeight);fx.on=bits.length>0;bits=bits.filter(b=>(b.t+=dt)<b.d);for(const b of bits){b.v+=420*dt;b.x+=b.u*dt;b.y+=b.v*dt;fx.save();fx.globalAlpha=1-(b.t/b.d)**2;fx.translate(b.x,b.y);fx.scale(b.r/9,b.r/9);fx.rotate(b.a+b.t*3);fx.fillStyle=b.c;fx.beginPath();fx.moveTo(0,8);fx.bezierCurveTo(-14,-1,-7,-11,0,-3);fx.bezierCurveTo(7,-11,14,-1,0,8);fx.fill();fx.restore()}}}
requestAnimationFrame(loop);
document.addEventListener('contextmenu',e=>e.preventDefault());
title();loadAll();
