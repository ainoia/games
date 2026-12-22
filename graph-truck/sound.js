/* 효과음과 배경음악 (파일 없이 소리를 직접 만듦) */
const SND={sfx:true,bgm:true,ac:null,g:null,timer:0,step:0,
 init(){if(this.ac)return;try{const A=window.AudioContext||window.webkitAudioContext;this.ac=new A();this.g=this.ac.createGain();this.g.gain.value=.5;this.g.connect(this.ac.destination);this.play()}catch(e){}},
 t(f,at,d,type='triangle',v=.2){const a=this.ac,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(v,at+.012);g.gain.exponentialRampToValueAtTime(.0008,at+d);o.connect(g).connect(this.g);o.start(at);o.stop(at+d+.03)},
 fx(n){if(!this.sfx||!this.ac)return;const a=this.ac.currentTime,S={tap:[[660,0,.08]],pop:[[520,0,.07],[780,.05,.1]],ok:[[523,0,.14],[659,.09,.14],[784,.18,.25]],no:[[220,0,.16,'square',.07],[175,.13,.22,'square',.07]],coin:[[988,0,.08],[1319,.07,.24]],sad:[[392,0,.18],[330,.16,.18],[262,.32,.3]],win:[[523,0,.16],[659,.13,.16],[784,.26,.16],[1047,.39,.5]],step:[[400,0,.04,'sine',.09]]}[n]||[];S.forEach(s=>this.t(s[0],a+s[1],s[2],s[3],s[4]))},
 play(){clearInterval(this.timer);if(!this.bgm||!this.ac)return;
  const M=[72,0,76,79,0,76,74,0,71,0,74,79,0,74,72,0,69,0,72,76,0,72,74,0,76,74,72,0,67,0,0,0],B=[48,55,43,50,45,52,43,48],hz=n=>440*Math.pow(2,(n-69)/12);let next=this.ac.currentTime+.1;
  this.timer=setInterval(()=>{if(this.ac.state!=='running')return;if(next<this.ac.currentTime)next=this.ac.currentTime+.05;while(next<this.ac.currentTime+.4){const i=this.step++%32;if(M[i])this.t(hz(M[i]),next,.24,'triangle',.055);if(i%4===0)this.t(hz(B[i>>2]),next,.4,'sine',.085);if(i%4===2)this.t(hz(B[i>>2]+12),next,.12,'sine',.045);next+=.19}},120)}};
addEventListener('pointerdown',()=>{SND.init();if(SND.ac&&SND.ac.state==='suspended'&&!document.hidden)SND.ac.resume().catch(()=>{})},true);
document.addEventListener('visibilitychange',()=>{if(SND.ac)document.hidden?SND.ac.suspend():SND.ac.resume()});
