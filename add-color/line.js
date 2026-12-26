/* 도안 그림에서 선을 뽑고 칸을 나눈다. 연필 도안을 찍은 사진도 그늘을 고르게 만든 뒤 쓴다. */
const Line=(()=>{
  const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  const SIDE=1800;
  /* 회색 값 얻기: 그늘 고르기 + 여백 자르기 */
  function gray(im){const k=Math.min(1,SIDE/Math.max(im.width,im.height)),w=Math.round(im.width*k),h=Math.round(im.height*k),c=mk(w,h),g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,w,h);g.imageSmoothingQuality='high';g.drawImage(im,0,0,w,h);
    const d=g.getImageData(0,0,w,h).data,L=new Float32Array(w*h);for(let i=0;i<L.length;i++)L[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;
    const N=20,B=[];const pct=(x0,y0,x1,y1)=>{const H=new Uint32Array(256);let n=0;for(let y=y0;y<y1;y+=2)for(let x=x0;x<x1;x+=2){H[L[y*w+x]|0]++;n++}let s=0;for(let v=255;v>=0;v--){s+=H[v];if(s>=n*.2)return v}return 255};
    const all=pct(0,0,w,h);for(let j=0;j<N;j++)for(let i=0;i<N;i++)B.push(Math.max(all*.55,pct(i*w/N|0,j*h/N|0,Math.max((i+1)*w/N|0,(i*w/N|0)+1),Math.max((j+1)*h/N|0,(j*h/N|0)+1))));
    for(let y=0;y<h;y++){const v=Math.min(N-1.001,Math.max(0,y/h*N-.5)),j=v|0,q=v-j;for(let x=0;x<w;x++){const u=Math.min(N-1.001,Math.max(0,x/w*N-.5)),i=u|0,p=u-i;const b=(B[j*N+i]*(1-p)+B[j*N+i+1]*p)*(1-q)+(B[(j+1)*N+i]*(1-p)+B[(j+1)*N+i+1]*p)*q;const o=y*w+x;L[o]=Math.min(255,L[o]/b*255)}}
    let x0=w,y0=h,x1=0,y1=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(L[y*w+x]<140){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
    if(x1<=x0){x0=y0=0;x1=w-1;y1=h-1}const m=Math.round(Math.max(x1-x0,y1-y0)*.03);x0=Math.max(0,x0-m);y0=Math.max(0,y0-m);x1=Math.min(w-1,x1+m);y1=Math.min(h-1,y1+m);
    const W=x1-x0+1,H=y1-y0+1,o=mk(W,H),q=o.getContext('2d'),I=q.createImageData(W,H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=L[(y+y0)*w+x+x0],i=(y*W+x)*4;I.data[i]=I.data[i+1]=I.data[i+2]=v;I.data[i+3]=255}q.putImageData(I,0,0);return o}
  function blur(L,w,h,r){if(r<1)return;const T=new Float32Array(Math.max(w,h)),n=2*r+1;for(let pass=0;pass<2;pass++){
    for(let y=0;y<h;y++){let s=0;const o=y*w;for(let x=-r;x<=r;x++)s+=L[o+Math.min(w-1,Math.max(0,x))];for(let x=0;x<w;x++){T[x]=s/n;s+=L[o+Math.min(w-1,x+r+1)]-L[o+Math.max(0,x-r)]}for(let x=0;x<w;x++)L[o+x]=T[x]}
    for(let x=0;x<w;x++){let s=0;for(let y=-r;y<=r;y++)s+=L[Math.min(h-1,Math.max(0,y))*w+x];for(let y=0;y<h;y++){T[y]=s/n;s+=L[Math.min(h-1,y+r+1)*w+x]-L[Math.max(0,y-r)*w+x]}for(let y=0;y<h;y++)L[y*w+x]=T[y]}}}
  /* 결과: {w,h,line(투명 바탕의 까만 선), map(칸 번호), box(칸마다 네모), n} */
  function build(im){const s=gray(im),k=SIDE/Math.max(s.width,s.height),w=Math.round(s.width*k),h=Math.round(s.height*k),c=mk(w,h),g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(s,0,0,w,h);
    const I=g.getImageData(0,0,w,h),d=I.data,L=new Float32Array(w*h);for(let i=0;i<L.length;i++)L[i]=d[i*4];blur(L,w,h,Math.round((k-1)*.55));
    /* 작은 그림을 키우면 선이 흐려지므로 다시 또렷하게 */
    const a0=k>1.4?205:225,a1=k>1.4?125:110;for(let i=0;i<L.length;i++){let t=(a0-L[i])/(a0-a1);t=t<0?0:t>1?1:t;t=t*t*(3-2*t);d[i*4]=47;d[i*4+1]=40;d[i*4+2]=66;d[i*4+3]=t*255;L[i]=t}
    g.clearRect(0,0,w,h);g.putImageData(I,0,0);
    const N=w*h,M=new Uint16Array(N),ink=new Uint8Array(N);for(let i=0;i<N;i++)ink[i]=L[i]>.4?1:0;
    /* 조금 끊긴 선 잇기: 선을 2점씩 불린 뒤 칸을 나눈다 */
    const fat=new Uint8Array(N);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(ink[i])for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++)if(a*a+b*b<6){const X=x+a,Y=y+b;if(X>=0&&Y>=0&&X<w&&Y<h)fat[Y*w+X]=1}}
    const Q=new Int32Array(N);let n=0;const MIN=60;for(let s0=0;s0<N;s0++){if(M[s0]||fat[s0]||n>65000)continue;n++;let a=0,b=0;Q[b++]=s0;M[s0]=n;while(a<b){const i=Q[a++],x=i%w;if(x&&!fat[i-1]&&!M[i-1]){M[i-1]=n;Q[b++]=i-1}if(x<w-1&&!fat[i+1]&&!M[i+1]){M[i+1]=n;Q[b++]=i+1}if(i>=w&&!fat[i-w]&&!M[i-w]){M[i-w]=n;Q[b++]=i-w}if(i<N-w&&!fat[i+w]&&!M[i+w]){M[i+w]=n;Q[b++]=i+w}}
      if(b<MIN){for(let q=0;q<b;q++){M[Q[q]]=0;fat[Q[q]]=1}n--}}
    /* 선 아래까지 칸을 넓혀 하얀 틈이 없게 한다 */
    let a=0,b=0;for(let i=0;i<N;i++)if(M[i])Q[b++]=i;while(a<b){const i=Q[a++],x=i%w,v=M[i];if(x&&!M[i-1]){M[i-1]=v;Q[b++]=i-1}if(x<w-1&&!M[i+1]){M[i+1]=v;Q[b++]=i+1}if(i>=w&&!M[i-w]){M[i-w]=v;Q[b++]=i-w}if(i<N-w&&!M[i+w]){M[i+w]=v;Q[b++]=i+w}}
    const box=Array.from({length:n+1},()=>[w,h,-1,-1]);for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){const p=box[M[i]];if(x<p[0])p[0]=x;if(x>p[2])p[2]=x;if(y<p[1])p[1]=y;if(y>p[3])p[3]=y}
    return{w,h,line:c,map:M,box,n}}
  function mask(R,k){const b=R.box[k],w=b[2]-b[0]+1,h=b[3]-b[1]+1,c=mk(w,h),x=c.getContext('2d'),I=x.createImageData(w,h),D=new Uint32Array(I.data.buffer);for(let y=0;y<h;y++){const o=(y+b[1])*R.w+b[0];for(let q=0;q<w;q++)if(R.map[o+q]===k)D[y*w+q]=0xff000000}x.putImageData(I,0,0);return c}
  return{build,mask,gray,mk}
})();
