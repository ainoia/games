/* 막대그래프 푸드트럭 - 4학년 1학기 수학 5단원
   흐름: 손님 조사 → 표 → 그래프 그리기 → 그래프 읽기 → 재료 준비 → 장사 → 결과 보고 고치기 */
'use strict';
const APP=document.getElementById('app'),$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(0,--i);[a[i],a[j]]=[a[j],a[i]]}return a},sum=a=>a.reduce((x,y)=>x+y,0),won=n=>Math.round(n).toLocaleString('ko-KR')+'원',FN=id=>FOODS[id].n;
/* 받침에 맞는 조사 */
const has=w=>{const c=w.charCodeAt(w.length-1)-44032;return c>=0&&c%28>0},J=(w,a,b)=>w+(has(w)?a:b);
window.__baeumMulti=()=>false;

const PLACES=[
 {n:'학교 앞',sub:'높이 찍어 그리기',f:['tteok','hotdog','bung','rice'],tick:1,say:'드디어 푸드트럭을 열었어요! 손님이 어떤 간식을 좋아하는지 한 명씩 물어보고, 막대그래프로 나타내 봐요.',goal:'조사한 수만큼 높이를 찍어 막대를 그려요.'},
 {n:'동네 공원',sub:'한 칸이 2명',f:['waffle','ice','hotdog','fruit'],tick:2,say:'손님이 늘어나서 눈금 한 칸이 2명이 되었어요. 13명처럼 눈금 사이에 있는 수는 어떻게 나타낼까요?',goal:'눈금 한 칸이 몇 명인지 먼저 살펴요.'},
 {n:'야구장',sub:'눈금 정하기',f:['chicken','hotdog','popcorn','tteok','slush'],opts:[1,2,5,10],say:'응원 온 손님이 정말 많아요! 눈금 10칸 안에 모두 나타내려면 한 칸을 몇 명으로 해야 할까요?',goal:'눈금 한 칸의 크기를 스스로 정해요.'},
 {n:'바닷가',sub:'전부 내 손으로',f:['ice','slush','fruit','waffle','eomuk'],opts:[2,5,10,20],say:'이번에는 가로와 세로, 눈금, 막대, 제목까지 모두 사장님이 정해요.',goal:'막대그래프를 처음부터 끝까지 그려요.'},
 {n:'불빛 축제',sub:'두 그래프 비교',f:['tteok','chicken','eomuk','popcorn'],opts:[2,5,10,20],say:'마지막 장소는 낮과 밤에 모두 열어요. 낮 그래프는 이미 있으니 밤 그래프를 그려 함께 비교해요. 트럭에는 간식을 3가지만 실을 수 있어요!',goal:'두 그래프를 비교해 메뉴 3가지를 정해요.'}];
const STEPS=[['survey','조사'],['draw','그리기'],['read','읽기'],['prep','준비'],['sell','장사'],['result','결과']];
const PRICE=1000,WASTE=500,NT=10;

/* ---------- 저장 ---------- */
const KEY='graph-truck-v1',LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const E0=()=>({t:0,s:0,a:0,b:0,r:0});
let S=LS.get(KEY),R=null;
const save=()=>{if(!S)return;S.run=R;LS.set(KEY,S)};
const setg=LS.get(KEY+'-snd');if(setg){SND.sfx=setg.sfx;SND.bgm=setg.bgm}
const total=()=>sum(S.best);

/* ---------- 순위 서버 ---------- */
const NET={u:(window.__DB||'https://class-games-f8f6f-default-rtdb.asia-southeast1.firebasedatabase.app/')+'rooms/graphtruck/'+(window.__baeumClass||'4303')+'/',
 async rq(p,m='GET',b){const c=new AbortController(),t=setTimeout(()=>c.abort(),7000);try{const r=await fetch(this.u+p+'.json',{method:m,body:b===undefined?undefined:JSON.stringify(b),signal:c.signal,cache:'no-store'});if(!r.ok)throw new Error(r.status);return await r.json()}finally{clearTimeout(t)}},
 push(){if(!S||!S.no)return;return this.rq('p/n'+S.no,'PATCH',{s:S.shop,m:total(),g:S.best.filter(x=>x>0).length,e:S.err,q:qs().st,d:S.dev,t:Date.now()}).catch(()=>{})}};
const list=o=>Object.entries(o||{}).map(([k,v])=>({no:parseInt(k.slice(1),10),s:v&&v.h?'이름 없는 트럭':String((v&&v.s)||'푸드트럭').slice(0,10),raw:String((v&&v.s)||'').slice(0,10),h:!!(v&&v.h),m:Math.max(0,Number(v&&v.m)||0),g:Number(v&&v.g)||0,e:Object.assign(E0(),v&&v.e),q:Number(v&&v.q)||0,t:Number(v&&v.t)||0})).filter(x=>x.no>0);

/* ---------- 공통 화면 조각 ---------- */
function toast(t){$$('.toast').forEach(x=>x.remove());const e=el(`<div class="toast" role="status">${t}</div>`);document.body.append(e);setTimeout(()=>e.remove(),2300)}
function dlg(html){close();const d=el(`<div id="dlg" role="dialog" aria-modal="true"><div>${html}</div></div>`);function close(){const o=$('#dlg');if(o)o.remove()}document.body.append(d);$$('[data-x]',d).forEach(b=>b.onclick=()=>{SND.fx('tap');close()});d.close=close;return d}
let cleanup=null;
function screen(html){$$('.toast').forEach(x=>x.remove());if(cleanup){cleanup();cleanup=null}APP.innerHTML=html;return APP}
function frame(step,html){const k=STEPS.findIndex(s=>s[0]==step);screen(`<header class="bar"><b>${PLACES[R.i].n}</b><div class="steps">${STEPS.map((s,j)=>`<span class="${j==k?'on':j<k?'ok':''}">${s[1]}</span>`).join('')}</div><span class="mny">${won(total())}</span></header><main class="view">${html}</main>`);return $('.view')}
function next(step){$$('.toast').forEach(x=>x.remove());R.step=step;save();SCR[step]();$('.view')&&($('.view').scrollTop=0)}
const starSvg=on=>`<svg class="star" viewBox="0 0 24 24"><path d="M12 1.500l3.200 6.800 7.300 1-5.300 5.200 1.300 7.400L12 18.300 5.500 21.900l1.300-7.400L1.500 9.300l7.300-1z" fill="${on?'#ffc53d':'#e2d6bd'}" stroke="${on?'#d6961a':'#c9b993'}" stroke-width="1.300"/></svg>`;
const stars=n=>`<span class="st" role="img" aria-label="별 ${n}개">${[1,2,3].map(i=>starSvg(i<=n)).join('')}</span>`;

/* 숫자판: items=[{h:앞에 놓을 내용}], check(값들)→맞은 칸 배열 */
function numPad(host,items,btn,check,suffix='명'){let v=items.map(()=>''),a=0,ok=items.map(()=>false),fresh=false;
 const w=el(`<div style="display:grid;gap:10px"><div class="fs" style="display:grid;gap:7px">${items.map((x,i)=>`<div class="frow">${x.h}<button class="fld" data-i="${i}" aria-label="${x.l||'답'}"></button>${suffix}</div>`).join('')}</div><div class="pad">${[1,2,3,4,5,'지움',6,7,8,9,0].map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div><button class="btn yel nxt" data-k="다음">다음 칸 ▶</button><button class="btn go">${btn}</button></div>`);
 const fl=$$('.fld',w),draw=()=>{fl.forEach((f,i)=>{f.textContent=v[i];f.classList.toggle('on',i==a&&!ok[i]);f.classList.toggle('yes',ok[i])});const gb=$('.go',w);if(gb){/* 빈칸이 있으면 '다음 칸', 다 채우면 그 자리에 완성 버튼 */const d=v.length<2||v.every(x=>x!=='');gb.hidden=!d;$('.nxt',w).hidden=d}};
 const nx=()=>{for(let k=1;k<=v.length;k++){const j=(a+k)%v.length;if(v[j]===''&&!ok[j]){a=j;return}}};
 const key=k=>{if(k=='다음'){if(v[a]===''&&!ok[a])toast('숫자를 먼저 써 주세요.');else{nx();fresh=v[a]!==''}}
  else if(!ok[a]){fl[a].classList.remove('no');if(k=='지움')v[a]=v[a].slice(0,-1);else{const t=fresh?'':v[a];if(t.length<3)v[a]=String(+(t+k))}fresh=false}
  SND.fx('step');draw()};
 fl.forEach((f,i)=>f.onclick=()=>{a=i;fresh=v[i]!=='';draw()});$$('.pad button,.nxt',w).forEach(b=>b.onclick=()=>key(b.dataset.k));
 const go=()=>{if(v.some(x=>x==='')){a=v.findIndex(x=>x==='');draw();toast('빈칸을 모두 채워 주세요.');return}
  const r=check(v.map(Number));if(!r)return;ok=r.map(Boolean);fl.forEach((f,i)=>{f.classList.toggle('no',!ok[i])});const b=ok.indexOf(false);if(b>=0){a=b;r.forEach((x,i)=>{if(!x)v[i]=''});fresh=false}draw()};
 $('.go',w).onclick=go;host.append(w);draw();
 const kd=e=>{if(!w.isConnected){removeEventListener('keydown',kd);return}if(/^\d$/.test(e.key))key(e.key);else if(e.key=='Backspace')key('지움');else if(e.key=='Enter'&&document.activeElement.tagName!='BUTTON')v.length<2||v.every(x=>x!=='')?go():key('다음')};addEventListener('keydown',kd);return w}

/* ---------- 막대그래프 ---------- */
const snapOf=t=>t%2?t:t/2; /* 한 칸이 짝수 명이면 반 칸까지 */
function graph(host,o){ /* o: f 간식들, v 값, tick, title, edit, tap, mark, xn, yn */
 const g=el(`<div class="card gbox"><div class="gt"></div><div class="gsvg"><svg role="img"></svg></div></div>`);host.append(g);
 const svg=$('svg',g),box=$('.gsvg',g);let hot=-1,geo=null,grow=o.f.map(()=>1);
 function draw(){const W=box.clientWidth,H=box.clientHeight;if(!W||!H)return;const L=74,T=36,B=58,rt=6,pw=W-L-rt,ph=H-T-B,n=o.f.length,cw=pw/n,bw=Math.min(cw*.56,78),base=T+ph,max=(o.tick||1)*NT;geo={L,T,ph,cw,base,max};let s='';
  $('.gt',g).textContent=o.title||'';$('.gt',g).style.color=o.title?'':'#b09a78';if(!o.title)$('.gt',g).textContent='제목: ?';
  for(let i=0;i<=NT;i++){const y=base-ph*i/NT;s+=`<path d="M${L} ${y}H${W-rt}" stroke="${i%5?'#e6dac0':'#bfa97e'}" stroke-width="${i%5?1.2:2}"/>`;if(i%5==0&&o.tick)s+=`<text x="${L-7}" y="${i?y+6:y-3}" text-anchor="end" font-size="18" fill="#3a2418">${i*o.tick}</text>`}
  s+=`<path d="M${L} ${T-4}V${base}H${W-rt}" stroke="#3a2418" stroke-width="3" fill="none"/><text x="${L-7}" y="17" text-anchor="end" font-size="16" fill="#7a5236">(명)</text>`;
  s+=`<path d="M2 ${base}H${L}M${L} ${base}L2 ${H-4}" stroke="#bfa97e" stroke-width="1.500" fill="none"/><text x="1" y="${base+17}" font-size="13" fill="#7a5236">${o.yn===undefined?'손님 수':o.yn}</text><text x="${L-3}" y="${H-7}" text-anchor="end" font-size="13" fill="#7a5236">${o.xn===undefined?'간식':o.xn}</text>`;
  o.f.forEach((f,i)=>{const x=L+cw*i+cw/2,h=o.tick?ph*o.v[i]/max:0,y=base-h,m=o.mark&&o.mark.includes(i);
   if(m)s+=`<rect x="${L+cw*i+3}" y="${T-6}" width="${cw-6}" height="${ph+B+2}" rx="10" fill="#ffe0d8"/>`;
   const hh=h*grow[i],c=FOODS[f].c;
   if(o.edit&&o.tick&&!o.v[i]&&(!o.only||o.only.includes(i)))s+=`<rect x="${x-bw/2}" y="${T}" width="${bw}" height="${ph}" fill="${c}" opacity=".09"/>`;
   if(hot==i){/* 찍는 중: 점과 선, 세로 눈금까지 이어지는 안내선 */
    s+=`<rect x="${x-bw/2}" y="${y}" width="${bw}" height="${h}" fill="${c}" opacity=".22"/><path d="M${L} ${y}H${x-bw/2}" stroke="#d8432f" stroke-width="2.500" stroke-dasharray="6 5"/><circle cx="${L}" cy="${y}" r="6" fill="#d8432f"/><path d="M${x-bw/2-6} ${y}h${bw+12}" stroke="#d8432f" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="10" fill="#d8432f" stroke="#fff" stroke-width="3"/>`}
   else{s+=`<rect x="${x-bw/2}" y="${base-hh}" width="${bw}" height="${hh}" fill="${c}"/>`;if(grow[i]<1)s+=`<path d="M${x-bw/2-4} ${y}h${bw+8}" stroke="#3a2418" stroke-width="4" stroke-linecap="round"/>`}
   if(cw>=74&&H>250&&FA[f])s+=`<g transform="translate(${x-14} ${base+4}) scale(.6)">${FA[f]}</g><text x="${x}" y="${base+50}" text-anchor="middle" font-size="${Math.min(17,cw/Math.max(4,FN(f).length))}" fill="#3a2418">${FN(f)}</text>`;
   else s+=`<text x="${x}" y="${base+24}" text-anchor="middle" font-size="${Math.min(16,cw/Math.max(3.600,FN(f).length))}" fill="#3a2418">${FN(f)}</text>`});
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=s;svg.setAttribute('aria-label',(o.title||'막대그래프')+' 눈금 한 칸 '+(o.tick||'?')+'명')}
 const sn1=()=>o.snap||snapOf(o.tick); /* zero: 0명 막대 허용, only: 그릴 수 있는 칸 */
 const set=(i,v)=>{v=Math.max(o.zero?0:sn1(),Math.min(NT*o.tick,v));if(v!==o.v[i]){o.v[i]=v;SND.fx('step');o.change&&o.change()}draw()};
 const at=e=>{const r=svg.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},idx=x=>Math.max(0,Math.min(o.f.length-1,Math.floor((x-geo.L)/geo.cw)));
 svg.addEventListener('pointerdown',e=>{if(!geo)return;const[x,y]=at(e);if(x<geo.L)return;const i=idx(x);if(o.tap){o.tap(i);return}if(!o.edit||!o.tick||y>geo.base+14||o.only&&!o.only.includes(i))return;hot=i;try{svg.setPointerCapture(e.pointerId)}catch(_){}mv(y)});
 const mv=y=>{const sn=sn1();set(hot,Math.round((geo.base-y)/geo.ph*geo.max/sn)*sn)};
 svg.addEventListener('pointermove',e=>{if(hot>=0)mv(at(e)[1])});['pointerup','pointercancel'].forEach(t=>svg.addEventListener(t,()=>{if(hot<0)return;const i=hot,t0=performance.now();hot=-1;SND.fx('pop');/* 손을 떼면 막대가 아래에서 위로 채워짐 */const up=()=>{grow[i]=hot==i?1:Math.min(1,(performance.now()-t0)/260);draw();if(grow[i]<1&&svg.isConnected)requestAnimationFrame(up)};up()}));
 if(!o.edit&&!o.tap)svg.style.touchAction='auto';
 const ro=new ResizeObserver(draw);ro.observe(box);draw();return{draw,o,g}}

/* ---------- 조사 자료 만들기 (장소마다 합계는 모두에게 같음) ---------- */
function pick(n,lo,hi,st,tot,ok){for(let k=0;k<200000;k++){const a=[];let r=tot;for(let i=0;i<n-1;i++){const x=rnd(lo/st,hi/st)*st;a.push(x);r-=x}if(r<lo||r>hi||r%st)continue;a.push(r);if(new Set(a).size==n&&ok(a))return shuf(a)}throw new Error('gen')}
const mx=a=>Math.max(...a),odd=a=>a.filter(x=>x%2).length;
const GEN=[()=>({v:pick(4,2,10,1,22,a=>mx(a)>=8)}),()=>({v:pick(4,3,20,1,44,a=>mx(a)>=13&&odd(a)>=2)}),()=>({v:pick(5,5,50,5,125,a=>mx(a)>=35)}),()=>({v:pick(5,20,100,5,300,a=>mx(a)>=70&&odd(a)>=2)}),
 ()=>{for(;;){const day=pick(4,10,50,5,130,()=>true),v=pick(4,20,100,5,260,a=>mx(a)>=70&&odd(a)>=1),s=v.map((x,i)=>x+day[i]).sort((a,b)=>a-b);if(s[0]==50&&s[1]>=65)return{v,day}}}];
const need=()=>R.v.map((x,i)=>x+(R.day?R.day[i]:0));
const TITLE=i=>i==4?'밤 손님이 좋아하는 간식별 손님 수':`${PLACES[i].n} 손님이 좋아하는 간식별 손님 수`;
function start(i){const P=PLACES[i],f=shuf(P.f),d=GEN[i]();R={i,f,v:d.v,day:d.day||null,tick:P.tick||0,draw:f.map(()=>0),prep:f.map(()=>0),drop:-1,axis:i!=3,title:i!=3,step:'intro',bonus:0,tips:0,sold:null,seed:rnd(1,99),es:Object.assign({},S.err)};
 R.grp=i==0?null:shuf(f.flatMap((_,k)=>{const a=Math.max(1,Math.round(d.v[k]*(.35+Math.random()*.3)));return[[k,a],[k,d.v[k]-a]]}));save();SCR.intro()}
const err=(k,n=1)=>{S.err[k]+=n;save()};

const SCR={};
/* 장소 소개 */
SCR.intro=()=>{const P=PLACES[R.i];const v=frame('survey',`<div class="talk">${scene(R.i)}<div class="drive" style="position:relative;max-width:520px;width:60%;margin:auto">${truck(S.deco,S.shop)}</div><div class="say"><h2>${R.i+1}. ${P.n}</h2><p>${P.say}</p><div class="row"><span class="msg" style="flex:1">${P.goal}</span><button class="btn">손님 조사하기</button></div></div></div>`);$('.btn',v).onclick=()=>{SND.fx('ok');next('survey')}};

/* 조사와 표 */
SCR.survey=()=>{const one=!R.grp;const ppl=one?shuf(R.f.flatMap((_,k)=>Array(R.v[k]).fill(k))):R.grp;const port=innerWidth<innerHeight||innerWidth<700;
 const v=frame('survey',`<div class="survey">${scene(R.i)}<div class="crowd" style="grid-template-columns:repeat(${one?(port?6:11):(port?3:5)},minmax(0,1fr));padding-top:8px">${ppl.map((p,i)=>one?`<button class="ppl" data-i="${i}" aria-label="손님"><span class="bub">?</span>${person(i+R.seed)}</button>`:`<button class="ppl grp" data-i="${i}" aria-label="손님 무리"><span class="bub">${food(R.f[p[0]],34)}?</span><span class="men">${person(i+R.seed)}${person(i*3+R.seed+4)}${person(i*2+R.seed+7)}</span></button>`).join('')}</div>
 <div class="note"><div class="tt">${one?'손님을 한 명씩 눌러 좋아하는 간식을 물어보세요.':(R.day?'밤 손님 무리를':'손님 무리를')+' 눌러 몇 명인지 물어보세요.'}</div><div class="cells"></div></div></div>`);
 const got=R.f.map(()=>[]);let left=ppl.length;const cells=()=>{$('.cells',v).innerHTML=R.f.map((f,k)=>`<div class="cell">${food(f,34)} ${FN(f)}<big>${one?got[k].length+'명':got[k].length?got[k].join(' + ')+'명':'-'}</big></div>`).join('')};cells();
 const ask=b=>{if(!b||b.classList.contains('done'))return;const p=ppl[+b.dataset.i],k=one?p:p[0];b.classList.add('done');$('.bub',b).innerHTML=one?food(R.f[k],32):`${food(R.f[k],34)}${p[1]}명`;got[k].push(one?1:p[1]);SND.fx('pop');cells();if(--left==0)setTimeout(done,500)};
 const cr=$('.crowd',v);$$('.ppl',cr).forEach(b=>b.onclick=()=>ask(b));
 cr.addEventListener('pointermove',e=>{if(e.buttons){const t=document.elementFromPoint(e.clientX,e.clientY);ask(t&&t.closest('.ppl'))}});
 function done(){if(!v.isConnected)return;cr.hidden=true;$('.survey',v).style.justifyContent='flex-end';const nt=$('.note',v);
  if(one){nt.innerHTML=`<div class="nrow"><div>조사가 끝났어요! 표의 수를 모두 더해 <b style="color:var(--red)">합계</b>를 구해 보세요.<div class="cells" style="margin-top:8px"></div></div><div class="h"></div></div>`;cells();
   numPad($('.h',nt),[{h:'<span></span><span>조사한 손님은 모두</span>'}],'표 완성',x=>{if(x[0]==sum(R.v)){fin();return}err('t');SND.fx('no');toast('다시 더해 볼까요?');return[false]})}
  else{nt.innerHTML=`<div class="nrow"><div>같은 간식을 고른 두 무리를 더해 표를 완성하세요.<div class="cells" style="margin-top:8px"></div></div><div class="h"></div></div>`;cells();
   numPad($('.h',nt),R.f.map((f,k)=>({l:FN(f),h:food(f,30)+`<span>${FN(f)}</span>`})),'표 완성',x=>{const r=x.map((n,k)=>n==R.v[k]);if(r.every(Boolean)){fin();return}err('t');SND.fx('no');toast('빨간 칸을 다시 더해 보세요.');return r})}
  $('.view').scrollTop=1e5}
 const fin=()=>{SND.fx('ok');next('draw')}};
const tableHtml=()=>`<table><tr><th>간식</th><th>${R.day?'밤 손님 수':'손님 수'}</th></tr>${R.f.map((f,k)=>`<tr><td>${food(f,26)} ${FN(f)}</td><td>${R.v[k]}명</td></tr>`).join('')}<tr><th>합계</th><th>${sum(R.v)}명</th></tr></table>`;

/* 그래프 그리기 */
SCR.draw=()=>{const v=frame('draw',`<div class="two"><div class="g" style="display:grid"></div><aside class="side"></aside></div>`),sd=$('.side',v),i=R.i;
 const o={f:R.f,v:R.draw,tick:R.tick,edit:true,title:R.title?TITLE(i):'',change:save};if(!R.axis){o.xn='?';o.yn='?'}const G=graph($('.g',v),o);
 const ask=(h,p,opts,one,fn)=>{sd.innerHTML=`<h2>${h}</h2><p>${p}</p><div class="opts ${one?'one':''}">${opts.map((x,k)=>`<button class="opt" data-k="${k}">${x}</button>`).join('')}</div><div class="m"></div>${tableHtml()}`;$$('.opt',sd).forEach(b=>b.onclick=()=>fn(+b.dataset.k,t=>{SND.fx('no');$('.m',sd).innerHTML=`<div class="msg bad">${t}</div>`}))};
 const flow=()=>{if(!R.axis)return ask('① 가로와 세로 정하기','막대를 위로 세우려고 해요. 가로와 세로에 무엇을 나타낼까요?',['가로: 손님 수<br>세로: 간식','가로: 간식<br>세로: 손님 수'],false,(k,bad)=>{if(k==1){R.axis=true;delete o.xn;delete o.yn;SND.fx('ok');save();G.draw();flow()}else{err('a');bad('막대를 위로 세우면 막대의 높이가 손님 수가 돼요. 그럼 세로에는 무엇이 와야 할까요?')}});
  if(!R.tick){const T=PLACES[i].opts,mv=mx(R.v);return ask((i==3?'② ':'')+'눈금 한 칸의 크기','눈금은 모두 10칸이에요. 한 칸을 몇 명으로 하면 알맞을까요?',T.map(t=>t+'명'),false,(k,bad)=>{const t=T[k];if(t*NT<mv){err('s');return bad(`한 칸이 ${t}명이면 10칸까지 ${t*NT}명이에요. 가장 많은 ${mv}명을 나타낼 수 없어요.`)}const w=R.v.find(x=>x%snapOf(t));if(w){err('s');return bad(`한 칸이 ${t}명이면 ${w}명을 눈금에 맞춰 나타내기 어려워요. 더 알맞은 크기를 찾아보세요.`)}R.tick=o.tick=t;SND.fx('ok');save();G.draw();flow()})}
  if(!R.barsOk){sd.innerHTML=`<h2>${i==3?'③ ':''}막대 그리기</h2><p>표를 보고 간식마다 알맞은 <b>높이를 콕 찍으세요.</b> 찍은 높이까지 막대가 채워져요. 누른 채 움직이면 높이를 맞출 수 있어요.</p>${tableHtml()}<div class="msg">눈금 한 칸은 <b style="color:var(--red)">${i<2?'몇 명일까요? 세로 눈금을 살펴보세요.':R.tick+'명이에요.'}</b></div><button class="btn sp">다 그렸어요</button>`;
   $('.btn',sd).onclick=()=>{const z=R.draw.findIndex(x=>!x);if(z>=0){SND.fx('no');return toast(J(FN(R.f[z]),'은','는')+' 아직 높이를 찍지 않았어요.')}R.barsOk=true;SND.fx('ok');save();flow()};return}
  if(!R.title){const good=TITLE(i),op=shuf([good,`${PLACES[i].n} 간식별 가격`,`${PLACES[i].n} 요일별 손님 수`]);return ask('④ 제목 붙이기','이 그래프에 알맞은 제목은 무엇일까요?',op,true,(k,bad)=>{if(op[k]==good){R.title=true;o.title=good;SND.fx('ok');save();G.draw();fin()}else{err('a');bad('가로와 세로가 무엇을 나타내는지 다시 보세요. 가격이나 요일이 그래프에 있나요?')}})}
  fin()};
 const fin=()=>{
  sd.innerHTML=`<h2>막대그래프 완성!</h2><p>다 그린 그래프를 표와 견주어 보세요. 고치고 싶으면 알맞은 높이를 다시 찍으세요.</p>${tableHtml()}<div class="msg">다음부터는 표를 접어 두고 <b style="color:var(--red)">그래프만 보고</b> 장사를 준비해요.</div><button class="btn sp">그래프 읽으러 가기</button>`;
  $('.btn',sd).onclick=()=>{const w2=R.draw.filter((x,k)=>x!=R.v[k]).length;if(R.draw.some(x=>!x))return toast('막대가 없는 간식이 있어요.');if(w2)err('b',w2);SND.fx('ok');next('read')}};
 flow()};

/* 그래프 읽기 */
function graphs(host,extra={}){host.className='graphs';if(R.day)graph(host,Object.assign({f:R.f,v:R.day,tick:5,title:'낮 손님 수'},extra));return graph(host,Object.assign({f:R.f,v:R.draw,tick:R.tick,title:R.day?'밤 손님 수':TITLE(R.i)},extra))}
function makeQ(){const d=R.draw,f=R.f,s=[...d].sort((a,b)=>b-a),i=R.i,nm=k=>FN(f[k]);
 const tap=(t,val,hint)=>({k:'tap',t,ok:d.map((x,j)=>x==val?j:-1).filter(x=>x>=0),hint});
 if(i==0)return[tap('간판 메뉴를 정해요. <b>가장 많은</b> 손님이 좋아하는 간식의 막대를 누르세요.',s[0],'가장 긴 막대를 찾아보세요.'),tap('이번에는 <b>가장 적은</b> 손님이 좋아하는 간식의 막대를 누르세요.',s[3],'가장 짧은 막대를 찾아보세요.')];
 if(i==1)return[{k:'opt',t:'이 그래프에서 세로 눈금 <b>한 칸</b>은 몇 명을 나타내나요?',o:['1명','2명','5명','10명'],a:1,hint:'0과 10 사이가 모두 몇 칸인지 세어 보세요.'},{k:'num',t:'손님이 가장 많은 간식과 가장 적은 간식의 손님 수는 <b>몇 명 차이</b>가 나나요?',a:s[0]-s[3],hint:'두 막대가 각각 몇 명인지 읽고 큰 수에서 작은 수를 빼요.'}];
 if(i==2){const a=d.indexOf(s[0]),b=d.lastIndexOf(s[3]);return[tap('특별 할인 메뉴를 정해요. <b>두 번째로</b> 손님이 많은 간식의 막대를 누르세요.',s[1],'가장 긴 막대 다음으로 긴 막대를 찾아보세요.'),{k:'num',t:`${J(nm(a),'을','를')} 좋아하는 손님은 ${J(nm(b),'을','를')} 좋아하는 손님보다 <b>몇 명 더 많나요?</b>`,a:s[0]-s[3],hint:'한 칸이 몇 명인지 떠올리고 두 막대의 칸 차이를 보세요.'}]}
 if(i==3)return[{k:'num',t:'손님 수가 <b>50명보다 많은</b> 간식은 모두 몇 가지인가요?',a:d.filter(x=>x>50).length,hint:'50 눈금을 가로로 따라가며 그보다 긴 막대를 세어 보세요. 50명과 똑같으면 넣지 않아요.',u:'가지'},{k:'opt',t:'이 그래프를 보고 <b>알 수 없는 것</b>은 무엇인가요?',o:['가장 많은 손님이 좋아하는 간식','간식별 손님 수의 많고 적음','손님들이 바닷가에 온 까닭'],a:2,one:1,hint:'그래프의 가로와 세로에 나타난 내용만 알 수 있어요.'}];
 return[{k:'opt',t:`낮 그래프는 눈금 한 칸이 5명, 밤 그래프는 눈금 한 칸이 ${R.tick}명이에요. 두 그래프에서 막대가 <b>똑같이 6칸</b>이면 손님 수는 어떨까요?`,o:['낮이 더 많다','밤이 더 많다','낮과 밤이 같다'],a:1,one:1,hint:`낮은 5명씩 6칸, 밤은 ${R.tick}명씩 6칸이에요. 각각 몇 명일까요?`},{k:'drop',t:'트럭에는 3가지만 실을 수 있어요. 낮과 밤 손님을 <b>합해서 가장 적은</b> 간식 하나를 골라 빼 주세요.'}]}
SCR.read=()=>{if(!R.qs){R.qs=makeQ();R.qi=0;save()}const q=R.qs[R.qi];if(!q)return next('prep');
 const v=frame('read',`<div class="two"><div class="g"></div><aside class="side"><h2>그래프 읽기 ${R.qi+1}/${R.qs.length}</h2><p style="font-size:21px">${q.t}</p><div class="a"></div><div class="m"></div></aside></div>`),A=$('.a',v),M=$('.m',v);let miss=0,lock=false;
 const good=t=>{lock=true;const b=miss?0:Math.round(sum(need())*PRICE*.02/100)*100;R.bonus+=b;R.qi++;save();SND.fx('ok');A.innerHTML='';M.innerHTML=`<div class="msg good">${t||'맞아요!'}${b?` 한 번에 맞혀서 보너스 ${won(b)}!`:''}</div><button class="btn" style="margin-top:12px;width:100%">계속하기</button>`;$('.btn',M).onclick=()=>next(R.qi<R.qs.length?'read':'prep')};
 const bad=()=>{miss++;err('r');SND.fx('no');M.innerHTML=`<div class="msg bad">${q.hint}</div>`};
 graphs($('.g',v),q.k=='tap'?{tap:i=>{if(lock)return;q.ok.includes(i)?good(`맞아요! ${FN(R.f[i])}!`):bad()}}:{});
 if(q.k=='opt'){A.innerHTML=`<div class="opts ${q.one?'one':''}">${q.o.map((x,k)=>`<button class="opt" data-k="${k}">${x}</button>`).join('')}</div>`;$$('.opt',A).forEach(b=>b.onclick=()=>+b.dataset.k==q.a?good():bad())}
 if(q.k=='num')numPad(A,[{h:'<span></span><span>답</span>'}],'확인',x=>{if(x[0]==q.a){good();return}bad();return[false]},q.u||'명');
 if(q.k=='drop'){A.innerHTML=`<div class="opts">${R.f.map((f,k)=>`<button class="opt" data-k="${k}">${food(f,40)}<br>${FN(f)}</button>`).join('')}</div>`;$$('.opt',A).forEach(b=>b.onclick=()=>{const k=+b.dataset.k;R.drop=k;R.qi++;save();SND.fx('tap');A.innerHTML='';M.innerHTML=`<div class="msg">${J(FN(R.f[k]),'을','를')} 빼고 나머지 3가지를 실을게요. 잘 골랐는지는 장사해 보면 알아요!</div><button class="btn" style="margin-top:12px;width:100%">재료 준비하기</button><button class="btn sub" style="margin-top:12px;width:100%">다시 고르기</button>`;const[x,y]=$$('.btn',M);x.onclick=()=>next('prep');y.onclick=()=>{R.qi--;R.drop=-1;save();SCR.read()}})}};

/* 재료 준비 */
SCR.prep=()=>{const v=frame('prep',`<div class="two"><div class="g"></div><aside class="side"><h2>재료를 몇 인분 준비할까요?</h2><p>${R.day?'<b>낮과 밤을 합한 수</b>만큼 준비해요.':'그래프를 읽고 손님 수만큼 준비해요.'} 모자라면 못 팔고, 남으면 버려야 해요.</p><div class="a"></div></aside></div>`);graphs($('.g',v));
 const ix=R.f.map((_,k)=>k).filter(k=>k!=R.drop);
 numPad($('.a',v),ix.map(k=>({l:FN(R.f[k]),h:food(R.f[k],34)+`<span>${FN(R.f[k])}</span>`})),'장사 시작!',x=>{ix.forEach((k,j)=>R.prep[k]=x[j]);R.readErr=ix.filter(k=>R.prep[k]!=R.draw[k]+(R.day?R.day[k]:0));if(R.readErr.length)err('r',R.readErr.length);SND.fx('ok');next('sell')},'인분')};

/* 장사 */
SCR.sell=()=>{const D=need(),ix=R.f.map((_,k)=>k).filter(k=>k!=R.drop),tot=sum(ix.map(k=>D[k])),stock=[...R.prep],sold=R.f.map(()=>0);let tips=0;
 let q=[];ix.forEach(k=>{const c=Math.max(1,Math.round(D[k]/tot*17));let r=D[k];for(let j=0;j<c;j++){const n=Math.ceil(r/(c-j));if(n)q.push({k,n});r-=n}});q=shuf(q);const all=q.length;let served=0;
 const v=frame('sell',`<div class="sell">${scene(R.i)}<div class="tl"><i style="width:0"></i></div><div class="floor"><div class="drive">${truck(S.deco,S.shop)}</div><div class="slots"><div class="slot"></div><div class="slot"></div><div class="slot"></div></div></div><div class="tipbar"><span class="tipt">손님이 주문한 간식을 <b>아래에서 눌러</b> 건네세요 ▼</span></div><div class="shelf">${ix.map(k=>`<button data-k="${k}">${food(R.f[k],66)}${FN(R.f[k])}<small></small></button>`).join('')}</div></div>`);v.style.overflow='hidden';
 const SL=$$('.slot',v),A=[null,null,null],LIM=9000;let seed=R.seed,live=false,last=performance.now(),guide=!S.sellOK,taps=0;
 const st=()=>$$('.shelf button',v).forEach(b=>{const k=+b.dataset.k;$('small',b).textContent=stock[k]>0?stock[k]+'인분':'다 팔림';b.classList.toggle('out',stock[k]<=0)});st();
 const come=j=>{const o=q.shift();if(!o)return;A[j]={...o,t:0,s:++seed};SL[j].innerHTML=`<div class="bub">${food(R.f[o.k],44)}${o.n}인분<div class="pt"><i></i></div></div>${person(seed)}`};
 const out=(j,ok,t)=>{const a=A[j];a.end=true;const n=Math.min(a.n,Math.max(0,stock[a.k]));stock[a.k]-=n;sold[a.k]+=n;const lack=a.n-n;if(ok&&!lack)tips+=t;SND.fx(lack?'sad':ok?'coin':'pop');served++;$('.tl i',v).style.width=served/all*100+'%';SL[j].innerHTML=`<div class="bub">${lack?(n?`${lack}명은<br>못 샀어요`:'다 팔렸네…'):t&&ok?`고마워요!<br>팁 ${won(t)}`:'잘 먹을게요'}</div>${person(a.s,lack?2:1)}`;st();
  setTimeout(()=>{if(!v.isConnected)return;A[j]=null;SL[j].innerHTML='';if(q.length)come(j);else if(A.every(x=>!x))end()},lack?1300:650)};
 $$('.shelf button',v).forEach(b=>b.onclick=()=>{if(!live)return;const k=+b.dataset.k;let j=-1;A.forEach((a,i)=>{if(a&&!a.end&&a.k==k&&(j<0||a.t>A[j].t))j=i});if(j<0){SND.fx('no');A.forEach(a=>{if(a&&!a.end)a.pen=true});toast('지금 그 간식을 주문한 손님이 없어요.');return}const a=A[j];taps++;if(guide&&taps==1){[1,2].forEach(n=>setTimeout(()=>{if(v.isConnected&&!A[n])come(n)},n*500))}if(guide&&taps==3){guide=false;S.sellOK=true;save();$('.tipt',v).innerHTML='잘했어요! 빨리 건넬수록 <b>팁</b>을 많이 받아요 ▼'}out(j,true,Math.round(a.n*PRICE*(a.t<LIM/2?.04:.02)*(a.pen?.5:1)/10)*10)});
 const tm=setInterval(()=>{const n=performance.now(),d=Math.min(300,n-last);last=n;if(!live)return;A.forEach((a,j)=>{if(!a||a.end)return;if(guide&&!taps)return;a.t+=d;const i=$('.pt i',SL[j]);if(i)i.style.width=Math.max(0,100-a.t/LIM*100)+'%';if(stock[a.k]<=0&&a.t>1100)out(j,false,0);else if(a.t>LIM)out(j,false,0)});let w=null;A.forEach(a=>{if(a&&!a.end&&stock[a.k]>0&&(!w||a.t>w.t))w=a});const gk=w&&(guide||w.t>4000)?w.k:-1;$$('.shelf button',v).forEach(b=>b.classList.toggle('glow',+b.dataset.k===gk))},100);cleanup=()=>clearInterval(tm);
 const go=()=>{live=true;(guide?[0]:[0,1,2]).forEach(j=>setTimeout(()=>{if(v.isConnected)come(j)},j*450))};
 if(guide){const f=R.f[ix[0]],h=el(`<div class="how"><div><h2>간식을 파는 방법</h2><div class="hs"><div><span class="bub">${food(f,54)}2인분</span>${person(seed)}</div><span class="ar">▶</span><div class="hb">${food(f,54)}${FN(f)}<i></i></div></div><p>① 손님 말풍선에서 주문한 간식을 봐요.<br>② 화면 <b>맨 아래</b>에서 같은 간식을 한 번 눌러요.</p><p class="sm">몇 인분인지는 세지 않아도 돼요. 한 번 누르면 모두 건네요.</p><button class="btn">장사 시작!</button></div></div>`);$('.sell',v).append(h);$('.btn',h).onclick=()=>{SND.fx('ok');h.remove();go()}}
 else setTimeout(()=>{if(v.isConnected)go()},700);
 function end(){R.sold=sold;R.tips=tips;const w=sum(R.f.map((_,k)=>k==R.drop?0:Math.max(0,R.prep[k]-sold[k])));R.waste=w*WASTE;R.main=sum(sold)*PRICE;const full=(sum(D)-Math.min(...D))*PRICE;R.full=R.day?full:sum(D)*PRICE;const net=R.main-R.waste+R.tips+R.bonus;R.gift=Math.max(0,1000-net);R.earn=net+R.gift;R.lost=Math.max(0,R.full-(R.main-R.waste));credit();next('result')}};
function credit(){const o=S.best[R.i]||0;R.old=R.old===undefined?o:R.old;if(R.earn>o){S.wallet+=R.earn-o;S.best[R.i]=R.earn}const p=problems(),st=!p.length?3:R.fixed?2:1;S.star[R.i]=Math.max(S.star[R.i]||0,st);save();NET.push()}
function problems(){const a=[],D=need();R.f.forEach((f,k)=>{if((R.first||(R.first=[...R.draw]))[k]!=R.v[k])a.push({k,t:'bar'})});(R.readErr||[]).forEach(k=>a.push({k,t:'read'}));if(R.day&&D[R.drop]!=Math.min(...D))a.push({k:R.drop,t:'drop'});return a}

/* 결과와 고치기 */
SCR.result=()=>{const D=need(),p=problems(),bars=p.filter(x=>x.t=='bar'),rd=p.filter(x=>x.t=='read'),dr=p.find(x=>x.t=='drop'),clean=!p.length||R.fixed;if(!R.rung){R.rung=true;SND.fx(p.length?'coin':'win')}
 const nms=a=>[...new Set(a.map(x=>FN(R.f[x.k])))].join(', ');
 /* 고친 뒤에는 고친 메뉴와 인분 수를 보여 줌 */
 const fx=!!(p.length&&R.fixed),dp=fx&&R.day?D.indexOf(Math.min(...D)):R.drop,pr=fx?D:R.prep;
 const why=R.f.map((f,k)=>{if(k==dp)return'';const ch=fx&&(k==R.drop||R.prep[k]!=D[k]);return`<tr class="${ch?'fixd':''}"><td>${food(f,26)} ${FN(f)}</td><td>${pr[k]}인분</td><td class="${pr[k]!=D[k]?'hot':''}">${ch?'고쳐서 딱 맞아요':pr[k]==D[k]?'딱 맞아요':pr[k]<D[k]?`${D[k]-pr[k]}인분 모자람`:`${pr[k]-D[k]}인분 남음`}</td></tr>`}).join('');
 const v=frame('result',`<div class="two"><section class="card side"><h2>${PLACES[R.i].n} ${fx?'고친 뒤 결과':'장사 결과'}</h2>${stars(!p.length?3:R.fixed?2:1)}<table><tr><th>간식</th><th>준비</th><th>손님 수와 비교</th></tr>${why}</table>${R.day?`<p>싣지 않은 간식: ${FN(R.f[dp])}</p>`:''}<div class="cheer">${[0,1,2,3,4].map(i=>person(R.seed+i,clean?1:i%2?2:0)).join('')}</div></section>
 <aside class="side"><div class="card rec"><div><span>간식 판매</span><span>${won(R.main)}</span></div>${R.waste?`<div><span>남은 재료</span><span>-${won(R.waste)}</span></div>`:''}<div><span>빠른 손 팁</span><span>${won(R.tips)}</span></div><div><span>그래프 읽기 보너스</span><span>${won(R.bonus)}</span></div>${R.gift?`<div><span>이웃 가게의 응원금</span><span>${won(R.gift)}</span></div>`:''}${R.back?`<div><span>고쳐서 되찾은 돈</span><span>${won(R.back)}</span></div>`:''}<div class="tot"><span>매출</span><span>${won(R.earn)}</span></div></div>
 <div class="d"></div></aside></div>`),d=$('.d',v);
 if(!p.length)d.innerHTML='<div class="msg good">그래프를 정확히 그리고 읽어서 재료가 딱 맞았어요!</div>';else if(R.fixed)d.innerHTML='<div class="msg good">틀린 곳을 스스로 찾아 고쳤어요. 저녁 장사로 매출을 되찾았어요!</div>';
 else d.innerHTML=`<div class="msg bad">${bars.length?`<p>표와 다르게 그린 막대가 ${bars.length}개 있어요.</p>`:''}${rd.length?`<p>${J(nms(rd),'은','는')} 그래프에서 읽은 수와 준비한 수가 달라요.</p>`:''}${dr?'<p>트럭에서 뺀 간식보다 손님이 더 적은 간식이 있어요.</p>':''}</div><p style="margin:10px 0">고치면 놓친 돈의 절반(${won(Math.round(R.lost/2/100)*100)})을 되찾아요.</p>`;
 const last=R.i==4,b=el(`<div class="opts one" style="margin-top:12px">${clean?'':'<button class="btn fx">어디가 틀렸는지 찾아 고치기</button>'}<button class="btn ${clean?'':'sub'} nx">${last?'장사 마치기':'다음 장소로'}</button></div>`);d.append(b);
 if(!clean)$('.fx',b).onclick=()=>{SND.fx('tap');fix()};$('.nx',b).onclick=()=>{SND.fx('ok');R=null;save();last&&S.best.every(x=>x>0)?ending():map()}};
function fix(){const p=problems(),D=need(),rd=p.filter(x=>x.t=='read').map(x=>x.k),dr=p.some(x=>x.t=='drop');
 const bars=()=>{if(R.v.every((x,k)=>x==R.draw[k]))return reads();const v=frame('result',`<div class="two"><div class="g" style="display:grid"></div><aside class="side"><h2>표와 그래프 견주기</h2><p>표와 다른 막대를 찾아 알맞은 높이를 다시 찍으세요.</p>${tableHtml()}<div class="m"></div><button class="btn sp">다 고쳤어요</button></aside></div>`);const o={f:R.f,v:R.draw,tick:R.tick,title:R.day?'밤 손님 수':TITLE(R.i),edit:true};const G=graph($('.g',v),o);let n=0;$('.btn',v).onclick=()=>{const w=R.draw.map((x,k)=>x!=R.v[k]?k:-1).filter(x=>x>=0);if(!w.length){SND.fx('ok');save();return reads()}SND.fx('no');n++;if(n>1){o.mark=w;G.draw()}$('.m',v).innerHTML=`<div class="msg bad">아직 다른 막대가 ${w.length}개 있어요. ${n>1?`색칠된 칸을 보세요. 한 칸은 ${R.tick}명이에요.`:'눈금 한 칸이 몇 명인지 다시 보세요.'}</div>`}};
 const reads=()=>{if(!rd.length)return drop();const v=frame('result',`<div class="two"><div class="g"></div><aside class="side"><h2>그래프 다시 읽기</h2><p>잘못 읽은 간식이에요. ${R.day?'낮과 밤을 합해':'눈금을 천천히 세어'} 다시 적어 보세요.</p><div class="a"></div></aside></div>`);graphs($('.g',v),{mark:rd});numPad($('.a',v),rd.map(k=>({l:FN(R.f[k]),h:food(R.f[k],34)+`<span>${FN(R.f[k])}</span>`})),'확인',x=>{const r=x.map((n,j)=>n==D[rd[j]]);if(r.every(Boolean)){SND.fx('ok');drop();return}SND.fx('no');toast(R.day?`낮은 한 칸이 5명, 밤은 한 칸이 ${R.tick}명이에요.`:`눈금 한 칸은 ${R.tick}명이에요.`);return r})};
 const drop=()=>{if(!dr)return fin();const v=frame('result',`<div class="two"><div class="g"></div><aside class="side"><h2>메뉴 다시 고르기</h2><p>낮과 밤 손님을 합해서 <b>가장 적은</b> 간식은 무엇일까요?</p><div class="opts">${R.f.map((f,k)=>`<button class="opt" data-k="${k}">${food(f,40)}<br>${FN(f)}</button>`).join('')}</div><div class="m"></div></aside></div>`);graphs($('.g',v));$$('.opt',v).forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(D[k]==Math.min(...D)){SND.fx('ok');fin()}else{SND.fx('no');$('.m',v).innerHTML=`<div class="msg bad">${J(FN(R.f[k]),'은','는')} 낮 ${R.day[k]}명과 밤 ${R.v[k]}명을 합해 ${D[k]}명이에요. 더 적은 간식이 있어요.</div>`}})};
 const fin=()=>{R.fixed=true;R.back=Math.round(R.lost/2/100)*100;R.earn+=R.back;credit();SND.fx('win');next('result')};bars()}

/* ---------- 지도 ---------- */
function map(){const open=i=>i==0||S.best[i-1]>0;let now=S.best.findIndex(x=>!x);
 screen(`<header class="bar"><b>어디로 갈까요?</b><span class="steps"></span><span class="mny">내 돈 ${won(S.wallet)}</span></header><main class="view"><div class="map"><div class="sva"></div><div class="stops">${PLACES.map((p,i)=>`<button class="stop ${open(i)?'':'lock'} ${i==now?'now':''}" data-i="${i}" ${open(i)?'':'disabled'}>${scene(i)}<i><b>${i+1}. ${p.n}</b>${open(i)?S.best[i]?won(S.best[i])+stars(S.star[i]||0):p.sub:'앞 장소를 먼저 열어요'}</i></button>`).join('')}</div>
 <div class="mini">${truck(S.deco,S.shop)}<div style="flex:1;min-width:160px"><div style="font-size:24px">${escX(S.shop)}</div>모두 합한 매출 ${won(total())}</div><button class="btn s qb ${allDone()?'':'lk'}">특별 의뢰 게시판</button><button class="btn yel s dc">트럭 꾸미기</button><button class="btn sub s rkb1">반 매출 순위</button><button class="btn sub s hm">첫 화면</button></div></div></main>`);
 $$('.stop').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;SND.fx('tap');if(S.best[i]){const d=dlg(`<h2>${PLACES[i].n}에 다시 갈까요?</h2><p>조사 결과가 새로 바뀌어요. 순위에는 더 높은 매출만 남아요.</p><div class="row"><button class="btn y">다시 도전</button><button class="btn sub" data-x>아니요</button></div>`);$('.y',d).onclick=()=>{d.close();start(i)}}else start(i)});
 svAsk($('.sva'));$('.qb').onclick=()=>{if(!allDone()){SND.fx('no');return toast('다섯 장소를 모두 마치면 게시판이 열려요.')}SND.fx('tap');board()};
 $('.dc').onclick=()=>{SND.fx('tap');deco()};$('.rkb1').onclick=()=>{SND.fx('tap');rank()};$('.hm').onclick=()=>{SND.fx('tap');home()}}
function deco(){const d=dlg(`<div class="row"><h2 style="flex:1">트럭 꾸미기</h2><span class="w"></span><button class="btn s" data-x>다 됐어요</button></div><div class="pv" style="max-width:250px;margin:14px auto 0;width:100%"></div><p style="font-size:16px">꾸미기에 돈을 써도 매출 순위는 줄지 않아요.</p><div class="l" style="display:grid;gap:12px"></div>`);const x0=$('[data-x]',d).onclick;$('[data-x]',d).onclick=()=>{x0();map()};
 const draw=()=>{$('.w',d).textContent='내 돈 '+won(S.wallet);$('.pv',d).innerHTML=truck(S.deco,S.shop);const it=(k,id,nm,sw,pr)=>`<button class="${S.deco[k]==id?'on':''}" data-k="${k}" data-id="${id}" data-p="${pr}">${sw}${nm}<br>${pr<0&&qs().st<-pr?`의뢰 도장 ${-pr}개`:S.own.includes(k+id)||pr<=0?S.deco[k]==id?'쓰는 중':'있음':won(pr)}</button>`;
  $('.l',d).innerHTML=`<div>트럭 색</div><div class="shop">${COLORS.map(c=>it('c',c[0],c[1],`<span class="sw" style="background:${c[2]}"></span>`,c[3])).join('')}</div><div>차양</div><div class="shop">${AWN.map(c=>it('a',c[0],c[1],`<span class="sw" style="background:repeating-linear-gradient(90deg,${c[2]} 0 14px,${c[3]} 14px 28px)"></span>`,c[4])).join('')}</div><div>지붕 장식</div><div class="shop">${TOPS.map(c=>it('t',c[0],c[1],c[0]=='none'?'':`<svg viewBox="200 -40 104 84" height="44" style="margin:auto">${TOPA[c[0]]}</svg>`,c[2])).join('')}</div>`;
  $$('.l button',d).forEach(b=>b.onclick=()=>{const{k,id}=b.dataset,p=+b.dataset.p,o=k+id;if(p<0){if(qs().st<-p){SND.fx('no');return toast(`특별 의뢰 도장 ${-p-qs().st}개를 더 모으면 받아요.`)}SND.fx('tap')}else if(p&&!S.own.includes(o)){if(S.wallet<p){SND.fx('no');return toast(won(p-S.wallet)+'이 모자라요.')}S.wallet-=p;S.own.push(o);SND.fx('coin')}else SND.fx('tap');S.deco[k]=id;save();draw()})};draw()}
function rankHtml(a,me,show){const top=a.slice(0,5);if(me&&!top.includes(me))top.push(me);const m=Math.max(10000,...top.map(x=>x.m));let t=[1000,2000,5000,10000,20000,50000,100000,200000].find(x=>x*NT>=m)||500000;
 return `<div style="font-size:20px;text-align:center">가게별 매출</div><div class="rk">${top.map(x=>`<span>${a.indexOf(x)+1}위 ${escX(x.s)}</span><div class="rkb ${x===me?'me':''}"><i style="width:${x.m/(t*NT)*100}%"></i>${show?`<em>${won(x.m)}</em>`:''}</div>`).join('')}<span></span><div class="rkx"><span>0</span><span>${won(t*5)}</span><span>${won(t*10)}</span></div></div><p>가로 막대그래프예요. 눈금 한 칸은 얼마일까요?</p>`}
async function rank(){const d=dlg(`<div class="row"><h2 style="flex:1">우리 반 매출 순위</h2><button class="btn sub s am">금액 보기</button><button class="btn s" data-x>닫기</button></div><div class="r">불러오는 중이에요…</div>`);let a=null,show=false;const dr=()=>{if(!a)return;$('.r',d).innerHTML=a.length?rankHtml(a,S&&a.find(x=>x.no==S.no),show):'아직 장사를 마친 가게가 없어요.'};
 $('.am',d).onclick=()=>{show=!show;$('.am',d).textContent=show?'금액 숨기기':'금액 보기';dr()};
 try{if(S&&total())await NET.push();a=list(await NET.rq('p')).filter(x=>x.m>0).sort((x,y)=>y.m-x.m);dr()}catch(e){$('.r',d).innerHTML='<div class="msg bad">순위 서버에 연결하지 못했어요. 인터넷을 확인하고 다시 열어 주세요. 장사 기록은 이 태블릿에 남아 있어요.</div>'}}
function ending(){screen(`<main class="view"><div class="talk">${scene(4)}<div class="drive" style="position:relative;max-width:560px;width:64%;margin:auto">${truck(S.deco,S.shop)}</div><div class="say"><h2>다섯 곳 장사를 모두 마쳤어요!</h2><p>${escX(S.shop)}의 매출은 모두 <b style="color:var(--red)">${won(total())}</b>이에요. 조사하고, 그리고, 읽은 막대그래프 덕분이에요.</p><div class="row">${PLACES.map((p,i)=>`<span class="msg">${p.n} ${stars(S.star[i]||0)}</span>`).join('')}</div><div class="msg good">지도에 <b>특별 의뢰 게시판</b>이 열렸어요! 도장을 모으면 돈으로 살 수 없는 장식을 받아요.</div><div class="row"><button class="btn yel qb">의뢰 보러 가기</button><button class="btn a">반 매출 순위 보기</button><button class="btn sub b">지도로 가기</button></div></div></div></main>`);SND.fx('win');$('.qb').onclick=()=>{SND.fx('tap');board()};$('.a').onclick=rank;$('.b').onclick=map}

/* ---------- 첫 화면 ---------- */
const sndBtns=()=>`<button class="btn sub s bg1">음악 ${SND.bgm?'켜짐':'꺼짐'}</button><button class="btn sub s fx1">효과음 ${SND.sfx?'켜짐':'꺼짐'}</button>`;
function home(){let no=0;const old=S;
 screen(`<div id="home"><div style="position:absolute;inset:0">${scene(0)}</div><div class="in"><div><h1><svg class="logo" viewBox="0 0 520 210" role="img" aria-label="막대그래프 푸드트럭"><g font-family="Jua,sans-serif" font-size="96" text-anchor="middle" fill="#fff" stroke="#a92f1f" stroke-width="20" stroke-linejoin="round" paint-order="stroke"><text x="260" y="92">막대그래프</text><text x="260" y="192" fill="#ffc53d">푸드트럭</text></g></svg></h1><div class="drive" style="margin-top:3vh">${truck(old?old.deco:{c:'tomato',a:'red',t:'none'},old?old.shop:'어서 오세요')}</div></div><div class="sheet"></div></div></div>`);const sh=$('.sheet');
 const foot=`<div class="row">${sndBtns()}</div><div class="row"><button class="btn sub s rkb1">반 매출 순위</button><button class="btn sub s tc">선생님</button></div>`;
 const wire=()=>{$('.rkb1',sh).onclick=()=>{SND.fx('tap');rank()};$('.tc',sh).onclick=()=>{SND.fx('tap');teacher()};const t=(q,k,n)=>$(q,sh).onclick=e=>{SND[k]=!SND[k];LS.set(KEY+'-snd',{sfx:SND.sfx,bgm:SND.bgm});if(k=='bgm')SND.play();e.target.textContent=n+' '+(SND[k]?'켜짐':'꺼짐');SND.fx('tap')};t('.bg1','bgm','음악');t('.fx1','sfx','효과음')};
 const cont=()=>{sh.innerHTML=`<div style="font-size:24px">${S.no}번 사장님, 어서 오세요!</div><p>매출 ${won(total())}${S.run?` · ${PLACES[S.run.i].n}에서 장사하던 중`:''}</p><div class="sva"></div><button class="btn go">이어서 하기</button><button class="btn sub nw">다른 번호로 새로 하기</button>${foot}`;wire();svAsk($('.sva',sh));$('.go',sh).onclick=()=>{SND.fx('ok');if(S.run){R=S.run;SCR[R.step]()}else map()};$('.nw',sh).onclick=()=>{const d=dlg(`<h2>새로 시작할까요?</h2><p>이 태블릿에 저장된 ${S.no}번 ‘${escX(S.shop)}’의 장사 기록이 지워져요.</p><div class="row"><button class="btn sub y">새로 시작</button><button class="btn" data-x>그만두기</button></div>`);$('.y',d).onclick=()=>{d.close();fresh()}}};
 const fresh=()=>{sh.innerHTML=`<div style="font-size:24px;text-align:center">푸드트럭을 열어 볼까요?</div><div class="join"><label for="no">내 번호</label><span class="nob"><input type="text" id="no" inputmode="numeric" maxlength="2" autocomplete="off" enterkeyhint="next">번</span><label for="shop">가게 이름</label><input type="text" id="shop" maxlength="8" placeholder="예: 바삭바삭 트럭" autocomplete="off" enterkeyhint="done"></div><p style="font-size:16px;color:#7a5236">가게 이름에 진짜 이름은 쓰지 않아요.</p><button class="btn go">장사 시작하기</button>${foot}`;wire();
  const nf=$('#no');nf.oninput=()=>{nf.value=nf.value.replace(/\D/g,'')};nf.onkeydown=e=>{if(e.key=='Enter')$('#shop').focus()};$('#shop').onkeydown=e=>{if(e.key=='Enter'&&!e.isComposing){e.target.blur();$('.go',sh).click()}};
  $('.go',sh).onclick=async e=>{no=+nf.value;const s=$('#shop').value.trim();if(!(no>=1&&no<=30)){nf.focus();return toast(nf.value?'번호는 1번부터 30번까지 쓸 수 있어요.':'내 번호를 먼저 써 주세요.')}if(!s)return toast('가게 이름을 지어 주세요.');SND.fx('ok');const b=e.target;b.disabled=true;let o=null;try{o=await NET.rq('p/n'+no)}catch(_){}b.disabled=false;
   const mk=()=>{S={no,shop:s,best:[0,0,0,0,0],star:[],wallet:0,deco:{c:'tomato',a:'red',t:'none'},own:[],err:E0(),dev:Math.random().toString(36).slice(2,10),run:null};R=null;save();NET.push();start(0)};
   if(o&&o.s&&Number(o.m)>0){const d=dlg(`<h2>${no}번은 이미 장사 중이에요</h2><p>${no}번 가게 이름은 ‘${escX(o.h?'이름 없는 트럭':String(o.s).slice(0,10))}’이에요. 내 번호가 맞나요? 새로 시작하면 순위의 매출도 처음부터 다시 쌓여요.</p><div class="row"><button class="btn" data-x>번호 다시 쓰기</button><button class="btn sub y">내 번호가 맞아요, 새로 시작</button></div>`);$('.y',d).onclick=()=>{d.close();mk()}}else mk()}};
 old?cont():fresh()}

/* ---------- 선생님 화면 ---------- */
async function hash(t){t='graph-truck:'+t;try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const c of t)h=(h*33^c.charCodeAt(0))>>>0;return'x'+h}}
async function teacher(){const d=dlg(`<h2>선생님 화면</h2><div class="r">연결하는 중이에요…</div><button class="btn sub s" data-x>닫기</button>`),r=$('.r',d);let h;const fail=()=>r.innerHTML='<div class="msg bad">서버에 연결하지 못했어요. 인터넷을 확인하고 다시 열어 주세요.</div>';
 try{h=await NET.rq('t/h')}catch(e){return fail()}
 r.innerHTML=`<p>${h?'비밀번호를 넣어 주세요.':'처음 여셨네요. 앞으로 쓸 비밀번호를 정해 주세요. (4글자 이상, 다른 곳에서 쓰지 않는 것)'}</p><input type="password" id="pw" autocomplete="off" aria-label="비밀번호" style="margin:10px 0"><button class="btn s">${h?'들어가기':'정하기'}</button>`;
 $('.btn',r).onclick=async()=>{const p=$('#pw').value;if(p.length<4)return toast('4글자 이상 넣어 주세요.');const x=await hash(p);if(h){if(h!==x)return toast('비밀번호가 달라요.')}else try{const now=await NET.rq('t/h');if(now)return toast('방금 다른 기기에서 비밀번호를 정했어요. 다시 열어 주세요.');await NET.rq('t','PATCH',{h:x})}catch(e){return fail()}tboard()};
 const EN=[['t','표 정리'],['s','눈금 크기'],['a','가로·세로·제목'],['b','막대 그리기'],['r','그래프 읽기']];
 async function tboard(){let a;try{a=list(await NET.rq('p')).sort((x,y)=>x.no-y.no)}catch(e){return fail()}
  const tot=EN.map(([k])=>sum(a.map(x=>Number(x.e[k])||0))),mxi=tot.indexOf(Math.max(...tot));
  r.innerHTML=`<div style="display:grid;gap:12px"><div class="row"><button class="btn s rf">새로 고침</button><button class="btn sub s al">전체 기록 지우기</button></div><div class="svp"></div>${a.length&&tot[mxi]?`<div class="msg">우리 반이 가장 많이 틀린 것은 <b style="color:var(--red)">${EN[mxi][1]}</b>예요. (모두 ${tot[mxi]}번)</div>`:''}<div class="scroll"><table><tr><th>번호</th><th>가게</th><th>마친 곳</th><th>매출</th>${EN.map(x=>`<th>${x[1]}</th>`).join('')}<th>의뢰 도장</th><th>마지막 접속</th><th></th></tr>${a.map(x=>`<tr><td>${x.no}</td><td>${escX(x.raw)}${x.h?' (숨김)':''}</td><td>${x.g}/5</td><td>${won(x.m)}</td>${EN.map(([k])=>{const n=Number(x.e[k])||0;return`<td class="${n>=5?'hot':''}">${n}</td>`}).join('')}<td>${x.q}</td><td>${x.t?new Date(x.t).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'numeric',minute:'2-digit'}):''}</td><td><button class="btn sub s" data-h="${x.no}">${x.h?'이름 보이기':'이름 숨기기'}</button> <button class="btn sub s" data-del="${x.no}">지우기</button></td></tr>`).join('')||'<tr><td colspan="12">아직 들어온 학생이 없어요.</td></tr>'}</table></div><p style="font-size:16px">숫자는 틀린 횟수예요. 5번 이상이면 색으로 보여요.</p></div>`;
  $('.rf',r).onclick=tboard;svPanel($('.svp',r));const sure=(b,f)=>{if(b.dataset.s)f().then(tboard).catch(fail);else{b.dataset.s=1;b.textContent='정말 지울까요?';setTimeout(()=>{if(b.isConnected){delete b.dataset.s;tboard()}},4000)}};
  $('.al',r).onclick=e=>sure(e.target,()=>NET.rq('p','DELETE'));$$('[data-del]',r).forEach(b=>b.onclick=()=>sure(b,()=>NET.rq('p/n'+b.dataset.del,'DELETE')));$$('[data-h]',r).forEach(b=>b.onclick=()=>NET.rq('p/n'+b.dataset.h,'PATCH',{h:!a.find(x=>x.no==b.dataset.h).h}).then(tboard).catch(fail))}}
home();
