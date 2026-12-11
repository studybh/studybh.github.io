const SUBJECTS={};

/* ============================================================
   أدوات مساعدة لكتابة الدروس (تُستخدم في ملفات المواد)
   ============================================================ */
const M=s=>'<span class="m">'+s+'</span>';
const row=(c,t)=>`<div class="row"><div class="chip">${c}</div><div>${t}</div></div>`;
const box=t=>`<div class="box">${t}</div>`;
const reveal=(q,a)=>`<details class="ex"><summary>${q}</summary><div>${a}</div></details>`;
const tip=t=>`<div class="tip">${t}</div>`;   /* ملاحظة مهمة */
const warn=t=>`<div class="warn">${t}</div>`; /* خطأ شائع */
/* مصفوفة: mat([[2,5],[0,3]]) ، والمحدد: mat([[2,5],[0,3]],1) */
const mat=(r,det)=>`<span class="mat${det?' det':''}" style="grid-template-columns:repeat(${r[0].length},auto)">${r.flat().map(x=>`<i>${x}</i>`).join('')}</span>`;

/* ============================================================
   حفظ الدروس المنجزة في المتصفح
   ============================================================ */
let DONE={};
try{DONE=JSON.parse(localStorage.getItem('studybh-done')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('studybh-done',JSON.stringify(DONE))}catch(e){}};
const shuf=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);

/* ============================================================
   الأسئلة: كل الأسئلة في صفحة واحدة، اضغط الخيار لتعرف الإجابة
   ============================================================ */
let QZ;
function quizHTML(list){
 /* خلط ترتيب الخيارات في كل مرة حتى لا يُحفظ موقع الإجابة الصحيحة
    (إلا إذا كان بين الخيارات «مما سبق» لأن ترتيبها مقصود) */
 list=list.map(it=>{if(it.w||it.options.some(o=>/سبق|above/i.test(o)))return it;const idx=shuf(it.options.map((_,i)=>i));return Object.assign({},it,{options:idx.map(i=>it.options[i]),answer:idx.indexOf(it.answer)})});
 QZ={list,ans:{}};
 const T=(a,e)=>typeof tr==='function'?tr(a,e):a;
 return `<div class="quiz">${list.map((it,qi)=>`<div class="q${it.w?' wq':''}" id="q${qi}"><div class="qt"><span>${qi+1}</span><div class="qx">${it.q}${it.w?` <em class="mk">[${it.m||2}]</em>`:''}</div></div>
  ${it.w?`<p class="hint">${T('اكتب إجابتك على ورقة أولًا، ثم قارنها بالإجابة النموذجية.','Write your answer on paper first, then compare it with the model answer.')}</p><button class="btn sm ghost" onclick="showModel(${qi})">${T('أظهر الإجابة النموذجية','Show model answer')}</button><div class="model" hidden><div class="ma">${it.a}</div><div class="self">${T('كم تستحق إجابتك؟','How did you do?')} <button class="sbtn" onclick="answer(${qi},1)">✔ ${T('كاملة','Full marks')}</button><button class="sbtn" onclick="answer(${qi},.5)">½ ${T('جزئية','Partly')}</button><button class="sbtn" onclick="answer(${qi},0)">✘ ${T('خطأ','Wrong')}</button></div></div>`
   :it.options.map((o,i)=>`<button class="opt" onclick="answer(${qi},${i})">${o}</button>`).join('')}<div class="why"></div></div>`).join('')}
  <div class="score" id="score"></div></div>`}
function showModel(qi){const el=document.getElementById('q'+qi);el.querySelector('.model').hidden=false;el.querySelector('.ghost').remove()}
/* كل سؤال له درجة: الاختيار من متعدد 1، والسؤال المكتوب m (افتراضيًا 2).
   في السؤال المكتوب i = نسبة ما يستحقه الطالب (1 أو ½ أو 0) */
const pts=it=>it.w?(it.m||2):1;
function answer(qi,i){if(qi in QZ.ans)return;const it=QZ.list[qi],T=(a,e)=>typeof tr==='function'?tr(a,e):a,el=document.getElementById('q'+qi);
 const f=it.w?i:(i===it.answer?1:0);QZ.ans[qi]=f;
 if(typeof onAnswer==='function')onAnswer(it,f===1);
 if(it.w){el.querySelectorAll('.self .sbtn').forEach(b=>b.disabled=true);el.querySelector('.self').insertAdjacentHTML('beforeend',` <b>${f*pts(it)} / ${pts(it)}</b>`)}
 else{el.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(j===it.answer)b.classList.add('right');else if(j===i)b.classList.add('wrong')});
  el.querySelector('.why').innerHTML=(f?`<b>✔ ${T('صحيح.','Correct.')}</b> `:`<b>✘ ${T('خطأ.','Wrong.')}</b> `)+(it.why||'')}
 if(Object.keys(QZ.ans).length===QZ.list.length){
  const n=QZ.list.reduce((s,q)=>s+pts(q),0),c=QZ.list.reduce((s,q,j)=>s+QZ.ans[j]*pts(q),0),r=x=>Math.round(x*2)/2;
  document.getElementById('score').innerHTML=`${T('النتيجة','Score')}: <b>${r(c)} / ${n}</b> <button class="btn sm" onclick="retry()">${T('أعد الأسئلة','Try again')}</button>`;
  if(typeof quizDone==='function')quizDone(c,n)}}
