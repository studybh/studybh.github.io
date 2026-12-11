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
 list=list.map(it=>{if(it.options.some(o=>/سبق|above/i.test(o)))return it;const idx=shuf(it.options.map((_,i)=>i));return Object.assign({},it,{options:idx.map(i=>it.options[i]),answer:idx.indexOf(it.answer)})});
 QZ={list,ans:{}};
 return `<div class="quiz">${list.map((it,qi)=>`<div class="q" id="q${qi}"><div class="qt"><span>${qi+1}</span>${it.q}</div>
  ${it.options.map((o,i)=>`<button class="opt" onclick="answer(${qi},${i})">${o}</button>`).join('')}<div class="why"></div></div>`).join('')}
  <div class="score" id="score"></div></div>`}
function answer(qi,i){if(qi in QZ.ans)return;const it=QZ.list[qi],ok=i===it.answer;QZ.ans[qi]=ok;
 if(typeof onAnswer==='function')onAnswer(it,ok);
 const el=document.getElementById('q'+qi),bs=el.querySelectorAll('.opt');
 bs.forEach((b,j)=>{b.disabled=true;if(j===it.answer)b.classList.add('right');else if(j===i)b.classList.add('wrong')});
 const T=(a,e)=>typeof tr==='function'?tr(a,e):a;
 el.querySelector('.why').innerHTML=(ok?`<b>✔ ${T('صحيح.','Correct.')}</b> `:`<b>✘ ${T('خطأ.','Wrong.')}</b> `)+(it.why||'');
 const n=Object.keys(QZ.ans).length;
 if(n===QZ.list.length){const c=Object.values(QZ.ans).filter(Boolean).length;
  document.getElementById('score').innerHTML=`${T('النتيجة','Score')}: <b>${c} / ${n}</b> <button class="btn sm" onclick="retry()">${T('أعد الأسئلة','Try again')}</button>`;
  if(typeof quizDone==='function')quizDone(c,n)}}
