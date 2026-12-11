/* ============================================================
   واجهة الموقع: الرئيسية ← المادة (الفصول والدروس) ← الدرس (تلخيص / أسئلة)
   ============================================================ */

/* مواد الصف الأول الثانوي – الفصل الدراسي الثاني (توحيد المسارات)
   حسب خطط المحتوى الدراسي لوزارة التربية والتعليم 2025/2026 */
const SUBJ=[['ريض 152','الرياضيات 2','➗'],['فيز 102','الفيزياء 1','⚛️'],['كيم 102','الكيمياء 1','🧪'],['حيا 102','الأحياء 1','🧬'],['عرب 102','اللغة العربية','📚'],['انج 102','English','🔤'],['دين 302','التربية الإسلامية','🕌'],['اجا 102','الجغرافيا الاقتصادية','🌍'],['قصد 101','التربية الاقتصادية','💰']];

let CUR='',UNITS=[],LESSONS={},VIEW={};
const has=id=>{const L=LESSONS[id];return !!(L&&L.cards&&L.cards.length)};
const key=id=>CUR+':'+id;
const title=id=>{for(const u of UNITS)for(const l of u.lessons)if(l[0]===id)return l[1]};
const go=(h)=>{app.innerHTML=h;scrollTo(0,0)};

function home(){CUR='';
 go(`<h1 class="h1">الصف الأول الثانوي <small>الفصل الدراسي الثاني</small></h1>
 <p class="sub">اختر المادة. كل درس فيه تلخيص وأسئلة، وفي نهاية كل فصل تقويم.</p>
 <div class="grid">${SUBJ.map((s,i)=>{const S=SUBJECTS[s[0]];let n=0,d=0;if(S)S.units.forEach(u=>u.lessons.forEach(([id])=>{if(S.lessons[id]&&S.lessons[id].cards){n++;if(DONE[s[0]+':'+id])d++}}));
  return `<button class="card" onclick="subject(${i})"><span class="e">${s[2]}</span><b>${s[1]}</b><small>${s[0]}${n?` • ${d}/${n} درس`:''}</small></button>`}).join('')}</div>`)}

function subject(i){const c=SUBJ[i][0],S=SUBJECTS[c];if(!S)return;CUR=c;UNITS=S.units;LESSONS=S.lessons;list()}
function list(){const sj=SUBJ.find(s=>s[0]===CUR);
 go(`<button class="back" onclick="home()">→ كل المواد</button><h1 class="h1">${sj[2]} ${sj[1]} <small>${CUR}</small></h1>`+
 UNITS.map((u,ui)=>`<section class="unit"><h2>${u.name}</h2>
  ${u.lessons.map(([id,t])=>has(id)?`<button class="li" onclick="lesson('${id}')"><span class="n">${id}</span><span class="t">${t}</span>${DONE[key(id)]?'<span class="ok">✓</span>':''}</button>`
   :`<div class="li off"><span class="n">${id}</span><span class="t">${t}</span><small>قريبًا</small></div>`).join('')}
  ${unitQs(ui).length>=4?`<button class="li test" onclick="test(${ui})"><span class="n">✎</span><span class="t">تقويم الفصل</span>${DONE[key('T'+ui)]?'<span class="ok">✓</span>':''}</button>`:''}
 </section>`).join(''))}

/* تقويم الفصل: الأسئلة المكتوبة للفصل + عينة من أسئلة دروسه */
function unitQs(ui){const u=UNITS[ui],own=u.test||[],pool=[];
 u.lessons.forEach(([id])=>{const L=LESSONS[id];if(L&&L.questions)pool.push(...L.questions)});
 return own.concat(shuf(pool).slice(0,Math.max(0,12-own.length)))}

function lesson(id,tab){VIEW={id,tab:tab||'s'};const L=LESSONS[id];
 go(`<button class="back" onclick="list()">→ ${SUBJ.find(s=>s[0]===CUR)[1]}</button>
 <h1 class="h1">${title(id)} <small>الدرس ${id}</small></h1>
 <div class="tabs"><button class="${VIEW.tab==='s'?'on':''}" onclick="lesson('${id}','s')">التلخيص</button><button class="${VIEW.tab==='q'?'on':''}" onclick="lesson('${id}','q')">الأسئلة (${L.questions.length})</button></div>`+
 (VIEW.tab==='s'
  ?`${L.goals&&L.goals.length?`<div class="goals"><b>أهداف الدرس</b><ul>${L.goals.map(g=>`<li>${g}</li>`).join('')}</ul></div>`:''}
   <div class="sum">${L.cards.map(c=>`<section><h3>${c.title}</h3>${c.html}</section>`).join('')}</div>
   <button class="btn" onclick="lesson('${id}','q')">إلى الأسئلة ←</button>`
  :quizHTML(shuf(L.questions))))}

function test(ui){VIEW={id:'T'+ui,tab:'t',ui};
 go(`<button class="back" onclick="list()">→ ${SUBJ.find(s=>s[0]===CUR)[1]}</button>
 <h1 class="h1">تقويم الفصل <small>${UNITS[ui].name}</small></h1>`+quizHTML(unitQs(ui)))}

function retry(){VIEW.tab==='t'?test(VIEW.ui):lesson(VIEW.id,'q')}
function quizDone(c,n){if(c/n>=0.6){DONE[key(VIEW.id)]=1;save()}}

home();
