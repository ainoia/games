// 4단계: 번호와 비밀 그림 접속, 서버 저장, 반 기념탑, 친구에게 보물 숨기기
const ROOM=(window.__baeumClass||'4303');                                   // 우리 반 코드(4학년 3반)
const ONLINE=!!window.__DB||/github\.io$/.test(location.hostname);
const DB=window.__DB||`https://class-games-f8f6f-default-rtdb.asia-southeast1.firebasedatabase.app/rooms/dongne/${ROOM}/`;
const api=(p,method='GET',body,keep)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);return fetch(DB+p+'.json',{method,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',keepalive:!!keep,signal:c.signal}).then(r=>r.ok?r.json():Promise.reject(Error('HTTP '+r.status))).finally(()=>clearTimeout(t))};
const hs=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(const c of 'dn|'+s){const k=c.charCodeAt(0);a=Math.imul(a^k,2654435761);b=Math.imul(b^k,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(b>>>0).toString(36)+(a>>>0).toString(36)};
const LS={g(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const NET={ok:ONLINE,lastBody:'',tryAt:0,okAt:0,sum:{},hides:{},sumAt:0};
/* ---------- 비밀 그림 ---------- */
const PIC=[['사과','<circle cx="0" cy="4" r="17" fill="#e2574c"/><path d="M0-12V-22M0-17q9-8 14-3" stroke="#3f7d3f" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-6" cy="-2" r="4" fill="#fff" opacity=".6"/>'],
 ['별','<path d="M0-22l6.500 13 14.500 2-10.500 10 2.500 14.500L0 10.500-13 17.500l2.500-14.500L-21-7l14.500-2Z" fill="#f2c230" stroke="#b98a2a" stroke-width="2"/>'],
 ['고양이','<path d="M-17-6L-14-22-4-12ZM17-6L14-22 4-12Z" fill="#e8983e"/><ellipse cx="0" cy="2" rx="18" ry="15" fill="#f0a94e"/><circle cx="-7" cy="0" r="2.600" fill="#3a2a22"/><circle cx="7" cy="0" r="2.600" fill="#3a2a22"/><path d="M-3 6h6l-3 3Z" fill="#d9658a"/>'],
 ['자동차','<path d="M-22 10V-1q1-4 6-5l6-10H8l7 10q7 1 7 6v10Z" fill="#3f8fc0"/><path d="M-9-6l4-7h5v7ZM3-6v-7h4l5 7Z" fill="#dceef2"/><circle cx="-11" cy="11" r="5.500" fill="#3a3a40"/><circle cx="11" cy="11" r="5.500" fill="#3a3a40"/>'],
 ['꽃','<path d="M0 22V4" stroke="#4f9a58" stroke-width="4"/>'+[0,1,2,3,4].map(i=>`<circle cx="${Math.cos(i*1.257-1.57)*10}" cy="${-4+Math.sin(i*1.257-1.57)*10}" r="8" fill="#f08fb0"/>`).join('')+'<circle cx="0" cy="-4" r="6" fill="#f6d868"/>'],
 ['물고기','<path d="M-20 0q14-16 30 0q-16 16-30 0ZM8 0l14-10v20Z" fill="#4f9fbf"/><circle cx="-10" cy="-2" r="2.600" fill="#fff"/>'],
 ['해','<circle r="11" fill="#f6a623"/>'+[0,1,2,3,4,5,6,7].map(i=>`<path d="M${Math.cos(i*.785)*15} ${Math.sin(i*.785)*15}L${Math.cos(i*.785)*21} ${Math.sin(i*.785)*21}" stroke="#f6a623" stroke-width="4" stroke-linecap="round"/>`).join('')],
 ['우산','<path d="M-21 0a21 19 0 0 1 42 0q-5-4-10.500 0q-5-4-10.500 0q-5-4-10.500 0q-5-4-10.500 0Z" fill="#9b6fb5"/><path d="M0-19V14q0 6 6 6" stroke="#4a3426" stroke-width="3" fill="none" stroke-linecap="round"/>'],
 ['나무','<rect x="-4" y="6" width="8" height="16" fill="#a5774a"/><circle cx="0" cy="-5" r="16" fill="#5fa777"/><circle cx="-6" cy="-9" r="6" fill="#8dcf8c" opacity=".7"/>']];
const picSvg=(i,w=46)=>`<svg viewBox="-25 -25 50 50" width="${w}" height="${w}" aria-hidden="true">${PIC[i][1]}</svg>`;
/* ---------- 첫 화면과 접속 ---------- */
const localOf=n=>LS.g(KEY+'#'+n);
function netTitle(){open('#title');const n=LS.g('dongne-last'),L=n&&localOf(n);
 $('#tb').innerHTML=L&&L.name?`<button class="red" id="go">${n}번 ${esc(L.name)} 이어 하기</button><button class="sub" id="sw">다른 번호로 들어가기</button>`:'<button class="red" id="sw">탐험 시작</button>';
 const go=$('#go');if(go)go.onclick=()=>{Snd.fx('paper');enterAs(n,L,null)};$('#sw').onclick=()=>{Snd.fx('paper');pickNum()};
 if(go&&ONLINE)api(`p/${n}`).then(r=>{NET.ok=true;if(r&&r.s&&r.k==L.k&&(r.t||0)>(L.t||0))go.onclick=()=>{Snd.fx('paper');enterAs(n,{...r.s,t:r.t,k:r.k},null)}}).catch(()=>NET.ok=false)}
function pickNum(){modal(`<h2>내 번호를 골라요</h2><p>${ONLINE?'어느 태블릿에서든 내 번호로 이어서 할 수 있어요.':'이 화면에서는 기록이 이 태블릿에만 저장돼요.'}</p><div class="nums mt">${[...Array(ROOM==='4303'?25:30)].map((_,i)=>`<button class="sub" data-n="${i+1}">${i+1}</button>`).join('')}</div><p class="msg"></p><div class="row" style="justify-content:flex-end"><button class="sub" id="x">뒤로</button></div>`);
 on('#x',()=>close('#modal'));$('#mc').querySelectorAll('[data-n]').forEach(b=>b.onclick=async()=>{Snd.fx('tap');const n=+b.dataset.n;$('#mc .msg').textContent='확인하는 중이에요…';let r=null;
  if(ONLINE)try{r=await api(`p/${n}`);NET.ok=true}catch(e){NET.ok=false;toast('인터넷 연결이 불안정해요. 이 태블릿에 먼저 저장할게요.')}
  const L=localOf(n),k=(r&&r.k)||(L&&L.k);k?enterPics(n,k,r,L):newPics(n,r)})}
function picPad(title,sub,done){let seq=[];modal(`<h2>${title}</h2><p>${sub}</p><div class="slots3 mt">${[0,1,2].map(i=>`<span data-s="${i}"></span>`).join('')}</div><div class="pics mt">${PIC.map((p,i)=>`<button class="sub" data-p="${i}" aria-label="${p[0]}">${picSvg(i)}</button>`).join('')}</div><p class="msg"></p><div class="row" style="justify-content:flex-end"><button class="sub" id="u">지우기</button><button class="sub" id="x">뒤로</button></div>`);
 const dr=()=>$('#mc').querySelectorAll('[data-s]').forEach((s,i)=>s.innerHTML=seq[i]!=null?picSvg(seq[i],40):'');on('#x',pickNum);on('#u',()=>{seq.pop();dr()});
 $('#mc').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{if(seq.length>=3)return;Snd.fx('tap');seq.push(+b.dataset.p);dr();if(seq.length==3)setTimeout(()=>done(seq.slice(),t=>{seq=[];dr();$('#mc .msg').textContent=t}),250)})}
function enterPics(n,k,r,L){let fail=0;picPad(`${n}번 비밀 그림`,'처음에 정한 비밀 그림 3개를 차례대로 누르세요.',(seq,no)=>{if(hs(n+':'+seq.join())!=k){Snd.fx('no');if(++fail>=3)return no('비밀 그림이 기억나지 않으면 선생님께 말씀드리세요.');return no('비밀 그림이 달라요. 다시 눌러 보세요.')}
  const rs=r&&r.s?{...r.s,t:r.t}:null,pick=rs&&(!L||(rs.t||0)>=(L.t||0))?rs:L;enterAs(n,{...(pick||{}),k},r)})}
function newPics(n,r){picPad(`${n}번 비밀 그림 정하기`,'처음 들어왔어요! 비밀 그림 3개를 차례대로 골라요. <b>다음에 들어올 때 꼭 필요하니 잘 기억하세요.</b>',seq=>{
  picPad('한 번 더 눌러 보세요','방금 고른 비밀 그림 3개를 똑같은 차례로 다시 누르세요.',(s2,no)=>{if(s2.join()!=seq.join()){Snd.fx('no');return no('처음과 달라요. 다시 눌러 보세요.')}
   const old=LS.g(KEY),adopt=old&&old.name&&!old.num&&!r?old:null;if(adopt)LS.s(KEY,{...old,num:-1});const k=hs(n+':'+seq.join());Snd.fx('ok');enterAs(n,{...(adopt||{}),k},r,true)})})}
async function enterAs(n,data,r,isNew){S=Object.assign(FRESH(),data||{});S.num=n;if(!S.here||Array.isArray(S.here))S.here={1:S.here};LS.s('dongne-last',n);holes=[];tape=null;riding=false;party=false;close('#modal');
 setRegion(S.region||1);await makeKid();if(isNew)push(true,true);
 if(!S.name){start();maker(true,()=>{save();push(true,true);intro()})}else{start();if(!S.stars[RG.learn]&&!S.act)begin(RG.learn);toast(`${S.name}, 다시 만나서 반가워!`)}
 loadSum()}
/* ---------- 저장 ---------- */
function netSave(){if(!S.name||!S.num)return;S.t=Date.now();LS.s(KEY+'#'+S.num,S);if(Date.now()-NET.tryAt>8000)push()}
function push(force,first,keep){if(!ONLINE||!S.num||!S.name&&!first)return;const body=JSON.stringify(S);if(!force&&body==NET.lastBody)return;NET.tryAt=Date.now();const n=S.num,u={[`p/${n}/s`]:S,[`p/${n}/t`]:S.t||Date.now(),[`p/${n}/nick`]:S.name,[`sum/${n}`]:{n:S.name||'',c:S.chest.length,st:total(),fr:[S.frag,S.frag2,S.frag3,S.frag4].filter(Boolean).length,hunt:!!S.stars.hunt,t:Date.now()}};if(first)u[`p/${n}/k`]=S.k;
 return api('','PATCH',u,keep).then(()=>{NET.lastBody=body;NET.okAt=Date.now();if(!NET.ok){NET.ok=true;toast('인터넷이 다시 연결되어 기록을 올렸어요.')}}).catch(()=>{if(NET.ok)toast('인터넷 연결이 끊겼어요. 이 태블릿에 저장해 두었다가 연결되면 올릴게요.');NET.ok=false})}
addEventListener('visibilitychange',()=>{if(document.hidden&&S.num){netSave();push(true,false,true)}});addEventListener('online',()=>push(true));
const saveLine=()=>!S.num?'':!ONLINE?`${S.num}번 기록은 이 태블릿에 저장돼요. 배움 놀이터에서 하면 어느 태블릿에서든 이어 할 수 있어요.`:NET.ok?`${S.num}번 기록은 서버에 저장되고 있어요.`:`지금은 인터넷 연결이 없어 이 태블릿에 저장하고 있어요. 연결되면 저절로 올라가요.`;
/* ---------- 반 기념탑 ---------- */
const TGOAL=120;let towerN=-1;
function loadSum(){if(!ONLINE)return towerUp();api('sum').then(d=>{NET.sum=d||{};NET.sumAt=Date.now();towerUp()}).catch(()=>towerUp())}
const classChests=()=>{let n=0;for(const k in NET.sum)if(+k!=S.num)n+=(NET.sum[k]&&NET.sum[k].c)|0;return n+S.chest.length};
const floors=()=>Math.min(10,Math.floor(classChests()/(TGOAL/10)));
function towerSvg(f){const C=['#e9604f','#f2c230','#4fa36b','#3f8fc0','#9b6fb5'];let s=rc(-46,-16,92,16,'#b5b2a8',3)+rc(-40,-24,80,10,'#cfcabd',3);for(let i=0;i<f;i++){const w=66-i*4.200,y=-38-i*15;s+=rc(-w/2,y,w,14,C[i%5],2)+rc(-w/2+4,y+4,6,6,'#fffaf0',1)+rc(w/2-10,y+4,6,6,'#fffaf0',1)}
 const top=-38-f*15+14;s+=f>=10?ln(`M0 ${top}V${top-46}`,'#8a5b3f',4)+pa(`M2 ${top-46}l34 11-34 11Z`,'#e2574c'):ln(`M-12 ${top-2}l8 -8M4 ${top-6}l10 -6`,'#c9ae7c',3,'stroke-dasharray="4 5"');return s+sign(-4,'우리 반 기념탑',128)}
async function towerUp(){const f=floors();if(f==towerN)return;towerN=f;SP.tower=await sprite(towerSvg(f),150,250,3)}
function towerView(){loadSum();const all=classChests(),f=floors(),next=(f+1)*(TGOAL/10);modal(`<div style="text-align:center"><h2>우리 반 기념탑</h2><p style="font-size:22px">우리 반이 찾은 보물상자 <b style="color:var(--red)">${all}개</b> / ${TGOAL}개</p><div class="bar mt"><i style="width:${Math.min(100,all/TGOAL*100)}%"></i></div><p class="mt">${f>=10?'기념탑이 모두 완성되었어요! 모두 함께 이룬 거예요.':`보물상자를 ${next-all}개 더 찾으면 기념탑이 한 층 올라가요. (지금 ${f}층)`}</p><p class="mt">내가 찾은 보물상자는 <b>${S.chest.length}개</b>예요.</p>${ONLINE?'':'<p class="mt" style="font-size:15px;color:var(--teal)">배움 놀이터에서 하면 반 친구들이 찾은 보물상자가 모두 모여요.</p>'}<button class="mt" id="k">닫기</button></div>`);on('#k',()=>close('#modal'))}
/* ---------- 친구에게 보물 숨기기 ---------- */
const D8N=['북','북동','동','남동','남','남서','서','북서'];
const dir8=(a,b)=>{const g=(Math.atan2(b[0]-a[0],a[1]-b[1])*180/Math.PI+360)%360,c=new Set();for(const d of[-9,0,9])c.add(Math.round(((g+d+360)%360)/45)%8);return[...c].map(i=>D8N[i])};
const mOf=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])/2;          // 지도 1cm(200px) = 100m
const refTxt=h=>h.r==2&&SYM[h.ref]?`[[${h.ref}]]`:h.ref;
const clueOf=h=>`${REG[h.r].name}, ${refTxt(h)}에서 ${h.dir}쪽으로 ${h.dist}m`;
const canReach=r=>r==1||S[REG[r-1].frag];
function friendMenu(){if(!S.frag)return say([[DAL,'친구의 보물은 첫 번째 지도 조각을 찾은 다음에 찾을 수 있어.']]);
 modal(`<h2>친구 보물</h2><div class="q"><div><h3>내 보물 숨기기</h3><p>${!allFrag()?'네 지역의 지도 조각을 모두 찾으면 숨길 수 있어요.':S.hid?`숨긴 곳: ${rich(clueOf(S.hid))}<br>${(NET.hides[S.num]&&NET.hides[S.num].f)|0}명이 찾았어요.`:'지금 서 있는 곳에 보물을 숨기고, 친구에게 단서를 남겨요.'}</p></div>${allFrag()?`<button class="sub" id="hd">${S.hid?'다시 숨기기':'숨기기'}</button>`:''}</div><div id="fl" class="mt"><p>친구들의 보물을 불러오는 중이에요…</p></div><div class="row mt" style="justify-content:flex-end"><button id="k">닫기</button></div>`);
 on('#k',()=>close('#modal'));on('#hd',()=>{if(S.act)return toast('지금 하는 미션을 먼저 마쳐 주세요.');hidePz()});
 const show=()=>{if(!$('#fl'))return;const L=Object.entries(NET.hides).filter(([n,h])=>+n!=S.num&&h&&h.r);$('#fl').innerHTML=`<h3>친구의 보물 찾기</h3><p style="font-size:15px">찾은 보물 ${(S.found||[]).length}개</p>`+(L.length?L.map(([n,h])=>{const got=(S.found||[]).includes(n+':'+h.t),ok=canReach(h.r);return`<div class="q"><div><h3>${esc(h.nick||'')} (${n}번)</h3><p>${ok?rich(clueOf(h)):`${REG[h.r].name}에 숨겨져 있어요. 아직 갈 수 없는 곳이에요.`}</p></div>${got?'<span>찾았어요!</span>':ok&&!S.act?`<button class="sub" data-f="${n}">찾으러 가기</button>`:''}</div>`}).join(''):`<p>${ONLINE?'아직 보물을 숨긴 친구가 없어요.':'친구의 보물은 배움 놀이터에서 찾을 수 있어요.'}</p>`);
  $('#fl').querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{Snd.fx('tap');const n=b.dataset.f;S.act={id:'friend',v:0,step:0,wrong:0,hint:0,n,h:{...NET.hides[n]}};save();hud();close('#modal');say([[DAL,`${NET.hides[n].nick}의 보물을 찾으러 가자! 단서는 "${clueOf(NET.hides[n]).replace(/\[\[|\]\]/g,'')}"야.`],[DAL,'기준 장소에서 줄자를 켜고 방향과 거리를 맞춰 걸어가 봐.']],hud)})};
 if(ONLINE)api('h').then(d=>{NET.hides=d||{};show()}).catch(()=>{$('#fl')&&($('#fl').innerHTML='<p>인터넷 연결이 없어 친구의 보물을 불러오지 못했어요.</p>')});else show()}
function hidePz(){const me=[S.x,S.y],P=Object.keys(PLACE).filter(n=>PLACE[n]);let ref=null,dir=null,dist=0;
 const k=rulerCard('내 보물 숨기기',`<p>지도의 <b>현재 위치</b>에 보물을 숨겨요. 친구가 찾을 수 있게 단서를 만들어 주세요.</p><b>1. 기준 장소</b><div class="opt">${P.map(n=>`<button data-r="${n}">${RG.id==2&&SYM[n]?sy(n,1.3)+' ':''}${n}</button>`).join('')}</div><b>2. 방향</b><div class="opt">${D8N.map(d=>`<button data-d="${d}">${d}쪽</button>`).join('')}</div><b>3. 거리</b><div class="num" style="margin:4px 0"><button class="sub" id="m" aria-label="줄이기">−</button><b id="nv">0m</b><button class="sub" id="p" aria-label="늘리기">+</button></div><p id="cl" class="j" style="font-size:19px;color:var(--teal)"></p><div class="row c"><button class="red" id="ok">여기에 숨기기</button></div>`,{here:me});
 const up=()=>{k.ms('');$('#nv').textContent=dist+'m';$('#mc').querySelectorAll('[data-r]').forEach(b=>b.classList.toggle('on',b.dataset.r==ref));$('#mc').querySelectorAll('[data-d]').forEach(b=>b.classList.toggle('on',b.dataset.d==dir));$('#cl').innerHTML=ref&&dir&&dist?'단서: '+rich(clueOf({r:RG.id,ref,dir,dist})):''};up();
 $('#mc').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{Snd.fx('tap');ref=b.dataset.r;up()});$('#mc').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{Snd.fx('tap');dir=b.dataset.d;up()});
 on('#m',()=>{dist=Math.max(0,dist-50);up()});on('#p',()=>{dist=Math.min(1500,dist+50);up()});
 on('#ok',()=>{if(!ref||!dir||!dist)return k.ms('기준 장소, 방향, 거리를 모두 골라 주세요.');const p=PLACE[ref],real=mOf(p,me);if(real<60)return k.ms('기준 장소와 너무 가까워요. 조금 더 떨어진 곳에 숨겨 봐요.');
  if(!dir8(p,me).includes(dir)){Snd.fx('no');return k.ms(`방향이 달라요. 지도에서 ${ref}부터 현재 위치까지 손가락으로 선을 그어 보세요.`)}
  if(Math.abs(real-dist)>50){Snd.fx('no');return k.ms(`거리가 달라요. 지도에서 ${ref}와 현재 위치를 차례로 눌러 자로 재어 보세요. (1cm가 100m)`)}
  S.hid={r:RG.id,x:Math.round(me[0]),y:Math.round(me[1]),ref,dir,dist,nick:S.name,t:Date.now(),f:0};save();if(ONLINE)api(`h/${S.num}`,'PUT',S.hid).catch(()=>toast('인터넷 연결이 없어 아직 친구들에게 보이지 않아요.'));
  Snd.fx('win');close('#modal');say([[DAL,`보물을 숨겼어! 단서는 "${clueOf(S.hid).replace(/\[\[|\]\]/g,'')}"야.`],[DAL,'친구들이 찾으면 수첩의 친구 보물에서 알려 줄게.']],hud)})}
function addNet(M){M.friend={t:'친구의 보물',goal:a=>`${a.h.nick}의 보물: ${clueOf(a.h)}`,
  hint:a=>[RG.id!=a.h.r?`이 보물은 ${REG[a.h.r].name}에 있어. 먼저 그곳으로 가자.`:`지도를 펴고 ${refTxt(a.h)}부터 찾아봐.`,`${refTxt(a.h)}에 서서 줄자를 켜고, ${a.h.dir}쪽으로 줄자가 ${a.h.dist}m가 될 때까지 걸어가 봐.`,RG.id==a.h.r?'지도에 동그라미를 쳐 줄게. 그 근처를 파 보자!':`${REG[a.h.r].name}에 도착하면 동그라미를 쳐 줄게.`],
  spot:a=>RG.id==a.h.r?[a.h.x,a.h.y+40]:null}}
function netActs(a,o,add){if(RG.id==1)add(1515,1005,'기념탑 보기',towerView,85);
 if(a&&a.id=='friend'&&RG.id==a.h.r)o.push([.6,'여기 파기',()=>{Snd.fx('dig');const d=Math.hypot(S.x-a.h.x,S.y-a.h.y);if(d<80){const h=a.h,n=a.n;S.found=[...(S.found||[]),n+':'+h.t];S.act=null;tape=null;save();Snd.fx('win');
   if(ONLINE)api(`h/${n}/f`).then(f=>api(`h/${n}/f`,'PUT',(f|0)+1)).catch(()=>{});return say([[DAL,`찾았다! ${h.nick}의 보물이야!`],[DAL,`${h.nick}에게 찾았다고 알려 둘게. 단서를 정확하게 읽었어!`]],hud)}
  wrong(a,d<220?'아주 가까워! 줄자로 거리를 다시 한 번 확인해 봐.':`여기에는 없어. ${refTxt(a.h)}에서 줄자를 다시 켜고 ${a.h.dir}쪽으로 재어 볼까?`)}])}
