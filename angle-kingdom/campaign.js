"use strict";
/* Campaign: observe -> manipulate -> test -> restore. The 8 chapters and
   24 stage IDs are preserved so existing stars and resources remain usable. */
const stageMap=Object.fromEntries(ST.map(s=>[s.id,s]));
Object.assign(stageMap['1-1'],{desc:'멈춘 풍차의 두 날개를 직각(90°)으로 맞추고 작동시켜 보세요.'});
Object.assign(stageMap['1-3'],{desc:'A와 B는 막대의 길이와 색깔이 달라요. 겹쳐 보며 두 각을 비교하세요.',hints:['두 각의 꼭짓점과 한 변을 겹쳐 보세요.','막대 끝의 길이보다 두 변이 향하는 방향을 살펴보세요.','각의 크기는 두 변이 벌어진 정도로 결정돼요.']});
Object.assign(stageMap['2-1'],{desc:'다리에 놓인 A, B, C 막대 중 벌어진 정도가 가장 큰 것을 찾아요. 길이가 달라도 각은 벌어진 정도로 비교해요.',options:['A','B','C'],target:1,hints:['변의 길이가 아니라 벌어진 정도를 보세요.','겹쳐 보기로 두 변을 포개 보세요.','B가 가장 많이 벌어졌어요.']});
Object.assign(stageMap['2-2'],{desc:'세 회전문의 각을 직접 비교해서 작은 것부터 차례로 골라 주세요.',options:['A','B','C'],target:0,hints:['각의 크기는 벌어진 정도예요.','겹쳐 보기를 사용해 보세요.','C, A, B 순서예요.']});
Object.assign(stageMap['4-1'],{desc:'세 문 중 예각 모양의 문을 찾아 열어 주세요.',options:['A 문','B 문','C 문'],target:0,hints:['예각은 직각보다 작은 각이에요.','직각은 90°예요.','A 문을 살펴보세요.']});
Object.assign(stageMap['4-2'],{desc:'다리 지지대의 각을 보고 예각·직각·둔각 중에서 고르세요.',options:['예각','직각','둔각'],target:2,hints:['직각 모양과 비교해 보세요.','직각보다 크고 180°보다 작아요.','둔각입니다.']});
Object.assign(stageMap['4-3'],{desc:'출발대와 도착대를 잇는 경사로를 45°로 맞추고 작동 시험을 눌러 구슬을 굴려 보세요.',hints:['수평 기준선과 경사로가 이루는 각을 보세요.','45°는 직각의 절반이에요.','경사로를 45°로 맞추면 높은 출발대에 연결돼요.']});
Object.assign(stageMap['5-1'],{desc:'숫자 없이 70°에 가깝게 조절한 뒤 각도기로 재어 정확하게 수리하세요.',hints:['직각보다 조금 작아요.','먼저 눈으로 어림하고 나서 측정해 보세요.','목표는 70°예요.']});
Object.assign(stageMap['5-2'],{desc:'135°를 어림해 바람 장치를 조절하고 각도기로 재어 확인하세요.',hints:['직각과 평각 사이를 생각해 보세요.','어림을 기록하면 각도기가 나와요.','135°에 맞추세요.']});
Object.assign(stageMap['7-1'],{desc:'삼각형의 세 꼭짓점 각도를 직접 재고, 각 조각을 모아 합을 발견하세요.',hints:['세 꼭짓점을 하나씩 측정하세요.','각 조각을 한 점에 모아 보세요.','조각은 한 직선을 이루어요.']});
Object.assign(stageMap['8-1'],{desc:'성벽 사각형의 네 귀퉁이를 직접 재고 각 조각을 모아 합을 발견하세요.',hints:['네 꼭짓점의 각을 차례로 재세요.','사각형을 대각선으로 나누면 삼각형 2개가 돼요.','네 각을 모으면 한 바퀴가 됩니다.']});
for(const id of ['7-2','7-3','8-2','8-3'])stageMap[id].desc+=' 알맞은 각으로 지지대를 조절해 구조물을 완성하세요.';

const oldMap=map;
map=function(){
  oldMap();
  document.querySelectorAll('.region-card').forEach((b,i)=>{
    const n=ST.filter(s=>s.ch===i+1&&save.cleared[s.id]).length;
    const v=document.createElement('span');v.className='restoration-chip '+(n===3?'complete':'');v.textContent=n===3?'복원 완료':n+'/3 복원';b.append(v);b.classList.toggle('region-restored',n===3);
  });
};
const oldCodex=codex;
codex=function(){
  oldCodex();
  const facts=['각의 크기는 두 변이 벌어진 정도로 결정돼요.','변의 길이가 달라도 각을 포개어 크기를 비교할 수 있어요.','중심을 꼭짓점에, 밑변의 0° 눈금을 한 변에 맞추고 다른 변이 가리키는 눈금을 읽어요.','예각: 0°보다 크고 90°보다 작음 · 직각: 90° · 둔각: 90°보다 크고 180°보다 작음','직각(90°), 평각(180°)과 비교해서 어림한 뒤 각도기로 재어요.','같은 방향은 더하고 반대 방향은 빼요.','삼각형의 세 각을 모으면 한 직선(180°)이 돼요.','사각형은 대각선으로 삼각형 두 개로 나눌 수 있어요. 네 각의 합은 360°예요.'];
  document.querySelectorAll('.codex-card').forEach((b,i)=>{const p=document.createElement('p');p.className='codex-fact';p.textContent=facts[i];b.lastElementChild.append(p)})
};
const origTeacher=teacher;
teacher=function(){
  origTeacher();
  $('teacher-summary').innerHTML+='<div class="teacher-detail">'+CH.map((c,i)=>{const a=ST.filter(s=>s.ch===i+1);return '<div><b>'+(i+1)+'. '+c[1]+'</b>'+a.map(s=>{const x=save.cleared[s.id];return '<small>'+s.id+' '+(x?'★'.repeat(x.stars||0)+' · 시도 '+(x.attempts||1)+' · 힌트 '+(x.hints||0):'미완료')+'</small>'}).join('')+'</div>'}).join('')+'</div>';
};

const pBoard=$('puzzle-board'),pCanvas=$('pc');
pBoard.insertAdjacentHTML('beforeend','<div id="pro-controls" class="pro-controls" hidden><span id="pro-status">중심과 0°를 맞추세요</span><div><button class="btn cream small" onclick="Puzzle.turnTool(-10)">↺ 10°</button><button class="btn cream small" onclick="Puzzle.turnTool(10)">↻ 10°</button><button class="btn cream small" onclick="Puzzle.turnTool(-1)">−1°</button><button class="btn cream small" onclick="Puzzle.turnTool(1)">+1°</button></div></div>');
const pieceColors=['#e8b844','#66ae79','#df8257','#7ca7d1'];
// Canvas text uses CSS-pixel board dimensions, not the device pixel ratio.
// A minimum size preserves readability on small screens; larger workbenches
// get larger labels. Fit only when a label would exceed its allocated space.
function boardFont(w,h,min=18,max=30){return Math.round(clamp(Math.min(w/34,h/24),min,max))}
function fitBoardText(c,label,x,y,size,maxWidth,color='#5a3d23'){
 c.save();c.font='bold '+size+'px sans-serif';
 const measured=c.measureText(label).width;
 if(measured>maxWidth)size=Math.max(12,Math.floor(size*maxWidth/measured));
 textAt(c,label,x,y,size,color);c.restore();
}
function boardTag(c,label,x,y,size,w,h,ink,border,fill='#fffaf0'){
 c.save();c.font='bold '+size+'px sans-serif';
 const pad=Math.max(8,Math.round(size*.46)),limit=Math.max(30,w-16-2*pad);
 if(c.measureText(label).width>limit){size=Math.max(12,Math.floor(size*limit/c.measureText(label).width));c.font='bold '+size+'px sans-serif'}
 const bw=c.measureText(label).width+pad*2,bh=size+Math.max(10,Math.round(size*.55));
 x=clamp(x,bw/2+7,w-bw/2-7);y=clamp(y,bh/2+7,h-bh/2-7);
 round(c,x-bw/2,y-bh/2,bw,bh,Math.min(10,bh*.3));c.fillStyle=fill;c.fill();c.strokeStyle=border;c.lineWidth=2;c.stroke();
 textAt(c,label,x,y,size,ink);c.restore();
}

// Angle values are always CSS-pixel-sized, independent of diagram scale.
// Keep badges clear of the vertices, with an unobtrusive leader when needed.
function diagramAngleSize(w,h){return Math.round(clamp(Math.min(w/25,h/17),22,36))}
function angleTagLayout(c,specs,bounds,size){
 const placed=[],gap=5;
 c.save();c.font='bold '+size+'px sans-serif';
 const inside=(p,poly)=>{const signs=poly.map((a,i)=>{const b=poly[(i+1)%poly.length];return (b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])});return signs.every(x=>x>=0)||signs.every(x=>x<=0)};
 const overlaps=(r,q)=>Math.abs(r.x-q.x)<(r.w+q.w)/2+gap&&Math.abs(r.y-q.y)<(r.h+q.h)/2+gap;
 for(const spec of specs){
  const bw=Math.ceil(c.measureText(spec.label).width)+18,bh=size+12,b=spec.bounds||bounds;
  const [ax,ay]=spec.anchor,dir=spec.dir||[0,-1],theta=Math.atan2(dir[1],dir[0]);
  const candidates=[];const add=(xx,yy,rank)=>{
   const x=clamp(xx,b.x+bw/2,b.x+b.w-bw/2),y=clamp(yy,b.y+bh/2,b.y+b.h-bh/2);
   const r={...spec,x,y,w:bw,h:bh,size};
   const corners=[[x-bw/2-3,y-bh/2-3],[x+bw/2+3,y-bh/2-3],[x+bw/2+3,y+bh/2+3],[x-bw/2-3,y+bh/2+3]];
   const inPoly=spec.poly&&corners.every(p=>inside(p,spec.poly));
   const anyInside=spec.poly&&corners.some(p=>inside(p,spec.poly));
   const penalty=spec.preferInside?(inPoly?0:anyInside?180:90):anyInside?100:0;
   const dx=Math.max(0,Math.abs(x-ax)-bw/2),dy=Math.max(0,Math.abs(y-ay)-bh/2);
   const anchorPenalty=Math.hypot(dx,dy)<12?240:0;
   const collision=placed.filter(q=>overlaps(r,q)).length;
   candidates.push({r,score:collision*100000+penalty+anchorPenalty+Math.hypot(x-ax,y-ay)+rank});
  };
  for(const d of [1.6,2.1,2.7,3.4,4.3,5.4])for(const [i,offset] of [0,.38,-.38,.8,-.8,1.5,-1.5,Math.PI].entries())add(ax+Math.cos(theta+offset)*size*d,ay+Math.sin(theta+offset)*size*d,i*4);
  // A narrow phone or very small corner piece may need a nearby outer label.
  for(let yy=b.y+bh/2;yy<=b.y+b.h-bh/2+.1;yy+=Math.max(12,bh*.65))for(let xx=b.x+bw/2;xx<=b.x+b.w-bw/2+.1;xx+=Math.max(15,bw*.55))add(xx,yy,36);
  candidates.sort((a,b)=>a.score-b.score);placed.push(candidates[0].r);
 }
 // If a tight panel cannot fit all labels at their preferred positions,
 // reserve a regular non-overlapping grid and match each label to its nearest slot.
 if(placed.some((r,i)=>placed.slice(i+1).some(q=>overlaps(r,q)))){
  const groups=new Map();
  for(const tag of placed){const b=tag.bounds||bounds,key=[b.x,b.y,b.w,b.h].join('|');if(!groups.has(key))groups.set(key,{b,tags:[]});groups.get(key).tags.push(tag)}
  for(const {b,tags} of groups.values()){
   if(!tags.some(t=>placed.some(q=>q!==t&&overlaps(t,q))))continue;
   const maxW=Math.max(...tags.map(t=>t.w)),maxH=Math.max(...tags.map(t=>t.h));
   const cols=Math.max(1,Math.floor((b.w+gap)/(maxW+gap))),rows=Math.max(1,Math.floor((b.h+gap)/(maxH+gap)));
   const slots=[];
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)slots.push({x:cols===1?b.x+b.w/2:b.x+maxW/2+i*(b.w-maxW)/(cols-1),y:rows===1?b.y+b.h/2:b.y+maxH/2+j*(b.h-maxH)/(rows-1)});
   if(slots.length<tags.length)continue;
   for(const t of tags){
    slots.sort((u,v)=>Math.hypot(u.x-t.anchor[0],u.y-t.anchor[1])-Math.hypot(v.x-t.anchor[0],v.y-t.anchor[1]));
    const q=slots.shift();t.x=q.x;t.y=q.y;
   }
  }
 }
 c.restore();return placed;
}
function drawAngleTags(c,specs,bounds,size){
 const tags=angleTagLayout(c,specs,bounds,size);
 for(const t of tags){
  const [ax,ay]=t.anchor,dx=t.x-ax,dy=t.y-ay;
  if(Math.hypot(dx,dy)>size*.9){
   const k=Math.min(t.w/2/(Math.abs(dx)||1e-6),t.h/2/(Math.abs(dy)||1e-6),1);
   line(c,ax,ay,t.x-dx*k,t.y-dy*k,'#8b6e49',1.6);
  }
 }
 for(const t of tags){
  c.save();round(c,t.x-t.w/2,t.y-t.h/2,t.w,t.h,8);c.fillStyle='#fff9e8';c.fill();
  c.strokeStyle=t.color||'#987047';c.lineWidth=2;c.stroke();textAt(c,t.label,t.x,t.y,t.size,'#4b3523');c.restore();
 }
 return tags;
}
function vertexTag(v,poly,i,label,preferInside=true){
 const center=centerPoly(poly);
 return {anchor:v,dir:preferInside?[center[0]-v[0],center[1]-v[1]]:[v[0]-center[0],v[1]-center[1]],poly,label,color:pieceColors[i],preferInside};
}

const vertexName=i=>'ABCD'[i];
const polyName=a=>a.length===3?'삼각형':'사각형';
const countWord=a=>a.length===3?'세':'네';
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const toward=(a,b,d)=>{const l=distance(a,b)||1;return [a[0]+(b[0]-a[0])*d/l,a[1]+(b[1]-a[1])*d/l]};
function pathPoly(c,pts){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()}
function centerPoly(pts){return pts.reduce((a,p)=>[a[0]+p[0]/pts.length,a[1]+p[1]/pts.length],[0,0])}
function fitPolyPoints(a,box,pad=20){
 const pts=polyPoints(a),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),mnX=Math.min(...xs),mxX=Math.max(...xs),mnY=Math.min(...ys),mxY=Math.max(...ys);
 const k=Math.max(1,Math.min((box.w-2*pad)/(mxX-mnX),(box.h-2*pad)/(mxY-mnY)));
 return pts.map(([x,y])=>[box.x+box.w/2+(x-(mnX+mxX)/2)*k,box.y+box.h/2+(y-(mnY+mxY)/2)*k]);
}
function direction(pts,i){const a=pts[i],b=pts[(i+1)%pts.length];return Math.round(Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI)}
function measuringPoly(p,w,h){
 const a=p.s.poly,raw=polyPoints(a),n=a.length,active=p.vertex;
 const key=[p.s.id,active,w,h].join('|');
 if(!p.pOn){
  const pts=fitPolyPoints(a,{x:12,y:46,w:w-24,h:h-90},Math.max(34,Math.min(65,w*.14))),v=pts[active];
  return {pts,x:v[0],y:v[1],base:direction(pts,active),a:a[active],r:Math.min(215,w*.32,h*.32),L:distance(v,pts[(active+1)%n]),polygon:true}
 }
 if(p.measureLayout?.key===key)return p.measureLayout.model;
 // Keep one full polygon in view; reserve room for the rotated semicircle at every corner.
 const box={x:14,y:48,w:w-28,h:Math.max(80,h-132)};
 const r=Math.max(38,Math.min(215,(box.w-22)*.44,(box.h-18)*.45));
 const margin=26;
 function bounds(k,i){
  const pts=raw.map(([x,y])=>[x*k,y*k]),v=pts[i],base=direction(pts,i);
  const xs=pts.flatMap(q=>[q[0]-margin,q[0]+margin]),ys=pts.flatMap(q=>[q[1]-margin,q[1]+margin]);
  // Fit either valid zero endpoint, including a small starting rotation.
  const alternate=base-a[i]+180;
  for(const rot of [base,base+10,alternate,alternate+10])for(let t=0;t<=180;t+=5){
   const theta=rad(rot-t);xs.push(v[0]+r*Math.cos(theta)-16,v[0]+r*Math.cos(theta)+16);ys.push(v[1]+r*Math.sin(theta)-16,v[1]+r*Math.sin(theta)+16)
  }
  return {pts,x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys)};
 }
 let lo=1,hi=Math.max(w,h)*2;
 for(let j=0;j<24;j++){const k=(lo+hi)/2;if(a.every((_,i)=>{const b=bounds(k,i);return b.x1-b.x0<=box.w&&b.y1-b.y0<=box.h}))lo=k;else hi=k}
 const b=bounds(lo,active),dx=box.x+(box.w-b.x1+b.x0)/2-b.x0,dy=box.y+(box.h-b.y1+b.y0)/2-b.y0;
 const pts=b.pts.map(([x,y])=>[x+dx,y+dy]),v=pts[active],base=direction(pts,active);
 const model={pts,x:v[0],y:v[1],base,a:a[active],r,L:distance(v,pts[(active+1)%n]),polygon:true};p.measureLayout={key,model};return model;
}
function drawMeasurePoly(c,m,p){
 const pts=m.pts,n=pts.length,i=p.vertex;
 pathPoly(c,pts);c.fillStyle='#f6dfaa';c.fill();c.strokeStyle='#987047';c.lineWidth=2;c.stroke();
 const d=Math.min(...pts.map((v,j)=>distance(v,pts[(j+1)%n])))*.28;
 pts.forEach((v,j)=>{const corner=[v,toward(v,pts[(j+1)%n],d),toward(v,pts[(j+n-1)%n],d)];pathPoly(c,corner);c.fillStyle=pieceColors[j]+(j===i?'e8':'75');c.fill()});
 pts.forEach((v,j)=>beam(c,...v,...pts[(j+1)%n],j===i||((j+1)%n===i)?'#d3a24f':'#c79b64',m.r>130?10:6));
 pts.forEach((v,j)=>{c.beginPath();c.arc(...v,j===i?10:6,0,2*Math.PI);c.fillStyle=pieceColors[j];c.fill();c.lineWidth=j===i?3:1.5;c.strokeStyle=j===i?'#265e7c':'#956a38';c.stroke()});
}
function drawMeasureLabels(c,m,p,w,h){
 const size=diagramAngleSize(w,h);
 const specs=m.pts.map((v,i)=>vertexTag(v,m.pts,i,vertexName(i)+(p.measured[i]!==undefined?' '+p.measured[i]+'°':''),false));
 drawAngleTags(c,specs,{x:7,y:45,w:w-14,h:Math.max(60,h-52)},size);
 const v=m.pts[p.vertex];c.beginPath();c.arc(...v,11,0,2*Math.PI);c.strokeStyle='#1f638b';c.lineWidth=2.5;c.stroke();
}

function normAngle(a){return ((a+180)%360+360)%360-180}
// A physical semicircular protractor can start from either endpoint of its
// diameter. The opposite ray must still lie on the measuring semicircle.
function toolReading(m,rot){
 const rightRot=normAngle(m.base),leftRot=normAngle(m.base-m.a+180);
 const rightError=Math.abs(normAngle(rot-rightRot)),leftError=Math.abs(normAngle(rot-leftRot));
 const left=leftError<rightError;
 return {side:left?'left':'right',error:left?leftError:rightError,rotation:left?leftRot:rightRot,
   startRay:left?m.base-m.a:m.base,endRay:left?m.base:m.base-m.a};
}

function polyPoints(angles){
  if(angles.length===3){const A=rad(angles[0]),B=rad(angles[1]),C=rad(angles[2]),m=Math.sin(B)/Math.sin(C);return [[0,0],[1,0],[m*Math.cos(A),-m*Math.sin(A)]]}
  const f=rad(angles[0]),v=.70;return [[0,0],[1,0],[1,-v],[v/Math.tan(f),-v]];
}
function renderPoly(c,a,box,{active=-1,missing=-1,numbers=false,split=false,boardW=box.w,boardH=box.h}={}){
  const p=polyPoints(a),xs=p.map(v=>v[0]),ys=p.map(v=>v[1]),mnX=Math.min(...xs),mxX=Math.max(...xs),mnY=Math.min(...ys),mxY=Math.max(...ys);
  const k=Math.max(1,Math.min((box.w-30)/(mxX-mnX),(box.h-30)/(mxY-mnY))),cx=box.x+box.w/2,cy=box.y+box.h/2;
  const pts=p.map(([x,y])=>[cx+(x-(mxX+mnX)/2)*k,cy+(y-(mxY+mnY)/2)*k]);
  c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle='#fae4ad';c.fill();
  pts.forEach(([x,y],i)=>{let n=pts[(i+1)%pts.length];beam(c,x,y,n[0],n[1],'#c99a59',box.w<145?4:8)});
  if(split&&pts.length===4){c.save();c.setLineDash([7,5]);line(c,...pts[0],...pts[2],'#93602f',2.5);c.restore()}
  pts.forEach(([x,y],i)=>{c.beginPath();c.arc(x,y,i===active?9:5,0,7);c.fillStyle=pieceColors[i];c.fill();c.lineWidth=2;c.strokeStyle=i===active?'#226e99':'#895d2f';c.stroke()});
  const size=diagramAngleSize(boardW,boardH);
  const specs=pts.map((v,i)=>vertexTag(v,pts,i,numbers?(i===missing?'?°':a[i]+'°'):vertexName(i)));
  drawAngleTags(c,specs,{x:8,y:44,w:boardW-16,h:Math.max(65,box.y+box.h+size*.95-44)},size);
  return pts;
}
// 4-3: fixed banks and a real, continuous rolling surface. The moving
// straight plank connects to a circular tangent fillet at exactly 45 degrees.
function rampGeometry(w,h){
 const x=w*.44,y=h*.59,L=Math.min(w*.40,h*.42),theta=rad(45),r=clamp(L*.045,6,15),R=Math.max(L*.25,r*2.8);
 const cx=x-R*Math.sin(theta),cy=y-R*Math.cos(theta),floorY=cy+R;
 const highX=x+L*Math.cos(theta),highY=y-L*Math.sin(theta),bankX=x+L*1.035;
 const stopX=Math.max(r*3+8,cx-Math.min(L*.95,w*.30));
 return {x,y,L,theta,r,R,cx,cy,floorY,highX,highY,bankX,stopX};
}
// Idealized solid sphere: rolling acceleration is 5/7 g sin(theta).
// The curved center path is offset by the ball radius, not a floating sprite.
// Integrate the tangent speed on the bend, then use rolling resistance and an
// inelastic bumper collision on the horizontal run-out. All transitions share
// exactly the same position; the animation ends only after the ball comes to rest.
function rampMotion(g,progress){
 const {x,y,L,theta,r,R,cx,cy,floorY,stopX}=g,gravity=3.15*L,rollG=gravity*5/7;
 const slopeDist=L*.92,acc=rollG*Math.sin(theta),T1=Math.sqrt(2*slopeDist/acc),v1=acc*T1;
 const bendR=R-r,bendStartY=y-r*Math.cos(theta),bendLength=bendR*theta;
 const speed=phi=>Math.sqrt(v1*v1+2*rollG*Math.max(0,cy+bendR*Math.cos(phi)-bendStartY));
 const bend=[0];for(let i=1;i<=32;i++){
  const p=theta*(1-(i-1)/32),q=theta*(1-i/32);
  bend.push(bend[i-1]+(bendLength/32)*2/(speed(p)+speed(q)));
 }
 const T2=bend[32],v2=speed(0),flatDist=Math.max(0,cx-stopX),drag=gravity*.12;
 const hitV=Math.sqrt(Math.max(0,v2*v2-2*drag*flatDist)),T3=flatDist>0?2*flatDist/(v2+hitV):0;
 const reboundV=hitV*.10,brake=gravity*.24,T4=reboundV/brake,duration=T1+T2+T3+T4+.72;
 const t=clamp(progress,0,1)*duration;
 const result=(px,py,travel,v,phase)=>({x:px,y:py,spin:-travel/r,v,phase,duration});
 if(t<=T1){const d=.5*acc*t*t,remaining=slopeDist-d;return result(x+remaining*Math.cos(theta)-r*Math.sin(theta),y-remaining*Math.sin(theta)-r*Math.cos(theta),d,acc*t,'slope')}
 if(t<=T1+T2){
  const b=t-T1;let k=0;while(k<31&&bend[k+1]<b)k++;
  const f=(b-bend[k])/(bend[k+1]-bend[k]),d=bendLength*(k+f)/32,phi=theta-d/bendR;
  return result(cx+bendR*Math.sin(phi),cy+bendR*Math.cos(phi),slopeDist+d,speed(phi),'bend');
 }
 if(t<=T1+T2+T3){
  const u=t-T1-T2,d=Math.min(flatDist,v2*u-.5*drag*u*u);
  return result(cx-d,floorY-r,slopeDist+bendLength+d,v2-drag*u,'flat');
 }
 const u=clamp(t-T1-T2-T3,0,T4),back=reboundV*u-.5*brake*u*u;
 return result(stopX+back,floorY-r,slopeDist+bendLength+flatDist-back,Math.max(0,reboundV-brake*u),u<T4?'bumper':'rest');
}
function drawRampMarble(c,b,r){
 c.save();c.translate(b.x,b.y);
 const shade=c.createRadialGradient(-r*.35,-r*.45,r*.15,0,0,r);
 shade.addColorStop(0,'#ffe4a2');shade.addColorStop(.48,'#dd8d43');shade.addColorStop(1,'#9e532a');
 c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fillStyle=shade;c.fill();c.strokeStyle='#794324';c.lineWidth=1.6;c.stroke();
 c.save();c.clip();c.rotate(b.spin||0);c.beginPath();c.ellipse(0,0,r*.31,r,0,0,Math.PI*2);c.strokeStyle='#7a462b';c.lineWidth=Math.max(1.3,r*.18);c.stroke();c.restore();
 c.beginPath();c.arc(-r*.32,-r*.38,r*.17,0,Math.PI*2);c.fillStyle='#fff4ceba';c.fill();c.restore();
}
function drawRampScene(c,w,h,g,a,repair){
 const {x,y,L,theta,r,R,cx,cy,floorY,highX,highY,bankX,stopX}=g,thick=clamp(L*.055,7,17),t=rad(a),tx=x+L*Math.cos(t),ty=y-L*Math.sin(t),ready=a===45;
 const waterY=Math.max(floorY+h*.11,h*.82);
 // Cutaway cliffs support both sides. Draw the track as a wooden bridge,
 // with the high ledge extended over the cliff so the movable end stays visible.
 c.fillStyle='#8dbdc8';c.fillRect(0,waterY,w,h-waterY);
 c.save();c.strokeStyle='#c2e1df';c.lineWidth=2;for(let k=0;k<3;k++){c.beginPath();const yy=waterY+12+k*16;c.moveTo(cx,yy);for(let xx=cx;xx<bankX;xx+=24)c.quadraticCurveTo(xx+12,yy-3,xx+24,yy);c.stroke()}c.restore();
 const soil=c.createLinearGradient(0,highY,0,h);soil.addColorStop(0,'#b58b59');soil.addColorStop(1,'#84613e');
 pathPoly(c,[[0,floorY],[cx,floorY],[cx+Math.min(24,L*.08),Math.min(h,waterY+18)],[cx+Math.min(32,L*.10),h],[0,h]]);c.fillStyle=soil;c.fill();
 pathPoly(c,[[bankX,highY],[w,highY],[w,h],[bankX-Math.min(24,L*.08),h],[bankX-Math.min(18,L*.06),waterY]]);c.fillStyle=soil;c.fill();
 line(c,0,floorY,Math.max(0,stopX-r-thick),floorY,'#74aa55',Math.max(5,thick*.60));line(c,bankX,highY+thick*.72,w,highY+thick*.72,'#74aa55',Math.max(5,thick*.60));
 // The actual contact surface is the upper outline, with wood below it.
 function surfacePath(){
  c.beginPath();c.moveTo(stopX-r-thick,floorY+thick/2);c.lineTo(cx,floorY+thick/2);
  c.arc(cx,cy,R+thick/2,Math.PI/2,Math.PI/2-theta,true);
 }
 c.save();c.lineCap='butt';c.lineJoin='round';surfacePath();c.strokeStyle='#79502b';c.lineWidth=thick+2;c.stroke();surfacePath();c.strokeStyle='#d5a15d';c.lineWidth=thick;c.stroke();c.restore();
 c.beginPath();c.moveTo(stopX-r-thick,floorY);c.lineTo(cx,floorY);c.arc(cx,cy,R,Math.PI/2,Math.PI/2-theta,true);c.lineWidth=2;c.strokeStyle='#80542c';c.stroke();
 // The high horizontal launch board is at the 45-degree endpoint.
 line(c,highX,highY+thick/2,w-8,highY+thick/2,'#79502b',thick+2);
 line(c,highX,highY+thick/2,w-8,highY+thick/2,'#d5a15d',thick);
 line(c,highX,highY,w-8,highY,'#80542c',2);
 // Stop board and felt bumper: the ball physically contacts its right face.
 const stopFace=stopX-r,stopH=r*2.8;
 round(c,stopFace-thick*.95,floorY-stopH,thick*.95,stopH,3);c.fillStyle='#895e36';c.fill();c.strokeStyle='#5d3d24';c.lineWidth=1.4;c.stroke();
 line(c,stopFace-2,floorY-stopH+r*.25,stopFace-2,floorY-2,'#617c51',4);
 // The dashed line is only the mathematical horizontal reference, not a second track.
 c.save();c.setLineDash([6,5]);line(c,x,y,x+Math.min(L,w-x-16),y,'#9c794b',2);c.restore();
 const refR=Math.min(L*.28,48);
 if(a>0){c.beginPath();c.arc(x,y,refR,0,-t,true);c.strokeStyle='#a76b25';c.lineWidth=2.5;c.stroke()}
 const nx=Math.sin(t)*thick/2,ny=Math.cos(t)*thick/2;
 line(c,x+nx,y+ny,tx+nx,ty+ny,'#79502b',thick+2);
 line(c,x+nx,y+ny,tx+nx,ty+ny,'#dfad56',thick);
 line(c,x,y,tx,ty,'#80542c',2);
 joint(c,x+nx,y+ny,Math.min(5.5,thick*.33));
 if(!repair){c.beginPath();c.arc(tx,ty,Math.max(6,r*.62),0,Math.PI*2);c.fillStyle='#e58b37';c.fill();c.strokeStyle='#805027';c.lineWidth=2;c.stroke()}
 const b=ready?rampMotion(g,repair):{x:highX+r*1.8,y:highY-r,spin:0};
 drawRampMarble(c,b,r);
 const fs=boardFont(w,h,15,22);
 textAt(c,'출발대',Math.min(w-fs*1.8,highX+r*3.0),highY-r*3.1,fs,'#5e3e23');
 textAt(c,'도착대',Math.max(fs*1.8,stopX),floorY-stopH-r*1.0,fs,'#5e3e23');
}
function beamScene(c,w,h,g,s,a,repair=0){
  const {x,y,L}=g,title=s.id;
  if(title==='4-3'){drawRampScene(c,w,h,g,a,repair);return}
  if(title==='1-1'||title==='5-1'){ // windmill with a wooden axle and blades
    c.save();c.fillStyle='#e9c484';c.strokeStyle='#8e6030';c.lineWidth=3;c.beginPath();c.moveTo(x-L*.35,y+L*.95);c.lineTo(x-L*.21,y);c.lineTo(x+L*.21,y);c.lineTo(x+L*.35,y+L*.95);c.closePath();c.fill();c.stroke();c.restore();
    if(repair){const t=-rad(a+repair*310);for(let i=0;i<4;i++){const f=t+i*Math.PI/2;beam(c,x,y,x+L*Math.cos(f),y+L*Math.sin(f),'#d4a34f',13)}joint(c,x,y,12);return;}
  }else if(['1-2','2-3'].includes(title)){
    beam(c,x,y+L*.45,x,y-L*.2,'#b17c48',22);beam(c,x-L*.2,y+L*.46,x+L*.5,y+L*.46,'#b98754',11);
  }else if(title==='5-2'){c.fillStyle='#d7b780';c.strokeStyle='#8b5d31';c.lineWidth=3;round(c,x-L*.28,y,L*.56,L*.54,7);c.fill();c.stroke()}
  angleDrawing(c,x,y,L,a,{col:'#d5a139'});
  if(!repair&&!['estimateRotate','adjust'].includes(Puzzle.phase)&&title!=='missing'){
    const t=-rad(s.target);
    if(s.type==='rotate'&&!s.hide){c.save();c.setLineDash([8,7]);line(c,x,y,x+L*Math.cos(t),y+L*Math.sin(t),'#68894c88',3);c.restore()}
  }
  const q=-rad(a),tx=x+L*Math.cos(q),ty=y+L*Math.sin(q);
  if(!repair){c.beginPath();c.arc(tx,ty,11,0,7);c.fillStyle='#e58b37';c.fill();c.lineWidth=2;c.strokeStyle='#805027';c.stroke()}
  if(repair&&['1-2','2-3'].includes(title)){
    const px=x-L*.65+repair*L*1.3,py=y+L*.17;c.fillStyle='#f8c653';round(c,px-14,py-16,28,32,6);c.fill();joint(c,px-10,py+18,5);joint(c,px+10,py+18,5)
  }
}
function angleModel(p,w,h){
  const s=p.s,g=p.geometry(w,h);
  let a=s.target,base=0;
  if(p.phase==='discoverMeasure')return measuringPoly(p,w,h);
  if(p.phase==='measureEstimateRotate')a=p.estimated;
  if(s.id==='3-2')base=20;
  if(s.id==='3-3')base=-20;
  return {...g,a,base};
}
const chooseData={
  same:[[55,.62,'A'],[55,1,'B']],
  compare:[[40,1,'A'],[75,.69,'B'],[55,.84,'C']],
  order:[[60,.86,'A'],[90,.70,'B'],[30,1,'C']],
  acute:[[40,.86,'A'],[90,.72,'B'],[125,.9,'C']],
  obtuse:[[125,1,'지지대']]
};
const isFigureChoice=s=>['2-1','2-2','4-1'].includes(s.id);
function choiceLabel(c,label,x,y,w,selected=false,order=-1){
 const fs=Math.round(clamp(w/34,16,22)),txt=order>=0?label+' · '+(order+1)+'번째':selected?label+' ✓':label;
 c.font='bold '+fs+'px sans-serif';const bw=Math.max(45,c.measureText(txt).width+22),bh=fs+18;
 round(c,x-bw/2,y-bh/2,bw,bh,8);c.fillStyle=selected?'#ffdf8b':'#fff7df';c.fill();
 c.lineWidth=selected?2.5:1.5;c.strokeStyle=selected?'#956423':'#b6915b';c.stroke();
 textAt(c,txt,x,y,fs,'#4e3420');
}
function drawChoices(c,w,h,p){
 const arr=chooseData[p.s.visual]||chooseData.same,colors=['#5da88a','#d9a742','#cf7751'];
 if(p.overlay&&arr.length>1){
  const x=w*.43,y=h*.70,l=Math.min(w*.39,h*.45),fs=boardFont(w,h,18,26);
  const ordered=arr.map(([a,f,label],i)=>({a,f,label,i})).sort((a,b)=>b.f-a.f);
  // Long parts first: a short ray remains visible when both directions coincide.
  beam(c,x,y,x+l*Math.max(...arr.map(q=>q[1])),y,'#c29452',10);
  ordered.forEach(({a,f,i})=>{
   const t=-rad(a);beam(c,x,y,x+Math.cos(t)*l*f,y+Math.sin(t)*l*f,colors[i],9)
  });
  joint(c,x,y,8);
  if(p.s.visual==='same'){
   c.save();c.beginPath();c.arc(x,y,Math.min(l*.16,54),0,-rad(arr[0][0]),true);c.strokeStyle='#a42c22';c.lineWidth=3;c.stroke();c.restore()
  }
  ordered.forEach(({a,f,label,i})=>{
   const t=-rad(a),offset=w<450?13:19;
   const lx=x+Math.cos(t)*l*f+Math.sin(t)*offset,ly=y+Math.sin(t)*l*f-Math.cos(t)*offset;
   choiceLabel(c,label,lx,ly,w,false)
  });
  fitBoardText(c,'꼭짓점과 한 변을 겹쳤어요',w/2,Math.max(62,h*.13),fs,w-24,'#654526');
  fitBoardText(c,'다른 변이 향하는 방향을 비교해 보세요.',w/2,h*.88,fs,w-24,'#654526');
 }else{
  const gap=w/arr.length,y=h*.59;
  const extent=Math.max(...arr.map(([a,f])=>f*(1-Math.min(0,Math.cos(rad(a))))));
  const L=Math.min(gap*.78/extent,h*.43);
  arr.forEach(([a,f,label],i)=>{
   const mid=gap*(i+.5),ll=L*f,minX=Math.min(0,Math.cos(rad(a))*ll),maxX=ll;
   const x=mid-(minX+maxX)/2,order=p.order?.indexOf(i)??-1;
   const selected=isFigureChoice(p.s)&&(p.s.id==='2-2'?order>=0:p.choice===i);
   angleDrawing(c,x,y,ll,a,{col:colors[i],thin:true});
   choiceLabel(c,label,mid,Math.min(h-28,y+Math.max(35,Math.min(60,h*.11))),w,selected,selected?order:-1)
  });
  if(p.s.id==='1-3')fitBoardText(c,'두 각 A와 B의 모양을 비교해 보세요.',w/2,Math.max(62,h*.13),boardFont(w,h,18,26),w-24,'#654526');
 }
}
// The pieces are actual straight-cut corner triangles, not abstract circular sectors.
// Each cut endpoint is the same distance from its vertex along the two original sides.
function assemblyLayout(w,h,p){
 const a=p.s.poly,n=a.length,wide=w>=570&&w>=h*.91,top=wide?72:60,available=Math.max(90,h-top-18);
 const source=wide?{x:12,y:top,w:w*.49-16,h:available}:{x:12,y:top,w:w-24,h:available*.51};
 const target=wide?{x:w*.51,y:top,w:w*.49-12,h:available}:{x:12,y:top+available*.52,w:w-24,h:available*.48};
 const pad=wide?34:10;
 const pts=fitPolyPoints(a,{x:source.x,y:source.y+26,w:source.w,h:source.h-45},pad);
 const center=centerPoly(pts),d=Math.min(...pts.map((v,i)=>distance(v,pts[(i+1)%n])))*.43;
 const gap=Math.min(wide?24:13,d*.26);
 const corners=pts.map((v,i)=>({v,next:toward(v,pts[(i+1)%n],d),prev:toward(v,pts[(i+n-1)%n],d),base:direction(pts,i),out:toward(v,center,-gap)}));
 const x=target.x+target.w/2,y=target.y+target.h*(n===3?.69:.55);
 return {source,target,pts,corners,d,x,y,wide,gap};
}
function cornerPosition(q,x,y,rot){
 const t=rad(rot),co=Math.cos(t),si=Math.sin(t);
 return [q.v,q.next,q.prev].map(([a,b])=>[x+(a-q.v[0])*co-(b-q.v[1])*si,y+(a-q.v[0])*si+(b-q.v[1])*co]);
}
// Draw the original interior angle at the cut vertex. As the actual
// corner triangle moves and rotates, its mark follows the same geometry.
function paintInteriorArc(c,pts){
 const [v,a,b]=pts,d=Math.min(distance(v,a),distance(v,b));
 if(d<1)return;
 const start=Math.atan2(a[1]-v[1],a[0]-v[0]);
 const end=Math.atan2(b[1]-v[1],b[0]-v[0]);
 const delta=Math.atan2(Math.sin(end-start),Math.cos(end-start));
 // Equal-radius marks meet on adjacent pieces, forming a half/full circle.
 // Cap the radius at the cut edge so the mark also stays inside obtuse corners.
 const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
 const r=Math.min(d*.32,distance(v,mid)*.65),weight=Math.max(1.4,Math.min(3.3,d*.04));
 c.save();c.beginPath();c.arc(...v,r,start,start+delta,delta<0);
 c.lineCap='round';c.strokeStyle='#fff4df';c.lineWidth=weight+2;c.stroke();
 c.strokeStyle='#aa281f';c.lineWidth=weight;c.stroke();c.restore();
}
function paintCorner(c,pts,i,{cut=false}={}){
 pathPoly(c,pts);c.fillStyle=pieceColors[i];c.fill();c.strokeStyle='#805831';c.lineWidth=2;c.stroke();
 if(cut){c.save();c.setLineDash([5,4]);line(c,...pts[1],...pts[2],'#553820',2.5);c.restore()}
 paintInteriorArc(c,pts);
}
function assemblyHit(pt,w,h,p){
 const l=assemblyLayout(w,h,p);
 for(const t of p.angleTagHits||[]){if(!p.assembled.includes(t.i)&&p.movingPiece?.i!==t.i&&Math.abs(pt.x-t.x)<=t.w/2&&Math.abs(pt.y-t.y)<=t.h/2)return t.i}
 function contains(q){
  const sign=(a,b)=>(pt.x-b[0])*(a[1]-b[1])-(a[0]-b[0])*(pt.y-b[1]);
  const s=q.map((v,i)=>sign(v,q[(i+1)%q.length]));return s.every(x=>x>=-0.5)||s.every(x=>x<=.5);
 }
 for(let i=0;i<l.corners.length;i++){if(p.assembled.includes(i)||p.movingPiece?.i===i)continue;
  const q=l.corners[i],v=cornerPosition(q,...q.out,0);if(contains(v)||Math.hypot(pt.x-v[0][0],pt.y-v[0][1])<22)return i;
 }
 return -1;
}
function drawPieceAssembly(c,w,h,p){
 const a=p.s.poly,n=a.length,l=assemblyLayout(w,h,p),{source,target,pts,corners,d,x,y,wide}=l,cut=p.phase==='cut';
 const remaining=p.assembled.length,finished=remaining===n,step=p.cutProgress??1;
 const fs=boardFont(w,h,17,25),labelSize=Math.min(30,diagramAngleSize(w,h)),tags=[];
 const area={x:7,y:source.y+28,w:w-14,h:Math.max(70,h-source.y-54)};
 const labelBounds=b=>({x:b.x+2,y:b.y+28,w:b.w-4,h:Math.max(labelSize+12,b.h-53)});
 function paint(pts,i,options,region,sourcePiece=false){
  paintCorner(c,pts,i,options);
  const center=centerPoly(pts),v=pts[0];
  tags.push({anchor:center,dir:[center[0]-v[0],center[1]-v[1]],poly:pts,label:vertexName(i)+' '+a[i]+'°',color:pieceColors[i],preferInside:true,bounds:region?labelBounds(region):area,i,sourcePiece});
 }
 // Diagram headings are kept next to the source and destination, including on narrow screens.
 fitBoardText(c,cut?'점선을 따라 꼭짓점 자르기':finished?polyName(a)+'의 남은 부분':polyName(a)+'에서 잘라낸 각 조각',source.x+source.w/2,source.y+12,fs,source.w-12,'#654526');
 fitBoardText(c,finished?(n===3?'세 각을 모은 모습':'네 각을 모은 모습'):'꼭짓점을 한 점에 모으기',target.x+target.w/2,target.y+12,fs,target.w-12,'#654526');
 c.save();c.setLineDash([7,6]);
 if(wide)line(c,w/2,source.y+5,w/2,h-18,'#a381555e',1.8);
 else line(c,14,target.y-4,w-14,target.y-4,'#a381555e',1.8);
 c.restore();
 // The middle of the original polygon stays behind after the colored corners are removed.
 if(cut){
  pathPoly(c,pts);c.fillStyle='#f6e0ae';c.fill();c.lineWidth=3;c.strokeStyle='#976d3c';c.stroke();
 }else{
  const rest=corners.flatMap(q=>[q.prev,q.next]);
  pathPoly(c,rest);c.fillStyle='#e8cd95';c.fill();c.lineWidth=2;c.strokeStyle='#a07c4e';c.stroke();
  c.save();c.setLineDash([5,5]);pathPoly(c,pts);c.strokeStyle='#9d794975';c.lineWidth=2;c.stroke();c.restore();
 }
 for(let i=0;i<n;i++){
  if(p.assembled.includes(i)||p.movingPiece?.i===i)continue;
  const q=corners[i],t=cut?0:step,v=[q.v[0]+(q.out[0]-q.v[0])*t,q.v[1]+(q.out[1]-q.v[1])*t];
  paint(cornerPosition(q,...v,0),i,{cut},source,true);
 }
 // Reference line and meeting point, not a pre-filled sector.
 const R=Math.min(target.w*.46,Math.max(d+5,36));
 if(n===3){c.save();c.setLineDash(finished?[]:[6,5]);line(c,x-R,y,x+R,y,finished?'#684324':'#a38357',finished?3:2);c.restore()}
 else {c.save();c.setLineDash([5,5]);c.beginPath();c.arc(x,y,Math.min(d+4,target.w*.42,target.h*.35),0,Math.PI*2);c.strokeStyle='#a3835770';c.lineWidth=1.5;c.stroke();c.restore()}
 let turn=0;
 for(const i of p.assembled){let q=corners[i];paint(cornerPosition(q,x,y,-turn-q.base),i,{},target);turn+=a[i]}
 if(p.movingPiece){
  const {i,progress}=p.movingPiece,q=corners[i],t=progress*progress*(3-2*progress),rot=normAngle(-turn-q.base)*t;
  paint(cornerPosition(q,q.out[0]+(x-q.out[0])*t,q.out[1]+(y-q.out[1])*t,rot),i,{});
 }
 joint(c,x,y,5);
 p.angleTagHits=drawAngleTags(c,tags,area,labelSize).filter(t=>t.sourcePiece);
 if(finished)fitBoardText(c,n===3?'한 직선이 되었어요!':'한 바퀴를 채웠어요!',target.x+target.w/2,Math.min(h-fs/2-5,target.y+target.h-12),fs,target.w-12,'#35682e');
 else if(wide)fitBoardText(c,cut?'자른 조각을 이곳에 놓아요.':remaining+' / '+n+' 조각 모음',target.x+target.w/2,target.y+target.h-18,fs,target.w-12,'#79562d');
}
Object.assign(Puzzle,{
  phase:null,overlay:false,order:[],vertex:0,measured:[],assembled:[],estimated:null,repair:0,running:false,runAngle:0,ran:false,pending:false,serial:0,
  start(id){
    let s=stageMap[id];if(!s||s.ch>save.unlockedCh)return;
    this.serial++;this.s=s;selected=s.ch;this.a=30;this.attempts=0;this.hints=0;this.choice=null;this.order=[];this.overlay=false;this.vertex=0;this.measured=[];this.assembled=[];this.estimated=null;this.estimate=null;this.cutProgress=0;this.angleTagHits=[];this.movingPiece=null;this.polyAnswer='';this.repair=0;this.running=false;this.runAngle=0;this.ran=false;this.pending=false;this.done=false;this.drag=null;this.p=null;this.pOn=false;
    this.phase=s.calc?'calc':s.poly?(s.missing===undefined?'discoverMeasure':'missing'):s.estimate?'estimateInput':s.hide?'estimateRotate':s.type==='measure'?'measure':s.type==='rotate'?'rotate':'choice';
    this.pOn=this.phase==='measure';
    $('puzzle-title').textContent=s.id+' '+s.title;$('mission-title').textContent=s.title;$('mission-desc').textContent=s.desc;
    $('guide-avatar').className='asset '+(s.ch>=7?'wizard':[3,5].includes(s.ch)?'girl':'boy');$('guide-name').textContent=s.ch>=7?'마법사 할아버지':[3,5].includes(s.ch)?'각도 안내자 하나':'건축가 루미';$('hint').hidden=true;
    $('mission-scene').style.backgroundImage='url(assets/region-'+(s.ch-1)+'.webp)';this.panel();go('puzzle');this.badge();this.draw();
  },
  phaseLabel(){return {rotate:'조립하고 작동시키기',choice:'각의 모양 비교',measure:'각도기 측정',estimateInput:'1. 어림하기',estimateRotate:'1. 눈으로 어림',measureEstimateRotate:'2. 실제 각도 측정',adjust:'3. 정확하게 조립',calc:'회전 장치 실험',discoverMeasure:'각 '+vertexName(this.vertex)+' 측정 ('+(this.vertex+1)+'/'+this.s.poly?.length+')',cut:'꼭짓점 조각 자르기',assemble:'각 조각 모으기',sum:'각의 합 발견',missing:'지지대의 각 맞추기'}[this.phase]},
  isMeasure(){return ['measure','measureEstimateRotate','discoverMeasure'].includes(this.phase)},
  isRotate(){return ['rotate','estimateRotate','adjust','missing'].includes(this.phase)},
  panel(){
    const s=this.s,p=this.phase,isPoly=['discoverMeasure','cut','assemble','sum'].includes(p);let html=isPoly||s.id==='1-3'?'':'<div class="activity-step">'+this.phaseLabel()+'</div>';
    // Change the instruction as the activity moves between estimating, measuring and repairing.
    $('mission-desc').textContent=p==='measureEstimateRotate'?'방금 어림해서 만든 각의 실제 크기를 각도기로 재어 보세요. 처음 목표와 다를 수 있어요.':p==='adjust'?'이제 목표 각도에 정확히 맞춰 장치를 수리해 보세요.':p==='discoverMeasure'?polyName(s.poly)+'의 '+countWord(s.poly)+' 꼭짓점에 있는 각을 차례로 재어 보세요.':p==='cut'?'측정한 '+countWord(s.poly)+' 각의 크기를 바꾸지 않고 꼭짓점 조각을 잘라 볼 거예요.':p==='assemble'?'잘라낸 꼭짓점 조각을 같은 한 점에 모으면 어떤 모양이 될까요?':p==='sum'?countWord(s.poly)+' 꼭짓점의 각을 한곳에 모았어요. 각의 크기는 자르기 전과 같아요.':s.desc;
    $('puzzle-intro').textContent=$('mission-desc').textContent;
    if(p==='adjust')html+='<div class="repair-target" role="status"><span>목표 각도</span><strong>'+s.target+'°</strong><p>방금 잰 '+this.estimated+'°에서 목표 각도로 맞추세요.</p></div>';

    if(p==='choice'){
      const compare=['same','compare','order'].includes(s.visual);
      if(compare)html+='<button class="btn cream wide compare-toggle" aria-pressed="'+this.overlay+'" onclick="Puzzle.toggleCompare()">'+(this.overlay?'각 따로 보기':(s.id==='1-3'?'두 각 겹쳐 보기':'세 각 겹쳐 보기'))+'</button>';
      if(s.id==='1-3')html+='<p class="choice-question">각의 크기를 결정하는 것은 무엇일까요?</p>';
      if(s.id==='2-2'){html+='<div class="order-tray" id="order-tray">'+(this.order.length?this.order.map(i=>s.options[i]).join(' → '):'작은 각부터 고르기')+'</div><div class="choice-grid">'+s.options.map((v,i)=>'<button class="choice-btn '+(this.order.includes(i)?'selected':'')+'" onclick="Puzzle.pick('+i+')" '+(this.order.includes(i)?'disabled':'')+'>'+v+(this.order.includes(i)?' · '+(this.order.indexOf(i)+1)+'번째':'')+'</button>').join('')+'</div><button class="btn cream wide small" onclick="Puzzle.resetOrder()">다시 배열</button>'}
      else html+=s.options.map((v,i)=>'<button class="choice-btn '+(this.choice===i?'selected':'')+'" aria-pressed="'+(this.choice===i)+'" onclick="Puzzle.pick('+i+')">'+v+'</button>').join('');
    }else if(p==='estimateInput')html+='<label>어림한 각도 (°)<input id="answer" class="answer-input" type="number" inputmode="numeric" min="1" max="180" placeholder="어림값"></label>';
    else if(this.isMeasure()){
      if(p==='discoverMeasure'){
       html+='<div class="poly-task" style="--piece:'+pieceColors[this.vertex]+'"><strong>지금은 각 '+vertexName(this.vertex)+'를 재요!</strong><p>'+polyName(s.poly)+'에서 같은 색과 글자의 꼭짓점을 찾으세요.</p></div><div class="measured-chips">'+s.poly.map((_,i)=>'<span class="'+(i===this.vertex?'active-vertex':this.measured[i]!==undefined?'measured-vertex':'')+'" style="--piece:'+pieceColors[i]+'">'+vertexName(i)+' '+(this.measured[i]!==undefined?this.measured[i]+'°':'?')+'</span>').join('')+'</div>';
       if(!this.pOn)html+='<button class="btn gold wide poly-tool" onclick="Puzzle.toggle()">각 '+vertexName(this.vertex)+' 재기 · 각도기 꺼내기</button>';
      }
      if(this.estimated!==null&&s.ch===5)html+='<p class="hint">어림값: '+(s.estimate?this.estimated+'°': '기록 완료')+'</p>';
      if(p!=='discoverMeasure'||this.pOn)html+='<p class="mini-instruction">'+(p==='discoverMeasure'?'빨간 중심을 각 '+vertexName(this.vertex)+'의 꼭짓점에 놓고, 두 변 중 하나에 왼쪽 또는 오른쪽 0°를 맞추세요. 같은 눈금 줄에서 다른 변이 가리키는 숫자를 읽어요.':'빨간 중심을 꼭짓점에 놓고, 두 변 중 하나에 왼쪽 또는 오른쪽 0°를 맞추세요. 같은 눈금 줄에서 다른 변이 가리키는 숫자를 읽어요.')+'</p><label>'+(p==='discoverMeasure'?'각 '+vertexName(this.vertex)+'의 크기 (°)':'측정한 각도 (°)')+'<input id="answer" class="answer-input" type="number" inputmode="numeric" min="0" max="180" placeholder="눈금 읽기"></label>'
    }else if(p==='calc'){html+='<button class="btn gold wide" onclick="Puzzle.runCalc()" '+(this.running?'disabled':'')+'>'+ (this.ran?'다시 작동':'▶ 회전 장치 작동')+'</button><label>계산한 각도 (°)<input id="answer" class="answer-input" type="number" inputmode="numeric" min="0" max="360" placeholder="각도를 입력하세요"></label>'}
    else if(p==='cut'){html+='<div class="poly-task"><strong>꼭짓점 '+countWord(s.poly)+' 곳을 잘라요!</strong><p>빨간 호는 꼭짓점의 각을 나타내요. 점선을 따라 잘라도 각의 크기는 변하지 않아요.</p></div><div class="measured-chips">'+s.poly.map((n,i)=>'<span style="--piece:'+pieceColors[i]+'">'+vertexName(i)+' '+n+'°</span>').join('')+'</div>'}
    else if(p==='assemble'){html+='<div class="poly-task"><strong>각 조각을 한 점에 모아요!</strong><p>색 조각이나 아래 버튼을 누르세요. 빨간 각 표시가 함께 움직이고, 꼭짓점이 한 점에 모여요.</p></div><div class="piece-grid">'+s.poly.map((n,i)=>'<button class="piece-btn" style="--piece:'+pieceColors[i]+'" onclick="Puzzle.addPiece('+i+')" '+(this.assembled.includes(i)||this.movingPiece||this.cutProgress<1?'disabled':'')+'>'+vertexName(i)+' '+n+'°'+(this.assembled.includes(i)?' ✓':'')+'</button>').join('')+'</div>'}
    else if(p==='sum'){html+='<div class="poly-task"><strong>'+(s.poly.length===3?'세 각이 모여 평각을 이루었어요!':'네 각이 모여 한 바퀴를 이루었어요!')+'</strong><p>'+countWord(s.poly)+' 각의 크기를 모두 더해 보세요.</p></div><div class="poly-equation">'+this.measured.map((a,i)=>'<span style="--piece:'+pieceColors[i]+'">'+vertexName(i)+' '+a+'°</span>').join('<b>+</b>')+'<b>= ?</b></div><label>'+polyName(s.poly)+'의 각의 합 (°)<input id="answer" class="answer-input" type="number" inputmode="numeric" min="0" max="360" placeholder="합을 입력하세요"></label>'}
    else html+='<p class="hint">주황색 막대 끝을 잡아 회전하거나 각도 버튼으로 정밀하게 조절해 보세요.</p>';
    $('controls').innerHTML=html;$('check').hidden=p==='assemble'||(p==='discoverMeasure'&&!this.pOn);$('check').disabled=this.pending||this.running;$('check').textContent=({estimateRotate:'어림 기록',estimateInput:'어림값 기록',measureEstimateRotate:'측정 확인',discoverMeasure:'각 '+vertexName(this.vertex)+' 측정 완료',cut:'꼭짓점 조각 자르기',sum:'각의 합 확인',rotate:'작동 시험',missing:'구조물 완성',adjust:'정밀 수리 완료'})[p]||'완료 / 확인';
    $('board-label').textContent=this.phaseLabel();pBoard.classList.toggle('poly-discovery',isPoly);pBoard.classList.toggle('poly-measure',p==='discoverMeasure');pBoard.classList.toggle('poly-assembly',['cut','assemble','sum'].includes(p));
    this.badge();
  },
  toggleCompare(){this.overlay=!this.overlay;tone();this.panel();this.draw()},
  pick(i){if(this.done)return;tone();if(this.s.id==='2-2'){if(!this.order.includes(i))this.order.push(i)}else this.choice=i;this.panel();this.draw()},
  resetOrder(){this.order=[];this.panel();this.draw()},
  cutPieces(){
    if(this.phase!=='cut')return;this.phase='assemble';this.cutProgress=0;this.panel();this.draw();const serial=this.serial,t0=performance.now();
    const tick=t=>{if(this.serial!==serial||current!=='puzzle')return;this.cutProgress=clamp((t-t0)/400,0,1);this.draw();if(this.cutProgress<1)requestAnimationFrame(tick);else{this.panel();this.draw();tone(540,.12)}};requestAnimationFrame(tick)
  },
  addPiece(i){
    if(this.phase!=='assemble'||this.assembled.includes(i)||this.movingPiece||this.cutProgress<1)return;
    this.movingPiece={i,progress:0};this.panel();tone(640,.1);const serial=this.serial,t0=performance.now();
    const tick=t=>{if(this.serial!==serial||current!=='puzzle')return;this.movingPiece.progress=clamp((t-t0)/550,0,1);this.draw();
      if(this.movingPiece.progress<1)requestAnimationFrame(tick);else{this.assembled.push(i);this.movingPiece=null;if(this.assembled.length===this.s.poly.length){this.phase='sum';success()}this.panel();this.draw()}};
    requestAnimationFrame(tick)
  },
  hint(){if(!this.s||this.done)return;const h=this.s.hints;this.hints=Math.min(this.hints+1,3);$('hint').hidden=false;$('hint').textContent='힌트 '+this.hints+': '+h[this.hints-1];tone()},
  badge(){
    if(!this.s)return;const r=this.isRotate(),m=this.isMeasure();
    $('rotate').hidden=!r||this.pending;
    const badge=$('angle-badge'),adjust=this.phase==='adjust';badge.hidden=!r||this.phase==='estimateRotate';badge.classList.toggle('has-target',adjust);
    if(adjust){badge.innerHTML='<span class="board-goal">목표 <b>'+this.s.target+'°</b></span><span class="board-current">현재 <b>'+this.a+'°</b></span>'}
    else badge.textContent=this.a+'°';
    $('protractor-btn').hidden=!(m||r&&this.phase!=='estimateRotate');$('protractor-btn').textContent=this.pOn?'각도기 숨기기':'각도기';
    $('pro-controls').hidden=!this.pOn||!(m||r)||this.pending;
  },
  toggle(){if(this.pending||this.phase==='estimateRotate')return;const old=$('answer')?.value;this.pOn=!this.pOn;if(this.phase==='discoverMeasure'){if(old!==undefined)this.polyAnswer=old;this.panel();if($('answer'))$('answer').value=this.polyAnswer||''}this.badge();this.draw()},
  turnTool(d){if(!this.p||!this.pOn||this.pending)return;this.p.rot=normAngle(this.p.rot+d);tone();this.draw()},
  rotate(d){if(!this.isRotate()||this.done||this.pending)return;this.a=clamp(this.a+d,0,180);tone();this.badge();this.draw()},
  geometry(w,h){if(this.s?.id==='4-3')return rampGeometry(w,h);if(this.phase==='calc')return {x:w*.40,y:h*.64,L:Math.min(w*.48,h*.48)};return {x:w*.50,y:h*(this.phase==='missing'?.78:.61),L:Math.min(w*(this.phase==='missing'?.24:.34),h*(this.phase==='missing'?.24:.43))}},
  // Center alignment and the magnetic release radius are separate: a nearby
  // tool is NOT aligned until its red center actually meets the vertex.
  alignment(w,h){if(!this.p)return {center:false,base:false,ok:false};const g=this.isMeasure()?angleModel(this,w,h):{...this.geometry(w,h),base:0,a:this.a},centerDistance=Math.hypot(this.p.x-g.x,this.p.y-g.y),center=centerDistance<=.25,reading=toolReading(g,this.p.rot),base=reading.error<.5;return {center,base,ok:center&&base,reading,centerDistance}},
  runCalc(){
    if(this.running||this.phase!=='calc'||this.done)return;
    this.running=true;this.ran=false;this.runAngle=0;this.panel();const serial=this.serial,t0=performance.now();const [a,b]=this.s.calc;
    const tick=t=>{if(this.serial!==serial||current!=='puzzle'){if(this.serial===serial)this.running=false;return}let v=(t-t0)/1000;this.runAngle=v<.9?a*v/.9:v<1.15?a:a+b*clamp((v-1.15)/.9,0,1);this.draw();if(v<2.08)requestAnimationFrame(tick);else{this.running=false;this.ran=true;this.runAngle=a+b;this.panel();this.draw();tone(660,.12)}};requestAnimationFrame(tick)
  },
  draw(){
    const res=canvas('pc'),s=this.s;if(!res||!s)return;const {c,w,h}=res,g=this.geometry(w,h);workbench(c,w,h);
    if(this.phase==='choice')drawChoices(c,w,h,this);
    else if(this.phase==='calc'){
      const [a,b]=s.calc,{x,y,L}=g,rr=L,t1=-rad(a),end=-rad(a+b);
      const fs=diagramAngleSize(w,h),r1=rr*.34,r2=rr*.73,d1=r1+fs*1.25,d2=r2+fs*1.15;
      angleDrawing(c,x,y,rr,a,{col:'#5c9e78'});arcArrow(c,x,y,r1,0,t1,'#27774c',Math.max(3,fs*.15));
      arcArrow(c,x,y,r2,t1,end,'#bc572c',Math.max(4,fs*.17));
      if(this.running||this.ran){let t=-rad(this.runAngle);beam(c,x,y,x+Math.cos(t)*rr,y+Math.sin(t)*rr,'#ebbd4b',11);joint(c,x,y,9)}
      // Anchor each legible number near its own colored rotation arrow.
      boardTag(c,a+'°',x+Math.cos(t1/2)*d1,y+Math.sin(t1/2)*d1,fs,w,h,'#205638','#27774c','#f3fae9');
      boardTag(c,Math.abs(b)+'°',x+Math.cos((end+t1)/2)*d2,y+Math.sin((end+t1)/2)*d2,fs,w,h,'#883d1d','#bc572c','#fff1d8');
      boardTag(c,b>0?'같은 방향으로 더 회전':'반대 방향으로 되돌리기',w/2,h*.88,boardFont(w,h,18,28),w,h,'#54371f','#ae8250');
    }else if(['cut','assemble','sum'].includes(this.phase)){drawPieceAssembly(c,w,h,this)}
    else if(this.isMeasure()||this.phase==='estimateInput'){
      const m=angleModel(this,w,h);
      if(this.phase==='discoverMeasure')drawMeasurePoly(c,m,this);
      else{c.save();c.translate(m.x,m.y);c.rotate(rad(m.base));angleDrawing(c,0,0,m.L,m.a,{col:'#d7a745'});c.restore()}
    }else if(this.phase==='missing'){
      const width=w*(w<600?.82:.68);renderPoly(c,s.poly,{x:(w-width)/2,y:42,w:width,h:h*.44},{numbers:true,missing:s.missing,split:s.poly.length===4,boardW:w,boardH:h});
      angleDrawing(c,g.x,g.y,g.L,this.a,{col:'#d5a139'});let t=-rad(this.a);c.beginPath();c.arc(g.x+Math.cos(t)*g.L,g.y+Math.sin(t)*g.L,9,0,7);c.fillStyle='#e58b37';c.fill();
    }else beamScene(c,w,h,g,s,this.a,this.repair);
    if(this.pOn&&(this.isMeasure()||this.isRotate())){
      const m=this.isMeasure()?angleModel(this,w,h):{...g,base:0,a:this.a},r=m.r||Math.max(48,Math.min(w*.43,h*.44,250));
      if(!this.p){const d=m.polygon?(r>=150?18:11):25;this.p={x:m.x-d,y:m.y+(m.polygon?d:20),rot:m.polygon?normAngle(toolReading(m,0).rotation+10):0,r,anchorX:m.x,anchorY:m.y}}
      else if(this.p.anchorX!==m.x||this.p.anchorY!==m.y){this.p.x=clamp(this.p.x+m.x-this.p.anchorX,0,w);this.p.y=clamp(this.p.y+m.y-this.p.anchorY,0,h);this.p.anchorX=m.x;this.p.anchorY=m.y}
      this.p.r=r;const z=this.alignment(w,h),left=z.reading.side==='left';
      protractor(c,this.p,{...m,startRay:z.reading.startRay,endRay:z.reading.endRay},z.ok);
      $('pro-status').textContent=!z.center?'중심 미정렬 · 빨간 점을 꼭짓점에 맞추세요':'✓ 중심 · '+(z.base?'✓ '+(left?'왼쪽':'오른쪽')+' 0°':'0° 기준선 미정렬')+(z.ok?' · '+(left?'안쪽(갈색)':'바깥쪽(파란색)')+' 눈금을 읽어요':'');
      $('pro-status').classList.toggle('aligned',z.ok);
    }
    if(this.phase==='discoverMeasure')drawMeasureLabels(c,angleModel(this,w,h),this,w,h);
    if(this.pending&&this.repair>.01){const msg=s.id==='4-3'?(rampMotion(g,this.repair).phase==='rest'?'구슬 도착 성공!':'구슬 이동 중…'):'수리 완료!';textAt(c,msg,w/2,h*.12,Math.min(25,w*.062),'#35733d')}
  },
  fail(msg){this.attempts++;tone(220,.14);toast(msg)},
  check(){
    const s=this.s,p=this.phase;if(this.done||this.pending||this.running)return;
    if(p==='cut'){this.cutPieces();return}
    const raw=$('answer')?.value,val=raw!==undefined&&raw!==''?Number(raw):NaN;
    if(p==='choice'){if(s.id==='2-2'){if(this.order.length<3){toast('세 각을 모두 선택하세요.');return}if(this.order.join(',')!=='2,0,1'){this.fail('작은 각부터 다시 배열해 보세요.');return}}else{if(this.choice===null){toast('답을 선택하세요.');return}if(this.choice!==s.target){this.fail('각의 모양과 힌트를 다시 살펴보세요.');return}}}
    else if(p==='estimateRotate'){this.estimated=this.a;this.phase='measureEstimateRotate';this.pOn=true;this.p=null;this.panel();this.draw();return}
    else if(p==='estimateInput'){if(!Number.isInteger(val)||val<1||val>180){toast('1°~180° 사이로 어림해 보세요.');return}this.estimated=val;this.phase='measure';this.pOn=true;this.p=null;this.panel();this.draw();return}
    else if(this.isMeasure()){
      if(!this.pOn){toast('각도기를 켜 주세요.');return}
      const r=pCanvas.getBoundingClientRect(),z=this.alignment(r.width,r.height);
      if(!z.center){toast('각도기의 빨간 중심점과 꼭짓점이 겹치도록 옮겨 주세요.');return}
      if(!z.base){toast('두 변 중 하나에 왼쪽이나 오른쪽 0°를 맞춰 주세요.');return}
      const target=p==='discoverMeasure'?s.poly[this.vertex]:p==='measureEstimateRotate'?this.estimated:s.target;
      if(!Number.isFinite(val)){toast('각도기에서 읽은 숫자를 입력하세요.');return}
      if(val!==target){this.fail('한 변이 가리키는 0°에서 시작하는 눈금을 다시 읽어요.');return}
      if(p==='discoverMeasure'){this.measured.push(val);success();this.vertex++;this.p=null;this.polyAnswer='';if(this.vertex>=s.poly.length){this.phase='cut';this.pOn=false}this.panel();this.draw();return}
      if(p==='measureEstimateRotate'){this.phase='adjust';this.a=this.estimated;this.pOn=false;this.p=null;this.panel();this.draw();toast('측정값 '+val+'°! 목표 각도로 정확히 맞춰 보세요.');return}
    }else if(this.isRotate()){if(this.a!==s.target){this.fail('목표 각도에 정확하게 맞춰 보세요.');return}}
    else if(p==='calc'||p==='sum'){if(p==='calc'&&!this.ran){toast('먼저 회전 장치를 작동해 보세요.');return}if(val!==s.target){this.fail(p==='sum'?'측정해서 모은 각의 크기를 모두 더해 보세요.':'두 각의 관계를 다시 확인해 보세요.');return}}
    else return;
    this.attempts++;this.pending=true;this.pOn=false;$('check').disabled=true;this.badge();const serial=this.serial,t0=performance.now();
    const rect=pCanvas.getBoundingClientRect(),duration=s.id==='4-3'?rampMotion(rampGeometry(rect.width,rect.height),0).duration*1000:720;
    const f=t=>{if(serial!==this.serial||current!=='puzzle'){if(serial===this.serial)this.pending=false;return}this.repair=clamp((t-t0)/duration,0,1);this.draw();if(this.repair<1)requestAnimationFrame(f);else this.finish()};requestAnimationFrame(f);
  },
  finish(){
    const s=this.s;if(this.done)return;this.done=true;this.pending=false;success();let n=this.hints===0&&this.attempts===1?3:this.hints<=1?2:1;
    if(s.ch===5&&this.estimated!==null&&Math.abs(this.estimated-s.target)>10)n=Math.min(2,n);
    const prev=save.cleared[s.id],first=!prev;
    save.cleared[s.id]={stars:Math.max(prev?.stars||0,n),attempts:this.attempts,hints:this.hints};
    const completed=ST.filter(x=>x.ch===s.ch).every(x=>save.cleared[x.id]);
    if(completed&&s.ch>=save.unlockedCh&&s.ch<8)save.unlockedCh=s.ch+1;
    const bonus=first?(s.n===3?1:0):0;if(first)gain([10,6,bonus]);
    persist();$('clear-stars').textContent='★'.repeat(n)+'☆'.repeat(3-n);
    let msg=s.title+(s.title.endsWith('복구')?' 성공! ':' 복구 성공! ')+(completed?CH[s.ch-1][0]+' 지역을 복원했어요!':'');
    if(s.ch===5&&this.estimated!==null)msg+=' 어림값 '+this.estimated+'° · 목표/실제 '+s.target+'° · 차이 '+Math.abs(this.estimated-s.target)+'°';
    if(count()===24)msg+=' 모든 지역의 각도 수정을 복원했어요!';
    $('clear-msg').textContent=msg;$('clear-reward').textContent=first?'나무 +10 · 돌 +6'+(bonus?' · 수정 +1':''):'다시 도전해 별을 높였어요!';
    let art=document.querySelector('.victory-art');art.className='asset victory-art '+(count()===24?'crystal':s.ch===1?'windmill':s.ch===2||s.ch===4||s.ch===7?'bridge':s.ch===8?'castle':'crystal');
    $('clear-modal').showModal();
  },
  next(){closeDialog('clear-modal');let i=ST.indexOf(this.s);if(i<ST.length-1&&ST[i+1].ch<=save.unlockedCh)this.start(ST[i+1].id);else go('map')}
});
pCanvas.addEventListener('pointerdown',e=>{
  if(!Puzzle.s||Puzzle.done||Puzzle.pending||Puzzle.drag||e.button!==0)return;
  const pt=point(e,pCanvas),pro=Puzzle.p;
  if(Puzzle.phase==='assemble'){const i=assemblyHit(pt,pt.w,pt.h,Puzzle);if(i>=0){e.preventDefault();Puzzle.addPiece(i)}return}
  if(Puzzle.pOn&&pro&&hitProtractor(pt,pro,e.pointerType==='touch'?12:8)){
    Puzzle.drag={mode:'protractor',pointerId:e.pointerId,dx:pro.x-pt.x,dy:pro.y-pt.y};
  }else if(Puzzle.isRotate()){
    Puzzle.drag={mode:'angle',pointerId:e.pointerId};
  }else if(Puzzle.phase==='choice'&&isFigureChoice(Puzzle.s)&&!Puzzle.overlay){let i=clamp(Math.floor(pt.x/pt.w*3),0,2);Puzzle.pick(i);return}
  else return;
  e.preventDefault();try{pCanvas.setPointerCapture(e.pointerId)}catch{}
  if(Puzzle.drag.mode==='angle')campaignMove(pt);pCanvas.style.cursor='grabbing';
});
function campaignMove(pt){
  const drag=Puzzle.drag;if(!drag)return;
  if(drag.mode==='protractor'&&Puzzle.p){Puzzle.p.x=clamp(pt.x+drag.dx,0,pt.w);Puzzle.p.y=clamp(pt.y+drag.dy,0,pt.h)}
  else if(drag.mode==='angle'){const g=Puzzle.geometry(pt.w,pt.h),a=-Math.atan2(pt.y-g.y,pt.x-g.x)*180/Math.PI;Puzzle.a=clamp(Math.round(a),0,180);Puzzle.badge()}
  Puzzle.draw();
}
pCanvas.addEventListener('pointermove',e=>{if(Puzzle.drag?.pointerId===e.pointerId){campaignMove(point(e,pCanvas));e.preventDefault()}else if(e.pointerType==='mouse'){let p=point(e,pCanvas);pCanvas.style.cursor=Puzzle.pOn&&Puzzle.p&&hitProtractor(p,Puzzle.p)?'grab':Puzzle.isRotate()?'crosshair':Puzzle.phase==='assemble'&&assemblyHit(p,p.w,p.h,Puzzle)>=0?'pointer':'default'}});
['pointerup','pointercancel','lostpointercapture'].forEach(e=>pCanvas.addEventListener(e,ev=>{
 if(Puzzle.drag?.pointerId!==ev.pointerId)return;
 const wasProtractor=Puzzle.drag.mode==='protractor';Puzzle.drag=null;pCanvas.style.cursor='default';
 if(wasProtractor&&Puzzle.p){
  const r=pCanvas.getBoundingClientRect(),m=Puzzle.isMeasure()?angleModel(Puzzle,r.width,r.height):Puzzle.geometry(r.width,r.height);
  // Snap close placements to the actual vertex, avoiding a subtly wrong reading.
  const snapRadius=ev.pointerType==='touch'?14:10;
  if(ev.type==='pointerup'&&Math.hypot(Puzzle.p.x-m.x,Puzzle.p.y-m.y)<=snapRadius){Puzzle.p.x=m.x;Puzzle.p.y=m.y}
  Puzzle.draw()
 }
}));
