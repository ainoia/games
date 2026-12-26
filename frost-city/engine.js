/* 겨울 도시 수호대: 규칙. 화면 없이도 돌아가서 test/sim.js로 난이도를 잴 수 있다 */
(function(W){
const {CARDS,COMBOS,GEAR,ZONES,FOES,EVENTS,SITS}=W.FC;
const R=Math.random,ri=n=>Math.floor(R()*n),pick=a=>a[ri(a.length)];
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
let uid=1;const mk=(id,u)=>({id,u:u?1:0,k:uid++});
const has=(S,g)=>S.gear.includes(g);
function newRun(){const S={v:1,max:50,hp:50,zone:1,gear:[],deck:['stop','stop','adult','adult','look','look','sign','act','act','detour'].map(x=>mk(x)),fights:0,turns:0,pts:0,used:{},retry:0,phone:1,next:0,tut:1};enter(S);return S}
function enter(S){S.hp=S.max;S.phone=1;S.next=0;S.map=genMap(S.zone);S.at=null;S.path=[];S.snap=JSON.stringify({max:S.max,gear:S.gear,deck:S.deck,pts:S.pts,turns:S.turns,fights:S.fights})}
function retry(S){Object.assign(S,JSON.parse(S.snap));S.retry++;S.max+=4; /* 다시 도전할 때마다 조금씩 든든해진다 */uid=Math.max(uid,...S.deck.map(c=>c.k+1));enter(S)}
/* 지도: 줄마다 갈림길. 위로 갈수록 우두머리에 가까워진다 */
function genMap(z){const T=[['fight','fight'],shuf(['fight','event','fight']),shuf(['supply','fight','event']),shuf(['elite','event','fight']),shuf(['rest','rest']),['boss']];
  const foes=Object.keys(FOES).filter(k=>FOES[k].z===z&&!FOES[k].boss),boss=Object.keys(FOES).find(k=>FOES[k].z===z&&FOES[k].boss);let bag=[];
  const rows=T.map(r=>r.map((t,i)=>{const n={t,p:(i+.5)/r.length,to:[]};if(t==='fight'||t==='elite'){if(!bag.length)bag=shuf(foes.slice());n.foe=bag.pop()}if(t==='boss')n.foe=boss;if(t==='event')n.ev=pick(EVENTS).id;return n}));
  for(let r=0;r<rows.length-1;r++){const A=rows[r],B=rows[r+1];A.forEach(a=>{B.forEach((b,j)=>{if(Math.abs(a.p-b.p)<=.34||B.length===1)a.to.push(j)})});B.forEach((b,j)=>{if(!A.some(a=>a.to.includes(j))){let m=0;A.forEach((a,i)=>{if(Math.abs(a.p-b.p)<Math.abs(A[m].p-b.p))m=i});A[m].to.push(j)}})}
  return rows}
const open=S=>S.at?S.map[S.at[0]][S.at[1]].to.map(j=>[S.at[0]+1,j]):S.map[0].map((_,j)=>[0,j]);

/* 카드의 지금 숫자. 강화하면 주된 효과가 커진다 */
function base(c){const o={...CARDS[c.id]};if(c.u){const k=o.c>1?5:o.c?3:2;if(o.d)o.d+=o.h?2:k;if(o.b)o.b+=o.d?2:k;if(!o.d&&!o.b){if(o.heal)o.heal+=4;else if(o.pw)o.c=0;else if(o.w)o.w++}}return o}
function start(S,foe,kind){const F=FOES[foe],el=kind==='elite',e={id:foe,n:(el?(F.adult?'끈질긴 ':'강한 '):'')+F.n,hp:Math.round(F.hp*(el?1.35:1)*ZONES[F.z].hx),b:0,str:el?2:0,weak:0,vuln:S.next?3:0,i:0};e.max=e.hp;S.next=0;
  const B={e,kind,z:F.z,hand:[],draw:shuf(S.deck.map(c=>({...c}))),disc:[],gone:[],b:has(S,'helmet')?8:0,en:3,chain:0,seq:[],burn:0,fz:0,pw:{},turn:0,nen:0,rope:has(S,'rope')?1:0,full:0,named:0,sit:null,ok:1,wrong:0,sn:0,sok:0};
  turn(S,B,true);return B}
function draw(B,n){for(let i=0;i<n;i++){if(!B.draw.length){if(!B.disc.length)return;B.draw=shuf(B.disc);B.disc=[]}if(B.hand.length>=8)return;const c=B.draw.pop();c.ice=0;B.hand.push(c)}}
function turn(S,B,first){B.turn++;if(!first)B.b=0;if(B.pw.vest)B.b+=4*B.pw.vest;B.en=3+B.nen+(first&&has(S,'battery')?1:0);B.nen=0;if(!has(S,'watch')){B.chain=0;B.seq=[]}
  draw(B,5+(first&&has(S,'boots')?2:0));
  if(B.fz){const L=shuf(B.hand.filter(c=>CARDS[c.id].s!==1&&!CARDS[c.id].bad));L.slice(0,B.fz).forEach(c=>c.ice=1);B.fz=0}
  B.broke=0;B.wrong=0;situ(S,B)}
/* 위험 상황: 지금 이을 단계(준비, 확인, 행동)의 카드끼리 견준다. 그 단계에 다른 카드가 둘 이상 있을 때만 나온다 */
const solvable=(S,B)=>B.hand.some(c=>B.sit.a.includes(c.id)&&CARDS[c.id].s===B.sit.s&&can(S,B,c));
function situ(S,B){B.sit=null;B.ok=1;const n=B.chain+1,ids=[...new Set(B.hand.filter(c=>CARDS[c.id].s===n&&can(S,B,c)).map(c=>c.id))],old=S.seen=S.seen||[];if(ids.length<2||S.tut&&n>1)return;
  /* 이름난 연계를 잇는 카드가 있으면 이야기가 이어지게 먼저 고른다 */
  const nx=id=>n>1&&COMBOS.some(q=>q.q[n-1]===id&&B.seq.every((x,j)=>x===q.q[j])),ord=shuf(ids);if(R()<.6)ord.sort((a,b)=>nx(b)-nx(a));
  /* 지금 구역의 이야기가 있는 카드 먼저 */
  const here=id=>SITS.some(q=>q.z===B.z&&q.a[0]===id&&ids.some(x=>!q.a.includes(x)));ord.sort((a,b)=>here(b)-here(a));
  for(const id of ord){let L=SITS.filter(q=>q.a[0]===id&&q.z<=B.z&&ids.some(x=>!q.a.includes(x)));const now=L.filter(q=>q.z===B.z);if(now.length)L=now;else if(B.z===4)continue;
    const nw=L.filter(q=>!old.includes(q.i));if(nw.length)L=nw;if(!L.length)continue;const T=S.tut&&ids.includes('stop'),q=T?SITS[0]:pick(L);B.sit={i:q.i,t:q.t,a:q.a,id:T?'stop':id,s:n};B.ok=0;B.sn++;old.push(q.i);if(old.length>24)old.shift();return}}
const plan=B=>{const P=FOES[B.e.id].p;return P[B.e.i%P.length]};
/* 상대가 이번에 줄 힘. 큰 공격은 이번 차례에 연계를 완성했으면 절반 */
function hit(B,n,big){n=n*ZONES[B.z].ax+B.e.str;if(B.e.weak)n*=.75;if(big&&B.broke)n*=.5;return Math.max(0,Math.floor(n))}
function intent(B){const p=plan(B);return{p,A:p.A?hit(B,p.A):0,M:p.M?[hit(B,p.M[0]),p.M[1]]:0,X:p.X?hit(B,p.X,1):0}}
const total=B=>{const t=intent(B);return t.A+t.X+(t.M?t.M[0]*t.M[1]:0)};
function calc(S,B,c){const o=base(c),lv=o.s&&o.s===B.chain+1&&o.s>1?o.s:0,m=lv===3?2:lv===2?1.5:1;
  if(o.d){o.d+=(B.pw.team||0)*2+(o.s===2&&has(S,'flash')?3:0);o.d=Math.floor(Math.floor(o.d*m)*(B.e.vuln?1.5:1))}
  if(o.b){if(o.s===1&&has(S,'sticker'))o.b+=2;o.b=Math.floor(o.b*m)}
  if(B.wrong&&o.s){if(o.d)o.d=Math.ceil(o.d/2);if(o.b)o.b=Math.ceil(o.b/2)}
  if(B.rope&&o.c===2)o.c=0;o.lv=lv;return o}
const can=(S,B,c)=>!c.ice&&calc(S,B,c).c<=B.en;
function hurtE(B,n){const s=Math.min(B.e.b,n);B.e.b-=s;B.e.hp=Math.max(0,B.e.hp-(n-s));return n-s}
/* 상황에 맞는 카드는 2배이고 연계를 끊지 않는다. 풀기 전에 낸 다른 카드는 절반이고 답이 바로 나온다. 한 번 틀리면 그 차례는 끝까지 절반. 도구는 그대로 */
function play(S,B,i){const c=B.hand[i];if(!c||!can(S,B,c))return null;const o=calc(S,B,c),ev=[];let fit=0;
  if(!B.ok){fit=!B.wrong&&B.sit.a.includes(c.id)?1:0;if(fit){B.ok=1;B.sok++;ev.push({k:'fit'})}else if(o.s){if(!B.wrong++){ev.push({k:'miss',id:B.sit.id})}}
    const f=fit?2:o.s&&B.wrong===1&&ev.length?.5:1;if(o.d)o.d=Math.ceil(o.d*f);if(o.b)o.b=Math.ceil(o.b*f)}
  B.en-=o.c;if(B.rope&&CARDS[c.id].c===2)B.rope=0;B.hand.splice(i,1);
  if(o.b){B.b+=o.b;ev.push({k:'b',n:o.b})}
  if(o.d)for(let h=0;h<(o.h||1);h++){if(B.e.hp>0)ev.push({k:'d',n:hurtE(B,o.d),lv:o.lv})}
  if(o.weak)B.e.weak+=o.weak;if(o.vuln)B.e.vuln+=o.vuln;
  if(o.slow)B.e.str=Math.max(0,B.e.str-o.slow);if(o.cool)B.burn=Math.max(0,B.burn-o.cool);
  let th=(o.thaw||0)+(o.s===1?1:0);B.hand.forEach(x=>{if(x.ice&&th>0){x.ice=0;th--}});
  if(o.clean)clean(B,o.clean);
  if(o.heal){S.hp=Math.min(S.max,S.hp+o.heal);ev.push({k:'h',n:o.heal})}
  if(o.en)B.en+=o.en;if(o.nen)B.nen+=o.nen;if(o.pw)B.pw[o.pw]=(B.pw[o.pw]||0)+1;
  if(o.s&&B.ok&&!(fit&&o.s!==B.chain+1)){if(o.s===1){B.chain=1;B.seq=[c.id]}else if(o.lv){B.chain=o.s;B.seq.push(c.id)}else{B.chain=0;B.seq=[]}}
  if(o.lv===3&&B.ok){B.full++;B.broke=1;const nm=COMBOS.find(q=>q.q.every((x,j)=>x===B.seq[j]));let ex=has(S,'whistle')?5:0;if(nm){ex+=8+nm.z*2;B.named++;S.used[nm.id]=(S.used[nm.id]||0)+1}
    B.hand.forEach(x=>x.ice=0);B.burn=0;B.e.str=Math.max(0,B.e.str-4);clean(B,9);if(B.pw.plan)draw(B,B.pw.plan);
    ev.push({k:'full',nm:nm||null});if(ex&&B.e.hp>0)ev.push({k:'d',n:hurtE(B,ex),lv:3});B.chain=0;B.seq=[]}
  if(o.w)draw(B,o.w);(o.x?B.gone:B.disc).push(c);
  if(B.e.hp<=0)B.win=1;else if(B.ok)situ(S,B);else if(!B.wrong&&!solvable(S,B)){B.sn--;situ(S,B)}return{o,ev,c}}
function clean(B,n){for(const L of[B.hand,B.disc,B.draw])for(let i=L.length-1;i>=0&&n>0;i--)if(L[i].id==='junk'){L.splice(i,1);n--}}
function lose(S,B,n,raw){if(!raw){const s=Math.min(B.b,n);B.b-=s;n-=s}S.hp-=n;if(S.hp<=0){if(has(S,'phone')&&S.phone){S.phone=0;S.hp=15;B.phoned=1}else{S.hp=0;B.over=1}}return n}
/* 차례 마치기: 화상과 달콤한 말, 그다음 상대가 움직인다 */
function end(S,B){const ev=[];if(!B.ok&&!B.wrong&&!solvable(S,B))B.sn--;else if(!B.ok&&!B.wrong){B.wrong=1;ev.push({k:'miss',id:B.sit.id})}const J=B.hand.filter(c=>c.id==='junk').length;
  if(J)ev.push({k:'junk',n:lose(S,B,J*3,1)});if(B.burn&&!B.over){ev.push({k:'burn',n:lose(S,B,B.burn,1)});B.burn--}
  B.hand.forEach(c=>c.ice=0);B.disc.push(...B.hand);B.hand=[];if(B.over)return ev;
  const p=plan(B),t=intent(B),g=has(S,'gloves')?1:0;B.e.b=0;
  if(p.B){B.e.b=p.B;ev.push({k:'eb',n:p.B})}
  const strike=(n,big)=>{if(!B.over)ev.push({k:'hit',n:lose(S,B,n),raw:n,big})};
  if(t.A)strike(t.A);if(t.M)for(let i=0;i<t.M[1];i++)strike(t.M[0]);if(t.X)strike(t.X,1);
  if(p.F&&p.F-g>0){B.fz=p.F-g;ev.push({k:'F',n:B.fz})}if(p.S&&p.S-g>0){B.e.str+=p.S-g;ev.push({k:'S',n:p.S-g})}
  if(p.H&&p.H-g>0){B.burn+=p.H-g;ev.push({k:'H',n:p.H-g})}if(p.J&&p.J-g>0){for(let i=0;i<p.J-g;i++)B.draw.splice(ri(B.draw.length+1),0,mk('junk'));ev.push({k:'J',n:p.J-g})}
  if(p.C)ev.push({k:'C'});
  if(B.e.weak)B.e.weak--;if(B.e.vuln)B.e.vuln--;B.e.i++;if(!B.over)turn(S,B);return ev}
/* 이긴 뒤: 빨리 이길수록 점수가 높다. 오래 끌어도 점수가 늘지 않는다 */
function won(S,B){const par=B.kind==='boss'?9:6,p=Math.max(40,(B.kind==='boss'?400:B.kind==='elite'?250:150)-Math.max(0,B.turn-par)*20);const q=B.sn?Math.round(5*B.sok/B.sn)*10:0;B.bonus=q;S.sit=S.sit||[0,0];S.sit[0]+=B.sok;S.sit[1]+=B.sn;S.fights++;S.turns+=B.turn;S.pts+=p+q;if(has(S,'kit'))S.hp=Math.min(S.max,S.hp+5);return p}
function offer(S,n=3,tool){const L=Object.keys(CARDS).filter(k=>{const c=CARDS[k];return c.z&&c.z<=S.zone&&!!c.r===!!tool}),o=[];
  if(tool){return shuf(L).slice(0,n).map(x=>mk(x))}
  while(o.length<n){let x;if(R()<.13)x=pick(Object.keys(CARDS).filter(k=>CARDS[k].r&&CARDS[k].z<=S.zone));else{const now=L.filter(k=>CARDS[k].z===S.zone);x=R()<.72?pick(now):pick(L)}if(!o.some(c=>c.id===x))o.push(mk(x,R()<.08*S.zone-.08))}return o}
const gears=(S,n=2)=>shuf(Object.keys(GEAR).filter(g=>!has(S,g))).slice(0,n);
function addGear(S,g){S.gear.push(g);if(g==='scarf'){S.max+=10;S.hp+=10}}
const score=S=>Math.max(0,S.pts+Object.keys(S.used).length*100+(S.zone>4?S.hp*5:0)-S.retry*150);
function next(S){S.zone++;if(S.zone<=4){S.max+=5;enter(S)}}
W.FE={situ,newRun,enter,retry,open,base,start,intent,total,calc,can,play,end,won,offer,gears,addGear,score,next,mk,plan,has,pick,shuf};
if(typeof module!=='undefined')module.exports=W.FE;
})(typeof window!=='undefined'?window:globalThis);
