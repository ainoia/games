/* 겨울 도시 수호대: 화면 */
(function(){
const {CARDS,PW,COMBOS,GEAR,ZONES,FOES,EVENTS}=FC,E=FE,A=FA,D=document,$=i=>D.getElementById(i),app=$('app');
const SN=['도구','준비','확인','행동'],esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const st={get(k,d){try{const v=JSON.parse(localStorage.getItem('fc-'+k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem('fc-'+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem('fc-'+k)}catch(e){}}};
let S=null,B=null,busy=false,sel=-1,snd=st.get('snd',1),said='';
D.documentElement.style.setProperty('--mw',(D.fullscreenEnabled||D.webkitFullscreenEnabled?98:46)+'px');
for(let i=0;i<22;i++){const f=D.createElement('i');f.style.cssText=`left:${i*4.7}%;animation-duration:${7+i%6*2}s;animation-delay:${-i*1.3}s;opacity:${.25+i%4*.15}`;$('snow').append(f)}

/* 소리 */
let ac=null;function tone(f,d,t='sine',v=.12,at=0,to){if(!snd)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+at;o.type=t;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d)}catch(e){}}
const fx={tap:()=>tone(520,.07,'triangle',.08),card:()=>tone(330,.13,'triangle',.12,0,560),hit:()=>{tone(190,.16,'square',.07,0,80)},big:()=>{tone(130,.4,'sawtooth',.1,0,50)},block:()=>tone(720,.12,'triangle',.08,0,500),full:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.22,'triangle',.12,i*.07)),win:()=>[523,659,784,659,1047].forEach((f,i)=>tone(f,.28,'triangle',.12,i*.12)),lose:()=>[392,330,262].forEach((f,i)=>tone(f,.4,'sine',.12,i*.2))};

function bg(z){$('bg').innerHTML=A.bg(z);D.documentElement.style.setProperty('--z',z?ZONES[z].col:'#6fc7f2')}
function tools(inGame){const t=$('tools');t.innerHTML=(inGame?`<button class="tbtn" id="tDeck" aria-label="내 카드와 연계 보기">${A.ic('deck')}</button>`:'')+`<button class="tbtn" id="tSnd" aria-label="소리 켜고 끄기">${A.ic(snd?'on':'offs')}</button>`;
  $('tSnd').onclick=()=>{snd=snd?0:1;st.set('snd',snd);$('tSnd').innerHTML=A.ic(snd?'on':'offs');fx.tap()};if(inGame)$('tDeck').onclick=deckView}
function screen(h,go){B=null;app.innerHTML=`<div class="scr"><div class="in">${h}</div></div>`;for(const k in go||{}){const b=$(k);if(b)b.onclick=()=>{fx.tap();go[k]()}}}
function over(h,go){const o=$('ov');o.innerHTML=`<div class="in">${h}</div>`;o.hidden=false;o.scrollTop=0;for(const k in go||{}){const b=$(k);if(b)b.onclick=()=>{fx.tap();go[k]()}}}
const shut=()=>{$('ov').hidden=true;$('ov').innerHTML='';RK.on=0};
const save=()=>st.set('run',S);

/* 카드 그리기 */
function fxText(o,big){const L=[],u=o.lv?' class="up"':'';
  if(o.d)L.push(`<span${u}>위험도 <b>−${o.d}${o.h?'×'+o.h:''}</b></span>`);if(o.b)L.push(`<span${u}>방어 <b class="d">+${o.b}</b></span>`);
  if(o.w)L.push(`카드 +${o.w}`);if(o.heal)L.push(`집중력 +${o.heal}`);if(o.en)L.push(`힘 +${o.en}`);if(o.nen)L.push(`다음 차례 힘 +${o.nen}`);
  if(o.weak)L.push(big?`약하게 ${o.weak} (공격이 줄어요)`:`약하게 ${o.weak}`);if(o.vuln)L.push(big?`빈틈 ${o.vuln} (위험도가 더 줄어요)`:`빈틈 ${o.vuln}`);
  if(o.slow)L.push(`속도 −${o.slow}`);if(o.cool)L.push(`화상 −${o.cool}`);if(o.thaw)L.push(`얼음 −${o.thaw}`);if(o.clean)L.push(`달콤한 말 −${o.clean}`);
  if(o.pw)L.push(PW[o.pw]);if(o.x&&big&&!o.pw)L.push('한 전투에 한 번');if(o.bad)L.push(big?'손에 남으면 집중력 −3':'남으면 −3');return L.join('<br>')}
const inCombo=id=>COMBOS.filter(q=>q.q.includes(id));
function cardH(c,o,cls='',big,at=''){const d=CARDS[c.id];return`<button type="button" class="card s${d.s} ${d.bad?'bad':''} ${c.u?'u':''} ${cls}" ${at}><span class="hd"><span class="co" aria-label="힘 ${o.c}">${o.c}</span><span class="sp">${d.bad?'방해':SN[d.s]}</span></span><span class="nm">${c.u?d.n.replace(/(\S+)$/,'<span class="nb">$1+</span>'):d.n}</span><span class="fx">${fxText(o,big)}</span>${big?`<span class="tp">${d.t}</span>${inCombo(c.id).map(q=>`<span class="cb">연계: ${q.n}</span>`).join('')}`:''}</button>`}

/* 첫 화면 */
function title(){S=null;B=null;shut();bg(0);tools(false);const r=st.get('run',null),ok=r&&r.v===1&&r.zone<=4;
  screen(`<p class="sub">5~6학년 겨울 안전 카드 전략 게임</p><h1>겨울 도시 수호대</h1><div class="party">${A.foe('drake')}${A.foe('golem')}${A.foe('boar')}</div><p>위험이 괴수가 되어 도시를 덮쳤어요. <br>안전 행동 카드를 모아 도시를 되찾아요!</p><div class="two"><div class="row">${ok?`<button class="btn" id="cont">이어하기 (${r.zone}구역)</button>`:''}<button class="btn ${ok?'alt':''}" id="go">도시 지키러 가기</button></div><div class="row"><button class="btn alt" id="dx">연계 도감</button><button class="btn alt" id="rk">우리 반 순위</button></div></div>`,
   {cont(){S=r;map()},go(){if(ok)over(`<h2>새로 시작할까요?</h2><p>이 태블릿에 남은 ${r.zone}구역 기록이 사라져요.</p><div class="row"><button class="btn" id="n1">아니요</button><button class="btn alt" id="y1">네, 새로 할래요</button></div>`,{n1:shut,y1:fresh});else fresh()},dx:dex,rk:()=>rank()});app.querySelector('.scr').classList.add('ttl')}
function fresh(){shut();S=E.newRun();save();intro()}
function intro(){const z=ZONES[S.zone];bg(S.zone);tools(false);const boss=Object.keys(FOES).find(k=>FOES[k].z===S.zone&&FOES[k].boss),L=Object.keys(FOES).filter(k=>FOES[k].z===S.zone&&k!==boss);
  screen(`<p class="sub">${S.zone}구역</p><h1>${z.n}</h1><div class="party">${A.foe(L[0])}${A.foe(boss)}${A.foe(L[1])}</div><div class="pan"><p>${z.say}</p></div><div class="pan"><h3>이 구역의 방해: ${z.hin}</h3><p>${z.how}</p></div><div class="foot"><button class="btn" id="g">들어가기</button></div>`,{g:map})}

/* 지도 */
const NN={fight:'전투',elite:'강한 상대',event:'사건',supply:'장비',rest:'쉼터',boss:'우두머리'};
function map(){bg(S.zone);tools(true);save();const M=S.map,n=M.length,op=E.open(S).map(a=>a.join()),y=r=>92-r*(84/(n-1)),x=p=>6+p*88;let ln='',nd='';
  M.forEach((row,r)=>row.forEach((a,i)=>{const at=r+','+i,done=S.path.includes(at),go=op.includes(at);a.to.forEach(j=>{const b=M[r+1][j],on=done&&S.path.includes((r+1)+','+j),nx=S.at&&S.at.join()===at;ln+=`<line x1="${x(a.p)}%" y1="${y(r)}%" x2="${x(b.p)}%" y2="${y(r+1)}%" stroke="${on?'#7fe9b5':nx?'#ffd35c':'#8aa0dd'}" stroke-width="${on||nx?5:3}" stroke-dasharray="${on||nx?'none':'4 9'}" stroke-linecap="round"/>`});
    nd+=`<button type="button" class="nd ${a.t} ${done?'done':''} ${go?'go':''}" style="left:${x(a.p)}%;top:${y(r)}%" data-at="${at}" ${go?'':'disabled'} aria-label="${NN[a.t]}${go?', 갈 수 있어요':''}">${A.ic(a.t)}<small>${NN[a.t]}</small></button>`}));
  screen(`<h2>${S.zone}구역 ${ZONES[S.zone].n}</h2><div class="info"><span>집중력 ${S.hp}/${S.max}</span><span>카드 ${S.deck.length}장</span><span>점수 ${E.score(S)}</span></div><p>${op.length>1?'노란 동그라미 중 하나를 눌러요.':'노란 동그라미를 눌러요.'}</p><div class="map"><svg class="ln" aria-hidden="true">${ln}</svg>${nd}</div>${S.gear.length?`<div class="info">${S.gear.map(g=>`<span>${GEAR[g].n}</span>`).join('')}</div>`:''}`);
  app.querySelectorAll('.nd.go').forEach(b=>b.onclick=()=>{fx.tap();enter(b.dataset.at.split(',').map(Number))});const sc=app.querySelector('.scr'),g=app.querySelector('.nd.go');if(g&&sc.scrollHeight>sc.clientHeight)g.scrollIntoView({block:'center'})}
function enter(at){const n=S.map[at[0]][at[1]],done=()=>{S.at=at;S.path.push(at.join());map()};
  if(n.foe)battle(n,done);else if(n.t==='supply')gearPick(done);else if(n.t==='rest')rest(done);else event(n.ev,done)}

/* 전투 */
let after=null,node=null;
function battle(n,done){node=n;after=done;B=E.start(S,n.foe,n.t);busy=false;sel=-1;said='';
  if(S.tut){const all=[...B.hand,...B.draw],want=['stop','adult','look','act','act'],h=want.map(w=>all.splice(all.findIndex(c=>c.id===w),1)[0]);B.hand=h;B.draw=all;B.sn=0;E.situ(S,B)}
  tools(true);const F=FOES[n.foe];
  app.innerHTML=`<div class="bt"><div class="top"><b><span class="sub">${S.zone}구역</span><br>${B.e.n}</b></div><div class="foe${F.adult?' ad':''}" id="foe"><div class="int" id="int"></div><div class="pic">${A.foe(n.foe)}</div><div class="fn">${B.e.n}</div><div class="bar"><i id="eb"></i><em id="et"></em></div><div class="st" id="es"></div>${F.say?'<div class="say" id="say"></div>':''}</div><div class="mid"><div class="en" id="en"></div><div class="mine"><div class="bar me"><i id="mb"></i><em id="mt"></em></div><div class="ch" id="ch"></div></div><button class="btn" id="end">차례<br>마치기</button><div class="st" id="ms" style="grid-column:1/-1"></div><div class="msg" id="msg" role="status"></div></div><div class="sit" id="sit"></div><div class="hand" id="hand"></div></div>`;
  $('end').onclick=()=>endTurn();draw(true)}
function intents(){const t=E.intent(B),p=t.p,ad=FOES[B.e.id].adult,w=ad?'꾀기':'공격',o=[];
  if(t.X)o.push(`<span class="a">${A.ic('burst')}큰 ${w} ${t.X}</span>`);if(t.A)o.push(`<span class="a">${A.ic(ad?'talk':'burst')}${w} ${t.A}</span>`);if(t.M)o.push(`<span class="a">${A.ic(ad?'talk':'burst')}${w} ${t.M[0]}×${t.M[1]}</span>`);
  if(p.C)o.push(`<span class="c">${A.ic('warn')}큰 ${w} 준비!</span>`);const g=E.has(S,'gloves')?1:0;
  if(p.B)o.push(`<span>${A.ic('shield')}방어 ${p.B}</span>`);if(p.F>g)o.push(`<span>${A.ic('snow')}얼림 ${p.F-g}</span>`);if(p.S>g)o.push(`<span>${A.ic('speed')}속도 +${p.S-g}</span>`);if(p.H>g)o.push(`<span>${A.ic('fire')}화상 ${p.H-g}</span>`);if(p.J>g)o.push(`<span>${A.ic('talk')}달콤한 말 ${p.J-g}</span>`);
  return o.join('')||'<span>쉬는 중</span>'}
function hint(){const t=E.intent(B),nx=B.chain+1,playable=B.hand.some(c=>E.can(S,B,c)&&c.id!=='junk');
  if(sel>=0&&B.hand[sel])return[CARDS[B.hand[sel].id].t,0];
  if(S.tut)return[B.full?'상대가 할 일은 화면 위쪽에 나와요. [차례 마치기]를 눌러요.':['얼음판 앞에서 할 준비는? 맞는 카드를 두 번 눌러요.','노란 확인 카드가 빛나요. 순서를 이으면 1.5배!','빨간 행동 카드로 연계를 완성해요. 2배!'][B.chain],1];
  if(!playable)return['낼 카드가 없어요. [차례 마치기]를 눌러요.',1];
  if(!B.ok&&st.get('sitn',0)<5)return[B.wrong?'이번 차례에는 카드 힘이 절반이에요.':`맞는 ${SN[nx]} 카드를 고르면 2배!`,1];
  if(t.X)return[B.broke?'연계 완성! 큰 공격이 절반이 됐어요.':B.wrong&&!B.ok?'방어 카드로 큰 공격을 막아요.':'연계를 완성하면 큰 공격이 절반이 돼요!',1];
  if(B.hand.some(c=>c.ice))return['얼어붙은 카드는 준비 카드를 내면 녹아요.',0];
  if(B.ok&&B.turn<3&&nx>1&&B.hand.some(c=>CARDS[c.id].s===nx&&E.can(S,B,c)))return[`다음은 ${SN[nx]} 카드예요.`,0];return['',0]}
function draw(fresh){if(!B)return;const e=B.e;$('int').innerHTML=intents();$('eb').style.width=e.hp/e.max*100+'%';$('et').textContent=`위험도 ${e.hp}/${e.max}`;
  $('es').innerHTML=(e.b?`<span>방어 ${e.b}</span>`:'')+(e.str?`<span class="r">${S.zone===2?'속도':'세기'} +${e.str}</span>`:'')+(e.weak?`<span class="g">약하게 ${e.weak}</span>`:'')+(e.vuln?`<span class="g">빈틈 ${e.vuln}</span>`:'');
  $('mb').style.width=S.hp/S.max*100+'%';$('mt').textContent=`집중력 ${S.hp}/${S.max}`+(B.b?`  방어 ${B.b}`:'');
  $('en').innerHTML=`${B.en}<small>힘</small>`;$('en').classList.toggle('no',!B.en);
  $('ch').innerHTML=[1,2,3].map(s=>`<i class="s${s} ${B.chain>=s?'on':!(B.wrong&&!B.ok)&&B.chain+1===s?'nx':''}">${SN[s]}</i>`).join('');
  $('ms').innerHTML=(B.burn?`<span class="r">화상 ${B.burn}</span>`:'')+Object.keys(B.pw).map(k=>`<span class="g">${CARDS[k].n}</span>`).join('');
  const h=$('hand');h.className='hand'+(B.hand.length>6?' n4':'')+(fresh?'':' still');h.innerHTML=B.hand.map((c,i)=>{const o=E.calc(S,B,c),can=E.can(S,B,c);return cardH(c,o,(c.ice?'ice ':'')+(can?'':'no ')+(can&&o.s&&o.s===B.chain+1&&(B.ok?o.s>1:S.tut&&!B.wrong&&B.sit.a.includes(c.id))?'glow ':'')+(i===sel?'sel':''),0,`data-i="${i}" style="animation-delay:${i*50}ms"`)}).join('');
  h.querySelectorAll('.card').forEach(b=>grab(b,+b.dataset.i));
  sitDraw();const m=hint();$('msg').textContent=m[0];$('msg').className='msg'+(m[1]?' t':'');$('end').classList.toggle('must',!busy&&!B.hand.some(c=>E.can(S,B,c)&&c.id!=='junk'));
  if($('say')){const L=FOES[e.id].say;$('say').textContent=L[e.i%L.length]}}
/* 위험 상황 줄: 아직, 맞힘, 놓침 */
function sitDraw(q=B.sit,how=!q?'none':B.ok?'ok':B.wrong?'bad':''){const b=$('sit'),n=B.chain+1;b.className='sit '+how;
  b.innerHTML=!q?`<span>${B.hand.some(c=>CARDS[c.id].s===n&&E.can(S,B,c))?`이번에는 ${SN[n]} 카드면 다 좋아요.`:'지금은 이을 카드가 없어요.'}</span>`:`<b class="s${q.s}">${how==='bad'?'맞는 카드: '+CARDS[q.id].n:how==='ok'?'✓ 딱 맞았어요':SN[q.s]+' 상황'}</b><span>${q.t}</span>`}
async function missed(id,q){sitDraw(q,'bad');anim($('sit'),'shake',360);fx.big();banner('이럴 땐 ‘'+CARDS[id].n+'’',CARDS[id].t);await wait(1500)}
/* 한 번 누르면 들고, 한 번 더 누르거나 위로 밀면 낸다 */
function grab(b,i){let y0=null,mv=0;b.onpointerdown=v=>{if(busy)return;y0=v.clientY;mv=0;try{b.setPointerCapture(v.pointerId)}catch(e){}};
  b.onpointermove=v=>{if(y0==null)return;mv=v.clientY-y0;if(mv<-8)b.style.transform=`translateY(${mv}px) scale(1.05)`};
  b.onpointercancel=()=>{y0=null;b.style.transform=''};
  b.onpointerup=()=>{if(y0==null)return;y0=null;b.style.transform='';b.dataset.p=1;mv<-55?use(i):press(i)};
  b.onclick=()=>{if(b.dataset.p){delete b.dataset.p;return}press(i)}}
function press(i){if(busy||!B)return;if(sel===i)use(i);else{sel=i;fx.tap();draw()}}
function pos(el,dy=.5){const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height*dy]}
function num(t,p,c=''){const n=D.createElement('div');n.className='num '+c;n.textContent=t;n.style.left=p[0]+(Math.random()*30-15)+'px';n.style.top=p[1]+'px';$('fly').append(n);setTimeout(()=>n.remove(),950)}
function banner(a,b){const n=D.createElement('div');n.className='ban';n.innerHTML=`<span>${a}<small>${b}</small></span>`;$('fly').append(n);setTimeout(()=>n.remove(),1300)}
function anim(el,c,ms){el.classList.remove(c);void el.offsetWidth;el.classList.add(c);setTimeout(()=>el.classList.remove(c),ms)}
async function use(i){if(busy||!B)return;const c=B.hand[i];if(!c)return;
  if(!E.can(S,B,c)){sel=-1;draw();$('msg').textContent=c.ice?'얼어서 낼 수 없어요. 준비 카드를 먼저 내요.':'힘이 모자라요.';$('msg').className='msg t';return}
  busy=true;const el=$('hand').children[i];el.classList.remove('sel');el.classList.add('out');fx.card();const seen0={...S.used},sit0=B.sit,r=E.play(S,B,i);sel=-1;await wait(170);if(!B)return;
  const foe=$('foe'),me=$('mt').parentNode;
  for(const v of r.ev){if(v.k==='fit'){st.set('sitn',st.get('sitn',0)+1);sitDraw(sit0,'ok');anim($('sit'),'pop',400);num('딱 맞아요! 2배',pos(foe,.25),'g');fx.full();await wait(420);if(!B)return}
    if(v.k==='miss'){st.set('sitn',st.get('sitn',0)+1);await missed(v.id,sit0);if(!B)return}
    if(v.k==='d'){num(v.n?'−'+v.n:'막힘',pos(foe,.4),v.lv===3?'big':'');anim(foe,'hurt',330);fx.hit();await wait(v.lv===3?200:150)}
    if(v.k==='b'){num('방어 +'+v.n,pos(me),'b');fx.block()}if(v.k==='h')num('+'+v.n,pos(me),'g');
    if(v.k==='full'){fx.full();const nm=v.nm;if(nm){if(!seen0[nm.id]){const dx=st.get('dex',{});if(!dx[nm.id]){dx[nm.id]=1;st.set('dex',dx)}}banner(nm.n+'!',nm.q.map(q=>CARDS[q].n).join(' → '))}else banner('안전 연계!',ZONES[S.zone].fix);draw();await wait(nm?950:650)}
    if(!B)return}
  if(B.win)return win();if(S.tut&&B.full)S.tut=2;busy=false;draw(r.o.w?true:false)}
async function endTurn(){if(busy||!B)return;busy=true;sel=-1;if(S.tut===2)S.tut=0;const big=E.intent(B).X;$('end').disabled=true;$('hand').innerHTML='';fx.tap();const hp=S.hp,sit0=B.sit,ev=E.end(S,B),foe=$('foe'),me=$('mt').parentNode;let shown=hp;
  const bar=()=>{$('mb').style.width=Math.max(0,shown)/S.max*100+'%';$('mt').textContent='집중력 '+Math.max(0,shown)+'/'+S.max};
  await wait(220);for(const v of ev){if(!B)return;
    if(v.k==='miss')await missed(v.id,sit0);
    else if(v.k==='hit'){anim(foe,'atk',430);await wait(170);shown-=v.n;bar();num(v.n?'−'+v.n:'막았다!',pos(me),v.n?'':'b');v.n?(v.big?fx.big():fx.hit()):fx.block();if(v.n>7)anim(app,'shake',360);await wait(260)}
    else if(v.k==='burn'||v.k==='junk'){shown-=v.n;bar();num((v.k==='burn'?'화상 −':'달콤한 말 −')+v.n,pos(me));fx.hit();await wait(420)}
    else{num({eb:'방어 '+v.n,F:'카드를 얼려요!',S:'빨라져요!',H:'뜨거워져요!',J:'달콤한 말!',C:'큰 공격 준비!'}[v.k],pos(foe,.35),'b');await wait(380)}}
  if(!B)return;if(B.over)return lost();if(B.phoned){B.phoned=0;banner('비상 전화!','집중력 15로 다시 일어나요');await wait(900)}if(!B)return;$('end').disabled=false;busy=false;draw(true)}
async function win(){draw();$('foe').classList.add('gone');fx.win();await wait(850);const b=B,p=E.won(S,b),bs=node.t==='boss',ad=FOES[node.foe].adult;S.tut=0;
  if(bs){S.at=null;zoneClear(b,p);return}
  const go=after,el=node.t==='elite';pickCard(`${ad?'안전한 곳에 닿았어요!':'위험을 막았어요!'}`,`${b.sn?`상황 맞힘 ${b.sok}/${b.sn}, `:''}점수 +${p+b.bonus}`,()=>el?gearPick(go):go())}
function lost(){fx.lose();const z=S.zone;E.retry(S);save();screen(`<h2>집중력이 다 떨어졌어요</h2><div class="party">${A.foe(node.foe)}</div><div class="pan"><p>구역 처음으로 돌아가요. 카드는 이 구역에 들어올 때로 돌아가고 길은 새로 바뀌어요.</p><p>다시 도전해서 최대 집중력이 4 늘었어요.</p></div><div class="pan"><h3>작전 도움말</h3><p>${S.retry%2?'상황을 천천히 읽고 그 단계 카드에서 맞는 것을 골라요. 맞으면 2배, 틀리면 절반이에요.':'모든 카드를 가질 필요는 없어요. 이름난 연계 하나를 정해 세 장을 모아 보세요.'}</p></div><div class="row"><button class="btn" id="g">다시 도전하기</button><button class="btn alt" id="t">첫 화면으로</button></div>`,{g:map,t:title})}

/* 보상과 사건 */
const tag=c=>{const have=S.deck.map(x=>x.id);const q=inCombo(c.id).map(q=>[q,q.q.filter(x=>have.includes(x)&&x!==c.id).length]).sort((a,b)=>b[1]-a[1])[0];return q?`<p class="sub">「${q[0].n}」 ${q[1]+1}/3</p>`:'<p class="sub">언제든 낼 수 있어요</p>'};
function pickCard(h,s,done,tool){const L=E.offer(S,3,tool);screen(`<h2>${h}</h2><p class="sub">${s}</p><p>덱에 넣을 카드를 한 장 골라요.</p><div class="big">${L.map((c,i)=>`<div style="display:grid;gap:6px;justify-items:center">${cardH(c,E.base(c),'',1,`data-i="${i}"`)}${tag(c)}</div>`).join('')}</div><button class="btn alt" id="sk">넣지 않고 집중력 +3</button>`,{sk(){S.hp=Math.min(S.max,S.hp+3);done()}});
  app.querySelectorAll('.card').forEach(b=>b.onclick=()=>{fx.card();S.deck.push(L[b.dataset.i]);done()})}
function gearPick(done){const L=E.gears(S);if(!L.length){S.hp=S.max;return done()}screen(`<h2>장비를 골라요</h2><p class="sub">장비는 마지막 구역까지 도와줘요.</p>${L.map((g,i)=>`<button class="opt" data-i="${i}">${GEAR[g].n}<small>${GEAR[g].t}</small></button>`).join('')}`);
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{fx.block();E.addGear(S,L[b.dataset.i]);done()})}
function pickDeck(h,ok,fn){const L=S.deck.filter(ok);if(!L.length)return fn(null);screen(`<h2>${h}</h2><div class="big">${L.map((c,i)=>cardH(c,E.base(c),'',1,`data-i="${i}"`)).join('')}</div>`);app.querySelectorAll('.card').forEach(b=>b.onclick=()=>{fx.card();fn(L[b.dataset.i])})}
const upg=(n,done)=>n?pickDeck(`강화할 카드를 골라요${n>1?` (${n}장)`:''}`,c=>!c.u,c=>{if(c)c.u=1;c?upg(n-1,done):done()}):done();
const rem=done=>pickDeck('뺄 카드를 골라요',c=>S.deck.length>5,c=>{if(c)S.deck.splice(S.deck.indexOf(c),1);done()});
function rest(done){const h=Math.round(S.max*.35);screen(`<h2>쉼터</h2><p>집중력 ${S.hp}/${S.max}</p><p>우두머리를 만나기 전, 하나만 할 수 있어요.</p><button class="opt" id="a">푹 쉬기<small>집중력 +${h}</small></button><button class="opt" id="b">카드 연습하기<small>카드 1장 강화</small></button><button class="opt" id="c">덱 정리하기<small>카드 1장 빼기</small></button>`,{a(){S.hp=Math.min(S.max,S.hp+h);done()},b:()=>upg(1,done),c:()=>rem(done)})}
function event(id,done){const v=EVENTS.find(x=>x.id===id);screen(`<h2>${v.n}</h2><div class="pan"><p>${v.t}</p></div><p class="sub">집중력 ${S.hp}/${S.max}</p>${v.o.map((o,i)=>`<button class="opt" id="o${i}" ${o.f.hp<0&&S.hp+o.f.hp<=0?'disabled':''}>${o.n}<small>${o.e}</small></button>`).join('')}`,Object.fromEntries(v.o.map((o,i)=>['o'+i,()=>{const f=o.f;if(f.max){S.max+=f.max}if(f.hp)S.hp=Math.min(S.max,S.hp+f.hp);if(f.next)S.next=1;
  const steps=[];if(f.rm)steps.push(rem);if(f.up)steps.push(d=>upg(f.up,d));if(f.card)steps.push(d=>pickCard('새 카드','연계에 맞는 카드를 골라요.',d));if(f.tool)steps.push(d=>pickCard('도구함','도구 카드는 연계를 끊지 않아요.',d,1));if(f.gear)steps.push(gearPick);const run=()=>steps.length?steps.shift()(run):done();run()}])))}
function zoneClear(b,p){const z=S.zone,last=z===4;E.next(S);last?st.del('run'):save();B=null;bg(z);tools(false);
  screen(`<p class="sub">${z}구역</p><h1>${ZONES[z].n}<br>되찾았어요!</h1><div class="info"><span>상황 맞힘 ${b.sok}/${b.sn}</span><span>점수 +${p+b.bonus}</span></div><div class="pan"><h3>이 구역의 연계</h3><div class="cmb" style="margin-top:8px">${COMBOS.filter(q=>q.z===z).map(comboH).join('')}</div></div>${last?'':'<p>집중력을 모두 되찾고, 최대 집중력이 5 늘었어요.</p>'}<div class="foot"><button class="btn" id="g">${last?'결과 보기':'다음 구역으로'}</button></div>`,{g:last?final:intro})}
function comboH(q){const have=S?S.deck.map(c=>c.id):null,ok=st.get('dex',{})[q.id];return`<div class="${ok?'ok':''}"><h3>${q.n}${ok?' ✓':''}</h3><div class="q">${q.q.map(x=>`<span class="s${CARDS[x].s} ${have&&!have.includes(x)?'x':''}">${CARDS[x].n}</span>`).join('')}</div></div>`}
function final(){bg(0);tools(false);const sc=E.score(S),best=Math.max(sc,st.get('best',0)),u=Object.keys(S.used).length;st.set('best',best);const S0=S;
  screen(`<h1>겨울 도시를 지켰어요!</h1><div class="pan"><p>최종 점수</p><p class="scn">${sc}</p><p class="sub">이 태블릿 최고 ${best}</p></div><div class="info"><span>상황 맞힘 ${(S.sit||[0])[0]}/${(S.sit||[0,0])[1]}</span><span>성공한 연계 ${u}/9</span><span>다시 도전 ${S.retry}번</span></div><div class="pan" id="up"></div><div class="pan"><p>게임에서 지킨 순서를 우리 집과 길에서도 지켜요.</p></div><div class="row"><button class="btn alt" id="dx">연계 도감</button><button class="btn" id="t">첫 화면으로</button></div>`,{dx:dex,t:title});upload($('up'),sc)}
function deckView(){if(busy&&B)return;const L=S.deck.slice().sort((a,b)=>(CARDS[a.id].s||9)-(CARDS[b.id].s||9)||a.id.localeCompare(b.id));
  over(`<h2>내 카드 ${L.length}장</h2><button class="btn stick" id="cl">닫기</button><p>준비, 확인, 행동 순서로 내요. 상황이 나오면 그 단계 카드에서 맞는 것을 골라요. 맞으면 2배예요.</p><div class="cmb">${COMBOS.filter(q=>q.z<=S.zone).map(comboH).join('')}</div>${S.gear.length?`<ul class="lst">${S.gear.map(g=>`<li><span class="w">${GEAR[g].n}: ${GEAR[g].t}</span></li>`).join('')}</ul>`:''}<div class="big">${L.map(c=>cardH(c,E.base(c),'',1,'tabindex="-1"')).join('')}</div>`,{cl:shut})}
function dex(){over(`<h2>연계 도감</h2><p>세 장을 순서대로 내면 완성돼요. 성공한 연계는 노란 테두리가 생겨요.</p><button class="btn stick" id="cl">닫기</button><div class="cmb">${COMBOS.map(comboH).join('')}</div>`,{cl:shut})}

/* ---------- 반 순위표: rooms/frost-city/반코드/rec/n번호 = {n 별명, s 점수, t 때}. 선생님 비밀번호는 바꾼 값만 cfg/pinh 에 둔다 ---------- */
const CL=window.__baeumClass||'4303',NOCL=CL==='0000'||window.__baeumClassName==='혼자 하기',DB='https://class-games-f8f6f-default-rtdb.asia-southeast1.firebasedatabase.app/rooms/frost-city/'+CL,RK={on:0,adm:0};
function api(p,m,b){const a=new AbortController(),t=setTimeout(()=>a.abort(),8000);return fetch(DB+p+'.json',{method:m||'GET',body:b===undefined?undefined:JSON.stringify(b),cache:'no-store',signal:a.signal}).then(r=>{if(!r.ok){const e=new Error('server');e.s=r.status;throw e}return r.json()}).finally(()=>clearTimeout(t))}
const why=e=>e&&(e.s===401||e.s===403)?'서버가 허락하지 않았어요. 선생님께 알려 주세요.':'서버에 연결하지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.';
function upload(box,sc){if(NOCL){box.innerHTML='<p>첫 화면에서 반을 고르면 우리 반 순위표에 올릴 수 있어요.</p>';return}const me=st.get('me',{});
  box.innerHTML=`<h3>우리 반 순위표에 올리기</h3><p class="sub" style="margin:4px 0 10px">진짜 이름 대신 별명을 써요. 나쁜 말은 쓰지 않아요.</p><form><select aria-label="내 번호"><option value="">번호</option>${Array.from({length:40},(_,i)=>`<option${me.no===i+1?' selected':''}>${i+1}</option>`).join('')}</select><input maxlength="8" placeholder="별명 (8글자까지)" aria-label="별명" autocomplete="off" value="${esc(me.n||'')}"><button class="btn">올리기</button></form><p role="status" style="margin-top:8px"></p>`;
  const f=box.querySelector('form'),[no,nk]=[f.children[0],f.children[1]],b=f.children[2],m=box.lastElementChild;
  f.onsubmit=async v=>{v.preventDefault();const k=+no.value,n=nk.value.trim().slice(0,8);if(!k){m.textContent='번호를 골라 주세요.';return}if(!n){m.textContent='별명을 써 주세요.';return}nk.blur();st.set('me',{no:k,n});b.disabled=true;m.textContent='올리는 중…';
    try{const old=await api('/rec/n'+k),keep=old&&old.s>=sc;if(!keep)await api('/rec/n'+k,'PUT',{n,s:sc,t:Date.now()});if(!box.isConnected)return;box.innerHTML=`<h3>${keep?`${k}번의 더 높은 기록 ${Math.floor(+old.s)}점을 그대로 두었어요`:'순위표에 올렸어요!'}</h3><button class="btn alt" style="margin-top:10px">우리 반 순위 보기</button>`;box.querySelector('button').onclick=()=>rank()}
    catch(e){b.disabled=false;m.textContent=why(e)}}}
async function rank(){if(NOCL)return over('<h2>우리 반 순위</h2><p>첫 화면에서 반을 고르면 순위표를 볼 수 있어요.</p><button class="btn" id="cl">닫기</button>',{cl:shut});
  over(`<h2>우리 반 순위</h2><ul class="lst" id="rl"></ul><p id="rm" role="status">불러오는 중…</p><div class="row"><button class="btn" id="cl">닫기</button><button class="btn alt" id="tc">${RK.adm?'선생님 화면 끝내기':'선생님'}</button></div>`,{cl(){RK.adm=0;shut()},tc(){if(RK.adm){RK.adm=0;rank()}else teacher()}});const me=st.get('me',{}).no,my=++RK.on;
  try{const d=await api('/rec')||{};if(!$('rl')||my!==RK.on)return;const L=Object.entries(d).map(([k,v])=>({no:+k.slice(1),n:String(v&&v.n||'').slice(0,8),s:Math.floor(+(v&&v.s)||0),t:+(v&&v.t)||0})).filter(r=>r.no>0).sort((a,b)=>b.s-a.s||a.t-b.t);
    $('rm').textContent=L.length?(RK.adm?'지울 기록의 [지우기]를 두 번 눌러요.':''):'아직 기록이 없어요. 첫 번째 주인공이 되어 보세요!';
    L.forEach((r,i)=>{if(!RK.adm&&i>=10&&r.no!==me)return;const li=D.createElement('li');if(r.no===me)li.className='me';li.innerHTML=`<span>${i+1}위</span><span class="w">${r.no}번 ${esc(r.n)}</span><span>${r.s}</span>`;
      if(RK.adm){const b=D.createElement('button');b.textContent='지우기';let on=0;b.onclick=async()=>{if(!on){on=1;b.textContent='정말요?';setTimeout(()=>{on=0;b.textContent='지우기'},4000);return}b.disabled=true;try{await api('/rec/n'+r.no,'DELETE');rank()}catch(e){$('rm').textContent=why(e);b.disabled=false}};li.append(b)}$('rl').append(li)})}
  catch(e){if($('rm')&&my===RK.on)$('rm').textContent=why(e)}}
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function hash(pw,salt){const T=new TextEncoder(),k=await crypto.subtle.importKey('raw',T.encode(pw),'PBKDF2',false,['deriveBits']);return salt+':'+hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:T.encode(salt),iterations:150000},k,256))}
async function teacher(){RK.on++;let h;try{h=await api('/cfg/pinh')}catch(e){if($('rm'))$('rm').textContent=why(e);return}
  over(`<h2>선생님 확인</h2><p>${h?'선생님 비밀번호를 넣어 주세요.':'우리 반 순위표의 비밀번호를 처음 정해요. 숫자 4~8자리로 정하고 따로 적어 두세요.'}</p><form id="pf"><input id="pw" type="password" inputmode="numeric" maxlength="8" aria-label="비밀번호" autocomplete="off"><button class="btn">${h?'들어가기':'정하기'}</button></form><p id="pm" role="status"></p><button class="btn alt" id="bk">뒤로</button>`,{bk:rank});
  $('pf').onsubmit=async v=>{v.preventDefault();const p=$('pw').value.trim();if(!/^\d{4,8}$/.test(p)){$('pm').textContent='숫자 4~8자리로 써 주세요.';return}$('pm').textContent='확인하는 중…';
    try{if(h){if(await hash(p,String(h).split(':')[0])!==h){$('pm').textContent='비밀번호가 달라요.';return}}else{if(await api('/cfg/pinh')){$('pm').textContent='다른 기기에서 먼저 정했어요. 뒤로 가서 다시 눌러 주세요.';return}await api('/cfg/pinh','PUT',await hash(p,hex(crypto.getRandomValues(new Uint8Array(8)))))}RK.adm=1;rank()}catch(e){$('pm').textContent=why(e)}}}
addEventListener('keydown',v=>{if(!$('ov').hidden){if(v.key==='Escape')shut();return}if(!B||busy)return;if(/^[1-8]$/.test(v.key))press(+v.key-1);if(v.key==='Enter'&&D.activeElement===D.body)endTurn()});
window.__fc={get S(){return S},get B(){return B},get busy(){return busy},use,map,set(s){S=s},intro,final};
title();
})();
