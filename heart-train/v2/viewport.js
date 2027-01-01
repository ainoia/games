'use strict';
// Keep the activity and its controls in the viewport without shrinking the whole game.
// Move existing DOM elements, rather than duplicating buttons or event handlers.
let screenScrollKey='';
function viewportKey(v){
 if(v==='case')return v+':'+caseId+':'+S.jobs[caseId].stage;
 if(v==='districtTask')return v+':'+district()+':'+districtTask+':'+ej().stage+':'+ej().phase;
 if(v==='write')return v+':'+S.writingStage;
 return v+':'+district();
}
function captureGameViewport(v){
 const key=viewportKey(v),same=screenScrollKey===key;
 return {key,positions:same?Array.from(app.querySelectorAll('.screen-content,.task-reading,.task-response,.bin-history')).map(x=>x.scrollTop):[]};
}
function layoutGameScreen(v,previous){
 resetKeyboardEditor(false);
 if(v==='rail'){screenScrollKey='';return}
 const root=app.firstElementChild;
 if(!root)return;
 if(v==='complete'&&!root.classList.contains('finish'))v='hub';
 const shell=document.createElement('div');shell.className='game-screen';shell.dataset.screen=v;
 const top=document.createElement('div');top.className='screen-head';
 const main=document.createElement('div');main.className='screen-content';
 const dock=document.createElement('div');dock.className='screen-actions';
 const addAction=n=>{if(n){n.classList.remove('talk-action');dock.append(n)}};
 const pick=(selector)=>root.querySelector(selector);
 const moveAll=selector=>Array.from(root.querySelectorAll(selector)).forEach(addAction);
 const direct=(node,s)=>Array.from(node.children).find(e=>e.matches(s));
 if(root.classList.contains('shell')){
  Array.from(root.children).filter(e=>e.matches('.sectionhead,.flowline,.district-banner')).forEach(e=>top.append(e));
 }
 if(v==='complete'){
  const stars=direct(root,'.finish-stars'),label=direct(root,'.tag'),h=direct(root,'h1');
  const intro=Array.from(root.children).find(n=>n.matches('p:not(.subdued)'));
  const art=direct(root,'.celebration-art'),houses=direct(root,'.finish-houses'),callout=direct(root,'.callout'),chapter=direct(root,'.chapter-panel'),note=direct(root,'p.subdued');
  addAction(direct(root,'.actions'));
  const heading=document.createElement('div');heading.className='finish-heading';
  const titles=document.createElement('div');titles.className='finish-titles';
  [label,h].filter(Boolean).forEach(e=>titles.append(e));heading.append(stars,titles);
  const grid=document.createElement('div');grid.className='finish-overview';
  const info=document.createElement('div');info.className='finish-info';
  [intro,houses,callout,note].filter(Boolean).forEach(e=>info.append(e));
  grid.append(art,info);root.replaceChildren(heading,grid);if(chapter)root.append(chapter);
 }else if(v==='title'){
  moveAll('.hero-copy > .btn');
 }else if(v==='hub'){
  const chap=pick('.chapter-panel');if(chap)root.append(chap);
  const world=direct(root,'.district-world'),layout=direct(root,'.layout2');
  if(world&&layout){const first=layout.firstElementChild;if(first)first.prepend(world)}
  moveAll('[data-act="complete"]');
 }else if(v==='case'){
  const list=pick('.choice-list');
  if(list){
   const group=document.createElement('section');group.className='case-choice-group';
   const prev=list.previousElementSibling,after=list.nextElementSibling;
   if(prev?.matches('h3'))group.append(prev);
   group.append(list);if(after?.matches('p.subdued'))group.append(after);
   dock.append(group);
  }
  moveAll('.actions,[data-act="case-guess"],[data-act="ask-sender"],[data-act="seal"]');
  root.querySelector('.scene.with-action')?.classList.remove('with-action');
 }else if(v==='sort'){
  for(const bin of root.querySelectorAll('.sortbin')){
   const history=document.createElement('div');history.className='bin-history';
   Array.from(bin.children).filter(n=>n.matches('.sorted-card,p.subdued')).forEach(n=>history.append(n));bin.append(history);
  }
  moveAll('[data-act="write"]');
 }else if(v==='write'){
  moveAll('.actions,[data-act="write-review"],[data-act="sort"],.panel > [data-act="hub"],.panel > [data-act="depot"]');
 }else if(v==='depot'){
  moveAll('.batch-actions,[data-act="complete"]');
 }else if(v==='districtTask'){
  const panel=direct(root,'.panel');
  if(panel){
   const kind=districtKind(),j=ej();
   if(!isReady(districtTask)&&['chat','order','letter'].includes(kind)){
    const reading=document.createElement('div');reading.className='task-reading';
    const response=document.createElement('div');response.className='task-response';
    const children=Array.from(panel.children);
    const marker=children.findIndex(e=>e.matches(kind==='chat'?'.district-chat':'.letter-sheet'));
    if(marker>=0){
     children.forEach((e,i)=>(i<=marker?reading:response).append(e));
     panel.classList.add('task-split');
     panel.append(reading,response);
     if(!response.querySelector('.task-sub,.choice-list,.task-feedback,.btn')&&kind==='chat')panel.classList.add('no-response');
    }
   }
   if(!panel.classList.contains('task-split')&&(isReady(districtTask)||j.phase==='review')){
    const children=Array.from(panel.children);
    const marker=children.findIndex(e=>e.matches('.chat,.letter-sheet'));
    if(marker>=0){
     const reading=document.createElement('div');reading.className='task-reading';
     const response=document.createElement('div');response.className='task-response';
     children.forEach((e,i)=>(i<=marker?reading:response).append(e));
     panel.classList.add('task-split','review-split');
     panel.append(reading,response);
    }
   }
   if(!isReady(districtTask)&&panel.querySelector('.write-field')){
    const fields=Array.from(panel.querySelectorAll(':scope > .write-field'));
    const wrap=document.createElement('div');wrap.className='field-grid';
    fields[0].before(wrap);fields.forEach(e=>wrap.append(e));
   }
  }
  moveAll('.actions,[data-act="extra-review"],[data-act="extra-seal"],[data-act="depot"]');
 }
 shell.append(top,main,dock);if(!top.children.length)top.hidden=true;if(!dock.children.length)dock.hidden=true;
 app.replaceChildren(shell);main.append(root);
 screenScrollKey=previous.key;
 const scrolls=Array.from(app.querySelectorAll('.screen-content,.task-reading,.task-response,.bin-history'));
 previous.positions.forEach((p,i)=>{if(scrolls[i])scrolls[i].scrollTop=p});
 // In a long chat, a selected line should stay in view when the question appears.
 const sel=app.querySelector('.district-chat .picked');
 if(sel){const reading=sel.closest('.task-reading');if(reading){const r=reading.getBoundingClientRect(),s=sel.getBoundingClientRect();if(s.bottom>r.bottom||s.top<r.top)sel.scrollIntoView({block:'nearest',inline:'nearest'});}}
}

// On-screen keyboards can cover the game even when the layout viewport has not resized.
// Use the actual visible viewport AND a touch-focused editor that starts before the keyboard opens.
const keyboardEditor={field:null,baseline:0,width:0,shrunk:false,bar:null,scroll:0,restoreTimer:0};
const keyboardFieldSelector='.game-screen textarea:not([disabled]):not([readonly])';
const keyboardVisibleHeight=()=>Math.round(window.visualViewport?.height||window.innerHeight);
const keyboardVisibleWidth=()=>Math.round(window.visualViewport?.width||window.innerWidth);
function writingFields(){return Array.from(document.querySelectorAll(keyboardFieldSelector))}
function markKeyboardPath(field){for(let n=field;n&&n!==app;n=n.parentElement){n.classList.add('keyboard-path');if(n.classList.contains('screen-content'))break}}
function resetKeyboardEditor(restore=true){
 const k=keyboardEditor,field=k.field,wasOpen=!!k.bar,scroll=k.scroll;
 clearTimeout(k.restoreTimer);k.field=null;k.baseline=0;k.width=0;k.shrunk=false;k.bar?.remove();k.bar=null;
 document.body.classList.remove('keyboard-editing','keyboard-has-suggestions','keyboard-short');
 app.querySelectorAll('.keyboard-suggestions').forEach(n=>n.classList.remove('keyboard-suggestions'));
 document.body.style.removeProperty('--keyboard-suggestions-height');
 document.body.style.removeProperty('--keyboard-visible-height');
 document.body.style.removeProperty('--keyboard-input-height');
 document.body.style.removeProperty('--keyboard-offset-top');
 app.querySelectorAll('.keyboard-path').forEach(n=>n.classList.remove('keyboard-path'));
 if(restore&&wasOpen&&field?.isConnected){
  const restoreScroll=()=>{
   if(keyboardEditor.field||!field.isConnected)return;
   const content=field.closest('.screen-content');
   if(content){content.scrollTop=scroll;const a=field.getBoundingClientRect(),b=content.getBoundingClientRect();if(a.bottom>b.bottom||a.top<b.top)field.scrollIntoView({block:'nearest',inline:'nearest'});}
  };
  requestAnimationFrame(restoreScroll);k.restoreTimer=setTimeout(restoreScroll,320);
 }
}
function setKeyboardBar(field){
 const k=keyboardEditor,screen=field.closest('.game-screen');if(!screen)return;
 if(!k.bar){
  k.scroll=field.closest('.screen-content')?.scrollTop||0;
  const bar=document.createElement('div');bar.className='keyboard-toolbar';
  const label=document.createElement('div');label.className='keyboard-label';bar.append(label);
  const make=(text,action,cls='')=>{
   const b=document.createElement('button');b.type='button';b.className='keyboard-btn '+cls;b.textContent=text;
   // Keep the text field focused until we can directly focus the next one.
   b.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button===0)e.preventDefault()});
   b.addEventListener('click',()=>{
    const all=writingFields(),current=k.field,idx=all.indexOf(current);
    if(action==='done'){current?.blur();resetKeyboardEditor();return}
    const target=all[idx+(action==='next'?1:-1)];
    if(target){markKeyboardPath(target);target.focus({preventScroll:true});}
   });bar.append(b);return b;
  };
  make('이전 칸','prev','keyboard-prev');
  make('다음 칸','next','keyboard-next');
  make('입력 완료','done','keyboard-done');
  screen.insertBefore(bar,screen.querySelector('.screen-content'));k.bar=bar;
 }
 const list=writingFields(),idx=list.indexOf(field);
 const label=field.labels?.[0]?.textContent?.trim()||'메시지 쓰기';
 k.bar.querySelector('.keyboard-label').textContent=label+(list.length>1?' · '+(idx+1)+'/'+list.length:'');
 const prev=k.bar.querySelector('.keyboard-prev'),next=k.bar.querySelector('.keyboard-next');
 prev.hidden=next.hidden=list.length===1;prev.disabled=idx<=0;next.disabled=idx>=list.length-1;
 app.querySelectorAll('.keyboard-path').forEach(n=>n.classList.remove('keyboard-path'));
 markKeyboardPath(field);
 // Retain the real suggestions for this field so their existing insertion/save handlers work.
 app.querySelectorAll('.keyboard-suggestions').forEach(n=>n.classList.remove('keyboard-suggestions'));
 const chips=field.nextElementSibling;
 const hasSuggestions=!!(chips?.matches('.chips')&&chips.querySelector('button'));
 if(hasSuggestions)chips.classList.add('keyboard-suggestions');
 document.body.classList.toggle('keyboard-has-suggestions',hasSuggestions);
 document.body.classList.add('keyboard-editing');
}
function syncKeyboardEditor(){
 const k=keyboardEditor,field=k.field;
 if(!field?.isConnected||document.activeElement!==field)return;
 const h=keyboardVisibleHeight(),w=keyboardVisibleWidth(),layout=window.innerHeight;
 if(Math.abs(w-k.width)>60){k.width=w;k.baseline=Math.max(h,layout);k.shrunk=false;}
 const gap=Math.max(0,layout-h),loss=k.baseline-h;
 const occluded=gap>75||loss>Math.max(70,k.baseline*.13);
 if(occluded)k.shrunk=true;
 // Android's keyboard-dismiss key may leave the textarea focused; restore the whole page.
 if(k.bar&&k.shrunk&&!occluded&&loss<45&&gap<45){field.blur();resetKeyboardEditor();return}
 const touch=matchMedia('(any-pointer: coarse)').matches||navigator.maxTouchPoints>0;
 if(!k.bar&&(touch||occluded))setKeyboardBar(field);
 if(k.bar){
  document.body.style.setProperty('--keyboard-visible-height',Math.max(120,h)+'px');
  // Some embedded Android views overlay the keyboard without a viewport resize.
  // Keep the input near the top with a conservative height until a resize is reported.
  const inputSpace=touch&&!occluded?Math.min(h,Math.max(170,Math.floor(h*(w>h?.48:.53)))):h;
  document.body.style.setProperty('--keyboard-input-height',Math.max(120,inputSpace)+'px');
  document.body.classList.toggle('keyboard-short',inputSpace<270);
  const chips=app.querySelector('.keyboard-suggestions');
  document.body.style.setProperty('--keyboard-suggestions-height',chips?Math.ceil(chips.getBoundingClientRect().height+6)+'px':'0px');
  document.body.style.setProperty('--keyboard-offset-top',Math.max(0,Math.round(window.visualViewport?.offsetTop||0))+'px');
 }
}
document.addEventListener('focusin',e=>{
 const field=e.target;if(!field.matches?.(keyboardFieldSelector))return;
 const k=keyboardEditor;clearTimeout(k.restoreTimer);
 if(!k.field){k.baseline=Math.max(keyboardVisibleHeight(),window.innerHeight);k.width=keyboardVisibleWidth();k.shrunk=false;}
 k.field=field;if(k.bar)setKeyboardBar(field);
 syncKeyboardEditor();
});
// Tapping a suggestion must not dismiss the on-screen keyboard or lose the caret.
document.addEventListener('pointerdown',e=>{
 if(document.body.classList.contains('keyboard-editing')&&e.target.closest?.('.keyboard-suggestions button')&&e.button===0)e.preventDefault();
},true);
document.addEventListener('focusout',e=>{
 if(!e.target.matches?.(keyboardFieldSelector))return;
 setTimeout(()=>{if(!document.activeElement?.matches?.(keyboardFieldSelector)&&keyboardEditor.field)resetKeyboardEditor();},90);
});
window.addEventListener('resize',syncKeyboardEditor,{passive:true});
window.visualViewport?.addEventListener('resize',syncKeyboardEditor,{passive:true});
window.visualViewport?.addEventListener('scroll',syncKeyboardEditor,{passive:true});
