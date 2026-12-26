/* 알록달록 공룡 마을: 공룡 짝 찾기(메모리 게임)
   그림은 art/<공룡 이름>-c.webp(300 x 300). 공룡 목록은 puzzle.js의 PICS를 함께 쓴다.
   시간이나 점수는 없다. 처음에 잠깐 모두 보여 주고, 여러 번 틀리면 이미 본 짝이 살짝 흔들려 알려 준다. */
const DECK=[4,8,12,16];
let mm=null,mwon={};try{mwon=JSON.parse(localStorage.getItem('dino-memo')||'{}')||{}}catch(e){}
const keepMwon=()=>{try{localStorage.setItem('dino-memo',JSON.stringify(mwon))}catch(e){}};
const backSvg=`<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#4fb8a8"/><g fill="rgba(255,255,255,.22)"><circle cx="14" cy="16" r="7"/><circle cx="86" cy="14" r="5"/><circle cx="12" cy="84" r="5"/><circle cx="88" cy="84" r="8"/></g><path d="M50 14C68 14 80 42 80 60a30 28 0 0 1-60 0C20 42 32 14 50 14z" fill="#fff3cf" stroke="${INK}" stroke-width="4"/><g fill="#ff9a4a"><circle cx="38" cy="58" r="8"/><circle cx="62" cy="44" r="6"/><circle cx="60" cy="72" r="7"/><circle cx="44" cy="32" r="4"/></g></svg>`;
function fan(){return`<svg viewBox="0 0 170 84">${[[-14,'#4fb8a8'],[0,'#ffd21f'],[14,'#4fb8a8']].map(([a,f],i)=>`<g transform="translate(${52+i*33} 46) rotate(${a})"><rect x="-25" y="-34" width="50" height="68" rx="9" fill="${i===1?'#fffdf7':f}" stroke="${INK}" stroke-width="3"/><path d="M0-19C10-19 17-3 17 7a17 16 0 0 1-34 0C-17-3-10-19 0-19z" fill="${i===1?'#8fd13a':'#fff3cf'}" stroke="${INK}" stroke-width="2.6"/></g>`).join('')}</svg>`}
function askDeck(){idle=0;cutFor='memo';$('#cutpic').hidden=true;$('#cuttop').hidden=false;$('#cuttop').innerHTML=fan();
  $('#cutrow').innerHTML=DECK.map((n,i)=>{const c=n===4?2:4,r=n/c;let l='';for(let y=0;y<r;y++)for(let x=0;x<c;x++)l+=`<rect x="${24-(c*11-2)/2+x*11}" y="${22-(r*11-2)/2+y*11}" width="9" height="9" rx="2"/>`;
    return`<button class="big" data-n="${n}" aria-label="카드 ${n}장"><svg viewBox="0 0 48 44"><g fill="${['#8fd13a','#ffd21f','#ff9a4a','#ff7fb0'][i]}" stroke="${INK}" stroke-width="1.6">${l}</g></svg><span>${n}</span>${mwon[n]?starSvg:''}</button>`}).join('');$('#cut').hidden=false}

function startMemo(n){const pick=[...PICS].sort(()=>Math.random()-.5).slice(0,n/2),L=pick.concat(pick);for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]]}
  const M=mm={n,cards:L.map((k,i)=>({k,i,up:true,ok:false,seen:0})),open:[],lock:true,miss:0,left:n/2,done:false};
  $('#memo').innerHTML=L.map((k,i)=>`<button class="mc up" data-i="${i}" aria-label="카드 ${i+1}"><span><i class="bk">${backSvg}</i><i class="fr"><img src="art/${k}-c.webp" alt="" draggable="false"></i></span></button>`).join('');go('memo');
  /* 그림을 다 받은 뒤에 보여 주는 시간을 잰다 */
  Promise.all(pick.map(k=>pic(`art/${k}-c.webp`))).then(()=>setTimeout(()=>{if(mm!==M)return;M.cards.forEach((c,i)=>setTimeout(()=>{if(mm===M)flip(c,false)},i*45));setTimeout(()=>{if(mm===M){M.lock=false;idle=0}},n*45+350)},1200+n*130))}
function layMemo(){if(!mm)return;const top=80,w=W-24,h=H-top-18-(mm.done?84:0);$('#memo').style.bottom=mm.done?'92px':'8px';let best=0,bc=2;for(let c=2;c<=8;c++)if(mm.n%c===0){const r=mm.n/c,s=Math.min((w-(c-1)*10)/c,(h-(r-1)*10)/r);if(s>best){best=s;bc=c}}best=Math.min(best,230);const e=$('#memo');e.style.gridTemplateColumns=`repeat(${bc},${best}px)`;e.style.gridAutoRows=best+'px'}
const cel=c=>$('#memo').children[c.i];
function flip(c,up){c.up=up;cel(c).classList.toggle('up',up)}
$('#memo').addEventListener('pointerdown',e=>{const b=e.target.closest('.mc');if(b){e.preventDefault();audio();turn(+b.dataset.i)}});
$('#memo').addEventListener('click',e=>{const b=e.target.closest('.mc');if(b&&e.detail===0)turn(+b.dataset.i)});
function turn(i){const M=mm;if(!M)return;idle=0;const c=M.cards[i];nudge(null);if(M.done||c.ok){if(c.ok){S.roar(byId(c.k));hop(c)}return}if(M.lock||c.up)return;
  flip(c,true);c.seen++;S.pop();M.open.push(c);if(M.open.length<2){return}
  const[a,b]=M.open;M.open=[];M.lock=true;
  if(a.k===b.k)setTimeout(()=>{if(mm!==M)return;a.ok=b.ok=true;M.left--;M.miss=0;M.lock=false;[a,b].forEach(q=>{cel(q).classList.add('ok');hop(q);const r=cel(q).getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height*.35,9,{v:150,up:90,g:60,k:'heart',c:'#ff5a7a',r:1.3})});S.done();setTimeout(()=>{if(mm===M)S.roar(byId(a.k))},260);if(!M.left)setTimeout(()=>{if(mm===M)memoWin()},1000)},420);
  else{M.miss++;setTimeout(()=>{if(mm!==M)return;flip(a,false);flip(b,false);M.lock=false},1250)}}
function hop(c){const e=cel(c);e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')}
function memoWin(){const M=mm;M.done=true;mwon[M.n]=1;keepMwon();S.yay();burst(W/2,H*.45,60,{v:600});M.cards.forEach((c,i)=>{cel(c).style.animationDelay=i*70+'ms';hop(c)});setTimeout(()=>{if(mm===M){$('#mafter').hidden=false;idle=0;layMemo()}},900+M.n*70)}
$('#mmore').onclick=()=>{audio();S.pop();startMemo(mm.n)};$('#mlev').onclick=()=>{audio();S.pop();askDeck()};
/* 도움: 한 장을 펼쳤는데 짝을 이미 두 번 넘게 봤거나 여러 번 틀렸으면 그 짝을 흔들어 준다 */
function nudge(c){document.querySelectorAll('.mc.nud').forEach(e=>{if(!c||e!==cel(c))e.classList.remove('nud')});if(c)cel(c).classList.add('nud')}
function memoHint(){const M=mm;if(!M||M.lock)return null;if(M.done)return idle>6?$('#mmore'):null;
  if(M.open.length){const o=M.open[0],p=M.cards.find(c=>c.k===o.k&&c!==o);if(p.seen&&(M.miss>=3||p.seen>=2)&&idle>2.5||idle>12)nudge(p);return null}
  return idle>(M.left===M.n/2&&!M.miss?2:8)?cel(M.cards.find(c=>!c.up)):null}
$('#hmem').innerHTML=fan()+'짝 찾기';$('#hmem').onclick=()=>{audio();S.pop();askDeck()};$('#mlev').innerHTML='<svg width="44" height="44" viewBox="0 0 48 48" stroke="'+INK+'" stroke-width="3"><g fill="#ffd21f"><rect x="4" y="4" width="18" height="18" rx="4"/><rect x="26" y="4" width="18" height="18" rx="4"/><rect x="4" y="26" width="18" height="18" rx="4"/><rect x="26" y="26" width="18" height="18" rx="4"/></g></svg>카드 수';
