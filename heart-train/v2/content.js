const ST0={n:'말풍선 마을',t:'온라인 대화의 특성',l:'2차시',o:['rock'],
 pg:['첫 역은 말풍선 마을이에요. 여기 사람들은 멀리 떨어져 있어도 화면으로 이야기를 나눠요.','그런데 요즘 마을에 오해가 자꾸 생긴대요. 글자만 보니 얼굴도 목소리도 알 수 없어서요.','차장님, 손님 세 분의 말에 마음이 보이게 고쳐 주세요!'],
 jobs:[
  {k:'mood',who:'지호',to:'민서',bg:'민서가 “축구공 찾았어?” 하고 묻자 지호가 답했어요.',msg:'아니, 됐어.',m:[['angry','화가 났다'],['sad','속상하다'],['smile','기분이 좋다']],real:'smile',tell:'지호는 공을 벌써 찾아서 웃고 있었어요! 그런데 민서는 지호가 화난 줄 알았대요.',
   f:[['괜찮아, 방금 찾았어! 물어봐 줘서 고마워.',1,'어떤 일이 있었는지, 내 마음이 어떤지 다 보여요.'],['됐다고.',0,'민서: 정말 화가 났나 봐…'],['ㅇㅇ',0,'민서: 찾았다는 거야, 못 찾았다는 거야?']]},
  {k:'mood',who:'할머니',to:'유나',bg:'유나가 운동회 사진을 보내자 할머니가 답하셨어요.',msg:'그래.',m:[['sad','서운하다'],['smile','반갑다'],['angry','못마땅하다']],real:'smile',tell:'할머니는 사진을 보고 활짝 웃으셨어요. 글자를 치는 것이 느려서 짧게 쓰셨대요.',
   f:[['그래. 봤다.',0,'유나: 할머니는 사진이 별로이신가 봐.'],['사진 보니 참 반갑구나. 잘 달렸네!',1,'짧아도 반가운 마음이 잘 보여요.'],['.',0,'유나: 점만 찍으셨네. 무슨 뜻일까?']]},
  {k:'mood',who:'서아',to:'도윤',bg:'도윤이가 대화방에 조금 늦게 들어오자 서아가 말했어요.',msg:'와, 빨리도 왔네.',m:[['smile','반갑다'],['angry','늦어서 짜증 난다'],['wow','놀랐다']],real:'smile',tell:'서아는 도윤이가 와서 정말 반가웠어요. 목소리가 안 들리니 도윤이는 비꼬는 말로 알아들었대요.',
   f:[['왜 이제 와?',0,'도윤: 늦어서 화났나 봐.'],['빨리도 왔네 ㅋㅋㅋㅋ',0,'도윤: 나를 놀리는 건가?'],['도윤아, 어서 와! 기다렸어. ^^',1,'반가운 말에 그림말까지 더하니 오해를 줄일 수 있어요.']]},
  {k:'sort',q:'어느 칸에 실을까요?',b:['얼굴을 보고 하는 대화','온라인 대화'],c:[['표정과 몸짓을 바로 볼 수 있다',0],['한 말이 글로 남아 나중에도 볼 수 있다',1],['목소리를 듣고 마음을 느낀다',0],['그림말로 기분을 나타낸다',1],['같은 곳에 모여 있어야 한다',0],['멀리 있는 여러 사람에게 사진을 한꺼번에 보낸다',1]]}],
 wr:{to:'하람',mood:'sad',sit:'하람이가 감기에 걸려 학교에 못 왔어요. 얼굴이 안 보여도 내 마음이 보이게 말해 보세요.',b:[{l:'하람이에게 보낼 말',min:10,s:['몸은 좀 어때? ','오늘 네가 없어서 ','얼른 나아서 '],ph:'한두 문장으로 써요'}],ck:['내 표정을 몰라도 마음이 보이나요?','다르게 알아들을 말은 없나요?'],re:'메시지를 보니까 힘이 나. 정말 고마워! ^^'}};
// Supplied character art is the sole source for portraits. Missing residents use a
// readable name label until their matching illustration is supplied.
const PORTRAITS={'지호':'character-jiho','민서':'character-minseo','할머니':'character-grandma','유나':'character-yuna','서아':'character-seoa','도윤':'character-doyun','하람':'character-haram','국장':'character-postmaster','할아버지':'character-grandpa','엄마':'character-mom','하준':'character-hajun'};
const MOOD_ART=new Set(['지호','민서','할머니','유나','서아','도윤','하람','할아버지','엄마','하준']);
const COMPLETE_MOOD_ART=new Set(['할아버지','엄마','하준']);
const MOOD_LABELS={smile:'기쁨',sad:'속상함',angry:'화남',wow:'놀람',calm:'평온함',worried:'걱정'};
function man(n,m='calm',c=''){
 const portrait=PORTRAITS[n];
 if(MOOD_ART.has(n)&&(['smile','sad','angry','wow'].includes(m)||(COMPLETE_MOOD_ART.has(n)&&['calm','worried'].includes(m)))){
  const key=portrait.replace('character-','')+'-'+m;
  return `<span class="man portrait-art mood-art ${c}" style="--portrait:url('art/moods/${key}.webp');--portrait-face:url('art/moods/${key}-face.webp')" aria-hidden="true"></span>`;
 }
 if(portrait)return `<span class="man portrait-art ${c}" style="--portrait:url('art/${portrait}.webp')" aria-hidden="true"></span>`;
 if(n==='받는 이')return `<span class="man portrait-art recipient-art ${c}" style="--portrait:url('art/mailbox.webp')" aria-hidden="true"></span>`;
 return `<span class="man portrait-placeholder ${c}" aria-hidden="true"><span>${escapeHtml(n)}</span>${c==='emotion'?'<small>'+escapeHtml(MOOD_LABELS[m]||'')+'</small>':''}</span>`;
}
/* ===== 조각 ===== */

