"use strict";
const ICON_SHEETS=[["belly","boat","pear","eye","snow","plant","glue","grass","kick","cold","full","watch","chestnut","night","thought","document"],["magnifier","girl","parcel","key","park","cherry","friends","play","walk","run","machine","socket","gear","book","envelope","pin"]];
const ICON_MAP={"🧍":"belly","⛵":"boat","🍐":"pear","👁️":"eye","❄️":"snow","🌱":"plant","🧴":"glue","🌿":"grass","⚽":"kick","🧊":"cold","🥛":"full","⌚":"watch","🌰":"chestnut","🌙":"night","💭":"thought","📄":"document","🔎":"magnifier","👧":"girl","📦":"parcel","🔑":"key","🌳":"park","🌸":"cherry","👫":"friends","🤝":"play","🚶":"walk","🏃":"run","⚙️":"gear","📍":"socket","📖":"book","📬":"envelope","✉":"envelope","📌":"pin","▧":"pin","▤":"document","🏆":"key","⌕":"magnifier"};
function spriteFor(icon,label=""){return label==="기록 장치"?"machine":label==="은색 톱니바퀴"?"gear":label==="제자리"?"socket":ICON_MAP[icon]||"document"}
function sprite(key,cls=""){
 let s=ICON_SHEETS.findIndex(a=>a.includes(key));if(s<0){s=0;key="document"}
 let i=ICON_SHEETS[s].indexOf(key);
 return '<span aria-hidden="true" class="game-sprite sheet-'+s+' '+cls+'" style="--icon-x:'+((i%4)*100/3)+'%;--icon-y:'+(Math.floor(i/4)*100/3)+'%"></span>';
}
