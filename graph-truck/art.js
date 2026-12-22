/* 막대그래프 푸드트럭 - 그림 (모두 코드로 그린 SVG) */
const FOODS={
 tteok:{n:'떡볶이',c:'#e8452f'},hotdog:{n:'핫도그',c:'#e59a2c'},bung:{n:'붕어빵',c:'#b9783a'},rice:{n:'주먹밥',c:'#4c8f5d'},
 waffle:{n:'와플',c:'#c98a2e'},ice:{n:'아이스크림',c:'#ef7fa8'},fruit:{n:'컵과일',c:'#3fa66b'},chicken:{n:'닭강정',c:'#c8551f'},
 popcorn:{n:'팝콘',c:'#e2b52d'},slush:{n:'슬러시',c:'#2f8fd0'},eomuk:{n:'어묵',c:'#9a6fc0'}};
/* 간식 그림: img/f-이름.webp */
const FA=Object.fromEntries(Object.keys(FOODS).map(k=>[k,`<image href="img/f-${k}.webp" width="48" height="48"/>`]));
const food=(id,s=44)=>`<svg class="fd" viewBox="0 0 48 48" width="${s}" height="${s}" aria-hidden="true">${FA[id]}</svg>`;

/* 제미나이 그림: img/c손님번호+표정(0 보통 1 기쁨 2 시무룩).webp. 손님을 더하면 CN만 늘리면 됨 */
const CN=8,person=(k,m=0)=>`<img class="man" src="img/c${k%CN}${m}.webp" alt="" width="205" height="300" draggable="false">`;

/* 트럭 꾸미기 */
const COLORS=[['tomato','토마토 빨강','#e24a33',0],['mint','민트','#3fb8a0',15000],['sky','하늘','#3f9be0',20000],['lemon','레몬','#f2b61f',30000],['plum','자두','#8f5bb8',60000],['pink','복숭아','#f0809f',80000]];
const AWN=[['red','빨강 줄무늬','#e24a33','#fff',0],['blue','파랑 줄무늬','#2f7fc4','#fff',15000],['green','초록 줄무늬','#2f9a5c','#fff6cf',25000],['choco','초코 줄무늬','#6e4128','#ffd9a0',50000],['rain','알록달록','#f0809f','#ffc53d',90000]];
const TOPS=[['none','장식 없음',0],['flag','깃발',10000],['star','별',25000],['balloon','풍선',45000],['cone','왕 아이스크림',70000],['graph','막대그래프 간판',120000]];
const TOPA={none:'',flag:'<path d="M250 40V2" stroke="#6b4a2f" stroke-width="4"/><path d="M252 3h40l-10 11 10 11h-40z" fill="#ffc53d"/>',
 star:'<path d="M250-14l9 19 21 3-15 14 4 21-19-10-19 10 4-21-15-14 21-3z" fill="#ffc53d" stroke="#e09a12" stroke-width="3"/>',
 balloon:'<path d="M252 42q-14-20-22-36M252 42v-44M252 42q14-20 22-36" fill="none" stroke="#6b4a2f" stroke-width="2"/><ellipse cx="228" cy="-6" rx="14" ry="17" fill="#e24a33"/><ellipse cx="276" cy="-6" rx="14" ry="17" fill="#3f9be0"/><ellipse cx="252" cy="-18" rx="15" ry="18" fill="#ffc53d"/>',
 cone:'<path d="M234 6h36l-18 36z" fill="#e3a653"/><circle cx="252" cy="-2" r="20" fill="#ff9dc0"/><circle cx="252" cy="-22" r="13" fill="#fff1d6"/>',
 graph:'<rect x="206" y="-26" width="92" height="66" rx="6" fill="#fff" stroke="#6b4a2f" stroke-width="4"/><path d="M216 32h72" stroke="#6b4a2f" stroke-width="3"/><rect x="220" y="8" width="13" height="23" fill="#e24a33"/><rect x="239" y="-14" width="13" height="45" fill="#ffc53d"/><rect x="258" y="-2" width="13" height="33" fill="#3fb8a0"/>'};
const escX=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* 트럭 그림(900x597) 위에 차양, 간판 글씨, 지붕 장식을 겹침. 파란 차양은 원래 그림 */
function truck(d,name){const nm=String(name||''),fs=Math.min(62,Math.floor(385/Math.max(nm.length,4)*1.04)),c=COLORS.some(x=>x[0]==d.c)?d.c:'tomato',a=AWN.some(x=>x[0]==d.a)?d.a:'red',im=u=>`<image href="img/${u}.webp" width="900" height="597"/>`;
 return `<svg class="truck" viewBox="0 -6 900 612" role="img" aria-label="내 푸드트럭"><ellipse cx="450" cy="588" rx="420" ry="15" fill="#3a24182e"/>${d.t&&d.t!='none'?`<g transform="translate(130 -46) scale(1.35)">${TOPA[d.t]||''}</g>`:''}${im('truck-'+c)}${a=='blue'?'':im('awn-'+a)}<text x="311" y="${49+fs*.35}" text-anchor="middle" font-family="Jua,sans-serif" font-size="${fs}" fill="#5a3322">${escX(nm)}</text></svg>`}

/* 장소 배경: img/bg0~bg4.webp (학교 앞, 공원, 야구장, 바닷가, 불빛 축제) */
const scene=i=>`<div class="bg" style="background:url(img/bg${i}.webp) center bottom/cover"></div>`;
/* 미리 불러오기 */
[...[0,1,2,3,4].map(i=>'bg'+i),...Object.keys(FOODS).map(k=>'f-'+k),...Array.from({length:CN*3},(_,i)=>`c${i/3|0}${i%3}`)].forEach(u=>{new Image().src=`img/${u}.webp`});
