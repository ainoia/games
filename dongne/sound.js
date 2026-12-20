// 소리: 처음에는 모두 꺼져 있습니다. 음악과 효과음을 따로 켭니다.
const Snd={ac:null,timer:0,i:0,
  ctx(){if(!this.ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;this.ac=new A()}if(this.ac.state=='suspended')this.ac.resume().catch(()=>{});return this.ac},
  note(f,t,d,v,type='triangle'){const a=this.ac,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05)},
  fx(n){if(!S.sfx||!this.ctx())return;const t=this.ac.currentTime,N=(...a)=>this.note(...a);
    if(n=='paper'||n=='step'||n=='dig'){const L=n=='step'?.05:.16,b=this.ac.createBuffer(1,this.ac.sampleRate*L,this.ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=this.ac.createBufferSource(),f=this.ac.createBiquadFilter(),g=this.ac.createGain();f.type='bandpass';f.frequency.value=n=='step'?700:n=='dig'?400:2600;g.gain.value=n=='step'?.12:.3;s.buffer=b;s.connect(f).connect(g).connect(this.ac.destination);s.start()}
    if(n=='tap')N(660,t,.12,.12);if(n=='no'){N(300,t,.18,.14);N(230,t+.13,.25,.14)}
    if(n=='ok')[523,659,784].forEach((f,i)=>N(f,t+i*.09,.3,.16));if(n=='win')[523,659,784,1047,988,1047].forEach((f,i)=>N(f,t+i*.13,.45,.17));if(n=='cat'){N(700,t,.3,.12,'sine');N(520,t+.18,.35,.12,'sine')}},
  // 포근한 다섯 음 가락(직접 지은 곡)
  mel:[67,0,69,72,74,0,72,69, 67,0,64,67,69,0,0,0, 72,0,74,76,74,72,69,0, 67,69,64,62,60,0,0,0],bas:[48,55,53,55,57,53,55,48],next:0,
  music(on){clearInterval(this.timer);if(!on||!this.ctx())return;this.next=this.ac.currentTime+.1;this.i=0;this.timer=setInterval(()=>{if(document.hidden)return;if(this.next<this.ac.currentTime)this.next=this.ac.currentTime+.05;while(this.next<this.ac.currentTime+.3){const hz=m=>440*2**((m-69)/12),k=this.i%32,m=this.mel[k];if(m)this.note(hz(m),this.next,.7,.07);if(k%4==0){const b=this.bas[k/4];this.note(hz(b),this.next,1.1,.08,'sine');this.note(hz(b+7),this.next+.3,.7,.035)}this.next+=.3;this.i++}},100)}
};
