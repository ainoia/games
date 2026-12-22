/* 특별 의뢰 게시판과 우리 반 조사 (다섯 장소를 모두 마치면 열림) */
'use strict';
const Q0=()=>({st:0,done:[0,0,0,0,0],rd:0,sv:[]});
const qs=()=>S.q||(S.q=Q0()),allDone=()=>S.best.every(x=>x>0);
/* 도장으로만 받는 장식: 값이 음수면 필요한 도장 수 */
COLORS.push(['night','밤하늘','linear-gradient(135deg,#3a488c 60%,#ffd766)',-12],['rainbow','무지개','linear-gradient(90deg,#ee6e6e,#f5cd5f,#78c382,#5fa5dc,#a582d2)',-35]);
AWN.push(['lav','라벤더 줄무늬','#9a7bd0','#fffaf5',-3],['starry','별밤 줄무늬','#33427e','#ffd766',-18]);
TOPS.push(['bow','무지개 장식',-7],['crown','왕관',-25]);
TOPA.bow='<g fill="none" stroke-width="8"><path d="M208 40a44 44 0 0 1 88 0" stroke="#ee6e6e"/><path d="M216 40a36 36 0 0 1 72 0" stroke="#f5cd5f"/><path d="M224 40a28 28 0 0 1 56 0" stroke="#78c382"/><path d="M232 40a20 20 0 0 1 40 0" stroke="#5fa5dc"/></g><g fill="#fff"><circle cx="208" cy="36" r="10"/><circle cx="220" cy="38" r="8"/><circle cx="296" cy="36" r="10"/><circle cx="284" cy="38" r="8"/></g>';
TOPA.crown='<path d="M214 38l-8-44 24 18 22-32 22 32 24-18-8 44z" fill="#ffc53d" stroke="#c98a1a" stroke-width="3" stroke-linejoin="round"/><path d="M214 28h76" stroke="#c98a1a" stroke-width="3"/><g fill="#e24a33"><circle cx="252" cy="18" r="5"/><circle cx="230" cy="20" r="4"/><circle cx="274" cy="20" r="4"/></g>';
const PRIZE=[...AWN.map(x=>['a',x[0],x[1],-x[4]]),...TOPS.map(x=>['t',x[0],x[1],-x[2]]),...COLORS.map(x=>['c',x[0],x[1]+' 트럭',-x[3]])].filter(x=>x[3]>0).sort((a,b)=>a[3]-b[3]);
const stampSvg=(n=34)=>`<svg viewBox="0 0 40 40" width="${n}" height="${n}" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#fff" stroke="#d8432f" stroke-width="3.500"/><path d="M20 8l3.700 7.600 8.300 1.200-6 5.900 1.400 8.300L20 27l-7.400 4 1.400-8.300-6-5.900 8.300-1.200z" fill="#d8432f"/></svg>`;

/* ---------- 가로 막대그래프 ---------- */
function hgraph(host,o){const g=el(`<div class="card gbox"><div class="gt"></div><div class="gsvg"><svg role="img"></svg></div></div>`);host.append(g);const svg=$('svg',g),box=$('.gsvg',g);let hot=-1,geo=null,grow=o.f.map(()=>1);$('.gt',g).textContent=o.title;
 function draw(){const W=box.clientWidth,H=box.clientHeight;if(!W||!H)return;const L=96,T=10,B=52,rt=26,pw=W-L-rt,ph=H-T-B,rh=ph/o.f.length,bh=Math.min(rh*.56,60),base=T+ph,max=o.tick*NT;geo={L,T,pw,rh,max};let s='';
  for(let i=0;i<=NT;i++){const x=L+pw*i/NT;s+=`<path d="M${x} ${T}V${base}" stroke="${i%5?'#e6dac0':'#bfa97e'}" stroke-width="${i%5?1.2:2}"/>`;if(i%5==0)s+=`<text x="${i?x:x+3}" y="${base+22}" text-anchor="${i?'middle':'start'}" font-size="18" fill="#3a2418">${i*o.tick}</text>`}
  s+=`<path d="M${L} ${T}V${base}H${W-rt+4}" stroke="#3a2418" stroke-width="3" fill="none"/><text x="${W-rt}" y="${base+47}" text-anchor="end" font-size="16" fill="#7a5236">(명)</text><path d="M4 ${base}H${L}M${L} ${base}L4 ${H-4}" stroke="#bfa97e" stroke-width="1.500" fill="none"/><text x="6" y="${base+18}" font-size="14" fill="#7a5236">간식</text><text x="${L-3}" y="${H-7}" text-anchor="end" font-size="13" fill="#7a5236">손님 수</text>`;
  o.f.forEach((f,i)=>{const y=T+rh*i+rh/2,w=pw*o.v[i]/max,x=L+w,c=FOODS[f].c;
   if(o.mark&&o.mark.includes(i))s+=`<rect x="2" y="${T+rh*i+3}" width="${W-8}" height="${rh-6}" rx="10" fill="#ffe0d8"/>`;
   if(!o.v[i])s+=`<rect x="${L}" y="${y-bh/2}" width="${pw}" height="${bh}" fill="${c}" opacity=".09"/>`;
   if(hot==i)s+=`<rect x="${L}" y="${y-bh/2}" width="${w}" height="${bh}" fill="${c}" opacity=".22"/><path d="M${x} ${y+bh/2}V${base}" stroke="#d8432f" stroke-width="2.500" stroke-dasharray="6 5"/><circle cx="${x}" cy="${base}" r="6" fill="#d8432f"/><path d="M${x} ${y-bh/2-6}v${bh+12}" stroke="#d8432f" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="10" fill="#d8432f" stroke="#fff" stroke-width="3"/>`;
   else s+=`<rect x="${L}" y="${y-bh/2}" width="${w*grow[i]}" height="${bh}" fill="${c}"/>`;
   s+=rh>58?`<g transform="translate(${L/2-15} ${y-27}) scale(.62)">${FA[f]}</g><text x="${L/2-1}" y="${y+20}" text-anchor="middle" font-size="16" fill="#3a2418">${FN(f)}</text>`:`<text x="${L-8}" y="${y+6}" text-anchor="end" font-size="16" fill="#3a2418">${FN(f)}</text>`});
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=s}
 const mv=x=>{const sn=snapOf(o.tick),v=Math.max(sn,Math.min(o.tick*NT,Math.round((x-geo.L)/geo.pw*geo.max/sn)*sn));if(v!=o.v[hot]){o.v[hot]=v;SND.fx('step')}draw()},at=e=>{const r=svg.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 svg.addEventListener('pointerdown',e=>{if(!geo)return;const[x,y]=at(e),i=Math.floor((y-geo.T)/geo.rh);if(x<geo.L-8||i<0||i>=o.f.length)return;hot=i;try{svg.setPointerCapture(e.pointerId)}catch(_){}mv(x)});
 svg.addEventListener('pointermove',e=>{if(hot>=0)mv(at(e)[0])});['pointerup','pointercancel'].forEach(t=>svg.addEventListener(t,()=>{if(hot<0)return;const i=hot,t0=performance.now();hot=-1;SND.fx('pop');const up=()=>{grow[i]=Math.min(1,(performance.now()-t0)/260);draw();if(grow[i]<1&&svg.isConnected)requestAnimationFrame(up)};up()}));
 new ResizeObserver(draw).observe(box);draw();return{draw,o,g}}

/* ---------- 의뢰 자료 ---------- */
function qdata(tick,n){const sn=snapOf(tick),hi=tick*NT/sn;for(;;){const v=[];while(v.length<n){const x=rnd(tick==1?2:1,hi)*sn;if(!v.includes(x))v.push(x)}if(mx(v)>=tick*6)return{f:shuf(Object.keys(FOODS).filter(k=>!k.startsWith('sv'))).slice(0,n),v,tick}}}
const tk=()=>(qs().rd?[2,5,10]:[1,2,5])[rnd(0,2)],qn=()=>qs().rd?5:4;
const qtable=(f,c,tot)=>`<table><tr><th>간식</th><th>손님 수</th></tr>${f.map((x,k)=>`<tr><td>${food(x,30)} ${FN(x)}</td><td>${c[k]}</td></tr>`).join('')}${tot?`<tr><th>합계</th><th>${tot}명</th></tr>`:''}</table>`;
const QUEST=[
 {n:'눕혀서 그려 주세요',c:3,say:'가게 벽이 옆으로 길어요. 가로로 누운 막대그래프를 그려 주세요!',run:qBar},
 {n:'어디가 이상하죠?',c:6,say:'제가 그린 그래프가 표와 다르대요. 틀린 막대를 찾아 고쳐 주세요.',run:qFix},
 {n:'지워진 막대',c:7,say:'표에 물이 튀어 수가 하나 지워졌어요. 합계를 보고 알아내 주세요!',run:qMiss},
 {n:'단서로 완성하기',c:2,say:'표를 잃어버렸지만 기억나는 게 있어요. 단서로 그래프를 완성해 주세요.',run:qClue},
 {n:'누구 말이 맞을까?',c:1,say:'친구들이 그래프를 보고 다른 말을 해요. 바르게 말한 친구는 누구일까요?',run:qWho}];

function qframe(title,html){screen(`<header class="bar"><button class="btn sub s bk" style="min-height:42px;padding:4px 14px">◀ 게시판</button><b>${title}</b><span class="steps"></span></header><main class="view">${html}</main>`);$('.bk').onclick=()=>{SND.fx('tap');board()};return $('.view')}
/* 그래프를 표(정답)와 견줌. 두 번째부터 틀린 막대를 색칠 */
function judge(o,G,truth,msg,tip,ok){let n=0;return()=>{const w=truth.map((x,k)=>x!=o.v[k]?k:-1).filter(k=>k>=0);if(!w.length){SND.fx('ok');o.mark=null;G.draw();return ok(n==0)}
 if(w.some(k=>!o.v[k])){SND.fx('no');return toast(FN(o.f[w.find(k=>!o.v[k])])+' 막대를 아직 그리지 않았어요.')}n++;SND.fx('no');if(n>1){o.mark=w;G.draw()}msg.innerHTML=`<div class="msg bad">다른 막대가 ${w.length}개 있어요. ${n>1?'색칠된 곳을 보세요. ':''}${tip}</div>`}}
const qtip=t=>`눈금 한 칸은 ${t}명이에요.`,two=(title,side)=>qframe(title,`<div class="two"><div class="g" style="display:grid"></div><aside class="side">${side}</aside></div>`);

function qBar(){const d=qdata(tk(),qn()),v=two(QUEST[0].n,`<h2>가로 막대그래프 그리기</h2><p>표를 보고 간식마다 알맞은 곳을 <b>콕 찍으세요.</b> 막대가 오른쪽으로 길어져요.</p>${qtable(d.f,d.v.map(x=>x+'명'))}<div class="msg">가로 눈금 한 칸은 몇 명일까요?</div><div class="m"></div><button class="btn sp">다 그렸어요</button>`),o={f:d.f,v:d.f.map(()=>0),tick:d.tick,title:'간식별 손님 수'},G=hgraph($('.g',v),o);$('.sp',v).onclick=judge(o,G,d.v,$('.m',v),qtip(d.tick),p=>qdone(0,p))}

function qFix(){const d=qdata(tk(),qn()),b=[...d.v],sn=snapOf(d.tick),ix=shuf(d.f.map((_,k)=>k)).slice(0,2);
 if(Math.random()<.4)[b[ix[0]],b[ix[1]]]=[b[ix[1]],b[ix[0]]];else ix.forEach(k=>{const s=(Math.random()<.5?1:-1)*sn*rnd(1,2);b[k]=d.v[k]+s>0&&d.v[k]+s<=d.tick*NT?d.v[k]+s:d.v[k]>sn*3?d.v[k]-sn:d.v[k]+sn});
 const v=two(QUEST[1].n,`<h2>틀린 막대 찾아 고치기</h2><p>표와 다르게 그려진 막대가 <b>2개</b> 있어요. 알맞은 높이를 다시 찍어 고치세요.</p>${qtable(d.f,d.v.map(x=>x+'명'))}<div class="m"></div><button class="btn sp">다 고쳤어요</button>`),o={f:d.f,v:b,tick:d.tick,title:'간식별 손님 수',edit:true},G=graph($('.g',v),o);$('.sp',v).onclick=judge(o,G,d.v,$('.m',v),qtip(d.tick),p=>qdone(1,p))}

function qMiss(){const d=qdata(tk(),qn()),k=rnd(0,d.f.length-1),b=[...d.v];b[k]=0;let perfect=true;
 const v=two(QUEST[2].n,`<h2>지워진 수 알아내기</h2><p>합계에서 다른 간식의 손님 수를 모두 빼 보세요.</p>${qtable(d.f,d.v.map((x,i)=>i==k?'<b style="color:var(--red)">?</b>':x+'명'),sum(d.v))}<div class="a"></div><div class="m"></div>`),o={f:d.f,v:b,tick:d.tick,title:'간식별 손님 수',edit:true,only:[]},G=graph($('.g',v),o),A=$('.a',v),M=$('.m',v);
 numPad(A,[{h:food(d.f[k],34)+`<span>${FN(d.f[k])}</span>`}],'확인',x=>{if(x[0]!=d.v[k]){perfect=false;SND.fx('no');M.innerHTML=`<div class="msg bad">나머지 간식을 모두 더하면 ${sum(d.v)-d.v[k]}명이에요. 합계는 ${sum(d.v)}명이고요.</div>`;return[false]}
  SND.fx('ok');o.only=[k];M.innerHTML='';A.innerHTML=`<div class="msg good">맞아요, ${d.v[k]}명! 이제 ${FN(d.f[k])} 막대의 높이를 찍어 주세요.</div><button class="btn" style="width:100%;margin-top:12px">다 그렸어요</button>`;$('.btn',A).onclick=judge(o,G,d.v,M,qtip(d.tick),p=>qdone(2,p&&perfect))})}

function qClue(){const d=qdata(tk(),4),[a,b,c,e]=d.v,N=d.f.map(FN),df=(x,y,p,q)=>x==2*y?`${J(p,'은','는')} ${q}의 <b>2배</b>예요.`:`${J(p,'은','는')} ${q}보다 <b>${Math.abs(x-y)}명 ${x>y?'많아요':'적어요'}.</b>`;
 const C=[`${J(N[0],'을','를')} 고른 손님은 <b>${a}명</b>이에요.`,df(b,a,N[1],N[0]),df(c,b,N[2],N[1]),`손님은 모두 <b>${a+b+c+e}명</b>이에요.`];
 const v=two(QUEST[3].n,`<h2>단서를 읽고 그리기</h2><p>표에 없는 수는 단서로 구해서 막대 4개를 그려 주세요.</p>${C.map((x,i)=>`<div class="msg">${i+1}. ${x}</div>`).join('')}<div class="m"></div><button class="btn sp">다 그렸어요</button>`),o={f:d.f,v:[0,0,0,0],tick:d.tick,title:'간식별 손님 수',edit:true},G=graph($('.g',v),o);$('.sp',v).onclick=judge(o,G,d.v,$('.m',v),qtip(d.tick)+' 단서를 1번부터 차례로 풀어 보세요.',p=>qdone(3,p))}

function qWho(round=0,perfect=true){const d=qdata([2,5,10][rnd(0,2)],qn()),t=d.tick,s=[...d.v].sort((x,y)=>y-x),nm=x=>FN(d.f[d.v.indexOf(x)]);
 const [i,j]=shuf(d.v.map((_,k)=>k)),hi=Math.max(d.v[i],d.v[j]),lo=Math.min(d.v[i],d.v[j]),z=d.v[rnd(0,d.v.length-1)],df=hi-lo,big=d.v.filter(x=>x>t*5).length;
 const T=[ /* [바른 말, 틀린 말, 도움말] */
  [`가장 많은 손님이 고른 간식은 ${nm(s[0])}!`,`가장 많은 손님이 고른 간식은 ${nm(s[1])}!`,'가장 긴 막대를 찾아보세요.'],
  [`${J(nm(z),'을','를')} 고른 손님은 ${z}명이야.`,`${J(nm(z),'을','를')} 고른 손님은 ${z/t==Math.round(z/t)?z/t:z+t}명이야.`,'칸 수가 아니라 눈금 한 칸이 몇 명인지 생각해요.'],
  [`${J(nm(hi),'은','는')} ${nm(lo)}보다 ${df}명 많아.`,`${J(nm(hi),'은','는')} ${nm(lo)}보다 ${df+t}명 많아.`,'두 막대가 몇 칸 차이인지 세고, 한 칸이 몇 명인지 생각해요.'],
  [`손님 수가 ${t*5}명보다 많은 간식은 ${big}가지야.`,`손님 수가 ${t*5}명보다 많은 간식은 ${big+1}가지야.`,`${t*5} 눈금보다 긴 막대만 세어 보세요. 똑같으면 넣지 않아요.`]];
 const good=rnd(0,3),say=shuf(T.map((x,k)=>({t:k==good?x[0]:x[1],ok:k==good,h:x[2]}))),ch=shuf([0,1,2,3,4,5,6,7]).slice(0,4);
 const v=two(QUEST[4].n,`<h2>바르게 말한 친구는? ${round+1}/2</h2><p>그래프를 보고 바르게 말한 친구 <b>한 명</b>을 누르세요.</p><div class="who">${say.map((x,k)=>`<button class="opt" data-k="${k}">${person(ch[k])}<span>${x.t}</span></button>`).join('')}</div><div class="m"></div>`);graph($('.g',v),{f:d.f,v:d.v,tick:t,title:'간식별 손님 수'});
 $$('.who .opt',v).forEach(b=>b.onclick=()=>{const x=say[+b.dataset.k];if(x.ok){SND.fx('ok');$('img',b).src=`img/c${ch[+b.dataset.k]}1.webp`;$$('.who .opt',v).forEach(y=>y.onclick=null);b.classList.add('on');setTimeout(()=>{if(v.isConnected)round?qdone(4,perfect):qWho(1,perfect)},900)}else{perfect=false;SND.fx('no');b.disabled=true;$('img',b).src=`img/c${ch[+b.dataset.k]}2.webp`;$('.m',v).innerHTML=`<div class="msg bad">이 친구는 틀리게 말했어요. ${x.h}</div>`}})}

/* ---------- 도장 ---------- */
function qdone(k,perfect,svId){const q=qs(),o=q.st;let n=svId?3:perfect?2:1,all=false;if(svId){if(q.sv.includes(svId))n=0;else q.sv.push(svId)}else{q.done[k]=1;if(q.done.every(Boolean)){all=true;q.done=[0,0,0,0,0];q.rd++}}
 q.st+=n+(all?2:0);save();NET.push();SND.fx('win');const got=PRIZE.filter(x=>x[3]>o&&x[3]<=q.st),nx=PRIZE.find(x=>x[3]>q.st);
 const d=dlg(`<div class="row mid">${[0,1,2].map(i=>`<span style="width:92px">${person(svId?i*3:QUEST[k].c+i*3,1)}</span>`).join('')}</div><h2 style="text-align:center">${svId?'우리 반 그래프 완성!':'고마워요, 의뢰 해결!'}</h2><div class="row mid">${Array.from({length:n+(all?2:0)},()=>stampSvg(52)).join('')}</div><p style="text-align:center">${n?`도장 ${n}개를 받았어요.${!svId&&perfect?' 한 번에 맞혀서 2개!':''}`:'이 조사 도장은 이미 받았어요.'}${all?' 의뢰 다섯 개를 모두 마쳐 2개를 더 받았어요! 새 의뢰가 걸렸어요.':''}</p>${got.map(x=>`<div class="msg good" style="text-align:center">새 장식을 받았어요: <b>${x[2]}</b></div>`).join('')}${nx?`<p style="text-align:center">다음 장식 ‘${nx[2]}’까지 도장 ${nx[3]-q.st}개</p>`:''}<div class="row mid">${got.length?'<button class="btn yel dk">트럭에 달아 보기</button>':''}<button class="btn ok">게시판으로</button></div>`);
 $('.ok',d).onclick=()=>{d.close();board()};if(got.length)$('.dk',d).onclick=()=>{got.forEach(x=>S.deco[x[0]]=x[1]);save();d.close();map();deco()}}

/* ---------- 게시판 ---------- */
function board(){const q=qs(),nx=PRIZE.find(x=>x[3]>q.st);
 screen(`<header class="bar"><button class="btn sub s bk" style="min-height:42px;padding:4px 14px">◀ 지도</button><b>특별 의뢰</b><span class="steps"></span><span class="mny row" style="gap:6px">${stampSvg(28)}${q.st}개</span></header><main class="view"><div class="cork"><div class="svq"></div><div class="notes">${QUEST.map((x,k)=>`<button class="nt" data-k="${k}">${q.done[k]?`<span class="dn">${stampSvg(64)}</span>`:''}<span class="who1">${person(x.c,q.done[k]?1:0)}</span><b>${x.n}</b><span>${q.done[k]?'해결했어요! 다시 해도 도장은 받지 않아요.':x.say}</span></button>`).join('')}</div>
 <div class="prz"><span>${nx?`다음 장식 <b>${nx[2]}</b>까지 도장 ${nx[3]-q.st}개`:'한정 장식을 모두 받았어요!'} · 다섯 의뢰를 모두 마치면 새 의뢰가 걸려요.</span><button class="btn yel s dk">트럭 꾸미기</button></div></div></main>`);
 $('.bk').onclick=()=>{SND.fx('tap');map()};$('.dk').onclick=()=>{SND.fx('tap');map();deco()};
 $$('.nt').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(q.done[k])return toast('이미 해결한 의뢰예요. 다른 의뢰를 골라 보세요.');SND.fx('ok');QUEST[k].run()});
 const h=$('.svq');svLoad().then(s=>{if(!h.isConnected||!s)return;const did=q.sv.includes(s.id);h.innerHTML=`<button class="nt sv"><span class="men">${[0,5,2].map(i=>person(i,did?1:0)).join('')}</span><span><b>우리 반 조사: ${escX(s.q)}</b><span>${did?'그래프를 완성했어요! 답이 더 모였으면 다시 그려 볼 수 있어요.':'우리 반 친구들이 직접 답한 진짜 자료로 그래프를 그려요. 도장 3개!'}</span></span>${did?stampSvg(56):''}</button>`;$('.nt',h).onclick=()=>{SND.fx('ok');qSurvey(s)}}).catch(()=>{})}

/* ---------- 우리 반 조사 ---------- */
const SVP=[['좋아하는 급식',['카레라이스','짜장면','돈가스','비빔밥','떡볶이']],['가고 싶은 체험 장소',['과학관','놀이공원','동물원','박물관','바닷가']],['좋아하는 계절',['봄','여름','가을','겨울']],['좋아하는 운동',['축구','피구','줄넘기','야구','배드민턴']],['좋아하는 과목',['국어','수학','사회','과학','체육']],['쉬는 시간에 하고 싶은 놀이',['보드게임','책 읽기','그림 그리기','공기놀이','종이접기']],['키워 보고 싶은 동물',['강아지','고양이','햄스터','물고기','앵무새']]];
const svClean=s=>{if(!s||!s.id||!s.q)return null;const o=Object.values(s.o||{}).map(x=>String(x).slice(0,8)).filter(Boolean).slice(0,5);return o.length<2?null:{id:String(s.id).replace(/[^a-z0-9]/gi,''),q:String(s.q).slice(0,24),o,open:!!s.open}};
async function svLoad(){return svClean(await NET.rq('sv'))}
async function svCount(s){const v=await NET.rq('v/'+s.id),c=s.o.map(()=>0);Object.values(v||{}).forEach(x=>{if(Number.isInteger(x)&&x>=0&&x<c.length)c[x]++});return c}
/* 첫 화면과 지도에 '답하기' 알림을 붙임 (다섯 장소를 마치지 않아도 답할 수 있음) */
function svAsk(host){if(!S||!S.no||!host)return;svLoad().then(s=>{if(!s||!s.open||!host.isConnected||(S.sva||{})[s.id]!==undefined)return;host.innerHTML=`<button class="btn yel s" style="width:100%">우리 반 조사에 답하기: ${escX(s.q)}</button>`;$('.btn',host).onclick=()=>{SND.fx('tap');
  const d=dlg(`<h2>${escX(s.q)}</h2><p>하나만 고르세요. 친구들에게는 항목별 수만 보여요.</p><div class="opts">${s.o.map((x,k)=>`<button class="opt" data-k="${k}" style="min-height:76px">${escX(x)}</button>`).join('')}</div><button class="btn sub s" data-x>나중에 할게요</button>`);
  $$('.opt',d).forEach(b=>b.onclick=async()=>{$$('.opt',d).forEach(x=>x.disabled=true);b.classList.add('on');try{const now=await svLoad();if(!now||now.id!=s.id||!now.open){d.close();host.innerHTML='';return toast('선생님이 답 받기를 마쳤어요.')}await NET.rq('v/'+s.id,'PATCH',{['n'+S.no]:+b.dataset.k});S.sva=S.sva||{};S.sva[s.id]=+b.dataset.k;save();SND.fx('ok');d.close();host.innerHTML='';toast('답했어요! 고마워요.')}catch(e){$$('.opt',d).forEach(x=>x.disabled=false);toast('보내지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.')}})}}).catch(()=>{})}

const SVC=['#e8452f','#2f8fd0','#e2b52d','#3fa66b','#9a6fc0'];
async function qSurvey(s){let c;try{c=await svCount(s)}catch(e){return toast('서버에 연결하지 못했어요. 인터넷을 확인해 주세요.')}
 const N=sum(c);if(N<5)return toast(`아직 ${N}명만 답했어요. 5명이 넘으면 그릴 수 있어요.`);
 s.o.forEach((x,k)=>{FOODS['sv'+k]={n:escX(x),c:SVC[k]};FA['sv'+k]=''});const f=s.o.map((_,k)=>'sv'+k),m=mx(c);let perfect=true;
 const tb=t=>`<table><tr><th>항목</th><th>학생 수</th></tr>${f.map((x,k)=>`<tr><td>${FN(x)}</td><td>${c[k]}명</td></tr>`).join('')}<tr><th>합계</th><th>${t?N+'명':'?'}</th></tr></table>`;
 const v=two('우리 반 조사','<div class="b" style="display:grid;gap:12px"></div><div class="m"></div>'),B=$('.b',v),M=$('.m',v),o={f,v:f.map(()=>0),tick:0,title:s.q,edit:true,snap:1,zero:true,xn:'항목',yn:'학생 수'},G=graph($('.g',v),o),bad=t=>{perfect=false;SND.fx('no');M.innerHTML=`<div class="msg bad">${t}</div>`};
 B.innerHTML=`<h2>① 표 정리</h2><p>우리 반 친구들이 답한 결과예요. 합계를 구해 보세요.</p>${tb(0)}<div class="a"></div>`;
 numPad($('.a',B),[{h:'<span></span><span>모두</span>'}],'확인',x=>{if(x[0]!=N){bad('항목별 학생 수를 다시 더해 보세요.');return[false]}SND.fx('ok');M.innerHTML='';tick()});
 function tick(){B.innerHTML=`<h2>② 눈금 한 칸의 크기</h2><p>눈금은 모두 10칸이에요. 한 칸을 몇 명으로 하면 알맞을까요?</p><div class="opts">${[1,2,5,10].map(t=>`<button class="opt" data-k="${t}">${t}명</button>`).join('')}</div>${tb(1)}`;$$('.opt',B).forEach(b=>b.onclick=()=>{const t=+b.dataset.k;if(t*NT<m)return bad(`한 칸이 ${t}명이면 ${t*NT}명까지만 나타낼 수 있어요. 가장 많은 항목은 ${m}명이에요.`);if(t>1&&m<=t*3)return bad(`한 칸이 ${t}명이면 막대가 너무 짧아서 비교하기 어려워요.`);o.tick=t;SND.fx('ok');M.innerHTML='';G.draw();bars()})}
 function bars(){B.innerHTML=`<h2>③ 막대 그리기</h2><p>항목마다 알맞은 높이를 콕 찍으세요. 0명인 항목은 막대를 그리지 않아요.</p>${tb(1)}<div class="msg">눈금 한 칸은 <b style="color:var(--red)">${o.tick}명</b>이에요.</div><button class="btn sp">다 그렸어요</button>`;let n=0;$('.sp',B).onclick=()=>{const w=c.map((x,k)=>x!=o.v[k]?k:-1).filter(k=>k>=0);if(!w.length){SND.fx('ok');o.edit=false;o.mark=null;G.draw();M.innerHTML='';return ask()}n++;if(n>1){o.mark=w;G.draw()}bad(`다른 막대가 ${w.length}개 있어요. ${n>1?'색칠된 곳을 보세요. ':''}${qtip(o.tick)}`)}}
 function ask(){const s2=[...c].sort((a,b)=>b-a),lo=s2[s2.length-1];B.innerHTML=`<h2>④ 우리 반 읽기</h2><p>가장 많은 항목은 가장 적은 항목보다 <b>몇 명 더 많나요?</b></p><div class="a"></div>`;numPad($('.a',B),[{h:'<span></span><span>답</span>'}],'확인',x=>{if(x[0]!=m-lo){bad('가장 긴 막대와 가장 짧은 막대를 찾아 빼 보세요.');return[false]}qdone(-1,perfect,s.id)})}}

/* ---------- 선생님 화면의 조사 칸 ---------- */
async function svPanel(h){if(!h)return;let s,c;try{s=await svLoad();c=s?await svCount(s):null}catch(e){h.innerHTML='<div class="msg bad">조사 내용을 불러오지 못했어요.</div>';return}
 h.innerHTML=`<div class="card" style="display:grid;gap:10px"><div style="font-size:22px;color:var(--red2)">우리 반 조사</div>${s?`<div><b style="color:var(--red)">${escX(s.q)}</b> · ${sum(c)}명 답함 · ${s.open?'답 받는 중':'답 받기 마침'}</div><div class="row">${s.o.map((x,k)=>`<span class="msg">${escX(x)} ${c[k]}명</span>`).join('')}</div><div class="row"><button class="btn s op">${s.open?'답 그만 받기':'다시 답 받기'}</button><button class="btn sub s nw">새 질문 열기</button></div>`:'<div>아직 연 질문이 없어요.</div><div class="row"><button class="btn s nw">질문 열기</button></div>'}<div class="fm"></div></div>`;
 const er=()=>toast('저장하지 못했어요. 인터넷을 확인해 주세요.');if(s)$('.op',h).onclick=()=>NET.rq('sv','PATCH',{open:!s.open}).then(()=>svPanel(h)).catch(er);
 $('.nw',h).onclick=()=>{const F=$('.fm',h);F.innerHTML=`<p>준비된 질문을 누르면 아래에 채워져요. 고쳐 써도 돼요.${s?' 새 질문을 열면 지금 조사 결과는 지워져요.':''}</p><div class="opts">${SVP.map((x,k)=>`<button class="opt" data-k="${k}">${x[0]}</button>`).join('')}</div><label for="svq">질문 (24글자까지)</label><input type="text" id="svq" maxlength="24" autocomplete="off"><label for="sv0">고를 항목 (2~5개, 8글자까지)</label><div class="opts">${[0,1,2,3,4].map(i=>`<input type="text" id="sv${i}" maxlength="8" autocomplete="off" aria-label="항목 ${i+1}">`).join('')}</div><button class="btn s">이 질문 열기</button>`;F.style.cssText='display:grid;gap:10px';
  $$('.opt',F).forEach(b=>b.onclick=()=>{const x=SVP[+b.dataset.k];$('#svq').value=x[0];for(let i=0;i<5;i++)$('#sv'+i).value=x[1][i]||''});
  $(':scope>.btn',F).onclick=async e=>{const q=$('#svq').value.trim(),o=[0,1,2,3,4].map(i=>$('#sv'+i).value.trim()).filter(Boolean);if(!q)return toast('질문을 써 주세요.');if(o.length<2)return toast('항목을 2개 이상 써 주세요.');if(new Set(o).size<o.length)return toast('같은 항목이 두 번 있어요.');e.target.disabled=true;try{await NET.rq('sv','PATCH',{id:Date.now().toString(36),q,o,open:true});if(s)NET.rq('v/'+s.id,'DELETE').catch(()=>{});svPanel(h)}catch(_){e.target.disabled=false;er()}}}}
