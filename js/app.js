/* ============================================================
   واجهة الموقع
   الرئيسية ← المادة (الفصول والدروس) ← الدرس (تلخيص / أسئلة)
   الروابط تعمل مع زر الرجوع في المتصفح:
   #/           الرئيسية
   #/0          المادة رقم 0
   #/0/1-4      تلخيص الدرس 1-4      (#/0/1-4/q للأسئلة)
   #/0/T1       تقويم الفصل الثاني
   #/0/final    اختبار شامل للمادة
   #/0/review   مراجعة أخطائي
   ============================================================ */

/* مواد الصف الأول الثانوي – الفصل الدراسي الثاني (توحيد المسارات)
   حسب خطط المحتوى الدراسي لوزارة التربية والتعليم 2025/2026 */
const SUBJ=[['ريض 152','الرياضيات 2','➗'],['فيز 102','الفيزياء 1','⚛️'],['كيم 102','الكيمياء 1','🧪'],['حيا 102','الأحياء 1','🧬'],['عرب 102','اللغة العربية','📚'],['انج 102','English','🔤'],['دين 302','التربية الإسلامية','🕌'],['اجا 102','الجغرافيا الاقتصادية','🌍'],['قصد 101','التربية الاقتصادية','💰']];

let SI=-1,CUR='',UNITS=[],LESSONS={},VIEW={};
const has=id=>{const L=LESSONS[id];return !!(L&&L.cards&&L.cards.length)};
const key=id=>CUR+':'+id;
const title=id=>{for(const u of UNITS)for(const l of u.lessons)if(l[0]===id)return l[1]};
const order=()=>UNITS.flatMap(u=>u.lessons.map(l=>l[0])).filter(has);
const go=h=>{app.innerHTML=h;scrollTo(0,0)};
const nav=h=>{location.hash=h};
const back=(h,t)=>`<a class="back" href="${h}">→ ${t}</a>`;
const strip=s=>String(s).replace(/<[^>]+>/g,'');
const norm=s=>strip(s).replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[ً-ْ]/g,'').toLowerCase();

/* أسئلة درس مع مرجع لكل سؤال (لحفظ الأخطاء) */
const qsOf=(c,id)=>{const L=SUBJECTS[c].lessons[id];return (L&&L.questions||[]).map((q,i)=>Object.assign({},q,{k:c+'|'+id+'|'+i}))};
const byKey=k=>{const [c,id,i]=k.split('|');const L=SUBJECTS[c]&&SUBJECTS[c].lessons[id];return L&&L.questions[i]?Object.assign({},L.questions[i],{k}):null};

function setSubject(i){if(SI===i)return true;const s=SUBJ[i];if(!s||!SUBJECTS[s[0]])return false;SI=i;CUR=s[0];UNITS=SUBJECTS[CUR].units;LESSONS=SUBJECTS[CUR].lessons;return true}

/* ---------------- الرئيسية ---------------- */
function home(){
 const last=DONE._last;
 go(`<h1 class="h1">الصف الأول الثانوي <small>الفصل الدراسي الثاني</small></h1>
 <p class="sub">كل درس فيه تلخيص وأسئلة، وفي نهاية كل فصل تقويم.</p>
 <input id="find" class="find" type="search" placeholder="ابحث عن درس… (مثال: المصفوفات، الإشاعة، البكتيريا)" oninput="find(this.value)">
 <div id="found"></div>
 ${last&&last.h?`<a class="resume" href="${last.h}">أكمل من حيث توقفت: <b>${last.t}</b></a>`:''}
 <div class="grid">${SUBJ.map((s,i)=>{const S=SUBJECTS[s[0]];let n=0,d=0;if(S)S.units.forEach(u=>u.lessons.forEach(([id])=>{if(S.lessons[id]&&S.lessons[id].cards){n++;if(DONE[s[0]+':'+id])d++}}));
  return `<a class="card" href="#/${i}"><span class="e">${s[2]}</span><b>${s[1]}</b><small>${s[0]}${n?` • ${d}/${n} درس`:''}</small>${n?`<span class="bar"><i style="width:${d/n*100}%"></i></span>`:''}</a>`}).join('')}</div>
 <p class="foot">المحتوى مكتوب بأسلوبنا ويتبع خطة المحتوى الدراسي الرسمية لوزارة التربية والتعليم – مملكة البحرين.</p>`)}

function find(v){const out=document.getElementById('found');v=norm(v.trim());if(v.length<2){out.innerHTML='';return}
 const res=[];SUBJ.forEach((s,i)=>{const S=SUBJECTS[s[0]];if(!S)return;S.units.forEach(u=>u.lessons.forEach(([id,t])=>{const L=S.lessons[id];if(!L||!L.cards)return;
  const inT=norm(t).includes(v),inC=!inT&&L.cards.some(c=>norm(c.title+' '+c.html).includes(v));if(inT||inC)res.push([inT?0:1,i,id,t,s[1]])}))});
 res.sort((a,b)=>a[0]-b[0]);
 out.innerHTML=res.length?`<div class="results">${res.slice(0,12).map(r=>`<a class="li" href="#/${r[1]}/${r[2]}"><span class="n">${r[2]}</span><span class="t">${r[3]}</span><small>${r[4]}</small></a>`).join('')}</div>`:'<p class="sub">لا توجد نتائج.</p>'}

/* ---------------- صفحة المادة ---------------- */
function list(){const sj=SUBJ[SI],wrong=(DONE._wrong||[]).filter(k=>k.startsWith(CUR+'|')).length;
 go(`${back('#/','كل المواد')}<h1 class="h1">${sj[2]} ${sj[1]} <small>${CUR}</small></h1>
 <div class="acts"><a class="act" href="#/${SI}/final">اختبار شامل للمادة</a>${wrong?`<a class="act" href="#/${SI}/review">راجع أخطائي (${wrong})</a>`:''}</div>`+
 UNITS.map((u,ui)=>`<section class="unit"><h2>${u.name}</h2>
  ${u.lessons.map(([id,t])=>has(id)?`<a class="li" href="#/${SI}/${id}"><span class="n">${id}</span><span class="t">${t}</span>${DONE[key(id)]?'<span class="ok" title="أنجزت هذا الدرس">✓</span>':''}</a>`
   :`<div class="li off"><span class="n">${id}</span><span class="t">${t}</span><small>قريبًا</small></div>`).join('')}
  ${unitQs(ui).length>=4?`<a class="li test" href="#/${SI}/T${ui}"><span class="n">✎</span><span class="t">تقويم الفصل</span>${DONE[key('T'+ui)]?'<span class="ok">✓</span>':''}</a>`:''}
 </section>`).join(''))}

/* تقويم الفصل: الأسئلة المكتوبة للفصل + عينة من أسئلة دروسه */
function unitQs(ui){const u=UNITS[ui],own=(u.test||[]).map(q=>Object.assign({},q)),pool=[];
 u.lessons.forEach(([id])=>pool.push(...qsOf(CUR,id)));
 return own.concat(shuf(pool).slice(0,Math.max(0,12-own.length)))}

/* ---------------- الدرس ---------------- */
function lesson(id,tab){const L=LESSONS[id];if(!has(id))return list();VIEW={id,tab};
 const o=order(),i=o.indexOf(id),prev=o[i-1],next=o[i+1],base=`#/${SI}/${id}`;
 DONE._last={h:base,t:title(id)+' – '+SUBJ[SI][1]};save();
 go(`${back('#/'+SI,SUBJ[SI][1])}<h1 class="h1">${title(id)} <small>الدرس ${id}</small></h1>
 <div class="tabs"><a class="${tab!=='q'?'on':''}" href="${base}">التلخيص</a><a class="${tab==='q'?'on':''}" href="${base}/q">الأسئلة (${L.questions.length})</a></div>`+
 (tab!=='q'
  ?`${L.goals&&L.goals.length?`<div class="goals"><b>أهداف الدرس</b><ul>${L.goals.map(g=>`<li>${g}</li>`).join('')}</ul></div>`:''}
   <div class="sum">${L.cards.map(c=>`<section><h3>${c.title}</h3>${c.html}</section>`).join('')}</div>
   <a class="btn" href="${base}/q">اختبر نفسك: ${L.questions.length} أسئلة</a>`
  :quizHTML(shuf(qsOf(CUR,id))))+
 `<div class="pn">${prev?`<a href="#/${SI}/${prev}">→ ${title(prev)}</a>`:'<span></span>'}${next?`<a href="#/${SI}/${next}">${title(next)} ←</a>`:''}</div>`)}

function quizPage(id,h,sub,list,note){VIEW={id};
 go(`${back('#/'+SI,SUBJ[SI][1])}<h1 class="h1">${h} <small>${sub}</small></h1>${note?`<p class="sub">${note}</p>`:''}`+(list.length?quizHTML(list):'<p class="sub">لا توجد أسئلة هنا الآن.</p>'))}

/* ---------------- بعد الإجابة ---------------- */
function onAnswer(it,ok){if(!it.k)return;const w=new Set(DONE._wrong||[]);ok?w.delete(it.k):w.add(it.k);DONE._wrong=[...w];save()}
function quizDone(c,n){if(VIEW.id&&!/^(final|review)$/.test(VIEW.id)&&c/n>=0.6){DONE[key(VIEW.id)]=1;save()}}
function retry(){route()}

/* ---------------- التوجيه ---------------- */
function route(){const p=decodeURIComponent(location.hash.replace(/^#\/?/,'')).split('/').filter(Boolean);
 if(!p.length||!setSubject(+p[0]))return home();
 const [, a, b]=p;
 if(!a)return list();
 if(a==='final'){const all=UNITS.flatMap(u=>u.lessons.flatMap(([id])=>qsOf(CUR,id)));return quizPage('final','اختبار شامل',SUBJ[SI][1],shuf(all).slice(0,25),'25 سؤالًا من كل دروس المادة، بترتيب عشوائي — مثل الامتحان النهائي.')}
 if(a==='review'){const l=(DONE._wrong||[]).filter(k=>k.startsWith(CUR+'|')).map(byKey).filter(Boolean);return quizPage('review','راجع أخطائي',SUBJ[SI][1],shuf(l),'الأسئلة التي أخطأت فيها. عندما تجيب عن سؤال بشكل صحيح يُحذف من هذه القائمة.')}
 if(/^T\d+$/.test(a)){const ui=+a.slice(1);if(UNITS[ui])return quizPage(a,'تقويم الفصل',UNITS[ui].name,unitQs(ui))}
 return lesson(a,b)}
addEventListener('hashchange',route);
route();
