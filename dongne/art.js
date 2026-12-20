// 그림: 종이 모형 스프라이트를 SVG로 그려 캔버스에 올립니다. 원점(0,0)은 발밑 가운데입니다.
const el=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const rc=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const pa=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const ln=(d,c,w=3,e='')=>pa(d,'none',`stroke="${c}" stroke-width="${w}" ${e.includes('linecap')?'':'stroke-linecap="round"'} stroke-linejoin="round" ${e}`);
const tx=(x,y,s,t,f='#4a3426')=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${f}" font-family="'Apple SD Gothic Neo','Noto Sans KR','Noto Sans CJK KR','Malgun Gothic',sans-serif">${t}</text>`;

const HAIRC=['#5a3a28','#2f2a33','#a8672f','#d99a3c','#8c4a5e'];
const CLOTH=['#e9604f','#3f8fc0','#eba534','#4fa36b','#9b6fb5','rainbow','hanbok','rain','gold'];
const BAGC=['#b5713a','#3f9c8f','#d9658a','star','bojagi','tube','camp'];
// 모자: 0 없음 1 밀짚 2 야구모자 3 머리띠 4 탐험 헬멧 5 종이 왕관 6 토끼 귀 7 집배원 모자 8 중절모
function hat(h,back){
  if(h==1)return el(0,-85,38,10,'#c89a52')+pa('M-24 -86Q-22 -112 0 -112T24 -86Q0 -78 -24 -86','#ddb268')+pa('M-24 -89Q0 -80 24 -89L24 -84Q0 -75 -24 -84Z','#e9604f');
  if(h==2||h==7){const c=h==2?'#3f8fc0':'#c8452f';return pa('M-27 -80Q-27 -106 0 -106T27 -80Q0 -88 -27 -80',c)+(back?'':pa('M-22 -82Q0 -94 22 -82Q24 -73 0 -76Q-24 -73 -22 -82','#fff','opacity=".92"'))+el(0,-106,4,3,'#fff')}
  if(h==3)return ln('M-26 -78Q0 -104 26 -78','#f2c230',6)+pa('M12 -98l13 -9v17Z M12 -98l-11 -9v17Z','#f2c230');
  if(h==4)return el(0,-82,34,8,'#8a7a4a')+pa('M-28 -82Q-28 -114 0 -114T28 -82Q0 -76 -28 -82','#b7a569')+(back?'':el(0,-96,8,8,'#fff6c8','stroke="#8a7a4a" stroke-width="3"'));
  if(h==5)return pa('M-24 -82L-27 -110L-12 -97L0 -116L12 -97L27 -110L24 -82Q0 -76 -24 -82','#f6c945')+[-14,0,14].map((x,i)=>el(x,-87,3.5,3.5,['#e9604f','#3f8fc0','#4fa36b'][i])).join('');
  if(h==6)return [-12,12].map(x=>el(x,-112,8,21,'#fff')+el(x,-110,4,14,'#f5b3bd')).join('')+ln('M-25 -80Q0 -103 25 -80','#fff',6);
  if(h==13)return el(0,-84,36,10,'#5d7a4a')+pa('M-23 -86L-19 -108Q0 -114 19 -108L23 -86Q0 -80 -23 -86','#7a9a5f')+pa('M-23 -90Q0 -83 23 -90L23 -85Q0 -78 -23 -85Z','#8a5b3f')+pa('M16 -90Q34 -106 30 -122Q16 -112 14 -92Z','#e9604f');
  if(h==14)return [-1,1].map(s=>ln(`M${s*12} -90Q${s*16} -104 ${s*24} -112M${s*15} -100L${s*8} -110M${s*20} -107L${s*32} -108`,'#a8753f',5)).join('')+ln('M-25 -80Q0 -103 25 -80','#8a5b3f',6);
  if(h==11)return pa('M-28 -78Q-30 -110 0 -110T28 -78Q0 -88 -28 -78','#f6cf3c')+(back?'':pa('M-13 -84Q0 -92 13 -84Q15 -76 0 -76T-13 -84','#ee8b2e')+el(-13,-95,3,4,'#3a2a22')+el(13,-95,3,4,'#3a2a22'))+ln('M0 -110Q2 -118 8 -118','#f6cf3c',5);
  if(h==12)return pa('M-29 -80Q-29 -112 0 -112T29 -80Q0 -87 -29 -80','#3a8f86')+ln('M-14 -106Q-18 -94 -17 -85M0 -110V-87M14 -106Q18 -94 17 -85','#fff',4)+(back?'':ln('M-25 -78Q-22 -48 0 -43Q22 -48 25 -78','#3a3a40',2.5));
  if(h==9)return el(0,-86,40,9,'#2b2a30')+pa('M-19 -87L-16 -114H16L19 -87Q0 -82 -19 -87','#3b3a42')+rc(-18,-95,36,5,'#6a6a78')+(back?'':ln('M-25 -78Q-24 -50 0 -44Q24 -50 25 -78','#2b2a30',2));
  if(h==10)return ln('M-26 -78Q0 -104 26 -78','#5fa777',5)+[[-24,-82,'#e9604f'],[-13,-91,'#f6d868'],[0,-95,'#f08fb0'],[13,-91,'#fff'],[24,-82,'#e9604f']].map(p=>[0,1,2,3,4].map(i=>el(p[0]+Math.cos(i*1.257)*4.5,p[1]+Math.sin(i*1.257)*4.5,3.6,3.6,p[2])).join('')+el(p[0],p[1],2.6,2.6,'#e0a030')).join('');
  if(h==8)return el(0,-86,34,8,'#5f5a52')+pa('M-22 -87Q-20 -110 0 -106T22 -87Q0 -82 -22 -87','#77716a');
  return '';
}
// look:{hair,hc,cl,hat,bag}, back:뒷모습, f:걸음(-1,0,1)
function person(o,back=false,f=0){
  const hc=o.hcol||HAIRC[o.hc||0],skin='#ffe0c2',cl=o.ccol||CLOTH[o.cl||0],bg=BAGC[o.bag||0],bc=bg=='star'?'#34468f':bg=='bojagi'?'#e7a0b4':bg=='tube'?'#ffffff00':bg=='camp'?'#4b7f63':bg;
  const leg=(x,d)=>rc(x,-18-d,11,20,'#4b5f8a',5)+rc(x-2,-4-d,15,9,'#7a4a2b',4);
  const body=cl=='rainbow'?['#e9604f','#f09a3e','#f3cd45','#5cae6c','#4a94c9'].map((c,i)=>rc(-19,-50+i*7.2,38,8,c,i==0||i==4?4:0)).join(''):cl=='hanbok'?rc(-19,-50,38,36,'#f3a7b8',13)+rc(-21,-32,42,20,'#4a6fb0',6)+(back?'':ln('M-8 -50L2 -38L8 -50','#fff',4)+ln('M2 -38L-2 -22M2 -38L8 -24','#c8452f',3.5)):cl=='gold'?rc(-19,-50,38,36,'#f2c230',13)+pa('M0 -44l3.500 7 7.500 1 -5.500 5 1.500 8 -7 -4 -7 4 1.500 -8 -5.500 -5 7.500 -1Z','#fffaf0'):cl=='rain'?pa('M-17 -50H17L26 -12H-26Z','#f6cf3c')+ln('M0 -48V-13','#d9a91f',2.5)+[-40,-30,-20].map(y=>el(5,y,2,2,'#fff')).join(''):rc(-19,-50,38,36,cl,13);
  const R=o.ride,side=R=='side';let bk=o.nobag?'':side?rc(-37,-49,24,33,bc,10):rc(-25,-50,50,34,bc,12);
  const H=o.hair||0;
  let behind={0:'',1:pa('M-30 -74Q-34 -38 -24 -34H24Q34 -38 30 -74Z',hc),2:el(-33,-62,10,15,hc)+el(33,-62,10,15,hc)+el(-29,-73,4,4,'#f2c230')+el(29,-73,4,4,'#f2c230'),3:el(0,-104,13,12,hc),4:''}[H];
  const s=behind+(back?'':bk)+(R?'':leg(-13,f>0?4:0)+leg(2,f<0?4:0))+body+(back?(o.nobag?'':rc(-22,-52,44,36,bc,11)+rc(-13,-36,26,16,'#000',5,'opacity=".13"')+(bg=='star'?pa('M0 -48l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1Z','#f6d04d'):bg=='bojagi'?rc(-20,-50,14,14,'#8fc3b4',3)+rc(6,-50,14,14,'#f2c230',3)+rc(-7,-38,14,12,'#fff3dc',2)+rc(-20,-28,16,10,'#9b6fb5',3)+rc(4,-28,16,10,'#e9604f',3):'')):(o.nobag?'':side?ln('M-6 -50Q2 -34 -14 -24',bc,5,'opacity=".85"'):ln('M-13 -50L-9 -16M13 -50L9 -16',bc,5,'opacity=".85"')))+(R?'':el(-22,-32+f*2,6,9,skin)+el(22,-32-f*2,6,9,skin))+el(0,-72,29,26,hc);
  const tb=bg=='tube'&&!o.nobag?ln('M-27 -24Q0 -12 27 -24','#fff',13)+ln('M-27 -24Q0 -12 27 -24','#e9604f',13,'stroke-dasharray="11 14" stroke-linecap="butt"'):'';
  const cp=bg=='camp'&&!o.nobag&&!side?rc(-29,-57,58,11,'#e0a54a',5)+(back?ln('M-12 -57V-46M12 -57V-46','#8a5b3f',3):''):'';
  if(back)return s+tb+cp+el(0,-68,27,24,hc)+hat(o.hat||0,true);
  const bang=H==4?'M-26 -66Q-30 -94 -8 -94T26 -68Q20 -80 8 -82Q12 -76 4 -74Q-2 -84 -10 -84Q-10 -76 -18 -74Q-24 -72 -26 -66':H==1?'M-27 -60Q-26 -92 0 -90T27 -60Q22 -76 0 -76T-27 -60':'M-25 -72Q-20 -90 0 -88T25 -72Q10 -80 4 -82Q-8 -74 -25 -72';
  return s+tb+el(0,-67,25,22,skin)+pa(bang,hc)+(o.beard?pa('M-18 -56Q0 -62 18 -56Q14 -38 0 -38T-18 -56',hc)+ln('M-4 -52Q0 -49 4 -52','#8c4a3a',2):'')+hat(o.hat||0)+(side?'<g transform="translate(6 0)">':'')+el(-9,-65,3.2,4.5,'#3a2a22')+el(9,-65,3.2,4.5,'#3a2a22')+el(-16,-58,4.5,3,'#ffa99a')+el(16,-58,4.5,3,'#ffa99a')+(o.beard?'':ln('M-4 -57Q0 -53 4 -57','#8c4a3a',2))+(o.glass?ln('M-16 -65a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M2 -65a7 7 0 1 0 14 0a7 7 0 1 0 -14 0','#4a4a55',2):'')+(side?'</g>':'');
}
/* 자전거 타는 모습: v = side/front/back, f = 페달 위치(0~3). 안장에 앉아 무릎을 굽히고 페달을 밟습니다. */
function rider(o,v,f,d){
  const up=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})">${person({...o,ride:v},v=='back')}</g>`,cl=CLOTH[o.cl||0],sl=cl=='rainbow'?'#e9604f':cl=='hanbok'?'#f3a7b8':cl=='rain'?'#f6cf3c':cl=='gold'?'#f2c230':cl,red='#e2574c',dk='#3a3a40';
  const basket=(x,y,w)=>`<g transform="translate(${x} ${y+5}) scale(.56)">${otter(d)}</g>`+pa(`M${x-w} ${y-16}H${x+w}L${x+w-4} ${y+4}H${x-w+4}Z`,'#c98f55')+ln(`M${x-w} ${y-16}H${x+w}M${x-w+2} ${y-7}H${x+w-2}M${x-w/3} ${y-15}V${y+3}M${x+w/3} ${y-15}V${y+3}`,'#8a5b3f',2);
  if(v=='side'){
    const leg=(t,c,s)=>{const h=[-13,-50],p=[1+9*Math.cos(t),-20+9*Math.sin(t)],a=23,b=23,D=Math.min(45.5,Math.hypot(p[0]-h[0],p[1]-h[1])),an=Math.atan2(p[1]-h[1],p[0]-h[0])-Math.acos((a*a+D*D-b*b)/(2*a*D)),k=[h[0]+a*Math.cos(an),h[1]+a*Math.sin(an)];return ln(`M${h}L${k}L${p}`,c,11)+rc(p[0]-6,p[1]-3,17,8,s,4)};
    const w=x=>el(x,-21,20,20,'none',`stroke="${dk}" stroke-width="5"`)+ln(`M${x-18} -21H${x+18}M${x} -39V-3M${x-13} -34L${x+13} -8M${x+13} -34L${x-13} -8`,'#b9bcc2',1.5)+el(x,-21,4,4,dk),t=f*Math.PI/2+.4;
    return w(-35)+w(37)+leg(t+Math.PI,'#39496e','#5f3922')+ln('M-35 -21L-17 -45L1 -20ZM-17 -45H24L1 -20M24 -45L37 -21M24 -45L20 -62',red,5)+ln('M20 -62L30 -65',dk,5)+ln('M-17 -45L-19 -51',dk,4)+rc(-31,-55,24,7,dk,4)+up(-12,-37,7)+basket(46,-52,17)+leg(t,'#4b5f8a','#7a4a2b')+el(1,-20,4.5,4.5,dk)+ln('M-5 -77L11 -66L27 -66',sl,9)+el(28,-66,5.5,5.5,'#ffe0c2');
  }
  const q=f%2?1:-1,legs=[-1,1].map(s=>{const y=-13+s*q*4;return ln(`M${s*9} -46L${s*19} ${-35+s*q*2}L${s*13} ${y-3}`,'#4b5f8a',11)+rc(s*13-7,y-4,14,9,'#7a4a2b',4)}).join(''),wheel=rc(-5,-38,10,38,dk,5)+ln('M0 -34V-4','#6a6a72',2),bar=ln('M-25 -62Q0 -55 25 -62',dk,5),arms=[-1,1].map(s=>ln(`M${s*17} -76L${s*25} -63`,sl,9)+el(s*25,-62,5.5,5.5,'#ffe0c2')).join('');
  if(v=='front')return up(0,-34)+legs+ln('M0 -58V-36',red,6)+wheel+bar+arms+basket(0,-50,18);
  return bar+arms+up(0,-34)+legs+rc(-13,-52,26,8,dk,4)+ln('M0 -44V-34',red,6)+wheel+rc(-5,-41,10,6,red,2);
}
// 수달 달수 {fur:털색, sc:목도리, hat:모자(탐험가와 같은 번호), ac:소품}
const FUR=[['#94683f','#7d5638','#ecd3ac'],['#6f5140','#573d2f','#dcc3a4'],['#b98a5c','#9c7046','#f6e4c6'],['#8d8f98','#6f717b','#e6e6ea'],['#d7c3a2','#b9a380','#fff6e4']],SCARF=['#3f9c8f','#e9604f','#f2c230','#4f86b0','#d9658a','rainbow'];
function otter(o={}){const[a,b,c]=FUR[o.fur||0],k=SCARF[o.sc||0],ac=o.ac||0,sh='M-17 -33Q0 -22 17 -33L15 -26Q0 -18 -15 -26Z';
  return (ac==3?pa('M-15 -32L-29 -2Q0 6 29 -2L15 -32Z','#c8452f')+ln('M-29 -2Q0 6 29 -2','#f2c230',3):'')+pa('M14 -8Q40 -4 38 -26Q32 -14 12 -18',b)+(ac==2?rc(-24,-34,48,27,'#b5713a',10):'')+el(0,-18,19,21,a)+el(0,-15,12,15,c)+el(-9,1,8,5,b)+el(9,1,8,5,b)+(ac==2?ln('M-12 -32L-10 -10M12 -32L10 -10','#8c5128',4):'')+el(-17,-58,6,6,b)+el(17,-58,6,6,b)+el(0,-47,23,19,a)+el(0,-41,14,10,c)+el(0,-45,4.5,3.2,'#3a2a22')+el(-10,-51,2.8,3.6,'#3a2a22')+el(10,-51,2.8,3.6,'#3a2a22')+ln('M-4 -39Q-2 -36 0 -40Q2 -36 4 -39','#3a2a22',1.8)
   +(k=='rainbow'?['#e9604f','#f2c230','#4fa36b','#4f86b0','#9b6fb5'].map((q,n)=>pa(`M${-17+n*6.8} ${-33+[0,4,5.500,4.500,1][n]}h6.8l-.6 8h-6Z`,q)).join(''):pa(sh,k))
   +(ac==1?ln('M-17 -51a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M3 -51a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M-3 -51H3','#3a3a45',2.4):'')+(o.hat?`<g transform="translate(0 4) scale(.8)">${hat(o.hat)}</g>`:'')}
const CAT=ln('M14 -8Q34 -10 28 -32','#e8983e',7)+el(0,-12,17,13,'#f0a94e')+pa('M-17 -44L-15 -24H-3Z M17 -44L15 -24H3Z','#e8983e')+el(0,-28,18,14,'#f0a94e')+el(0,-23,8,6,'#fff3dc')+el(-7,-30,2.4,3.4,'#3a2a22')+el(7,-30,2.4,3.4,'#3a2a22')+pa('M-2.5 -26h5l-2.5 3Z','#d9658a')+ln('M-4 -40v5M0 -41v6M4 -40v5','#c9772a',2.5);

const pane=(x,y,w=22,h=24)=>rc(x,y,w,h,'#5b7f95')+pa(`M${x} ${y+h}L${x+w} ${y}H${x}Z`,'#fff','opacity=".18"');
const fold=(x,w,h,c)=>rc(x-w/2,-h,w,h,c)+rc(x,-h,w/2,h,'#6b4a20',0,'opacity=".1"');
const roof=(w,y,h,c,k=26)=>pa(`M${-w/2-14} ${y}L${-w/2+k-14} ${y-h}H${w/2-k+14}L${w/2+14} ${y}Z`,c)+pa(`M0 ${y}V${y-h}H${w/2-k+14}L${w/2+14} ${y}Z`,'#000','opacity=".12"');
const door=(w,h,x=0)=>rc(x-w/2,-h,w,h,'#8a5b3f')+el(x+w/2-6,-h/2,2.4,2.4,'#f2c230');
const sign=(y,t,w)=>rc(-w/2,y-13,w,26,'#fffaf0',5)+tx(0,y+6,17,t);
const house=(r,w='#fff3dc')=>fold(0,104,62,w)+rc(26,-112,15,26,'#a36a50')+roof(104,-56,62,r)+door(24,36)+pane(-42,-44,20,20)+pane(22,-44,20,20);
const ICON={
  도서관:pa('M-20 -12Q-10 -18 0 -11Q10 -18 20 -12V10Q10 4 0 11Q-10 4 -20 10Z','#fffaf0','stroke="#3d6d9e" stroke-width="3"')+ln('M0 -11V11','#3d6d9e',3),
  소방서:pa('M0 -18Q16 -2 12 9Q8 18 0 18T-12 9Q-14 0 -6 -6Q-5 0 -1 1Q2 -8 0 -18','#f6b53c')+pa('M0 2Q8 10 3 16H-4Q-8 9 0 2','#fff3c8'),
  우체국:rc(-20,-13,40,27,'#fffaf0',3,'stroke="#c8452f" stroke-width="3"')+ln('M-18 -11L0 4L18 -11','#c8452f',3),
  병원:rc(-18,-18,36,36,'#fffaf0',8)+pa('M-5 -13h10v8h8v10h-8v8h-10v-8h-8v-10h8Z','#3aa17a'),
  빵집:el(0,0,20,13,'#e0a04e')+ln('M-9 -8l5 10M0 -10l5 11M9 -8l4 8','#a8682a',3),
  경찰서:pa('M0 -18L17 -10Q17 12 0 19Q-17 12 -17 -10Z','#f2c94c')+pa('M0 -9l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1Z','#fffaf0'),
  학교:el(0,0,18,18,'#fff','stroke="#a94231" stroke-width="4"')+ln('M0 -11V0H8','#444',3)
};
const ic=(n,x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${ICON[n]}</g>`;
const civic=(n,w,wall,rf)=>fold(0,w,104,wall)+roof(w,-98,38,rf,18)+(ICON[n]?ic(n,0,-118):'')+sign(-76,n,n.length*19+22)+door(36,50)+[-1,1].map(s=>pane(s*(w/2-30)-11,-50)+pane(s*(w/2-30)-11,-88)).join('');
const school=fold(0,260,122,'#fff3dc')+roof(260,-116,48,'#d9654f',24)+[-118,-84,60,94].map(x=>pane(x,-104)+pane(x,-54)).join('')+fold(0,88,190,'#fffaf0')+pa('M-56 -184L0 -234L56 -184Z','#c2503d')+pa('M56 -184L0 -234V-184Z','#a94231')+ic('학교',0,-158)+sign(-104,'학교',62)+door(40,48);
const tree=(k)=>{const c=[['#5fa777','#4b9066'],['#8dbb5a','#77a648'],['#f08f7e','#dc7767'],['#6fb06a','#57985a']][k];return k==1||k==2?rc(-5,-18,10,20,'#b98a5a')+pa('M0 -92L-32 -14H0Z',c[0])+pa('M0 -92L32 -14H0Z',c[1]):rc(-5,-22,10,24,'#b98a5a')+pa('M0 -84a32 32 0 0 0 0 64Z',c[0])+pa('M0 -84a32 32 0 0 1 0 64Z',c[1])+(k==3?[[-14,-60],[8,-68],[16,-44],[-8,-38],[-20,-44]].map(p=>el(p[0],p[1],6,6,'#e2473c')+el(p[0]-2,p[1]-2,1.8,1.8,'#fff')).join(''):'')};
// 지도 기호: 모양을 바꾸려면 여기만 고치면 됩니다. (가운데가 0,0 / 한 변 48)
const IK='#3d2a1c',SYM={
  시장:pa('M-17 -14H17L20 -2H-20Z','#e2574c')+ln('M-15 -2V15H15V-2M-7 -14L-8 -2M7 -14L8 -2',IK,3),
  우체국:rc(-18,-12,36,25,'#fff',2,`stroke="${IK}" stroke-width="3"`)+ln('M-16 -10L0 4L16 -10',IK,3),
  은행:el(0,0,17,17,'#f6d868',`stroke="${IK}" stroke-width="3"`)+ln('M-9 -7L-5 8L0 -5L5 8L9 -7M-11 0H11',IK,2.6),
  서점:pa('M-19 -11Q-9 -16 0 -9Q9 -16 19 -11V11Q9 6 0 13Q-9 6 -19 11Z','#9cc7e0',`stroke="${IK}" stroke-width="3" stroke-linejoin="round"`)+ln('M0 -9V13',IK,3),
  찻집:pa('M-15 -4H11V4Q11 14 -2 14T-15 4Z','#e0a56a',`stroke="${IK}" stroke-width="3"`)+ln('M11 -1Q20 -2 18 4Q16 9 10 8M-8 -10q-4 -4 0 -8M1 -10q-4 -4 0 -8',IK,2.6),
  약국:`<g transform="rotate(-40)">${rc(-18,-8,36,16,'#fff',8,`stroke="${IK}" stroke-width="3"`)+pa('M0 -8H10a8 8 0 0 1 0 16H0Z','#3aa17a')+ln('M0 -8V8',IK,2.5)}</g>`,
  박물관:pa('M-19 -6L0 -18L19 -6Z','#cdb58a',`stroke="${IK}" stroke-width="3" stroke-linejoin="round"`)+ln('M-13 -3V10M-4 -3V10M4 -3V10M13 -3V10M-19 14H19',IK,3.4),
  주차장:rc(-16,-16,32,32,'#2f72b0',5)+ln('M-5 11V-10H2a6 6 0 0 1 0 13H-5','#fff',4.5),
  '버스 정류장':rc(-18,-14,36,24,'#f2b51e',5,`stroke="${IK}" stroke-width="3"`)+rc(-13,-9,8,8,'#fff')+rc(-3,-9,8,8,'#fff')+rc(7,-9,7,8,'#fff')+el(-9,12,4.5,4.5,IK)+el(9,12,4.5,4.5,IK),
  논:ln('M-15 11H15M-6 11V-11M6 11V-11','#2f7d8f',4),
  밭:ln('M-9 12V-9M0 12V-13M9 12V-9','#8a5b2a',4.500),
  과수원:el(0,4,12,12,'#f3b1a6','stroke="#b23a2e" stroke-width="3.500"')+ln('M0 -8V-17M0 -13Q8 -19 11 -14','#3f7d3f',3.500)
};
const sy=(n,k=1.7)=>`<svg viewBox="-24 -24 48 48" style="width:${k}em;height:${k}em;vertical-align:-.45em;background:#fffdf6;border-radius:.28em;box-shadow:0 0 0 2px #c9ae7c" aria-label="기호">${SYM[n]}</svg>`;
const brick=(n,w,rf)=>fold(0,w,104,'#cf7f62')+ln([-92,-78,-62,-46,-30,-14].map(y=>`M${-w/2+4} ${y}H${w/2-4}`).join(''),'#e9b39c',1.600)+roof(w,-98,36,rf,14)+[-1,1].map(s=>rc(s*(w/2-30)-12,-92,24,36,'#fff3dc',11)+rc(s*(w/2-30)-8,-88,16,29,'#5b7f95',8)).join('')+rc(-22,-52,44,52,'#fff3dc',18)+door(34,46)+sign(-72,n,n.length*19+22);
const museum=fold(0,290,112,'#f1e6cd')+pa('M-164 -106L0 -166L164 -106Z','#b79a6a')+pa('M164 -106L0 -166V-106Z','#000','opacity=".12"')+[-125,-85,-45,45,85,125].map(x=>rc(x-8,-104,16,100,'#fffaf0')+rc(x-11,-106,22,7,'#d8c59a')).join('')+rc(-156,-6,312,10,'#d8c59a')+door(44,60)+sign(-82,'박물관',80);
const post_=t=>rc(-4,-40,8,42,'#a87848')+rc(-38,-72,76,36,'#b98a5a',4)+rc(-33,-67,66,26,'#fffaf0',3)+tx(0,-48,17,t);
const bus_=rc(-66,-84,7,86,'#6d7f8c')+rc(59,-84,7,86,'#6d7f8c')+rc(-58,-66,116,40,'#bcdbe4',2,'opacity=".8"')+rc(-50,-24,100,8,'#b98a5a')+rc(-46,-17,6,18,'#8a5b3f')+rc(40,-17,6,18,'#8a5b3f')+rc(-78,-98,156,18,'#f2b51e',4)+sign(-112,'버스 정류장',116);
const car=(c,x)=>`<g transform="translate(${x} 0)">${pa('M-34 -8V-22Q-32 -27 -24 -28L-15 -42H13L24 -28Q34 -27 34 -20V-8Z',c)+pa('M-18 -29L-11 -38H-2V-29ZM3 -29V-38H11L18 -29Z','#dceef2')+el(-18,-7,8,8,'#3a3a40')+el(18,-7,8,8,'#3a3a40')}</g>`;
const stall_=(c,t)=>rc(-50,-88,7,88,'#b98a5a')+rc(43,-88,7,88,'#b98a5a')+rc(-54,-38,108,38,'#d8a56c')+[-34,-12,10,32].map(d=>el(d,-42,10,10,c)).join('')+[0,1,2,3,4,5].map(i=>pa(`M${-50+i*16.7} -116h16.7L${-62+(i+1)*20.6} -74l-10.3 12l-10.3 -12Z`,i%2?'#fffaf0':c)).join('')+sign(-130,t,t.length*19+20);
const hall=fold(0,230,96,'#fff3dc')+[0,1,2,3,4,5,6,7].map(i=>pa(`M${-118+i*29.5} -112h29.5l3 38q-17 14 -34 0Z`,i%2?'#fffaf0':'#e2574c')).join('')+rc(-126,-124,252,16,'#b8412f',4)+sign(-138,'시장',66)+door(48,54)+pane(-92,-50,36,30)+pane(56,-50,36,30);
const gate_=(t,bar)=>rc(-74,-120,14,122,'#b98a5a')+rc(60,-120,14,122,'#b98a5a')+rc(-88,-138,176,36,'#d9654f',5)+tx(0,-113,20,t,'#fffaf0')+(bar?ln('M-60 -40H60','#f2c230',9)+ln('M-60 -40H60','#4a3426',9,'stroke-dasharray="14 16" stroke-linecap="butt"'):'');
const ART={
  jar:[pa('M-16 -50H16L14 -42Q30 -30 24 -10Q20 0 0 0T-24 -10Q-30 -30 -14 -42Z','#8a4f34')+rc(-19,-56,38,9,'#a56546',4)+pa('M-20 -24Q0 -16 20 -24','none','stroke="#c98a68" stroke-width="4"'),76,84],
  cars:[car('#e9604f',-82)+car('#3f8fc0',0)+car('#f2b51e',82),260,70],
  st0:[stall_('#e2574c','과일'),130,170],st1:[stall_('#3f9c8f','떡'),130,170],st2:[stall_('#eba534','국수'),130,170],st3:[stall_('#4f86b0','생선'),130,170],
  gopen:[gate_('시장 거리'),210,160],gback:[gate_('시작 마을'),210,160],gnext:[gate_('호수 공원 입구',1),210,160],glake:[gate_('호수 공원'),210,160],gback2:[gate_('시장 거리'),210,160],gmt:[gate_('바위산 입구',1),210,160],gmtopen:[gate_('바위산'),210,160],gback3:[gate_('호수 공원'),210,160],
  cairn:[el(0,-6,27,10,'#8f8b80')+el(2,-18,21,9,'#a9a69c')+el(-2,-29,16,8,'#97938a')+el(1,-39,11,6.500,'#b5b2a8')+el(0,-47,6,5,'#a19d93'),76,76],
  flower:[ln('M0 0V-26M0 -8Q-12 -12 -14 -20M0 -10Q11 -13 13 -20','#4f9a58',4)+[0,1,2,3,4,5].map(i=>el(Math.cos(i*1.047)*9,-34+Math.sin(i*1.047)*9,6.500,6.500,'#b07cc6')).join('')+el(0,-34,6,6,'#f6d868'),56,66],
  flagpole:[ln('M0 0V-74','#8a5b3f',5)+pa('M2 -74L42 -60L2 -46Z','#e2574c'),100,96],
  rock:[pa('M-30 0Q-36 -22 -16 -34Q4 -44 22 -28Q36 -14 30 0Z','#a9a69c')+pa('M4 -38Q20 -32 24 -24Q36 -12 30 0H2Q12 -18 4 -38Z','#000','opacity=".12"')+ln('M-18 -16l8 -6','#c9c6bc',4),80,64],
  duck:[pa('M-36 -4Q-44 -26 -22 -26H14Q18 -30 14 -42Q10 -60 26 -60Q42 -58 38 -42Q34 -32 38 -22Q38 -4 22 0H-24Z','#fffaf0')+pa('M-36 -4Q-44 -26 -22 -26H0L-6 0H-24Z','#e9604f')+pa('M38 -50l14 5l-14 5Z','#ee8b2e')+el(28,-50,2.6,3.4,'#3a2a22')+rc(-20,-40,26,16,'#bcdbe4',3),110,84],
  bike:[ln('M-27 -14a14 14 0 1 0 .1 0M27 -14a14 14 0 1 0 .1 0'.replace(/-14a/g,'-28a'),'#3a3a40',4)+ln('M-27 -14L-10 -36H14L27 -14M-10 -36L2 -14L14 -36M-15 -41H-5M14 -36L10 -46H20','#e2574c',4.5),90,66],
  board:[rc(-27,-40,7,42,'#a87848')+rc(20,-40,7,42,'#a87848')+rc(-38,-84,76,52,'#b98a5a',4)+rc(-32,-78,64,40,'#fffaf0',2)+ln('M-24 -48l12 -14 14 8 18 -16','#e2574c',3.5,'stroke-dasharray="5 6"')+el(-24,-48,4,4,'#3f8fc0'),90,110],
  stump:[el(0,-6,25,10,'#8a5b3f')+rc(-25,-24,50,18,'#8a5b3f')+el(0,-24,25,10,'#e3bd86')+ln('M-12 -24a12 4.5 0 1 0 24 0a12 4.5 0 1 0 -24 0M-4 -24a4 1.6 0 1 0 8 0','#b98a5a',2),70,60],
  chest:[rc(-26,-28,52,28,'#b5713a',3)+pa('M-28 -26Q-28 -48 0 -48T28 -26Z','#c98548')+rc(-28,-30,56,6,'#f2c230')+rc(-6,-34,12,15,'#f6d868',3)+el(0,-26,2.5,3,'#6a4420'),74,72],
  chestopen:[rc(-26,-28,52,28,'#b5713a',3)+pa('M-28 -30L-24 -52H24L28 -30Z','#7a4a2b')+rc(-22,-34,44,7,'#f6d868',3)+rc(-28,-30,56,5,'#f2c230'),74,76],
  slide:[ln('M-34 0V-70M-14 0V-70M-34 -18H-14M-34 -36H-14M-34 -54H-14','#e9604f',6)+pa('M-14 -72Q10 -64 24 -30T60 -6V4Q26 2 14 -24T-14 -56Z','#f2c230')+rc(-38,-78,28,10,'#3f8fc0',3),140,100],
  swing:[ln('M-48 0L-36 -80H36L48 0M-36 -80L-28 0M36 -80L28 0','#3f8fc0',6)+ln('M-16 -78V-24M2 -78V-24M14 -78V-30M28 -78V-30','#6a5a4a',2.5)+rc(-20,-26,26,6,'#e9604f',2)+rc(10,-32,22,6,'#e9604f',2),120,104],
  flag:[ln('M0 0V-46','#8a5b3f',5)+pa('M2 -46L30 -36L2 -25Z','#e2574c')+tx(11,-31,11,'출발','#fff'),80,70],
  cat:[CAT,84,70],gate:[rc(-74,-120,14,122,'#b98a5a')+rc(60,-120,14,122,'#b98a5a')+rc(-88,-138,176,36,'#d9654f',5)+tx(0,-113,20,'시장 거리 입구','#fffaf0')+ln('M-60 -40H60','#f2c230',9)+ln('M-60 -40H60','#4a3426',9,'stroke-dasharray="14 16" stroke-linecap="butt"'),210,160],
  tree0:[tree(0),84,108],tree1:[tree(1),84,112],tree2:[tree(2),84,112],tree3:[tree(3),84,108]
};
const svgURI=(s,w,h)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w*2}" height="${h*2}" viewBox="${-w/2} ${-h+14} ${w} ${h}">${s}</svg>`);
// 흰 테두리와 그림자를 입혀 오려 낸 종이처럼 만듭니다.
function sprite(svg,w,h,border=3){
  return new Promise(ok=>{const im=new Image();im.onload=()=>{
    const W=w*2+24,Hh=h*2+24,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=Hh;return c};
    const t=mk(),a=t.getContext('2d');a.drawImage(im,8,8,w*2,h*2);a.globalCompositeOperation='source-in';a.fillStyle='#fffdf6';a.fillRect(0,0,W,Hh);
    const m=mk(),b=m.getContext('2d');if(border)for(let i=0;i<16;i++)b.drawImage(t,Math.cos(i*.3927)*border*2,Math.sin(i*.3927)*border*2);b.drawImage(im,8,8,w*2,h*2);
    const o=mk(),g=o.getContext('2d');g.shadowColor='rgba(74,52,32,.38)';g.shadowBlur=8;g.shadowOffsetX=6;g.shadowOffsetY=7;g.drawImage(m,0,0);
    ok({c:o,w:W/2,h:Hh/2,ax:w/2+4,ay:h-14+4});
  };im.onerror=()=>ok(null);im.src=svgURI(svg,w,h)});
}
const face=o=>svgURI(o=='otter'?`<g transform="translate(0 12)">${otter(S.dal)}</g>`:`<g transform="translate(0 10)">${person(o)}</g>`,100,130);

/* 호수 공원 건물 */
const PARK={
 매표소:[fold(0,120,84,'#fff3dc')+roof(120,-78,36,'#3a8f86',18)+pane(-46,-50,42,30)+door(30,46,32)+sign(-92,'매표소',74),170,150],
 정자:[[-60,-20,20,60].map(x=>rc(x-5,-64,10,64,'#b8412f')).join('')+rc(-74,-12,148,14,'#c98f55',2)+rc(-66,-30,132,6,'#b8412f')+pa('M-96 -58Q-58 -72 -38 -112H38Q58 -72 96 -58Q0 -72 -96 -58Z','#4d6b7d')+pa('M0 -112H38Q58 -72 96 -58Q48 -66 0 -67Z','#000','opacity=".13"')+sign(-46,'정자',56),220,140],
 식물원:[pa('M-112 0V-62Q-112 -132 0 -132T112 -62V0Z','#bfe3dc')+pa('M0 -132Q112 -132 112 -62V0H0Z','#5d9a92','opacity=".22"')+[-70,-30,34,76].map((x,i)=>pa(`M${x} 0Q${x-16} -30 ${x} -${48+i*6}Q${x+16} -30 ${x} 0`,['#5fa777','#8dbb5a','#4b9066','#77a648'][i])).join('')+ln('M-112 -62H112M-56 0V-122M0 0V-132M56 0V-122M-112 0V-62Q-112 -132 0 -132T112 -62V0','#fffdf6',5)+door(34,50)+sign(-82,'식물원',76),260,160],
 '자전거 대여소':[fold(0,150,84,'#e9eef4')+roof(150,-78,34,'#e9604f',18)+door(32,46)+`<g transform="translate(-48 0) scale(.62)">${ln('M-27 -28a14 14 0 1 0 .1 0M27 -28a14 14 0 1 0 .1 0','#3a3a40',5)+ln('M-27 -14L-10 -36H14L27 -14M-10 -36L2 -14L14 -36','#3f8fc0',6)}</g><g transform="translate(50 0) scale(.62)">${ln('M-27 -28a14 14 0 1 0 .1 0M27 -28a14 14 0 1 0 .1 0','#3a3a40',5)+ln('M-27 -14L-10 -36H14L27 -14M-10 -36L2 -14L14 -36','#eba534',6)}</g>`+sign(-94,'자전거 대여소',132),210,150],
 꽃시계:[el(0,-52,62,54,'#6fae4f')+Array.from({length:12},(_,i)=>el(Math.sin(i*.5236)*48,-52-Math.cos(i*.5236)*41,8,8,['#e9604f','#f6d868','#f08fb0'][i%3])+el(Math.sin(i*.5236)*48,-52-Math.cos(i*.5236)*41,3,3,'#fff')).join('')+el(0,-52,33,28,'#fff3dc')+ln('M0 -52V-72M0 -52L14 -46','#4a3426',5)+sign(-6,'꽃시계',74),160,140],
 매점:[stall_('#eba534','매점'),130,170],
 '오리배 선착장':[fold(0,120,72,'#fff3dc')+roof(120,-66,32,'#4f86b0',18)+pane(-44,-44,40,26)+door(28,42,30)+sign(-80,'오리배 선착장',130),190,130],
 '야외 무대':[pa('M-110 0V-18H110V0Z','#b98a5a')+pa('M-100 -18Q-100 -118 0 -118T100 -18Z','#9b6fb5')+pa('M-76 -18Q-76 -94 0 -94T76 -18Z','#7d5597')+pa('M-52 -18Q-52 -70 0 -70T52 -18Z','#65417f')+sign(-8,'야외 무대',100),260,150]
};

/* 바위산 건물 */
const log=(w,h)=>[...Array(Math.round(h/13))].map((_,i)=>rc(-w/2,-13-i*13,w,12,i%2?'#b07a48':'#bd8852',5)).join('');
const HILL={
 '등산 안내소':[fold(0,150,84,'#fff3dc')+roof(150,-78,36,'#6f8f4f',18)+door(32,46)+pane(-62,-50,36,28)+pane(28,-50,36,28)+sign(-94,'등산 안내소',112),210,150],
 산장:[log(130,78)+roof(130,-74,48,'#a5523d',30)+door(32,46)+pane(-54,-48,24,24)+pane(30,-48,24,24)+sign(-92,'산장',56),190,150],
 약수터:[el(0,-8,56,18,'#9a968c')+el(0,-14,44,12,'#7fc4d8')+pa('M-16 -14V-58Q0 -74 16 -58V-14Z','#b5b2a8')+ln('M0 -44Q0 -34 2 -16','#bfe6f0',6)+sign(-84,'약수터',74),140,120],
 '큰 절':[[-72,-36,0,36,72].map(x=>rc(x-5,-62,10,62,'#b5553f')).join('')+rc(-68,-58,136,58,'#f3e2c4')+[-54,-18,18,54].map(x=>rc(x-13,-46,26,46,'#7a9a86')+ln(`M${x} -46V0M${x-13} -24H${x+13}`,'#f3e2c4',2.500)).join('')+rc(-90,-6,180,10,'#a9a69c')+pa('M-112 -58Q-76 -70 -62 -112H62Q76 -70 112 -58Q0 -74 -112 -58Z','#4d6b7d')+pa('M0 -112H62Q76 -70 112 -58Q56 -66 0 -67Z','#000','opacity=".13"')+rc(-66,-118,132,9,'#3c5665',3)+sign(-80,'큰 절',64),250,150],
 정상:[pa('M-22 0L-18 -66Q0 -82 18 -66L24 0Z','#b5b2a8')+pa('M2 -74Q12 -74 18 -66L24 0H4Z','#000','opacity=".1"')+tx(0,-36,17,'정상'),90,100],
 전망대:[ln('M-34 0L-22 -78M34 0L22 -78M-30 -26L27 -52M30 -26L-27 -52','#8a5b3f',7)+rc(-46,-88,92,12,'#c98f55',2)+ln('M-44 -88V-108H44V-88M-22 -108V-88M0 -108V-88M22 -108V-88','#8a5b3f',4)+pa('M-54 -128L0 -158L54 -128Z','#d9654f')+ln('M-42 -108V-128M42 -108V-128','#8a5b3f',5)+sign(-66,'전망대',74),150,180],
 캠핑장:[pa('M-92 0L-46 -70L0 0Z','#eba534')+pa('M-46 -70L0 0H-34Z','#000','opacity=".13"')+pa('M-58 0L-46 -40L-34 0Z','#8a5b3f')+pa('M6 0L50 -62L94 0Z','#3f8fc0')+pa('M50 -62L94 0H62Z','#000','opacity=".13"')+pa('M40 0L50 -34L60 0Z','#2c5f82')+sign(-84,'캠핑장',76),220,120]
};
