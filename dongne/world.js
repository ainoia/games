// 시작 마을: 크기 2800×2100, 위쪽이 북쪽(y가 작을수록 북쪽)
const W=2800,H=2100;
const sx=y=>1850+55*Math.sin(y/290);              // 냇물 가운데 x
const STONE=1050,BRIDGE=1600;                      // 징검다리, 넓은 다리의 y
let ROADS=[[500,500,1815,500],[1995,500,2800,500],[0,1050,1742,1050],[1908,1050,2800,1050],[0,1600,2800,1600],[500,500,500,2100],[1400,500,1400,1690],[2300,500,2300,2100],[0,500,500,500]];
let PLAZA={x:1400,y:1050,r:165};
const FIELD={x:600,y:1690,s:90,c:5,r:4};
const B=(id,name,x,y,svg,w,h,cw)=>({id,name,x,y,svg,w,h,cw,door:[x,y+30]});
let BLD=[
 B('school','학교',930,980,school,300,260,260),B('lib','도서관',1400,430,civic('도서관',200,'#f2ead8','#4f86b0'),240,170,200),
 B('fire','소방서',930,440,civic('소방서',190,'#fbe3cf','#c8452f'),230,170,190),B('hosp','병원',2130,980,civic('병원',210,'#eef3ee','#3aa17a'),250,170,210),
 B('post','우체국',640,1530,civic('우체국',160,'#fdeedd','#d9654f'),200,170,160),B('bread','빵집',1620,1530,civic('빵집',150,'#fff0cf','#b5713a'),190,170,150),
 B('police','경찰서',2500,1530,civic('경찰서',180,'#e9eef4','#4a5f8f'),220,170,180),
 ...[['h1',830,1530,'#eba534'],['h2',1005,1530,'#7fa8c9'],['h3',1180,1530,'#e8896b'],['hA',250,440,'#8dbb5a'],['hB',250,980,'#9b6fb5'],['hC',250,1530,'#e2a0a8'],['hD',2540,980,'#e8896b'],['hE',2090,1530,'#7fa8c9']].map(v=>B(v[0],'',v[1],v[2],house(v[3]),150,145,104))];
const bld=id=>BLD.find(b=>b.id==id);
let PLACE={광장:[1400,1050],꽃밭:[825,1870],놀이터:[1400,1840],사과밭:[2540,270],냇물:null};
BLD.forEach(b=>{if(b.name)PLACE[b.name]=[b.x,b.y-40]});
let BOARDS=[[1290,1180],[1260,570],[400,1150],[2400,1150],[1290,1680],[2190,590]];
let STUMPS=[[2110,270],[290,720],[1650,290],[2700,720],[2080,1880],[250,1860]];
let CHESTS=[[2700,170],[120,1960],[1660,700]];
let NPC={
 lib:{n:'사서 선생님',x:1500,y:530,look:{hair:3,hc:1,ccol:'#4f86b0',glass:1,nobag:1}},
 post:{n:'집배원 아저씨',x:545,y:1580,look:{hair:0,hc:1,ccol:'#c8452f',hat:7,bag:0}},
 kid:{n:'민서',x:1050,y:1030,look:{hair:2,hc:0,cl:2,bag:2}},
 garden:{n:'정원사 아주머니',x:555,y:1765,look:{hair:1,hc:2,ccol:'#4fa36b',hat:1,nobag:1}},
 grandpa:{n:'할아버지',x:1500,y:1690,look:{hair:0,hcol:'#d9d4cc',ccol:'#8a7a5a',hat:8,beard:1,nobag:1}}
};
let TREES=[[90,120,1],[190,210,0],[330,130,1],[440,250,0],[90,330,1],[560,200,2],[680,130,0],[760,260,1],[1130,140,1],[1180,330,0],[1640,160,0],[1730,370,1],[1560,330,2],[2010,130,1],[2230,170,0],[2040,400,0],[2260,400,2],
 [110,640,0],[180,800,1],[390,700,2],[420,860,0],[610,650,0],[720,740,1],[640,900,2],[1130,680,0],[1190,860,2],[1130,570,1],[1530,700,1],[1590,860,0],[1720,900,2],[1570,600,0],[1990,650,1],[2060,800,0],[2190,720,2],[2400,620,0],[2560,700,1],[2400,820,2],[2740,900,0],
 [100,1190,0],[200,1320,1],[370,1290,2],[620,1180,1],[760,1290,0],[900,1190,2],[1060,1320,0],[1180,1200,1],[640,1330,0],[1500,1330,0],[1640,1220,1],[1720,1350,2],[2020,1180,0],[2130,1290,1],[2230,1400,0],[2420,1290,2],[2600,1220,0],[2720,1370,1],
 [110,1740,0],[400,1760,1],[400,1960,0],[1150,1760,2],[1200,1960,0],[1620,1760,0],[1700,1960,1],[1580,2000,2],[1990,1720,1],[2180,1780,0],[2200,2000,1],[2400,1760,0],[2420,1980,2],[300,2030,2]];
let APPLE=[];for(let i=0;i<4;i++)for(let j=0;j<3;j++)APPLE.push([2420+i*84,190+j*95,3]);

const inWater=(x,y)=>RG.id==4?cliff(x,y)||((x-1850)/135)**2+((y-2052)/44)**2<1||y>2052&&Math.abs(x-1850)<60:RG.id==3?((x-1400)/696)**2+((y-1000)/342)**2<1&&Math.abs(x-1800)>=36:RG.id==1&&Math.abs(x-sx(y))<58&&!(Math.abs(y-STONE)<30)&&!(Math.abs(y-BRIDGE)<36);
const blocked=(x,y)=>x<24||y<50||x>W-24||y>H-14||inWater(x,y)||SOLID.some(s=>x>s[0]&&x<s[2]&&y>s[1]&&y<s[3]);
/* ---------- 지역 모음 ---------- */
const REG={1:{id:1,name:'시작 마을',ROADS,PLACE,BLD,BOARDS,HIDE:STUMPS,hideSp:'stump',CHESTS,c0:0,NPC,TREES:[...TREES,...APPLE],learn:'learn',free:['letter','cat','dig','guide'],final:'final',frag:'frag',
  deco:[['slide',1335,1862],['swing',1490,1862]],gates:[{x:2740,y:1636,to:2,at:[190,1640]}],wall:[[1280,1815,1390,1866],[1440,1815,1540,1866],[1475,955,1555,985]],find:'보물상자는 길에서 떨어진 곳에 숨어 있어. 북동쪽 구석, 남서쪽 구석, 그리고 냇물 가까이를 찾아봐.'}};
{
 const F=(id,name,x,y,svg,w,h,cw,m)=>({...B(id,name,x,y,svg,w,h,cw),m});
 const bl=[F('tea','찻집',250,940,brick('찻집',160,'#6b7a52'),200,160,160),F('book','서점',800,390,brick('서점',180,'#5f6f86'),220,160,180),F('mail','우체국',800,940,civic('우체국',170,'#fdeedd','#d9654f'),210,170,170),
  F('bank','은행',2420,940,civic('은행',200,'#eef0ea','#5f7a8f'),240,170,200),F('drug','약국',800,1540,civic('약국',150,'#eef6ee','#3aa17a'),190,170,150),F('mus','박물관',1625,390,museum,350,190,290),F('market','시장',1625,940,hall,280,170,230),
  F('bus','버스 정류장',1625,1540,bus_,190,150,130),F('park','주차장',2420,400,post_('주차장'),100,96,40,[2420,320]),F('rice','논',700,1700,post_('논'),100,96,40,[700,1870]),F('field','밭',1560,1700,post_('밭'),100,96,40,[1560,1870]),F('orch','과수원',2420,1700,post_('과수원'),100,96,40,[2420,1870]),
  ...[['r1',250,390,'#9b6fb5'],['r2',1120,1540,'#eba534'],['r3',2050+370,1540,'#7fa8c9'],['r4',2650,390,'#8dbb5a'],['r5',1100,390,'#e8896b']].map(v=>F(v[0],'',v[1],v[2],house(v[3]),150,145,104))];
 const pl={};bl.forEach(b=>{if(b.name)pl[b.name]=b.m||[b.x,b.y-40]});
 const tr=[[100,150,1],[400,180,0],[560,120,2],[960,170,1],[1010,120,0],[1350,130,2],[1930,180,1],[2080,130,0],[2200,240,2],[2740,200,1],[100,560,0],[330,680,1],[640,600,2],[720,740,0],[960,660,1],[1060,800,2],[1330,620,0],[1420,790,1],[1760,640,2],[1850,760,0],[2180,700,1],[2350,620,0],[2560,720,2],[2700,620,1],[90,1180,1],[250,1290,0],[350,1200,2],[600,1260,1],[760,1180,0],[900,1380,2],[1060,1150,1],[1330,1260,0],[1480,1380,1],[1700,1220,2],[1880,1340,0],[2180,1200,1],[2320,1340,0],[2460,1180,2],[2700,1380,1],[2640,1130,0],[300,1780,1],[360,1960,0],[1080,1900,2],[1150,2030,0],[1260,1820,1],[1930,1800,2],[2060,1770,0]];
 const ap=[];for(let i=0;i<5;i++)for(let j=0;j<3;j++)ap.push([2250+i*86,1800+j*95,3]);
 REG[2]={id:2,name:'시장 거리',ROADS:[[0,500,130,450],[130,450,2800,450],[0,1050,130,1000],[130,1000,2800,1000],[0,1600,2800,1600],[450,450,450,2100],[1200,0,1200,1600],[2050,450,2050,2100]],PLACE:pl,BLD:bl,
  BOARDS:[[350,1540],[560,1110],[1100,560],[1950,1110],[2170,560],[1060,1710]],HIDE:[[560,720],[1500,700],[2260,810],[2560,1290],[1010,1280],[150,1930]],hideSp:'jar',CHESTS:[[2700,120],[120,740],[1900,1990]],c0:3,
  NPC:{chief:{n:'상인회장님',x:300,y:1680,look:{hair:0,hc:1,ccol:'#b8412f',glass:1,nobag:1}},book:{n:'책방 아저씨',x:905,y:480,look:{hair:4,hc:0,ccol:'#5f6f86',glass:1,nobag:1}},granny:{n:'떡집 할머니',x:1330,y:1075,look:{hair:3,hcol:'#d9d4cc',ccol:'#d98aa0',nobag:1}},
   maker:{n:'지도 제작자',x:650,y:1060,look:{hair:0,hc:2,ccol:'#4f7a68',hat:8,bag:0}},paint:{n:'화가 누나',x:1950,y:520,look:{hair:1,hc:4,ccol:'#9b6fb5',hat:3,nobag:1}},jiu:{n:'지우',x:1180,y:1690,look:{hair:4,hc:0,cl:1,bag:2}}},
  TREES:[...tr,...ap],learn:'learn2',free:['errand','survey','stick','design'],final:'final2',frag:'frag2',deco:[['st0',1325,935],['st1',1450,935],['st2',1800,935],['st3',1925,935],['cars',2420,310]],
  gates:[{x:100,y:1636,to:1,at:[2640,1640]},{x:1200,y:160,to:3,at:[1200,1960]}],wall:[[1265,880,1510,943],[1740,880,1985,943],[2300,290,2540,318]],find:'보물상자는 길에서 떨어진 곳에 숨어 있어. 북동쪽 구석, 서쪽 끝, 그리고 밭의 동쪽을 찾아봐.'};
}
{
 // 호수 공원: 지도 1cm = 세계 200px = 실제 100m. 각 장소의 발판(m)은 cm 눈금에 맞춰 놓았습니다.
 const at=[['매표소',2,5,255,935,120],['정자',2,2,400,340,150],['식물원',6,2,1200,340,224],['자전거 대여소',12,2,2400,340,150],['꽃시계',12,4,2545,830,110],['매점',12,8,2545,1640,108],['오리배 선착장',9,8,1650,1545,120],['야외 무대',2,8,400,1790,220]];
 const bl=at.map(([n,cx,cy,x,y,cw],i)=>({id:'k'+i,name:n,x,y,svg:PARK[n][0],w:PARK[n][1],h:PARK[n][2],cw,door:[cx*200,cy*200],m:[cx*200,cy*200]})),pl={};bl.forEach(b=>pl[b.name]=b.m);
 REG[3]={id:3,name:'호수 공원',ROADS:[[0,1000,400,1000],[1200,1600,1200,2100],[400,400,2400,400],[400,1600,2400,1600],[400,400,400,1600],[2400,400,2400,1600],[1800,400,1800,1600]],PLACE:pl,BLD:bl,BOARDS:[[500,1100],[620,480],[1680,490],[2290,920],[2090,1690],[700,1690]],
  HIDE:[[1200,1400],[800,600],[1000,1400],[1410,1410],[600,600],[1000,600],[2180,640]],hideSp:'rock',CHESTS:[[2680,170],[110,1960],[2180,1960]],c0:6,
  NPC:{keeper:{n:'공원 지기',x:1100,y:1700,look:{hair:0,hc:1,ccol:'#3a8f86',hat:2,nobag:1}},sign:{n:'안내원 누나',x:1060,y:475,look:{hair:1,hc:0,ccol:'#4f86b0',hat:3,nobag:1}},det:{n:'꼬마 탐정',x:2270,y:480,look:{hair:4,hc:2,ccol:'#8a6a4a',hat:8,bag:1}},ranger:{n:'도장 아저씨',x:2290,y:1500,look:{hair:0,hc:1,ccol:'#9b6fb5',beard:1,nobag:1}},tour:{n:'여행객 아주머니',x:560,y:1690,look:{hair:3,hc:4,ccol:'#d9658a',hat:1,bag:1}}},
  TREES:[[120,200,1],[230,480,0],[700,160,1],[860,230,0],[980,140,2],[1480,200,0],[1580,130,1],[1950,200,2],[2080,130,0],[2200,230,1],[2740,620,0],[120,700,0],[260,760,1],[560,820,2],[560,1220,0],[700,1290,1],[620,1440,2],[2120,560,1],[2240,760,0],[2120,1290,2],[2250,1230,1],[2560,1080,0],[2700,1300,2],[2600,1420,1],[120,1250,1],[240,1420,0],[130,1620,2],[230,1900,0],[700,1960,1],[860,1800,0],[1000,1930,2],[1040,1800,1],[1350,1890,0],[1500,1770,2],[1660,1940,1],[1840,1800,0],[2080,1780,1],[2330,1900,2],[2500,1960,0],[2700,1860,1],[1480,520,2],[1600,560,0],[1500,1500,0]],
  learn:'learn3',free:['measure','tape','stamp','short'],final:'final3',frag:'frag3',deco:[['duck',1250,930],['duck',1540,1120],['duck',1020,1060]],gates:[{x:1200,y:2072,to:2,at:[1200,240]},{x:100,y:1036,to:4,at:[2590,1180]}],wall:[],find:'보물상자는 길에서 떨어진 곳에 숨어 있어. 북동쪽 구석, 남서쪽 구석, 그리고 매점의 남서쪽을 찾아봐.'};
}
/* 바위산의 높이: [서쪽 끝, 동쪽 끝, 북쪽 끝, 남쪽 끝]으로 적은 등고선(100m 간격). 서쪽은 좁고 동쪽은 넓습니다. */
const MT=[[[380,2000,330,1850],[450,1720,430,1600],[520,1440,530,1370],[590,1160,640,1170],[660,900,750,1000]],[[2070,2690,400,990],[2220,2540,530,850]],[[2130,2590,1500,1850]]];
const RING=MT.map(m=>m.map(([a,b,c,d])=>({x:(a+b)/2,y:(c+d)/2,rx:(b-a)/2,ry:(d-c)/2})));
const rOf=(e,x,y)=>Math.hypot((x-e.x)/e.rx,(y-e.y)/e.ry),dOf=(e,x,y)=>{const r=rOf(e,x,y)||.001;return(1-r)/(Math.hypot((x-e.x)/e.rx**2,(y-e.y)/e.ry**2)/r||1)};
// 어느 등고선 사이인지(n), 등고선 사이의 폭(gap), 높이(h)
function land(x,y){for(const m of RING){if(rOf(m[0],x,y)>=1)continue;let i=0;while(m[i+1]&&rOf(m[i+1],x,y)<1)i++;const a=dOf(m[i],x,y);if(!m[i+1])return{h:100*(i+1)+20*(1-rOf(m[i],x,y)),gap:400,n:i+1};const b=-dOf(m[i+1],x,y);return{h:100*(i+1)+100*a/(a+b),gap:a+b,n:i+1}}return{h:0,gap:999,n:0}}
const cliff=(x,y)=>land(x,y).gap<90;
const band=n=>n?`높이 ${n*100}m와 ${n*100+100}m 사이`:'높이가 100m보다 낮은 곳';
{
 const at=[['등산 안내소',640,1890,150],['산장',1830,1270,130],['약수터',1560,1290,100],['큰 절',1300,1080,180],['정상',780,870,50],['전망대',2385,690,80],['캠핑장',2300,1260,180]];
 const bl=at.map(([n,x,y,cw],i)=>({id:'g'+i,name:n,x,y,svg:HILL[n][0],w:HILL[n][1],h:HILL[n][2],cw,door:[x,y+32],m:[x,y]}));for(const[i,x,y,c]of[[1,2640,1890,'#e8896b'],[2,1180,1895,'#7fa8c9']])bl.push(B('gh'+i,'',x,y,house(c),150,145,104));
 const pl={};bl.forEach(b=>{if(b.name)pl[b.name]=b.m});
 REG[4]={id:4,name:'바위산',ROADS:[[0,1960,2800,1960],[1940,1960,1960,1620],[1960,1620,1860,1340],[1860,1340,1600,1350],[1600,1350,1330,1150],[1330,1150,1080,1010],[1080,1010,800,920],[1860,1340,2300,1320],[2300,1320,2385,750],[2300,1320,2800,1000],[260,1960,250,950]],PLACE:pl,BLD:bl,
  BOARDS:[[480,2030],[1600,2030],[1990,1400],[1430,1230],[2240,1380],[170,960]],HIDE:[[1440,1440],[1830,1000],[1120,560],[2560,1080],[980,1120],[2340,1640],[1340,1740]],hideSp:'cairn',CHESTS:[[2710,160],[1500,180],[160,640]],c0:9,
  flowers:[[2180,1120],[1930,1180],[1640,1560],[1620,960],[1200,1440],[1370,900],[1000,1250],[1080,900],[900,1110],[820,960]],
  NPC:{mguide:{n:'산 지기님',x:2490,y:1290,look:{hair:0,hcol:'#8d8a86',ccol:'#6f8f4f',hat:13,beard:1,bag:0}},spring:{n:'약수터 할아버지',x:1650,y:1320,look:{hair:0,hcol:'#d9d4cc',ccol:'#8a7a5a',beard:1,nobag:1}},bot:{n:'식물학자',x:1940,y:1270,look:{hair:3,hc:2,ccol:'#fffaf0',glass:1,bag:1}},hiker:{n:'등산객 할머니',x:790,y:2010,look:{hair:3,hcol:'#d9d4cc',ccol:'#d9658a',hat:1,bag:0}},forest:{n:'산림 대원',x:2170,y:1330,look:{hair:4,hc:1,ccol:'#e0722e',hat:4,bag:0}},artist:{n:'지도 화가',x:2480,y:740,look:{hair:1,hc:4,ccol:'#4f86b0',hat:8,bag:1}}},
  TREES:[[90,1800,0],[170,1520,1],[110,1250,1],[320,1560,0],[420,1740,1],[560,1700,0],[880,1780,1],[1030,1830,0],[1500,1860,1],[1660,1850,0],[90,900,1],[300,700,0],[120,430,1],[260,250,0],[480,170,1],[700,210,0],[960,200,1],[1250,230,0],[1700,200,1],[1900,330,0],[2050,160,1],[2300,230,0],[2500,160,1],[2000,560,1],[1900,820,0],[2060,1060,1],[2430,1080,0],[2720,1260,1],[2080,1560,0],[2060,1800,1],[2650,1420,1],[2720,1640,0],[2460,1880,0],[1500,700,0],[1330,620,1],[1700,1150,0],[1780,1500,1],[1450,1620,0],[1180,1640,1],[880,1480,0],[1300,1340,1],[1120,1250,0],[2180,640,0],[2600,820,1],[2280,560,1],[2440,1560,1],[2240,1720,0]],
  learn:'learn4',free:['alt','gentle','order','color'],final:'final4',frag:'frag4',deco:[],gates:[{x:2690,y:1108,to:3,at:[215,1085]}],wall:[],find:'보물상자는 산 둘레의 낮은 곳에 숨어 있어. 북동쪽 구석, 산의 북쪽, 그리고 절벽의 서쪽을 찾아봐.'};
}
let RG=REG[1];
function useRegion(n){RG=REG[n];({ROADS,PLACE,BLD,BOARDS,CHESTS,NPC,TREES}=RG);STUMPS=RG.HIDE;SOLID=[...RG.wall];
 BLD.forEach(b=>SOLID.push([b.x-b.cw/2-12,b.y-(b.cw<50?18:62),b.x+b.cw/2+12,b.y+8]));TREES.forEach(t=>SOLID.push([t[0]-15,t[1]-12,t[0]+15,t[1]+8]));
 BOARDS.forEach(t=>SOLID.push([t[0]-34,t[1]-12,t[0]+34,t[1]+6]));STUMPS.forEach(t=>SOLID.push([t[0]-28,t[1]-24,t[0]+28,t[1]+4]));CHESTS.forEach(t=>SOLID.push([t[0]-30,t[1]-24,t[0]+30,t[1]+4]));
 Object.values(NPC).forEach(n=>SOLID.push([n.x-18,n.y-12,n.x+18,n.y+6]));RG.gates.forEach(t=>SOLID.push([t.x-88,t.y-20,t.x-58,t.y+4],[t.x+58,t.y-20,t.x+88,t.y+4]))}
function stream(g,c,w){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let y=-30;y<=H+30;y+=20)y<0?g.moveTo(sx(y),y):g.lineTo(sx(y),y);g.stroke()}
function roads(g,c,w,dash){g.strokeStyle=c;g.lineWidth=w;g.setLineDash(dash||[]);g.beginPath();ROADS.forEach(r=>{g.moveTo(r[0],r[1]);g.lineTo(r[2],r[3])});g.stroke();g.setLineDash([])}
function drawGround(){
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  g.fillStyle='#d3d9a4';g.fillRect(0,0,W,H);
  g.strokeStyle='rgba(160,150,90,.22)';g.lineWidth=2;g.beginPath();for(let x=100;x<W;x+=100){g.moveTo(x,0);g.lineTo(x,H)}for(let y=100;y<H;y+=100){g.moveTo(0,y);g.lineTo(W,y)}g.stroke();
  const sh=(b,x,y)=>{g.shadowColor='rgba(74,52,32,.3)';g.shadowBlur=b;g.shadowOffsetX=x;g.shadowOffsetY=y},no=()=>{g.shadowColor='transparent'};
  const R1=RG.id==1;
  // 색종이 조각 언덕
  (RG.id==4?[]:RG.id==3?[[1400,1950,520,110],[2600,1250,150,200],[180,1400,130,180],[900,180,260,90],[2080,180,250,90]]:R1?[[250,200,230,150],[2560,290,230,200],[1000,740,200,100],[2100,1330,150,80],[300,1840,200,130]]:[[250,720,210,130],[900,680,190,100],[1650,690,260,110],[2500,700,230,130],[800,1280,250,120],[1620,1300,270,110],[2450,1270,260,120],[250,1920,170,130]]).forEach(v=>{if(!v[2])return;sh(6,3,4);g.fillStyle='#c2d08f';g.beginPath();g.ellipse(v[0],v[1],v[2],v[3],0,0,7);g.fill();no()});
  if(R1){sh(6,3,4);stream(g,'#fffdf6',132);no();stream(g,'#4f9fbf',122);stream(g,'#6fb9d0',84);stream(g,'#97d0dd',40)}
  if(RG.id==4)hills(g,sh,no);g.lineCap='round';sh(6,3,4);roads(g,'#fffaf0',66);no();roads(g,'#fffaf0',66);g.lineCap='butt';roads(g,'#dcc298',4,[18,16]);
  g.textAlign='center';if(R1){sh(8,4,5);g.fillStyle='#f3e3c0';g.beginPath();g.arc(PLAZA.x,PLAZA.y,PLAZA.r,0,7);g.fill();no();
  g.lineWidth=5;['#e9b99c','#fffaf0','#c9d6a0'].forEach((k,i)=>{g.strokeStyle=k;g.beginPath();g.arc(PLAZA.x,PLAZA.y,PLAZA.r-18-i*26,0,7);g.stroke()});
  g.fillStyle='#d9c08c';g.beginPath();g.arc(PLAZA.x,PLAZA.y,52,0,7);g.fill();g.fillStyle='#8a6a40';g.font='700 18px sans-serif';g.textAlign='center';g.fillText('마을 광장',PLAZA.x,PLAZA.y+6);
  // 징검다리와 넓은 다리
  const bx=sx(STONE);sh(5,3,4);for(let i=-2;i<=2;i++){g.fillStyle='#cfc7b8';g.beginPath();g.ellipse(bx+i*27,STONE+(i%2?5:-5),13,18,0,0,7);g.fill()}
  const cx=sx(BRIDGE);g.fillStyle='#c98f55';g.fillRect(cx-82,BRIDGE-40,164,80);no();g.fillStyle='#b27a43';for(let i=0;i<8;i++)g.fillRect(cx-80+i*21,BRIDGE-40,3,80);g.fillStyle='#8a5b3f';g.fillRect(cx-86,BRIDGE-46,172,9);g.fillRect(cx-86,BRIDGE+37,172,9);
  // 꽃밭 칸
  const F=FIELD;sh(6,3,4);g.fillStyle='#fffdf6';g.fillRect(F.x-8,F.y-8,F.c*F.s+16,F.r*F.s+16);no();
  const fc=['#e9604f','#f2c230','#d9658a','#9b6fb5','#fff'];for(let i=0;i<F.c;i++)for(let j=0;j<F.r;j++){g.fillStyle=(i+j)%2?'#b98d62':'#c79d72';g.fillRect(F.x+i*F.s+2,F.y+j*F.s+2,F.s-4,F.s-4);for(const[a,b]of[[16,18],[72,20],[18,72],[70,70]]){g.fillStyle=fc[(i*3+j*2+a)%5];for(let k=0;k<5;k++){g.beginPath();g.arc(F.x+i*F.s+a+Math.cos(k*1.257)*5,F.y+j*F.s+b+Math.sin(k*1.257)*5,4,0,7);g.fill()}g.fillStyle='#f6d868';g.beginPath();g.arc(F.x+i*F.s+a,F.y+j*F.s+b,3,0,7);g.fill()}}
  sh(5,3,3);g.fillStyle='#ecd9ae';g.beginPath();g.ellipse(1410,1850,180,75,0,0,7);g.fill();no();
  g.font='700 22px sans-serif';g.fillStyle='#7a5c38';g.fillText('꽃밭',F.x+F.c*F.s/2,F.y+F.r*F.s+36);g.fillText('놀이터',1410,1915);g.fillText('사과밭',2545,440);}else if(RG.id==2)market(g,sh,no);else if(RG.id==3)lake(g,sh,no);else hillNums(g);
  // 접힌 자국과 종이 결
  for(let i=1;i<4;i++){const x=W/4*i,q=g.createLinearGradient(x-30,0,x+30,0);q.addColorStop(0,'rgba(90,60,28,0)');q.addColorStop(.5,'rgba(90,60,28,.16)');q.addColorStop(.5,'rgba(255,255,255,.3)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(x-30,0,60,H)}
  for(let i=1;i<3;i++){const y=H/3*i,q=g.createLinearGradient(0,y-30,0,y+30);q.addColorStop(0,'rgba(90,60,28,0)');q.addColorStop(.5,'rgba(90,60,28,.16)');q.addColorStop(.5,'rgba(255,255,255,.3)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,y-30,W,60)}
  for(let i=0;i<9000;i++){g.fillStyle=i%2?'rgba(90,60,28,.10)':'rgba(255,255,255,.22)';g.fillRect(Math.random()*W,Math.random()*H,2,2)}
  return c;
}
const HC=['#dfe5b6','#b9d486','#e6dc84','#ecc27a','#d99a62','#b9744c'];
function rings(g,f){RING.forEach(m=>m.forEach((e,i)=>{g.beginPath();g.ellipse(e.x,e.y,e.rx,e.ry,0,0,7);f(i,e)}))}
function hills(g,sh,no){
  rings(g,i=>{sh(12,5,9);g.fillStyle=HC[i+1];g.fill();no();g.strokeStyle='#fffdf6';g.lineWidth=7;g.stroke()});
  // 가파른 서쪽 벼랑: 바위 무늬
  for(let i=0;i<26000;i++){const x=360+Math.random()*900,y=320+Math.random()*1350;if(!cliff(x,y))continue;g.strokeStyle=i%3?'rgba(110,82,58,.5)':'rgba(255,253,246,.5)';g.lineWidth=3;g.beginPath();g.moveTo(x-5,y+7);g.lineTo(x,y-5);g.lineTo(x+6,y+5);g.stroke()}
}
function hillNums(g){
  for(const[a,b,c,w]of[[141,50,'#fffdf6',66],[135,44,'#4f9fbf',61],[100,30,'#6fb9d0',42],[56,16,'#97d0dd',20]]){g.fillStyle=c;g.beginPath();g.ellipse(1850,2052,a,b,0,0,7);g.fill();g.fillRect(1850-w,2052,w*2,48)}
  g.font='700 24px sans-serif';g.textAlign='center';RING.forEach(m=>m.forEach((e,i)=>[-.6,1.25].forEach(t=>{const x=e.x+e.rx*Math.cos(t),y=e.y+e.ry*Math.sin(t);g.fillStyle='#fffdf6';g.beginPath();g.rect(x-38,y-17,76,34);g.fill();g.fillStyle='#8a4a2a';g.fillText((i+1)*100+'m',x,y+9)})));
}
// 지도 위의 등고선
function mapHills(g,fs,o){if(!o.lines)return;rings(g,i=>{if(o.col){g.fillStyle=(o.paint||HC)[i+1]||'#dfe5b6';g.fill()}});rings(g,()=>{g.strokeStyle='#a0562c';g.lineWidth=8;g.stroke()});}
function mapNums(g,fs,o){g.fillStyle='#7fc0d6';g.beginPath();g.ellipse(1850,2050,130,42,0,0,7);g.fill();g.fillRect(1800,2050,100,50);if(!o.lines)return;RING.forEach(m=>m.forEach((e,i)=>{const t=m.length>2?1.95:0,x=e.x+e.rx*Math.cos(t),y=e.y+e.ry*Math.sin(t)+fs(44)*.35;g.font=`700 ${fs(44)}px sans-serif`;g.textAlign='center';g.lineWidth=fs(44)/3;g.lineJoin='round';g.strokeStyle=o.col?(o.paint||HC)[i+1]||'#dfe5b6':'#dfe5b6';g.strokeText((i+1)*100,x,y);g.fillStyle='#8a3f1c';g.fillText((i+1)*100,x,y)}))}
function lake(g,sh,no){
  const E=(a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(1400,1000,a,b,0,0,7);g.fill()};sh(8,4,5);E(704,350,'#fffdf6');no();E(696,342,'#e9d6a5');E(672,320,'#4f9fbf');E(590,262,'#6fb9d0');E(440,180,'#97d0dd');
  g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=5;g.lineCap='round';[[900,960],[1120,820],[1300,1150],[1600,900],[1430,1010],[1950,1080]].forEach(([x,y])=>{g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+14,y-10,x+28,y);g.quadraticCurveTo(x+42,y+10,x+56,y);g.stroke()});
  sh(6,4,6);g.fillStyle='#c98f55';g.fillRect(1762,700,76,600);no();g.fillStyle='#b27a43';for(let y=710;y<1300;y+=24)g.fillRect(1762,y,76,3);g.fillStyle='#8a5b3f';g.fillRect(1756,700,9,600);g.fillRect(1835,700,9,600);
  BLD.forEach(b=>{const[x,y]=b.m;sh(4,2,3);g.fillStyle='#f2c230';g.beginPath();g.arc(x,y,30,0,7);g.fill();no();g.fillStyle='#fffdf6';g.beginPath();g.arc(x,y,21,0,7);g.fill();g.fillStyle='#cf5440';g.beginPath();g.arc(x,y,9,0,7);g.fill()});
}
function market(g,sh,no){
  // 시장 길: 바닥돌과 걸린 등
  sh(6,3,4);g.fillStyle='#f0d9b0';g.fillRect(1240,962,770,76);no();g.strokeStyle='#dcbb85';g.lineWidth=2;g.beginPath();for(let x=1240,i=0;x<2010;x+=35,i++){g.moveTo(x,962);g.lineTo(x,1038)}g.moveTo(1240,1000);g.lineTo(2010,1000);g.stroke();
  const box=(x,y,w,h,c)=>{sh(6,3,4);g.fillStyle='#fffdf6';g.fillRect(x-7,y-7,w+14,h+14);no();g.fillStyle=c;g.fillRect(x,y,w,h)};
  box(2270,250,300,90,'#b9b7ae');g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();for(let i=0;i<5;i++){g.moveTo(2297+i*61.5,252);g.lineTo(2297+i*61.5,338)}g.stroke();
  box(500,1740,400,270,'#8ec3c9');for(let i=0;i<3;i++){g.fillStyle='#b7a56c';g.fillRect(500,1826+i*90-4,400,7)}g.fillRect(697,1740,7,270);g.strokeStyle='#4f9a58';g.lineWidth=4;g.beginPath();for(let x=522;x<895;x+=32)for(let y=1765;y<2005;y+=30){if(Math.abs(y%90-40)<6)continue;g.moveTo(x-5,y-9);g.lineTo(x,y+4);g.lineTo(x+5,y-9);g.moveTo(x,y-12);g.lineTo(x,y+4)}g.stroke();
  box(1370,1740,380,270,'#b98558');for(let i=0;i<8;i++){const y=1752+i*33;g.fillStyle='#9a6a42';g.fillRect(1370,y+14,380,9);for(let x=1388;x<1745;x+=36){g.fillStyle='#6fae4f';g.beginPath();g.arc(x,y+6,10,0,7);g.fill();g.fillStyle='#93cc68';g.beginPath();g.arc(x-3,y+3,5,0,7);g.fill()}}
}
// 종이 지도. o:{here,hint:[x,y,r],compass,dot:[x,y],goal:[x,y],noStone}
function parkLab(lab,fs){for(const b of BLD){const[x,y]=b.m;if(x<600)lab(b.name,x-(y==1000?20:60),y==1000?y-60:y<1000?y-60:y+50+fs(56)*.7);else if(x>2300)lab(b.name,x+(b.name=='꽃시계'?200:40),y<500||y>1500?(y<500?y-60:y+50+fs(56)*.7):y+20);else lab(b.name,x,y<1000?y-60:y+50+fs(56)*.7)}lab('호수',1250,1020,'#2c6c88')}
// 지도 자: 첫 점에 0을 맞추고 1cm마다 눈금과 숫자를 그립니다.
function ruler(g,r,fs){const[p,q]=r,dot=(a)=>{g.fillStyle='#1f6fb5';g.strokeStyle='#fff';g.lineWidth=8;g.beginPath();g.arc(a[0],a[1],26,0,7);g.stroke();g.fill()};if(q){const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),n=Math.max(2,Math.ceil(L/200-.02)+1),sz=fs(50),w=sz*2.1;let up=p[1]>1500?-1:1;if(Math.abs(dy)>Math.abs(dx))up=(p[0]>1400)==(dy>0)?1:-1;
  g.save();g.translate(p[0],p[1]);const an=Math.atan2(dy,dx);g.rotate(an);g.fillStyle='rgba(255,226,120,.93)';g.strokeStyle='#8a6a20';g.lineWidth=6;const y0=up>0?0:-w;g.fillRect(-24,y0,n*200+48,w);g.strokeRect(-24,y0,n*200+48,w);g.strokeStyle='#3d2a1c';for(let i=0;i<=n*2;i++){g.lineWidth=i%2?5:9;g.beginPath();g.moveTo(i*100,0);g.lineTo(i*100,up*(i%2?w*.22:w*.4));g.stroke()}
  g.fillStyle='#3d2a1c';g.font=`700 ${sz}px sans-serif`;g.textAlign='center';for(let i=0;i<=n;i++){g.save();g.translate(i*200,up*w*.7);g.rotate(-an);g.fillText(i,0,sz*.36);g.restore()}g.restore();dot(q)}dot(p)}
function drawMap(cv,o={}){
  const bw=cv.clientWidth||800,d=Math.min(devicePixelRatio||1,2);cv.width=bw*d;cv.height=bw*d*H/W;const g=cv.getContext('2d'),k=cv.width/W;g.scale(k,k);
  const fs=px=>Math.max(px,13*d/k);
  g.fillStyle='#f4ebcf';g.fillRect(0,0,W,H);g.fillStyle='#dfe5b6';o.whole?g.fillRect(0,0,W,H):g.fillRect(20,20,W-40,H-40);
  const ho={lines:o.lines??!!S.seen.hill,col:o.col??!!S.stars.color,paint:o.paint};if(RG.id==4)mapHills(g,fs,ho);
  if(RG.id==1)stream(g,'#7fc0d6',100);g.lineCap='round';roads(g,'#c9ae7c',60);roads(g,'#fffaf0',48);g.lineCap='butt';
  if(RG.id==1){g.fillStyle='#f3dcae';g.strokeStyle='#c9ae7c';g.lineWidth=8;g.beginPath();g.arc(PLAZA.x,PLAZA.y,110,0,7);g.fill();g.stroke();
  for(let i=-2;i<=2;i++){g.fillStyle='#8f877a';g.beginPath();g.arc(sx(STONE)+i*30,STONE,12,0,7);g.fill()}
  g.fillStyle='#c98f55';g.fillRect(sx(BRIDGE)-70,BRIDGE-38,140,76);g.strokeStyle='#8a5b3f';g.lineWidth=8;g.strokeRect(sx(BRIDGE)-70,BRIDGE-38,140,76);
  g.fillStyle='#d79ab0';g.fillRect(FIELD.x,FIELD.y,FIELD.c*FIELD.s,FIELD.r*FIELD.s);g.fillStyle='#ecd9ae';g.beginPath();g.ellipse(1410,1850,170,80,0,0,7);g.fill();
  g.fillStyle='#b7cf86';g.beginPath();g.ellipse(2545,270,210,170,0,0,7);g.fill();APPLE.forEach(a=>{g.fillStyle='#d2473c';g.beginPath();g.arc(a[0],a[1]-20,15,0,7);g.fill()})}
  else if(RG.id==3){g.fillStyle='#7fc0d6';g.beginPath();g.ellipse(1400,1000,690,336,0,0,7);g.fill();g.fillStyle='#c98f55';g.fillRect(1770,690,60,620)}
  else if(RG.id==2)[[500,1740,400,270,'#bcdcdc'],[1370,1740,380,270,'#e0c9a6'],[2210,1740,420,270,'#c5dba0'],[2270,250,300,90,'#d5d3ca'],[1240,962,770,76,'#f3dcae']].forEach(v=>{g.fillStyle=v[4];g.fillRect(v[0],v[1],v[2],v[3])});
  const lab=(t,x,y,c='#3d2a1c')=>{g.font=`700 ${fs(56)}px Jua,'Noto Sans KR','Noto Sans CJK KR',sans-serif`;g.textAlign='center';g.lineWidth=fs(56)/4;g.strokeStyle='#fffdf2';g.lineJoin='round';g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)};
  BLD.forEach(b=>{if(RG.id>1&&b.name)return;const w=b.name?b.cw*.72:78,h=b.name?100:56,y=b.y-30;g.fillStyle=b.name?'#d9654f':'#b9936a';g.strokeStyle='#6d4a30';g.lineWidth=7;g.beginPath();g.rect(b.x-w/2,y-h/2,w,h);g.moveTo(b.x-w/2-14,y-h/2);g.lineTo(b.x,y-h/2-h*.55);g.lineTo(b.x+w/2+14,y-h/2);g.closePath();g.fill();g.stroke()});
  BOARDS.forEach(p=>{g.fillStyle='#3f7ea6';g.fillRect(p[0]-20,p[1]-34,40,28);g.fillRect(p[0]-4,p[1]-8,8,24)});
  if(RG.id==1){BLD.forEach(b=>b.name&&lab(b.name,b.x,b.y+(b.y==430||b.y==440?-170:-130)+(b.id=='school'?0:0)));
  lab('광장',1400,1070);lab('꽃밭',825,1890);lab('놀이터',1410,1870);lab('사과밭',2545,290);lab('냇물',sx(1330)+10,1330,'#2c6c88')}
  else if(RG.id==3){BLD.forEach(b=>{g.fillStyle='#fffdf6';g.strokeStyle='#cf5440';g.lineWidth=12;g.beginPath();g.arc(b.m[0],b.m[1],22,0,7);g.fill();g.stroke()});if(!o.ruler||o.ruler.length<2)parkLab(lab,fs)}
  else if(RG.id==4)mapNums(g,fs,ho),BLD.forEach(b=>{if(!b.name)return;const[x,y]=b.m;g.fillStyle='#fffdf6';g.strokeStyle='#cf5440';g.lineWidth=11;g.beginPath();if(b.name=='정상'){g.moveTo(x,y-34);g.lineTo(x-30,y+20);g.lineTo(x+30,y+20);g.closePath();g.fillStyle='#cf5440';g.fill()}else{g.arc(x,y,20,0,7);g.fill();g.stroke()}lab(b.name,x,y-46)})
  else BLD.forEach(b=>{if(!b.name)return;const[x,y]=PLACE[b.name],q=Math.max(120,30*d/k),n=(o.blank||[]).indexOf(b.name);g.fillStyle='#fffdf6';g.strokeStyle=n<0?'#6d4a30':'#cf5440';g.lineWidth=7;g.beginPath();g.rect(x-q/2,y-q/2,q,q);g.fill();g.stroke();
    const put=o.put&&o.put[n],nm=n<0?b.name:put;if(nm)g.drawImage(SYI[nm],x-q/2,y-q/2,q,q);else{g.font=`700 ${q*.62}px Jua,'Noto Sans KR','Noto Sans CJK KR',sans-serif`;g.textAlign='center';g.fillStyle='#cf5440';g.fillText(n+1,x,y+q*.22)}});
  // 방위표 자리: 찾기 전에는 찢어져 있습니다.
  if(o.compass){const x=RG.id==1?2560:RG.id==2?2585:RG.id==4?1860:2625,y=RG.id==1?1880:RG.id==2?1290:RG.id==4?200:1170;g.strokeStyle='#4a3426';g.fillStyle='#e2574c';g.lineWidth=12;g.beginPath();g.moveTo(x,y+115);g.lineTo(x,y-70);g.moveTo(x-95,y+20);g.lineTo(x+95,y+20);g.stroke();g.beginPath();g.moveTo(x,y-125);g.lineTo(x-34,y-55);g.lineTo(x+34,y-55);g.fill();lab('북',x,y-135);lab('남',x,y+175);lab('서',x-135,y+40);lab('동',x+135,y+40)}
  else if(!o.whole){g.fillStyle='#8d7553';g.beginPath();[[2330,H],[2350,2000],[2325,1940],[2372,1890],[2360,1830],[2410,1800],[2420,1745],[2490,1760],[2540,1705],[2610,1730],[2660,1690],[2730,1710],[W,1680],[W,H]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill();g.strokeStyle='#fffdf6';g.lineWidth=14;g.stroke();lab('?',2580,1950)}
  if(o.whole);else if(RG.id==3){if(S.frag3){g.fillStyle='#fffdf6';g.fillRect(1880,1800,800,230);g.strokeStyle='#4a3426';g.lineWidth=7;g.strokeRect(1880,1800,800,230);for(let i=0;i<2;i++){g.fillStyle=i?'#fffdf6':'#4a3426';g.fillRect(2080+i*200,1905,200,24)}g.strokeRect(2080,1905,400,24);lab('0',2080,1890);lab('100',2280,1890);lab('200m',2490,1890);lab('1cm = 100m',2280,2005)}
    else{g.fillStyle='#8d7553';g.beginPath();[[1830,H],[1850,1950],[1900,1900],[1890,1840],[1980,1800],[2080,1825],[2180,1780],[2300,1815],[2420,1785],[2540,1820],[2640,1790],[2700,1850],[2690,1960],[2740,H]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill();g.strokeStyle='#fffdf6';g.lineWidth=14;g.stroke();lab('축척 ?',2290,1970)}}
  if(RG.id==4&&!o.whole){if(S.frag4){g.fillStyle='#fffdf6';g.strokeStyle='#4a3426';g.lineWidth=7;g.beginPath();g.rect(50,50,400,470);g.fill();g.stroke();const sm=(t,x,y)=>{g.font='700 46px sans-serif';g.textAlign='center';g.fillStyle='#3d2a1c';g.fillText(t,x,y)};sm('높이(m)',250,118);for(let i=5;i>=0;i--){const y=150+(5-i)*58;g.fillStyle=HC[i];g.fillRect(90,y,110,48);g.strokeStyle='#a0562c';g.lineWidth=4;g.strokeRect(90,y,110,48);sm(i?i*100+'~':'0~',310,y+40)}}
    else{g.fillStyle='#8d7553';g.beginPath();[[0,0],[500,0],[470,90],[505,160],[450,230],[480,320],[400,360],[380,440],[290,420],[200,470],[120,440],[0,480]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill();g.strokeStyle='#fffdf6';g.lineWidth=14;g.stroke();lab('높이 ?',235,250)}
    if(S.frag3){g.strokeStyle='#4a3426';g.lineWidth=6;for(let i=0;i<2;i++){g.fillStyle=i?'#fffdf6':'#4a3426';g.fillRect(2150+i*200,2044,200,20);g.strokeRect(2150+i*200,2044,200,20)}lab('0',2120,2070);lab('200m',2640,2070)}}
  if(o.route){g.strokeStyle='#8a3fb0';g.lineWidth=26;g.lineJoin='round';g.lineCap='round';g.beginPath();o.route.forEach((p,i)=>i?g.lineTo(p[0]*200,p[1]*200):g.moveTo(p[0]*200,p[1]*200));g.stroke()}
  if(o.ruler&&o.ruler.length)ruler(g,o.ruler,fs);if(RG.id==3&&o.ruler&&o.ruler.length>1)parkLab(lab,fs);
  if(o.hint){g.strokeStyle='#e2574c';g.lineWidth=16;g.setLineDash([40,26]);g.beginPath();g.arc(o.hint[0],o.hint[1],o.hint[2]||150,0,7);g.stroke();g.setLineDash([])}
  const pin=(x,y,c,t)=>{const s=Math.max(1,11*d/k/46);g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.strokeStyle='#fff';g.lineWidth=10;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-60,-70,-50,-130,0,-130);g.bezierCurveTo(50,-130,60,-70,0,0);g.stroke();g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,-82,18,0,7);g.fill();g.restore();if(t)lab(t,x,y+fs(56)+8,c)};
  if(o.here)pin(o.here[0],o.here[1],'#1f6fb5','현재 위치');if(o.goal)pin(o.goal[0],o.goal[1],'#3f9c5f','도착');if(o.dot)pin(o.dot[0],o.dot[1],'#e2574c','할아버지');
}

const SYI={};const loadSym=()=>Promise.all(Object.keys(SYM).map(n=>new Promise(ok=>{const i=new Image();i.onload=i.onerror=ok;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="144" height="144" viewBox="-24 -24 48 48">${SYM[n]}</svg>`);SYI[n]=i})));
