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
/* [الرمز، الاسم، الرمز التعبيري، الصف/المسار]
   g10 = الأول الثانوي (مقفل حتى الفصل الثاني) | 12 = مشترك بين مساري الثالث الثانوي | pm = فيز ريض | cb = كيم حيا
   لا تغيّر ترتيب العناصر الموجودة (الروابط وتقدم الطلاب مرتبطة برقم المادة)، وأضف الجديد في النهاية */
const SUBJ=[['ريض 152','الرياضيات 2','➗','g10'],['فيز 102','الفيزياء 1','⚛️','g10'],['كيم 102','الكيمياء 1','🧪','g10'],['حيا 102','الأحياء 1','🧬','g10'],['عرب 102','اللغة العربية','📚','g10'],['انج 102','English','🔤','g10'],['دين 302','التربية الإسلامية','🕌','g10'],['اجا 102','الجغرافيا الاقتصادية','🌍','g10'],['قصد 101','التربية الاقتصادية','💰','g10'],
 /* الصف الثالث الثانوي – الفصل الدراسي الأول */
 ['ريض 364','الرياضيات 5 – ريض 364','📐','12'],['ريض 365','الرياضيات 5 – ريض 365','🧭','pm'],['فيز 312','الفيزياء 4','⚡','pm'],['كيم 317','الكيمياء 4','🧪','pm'],
 ['فيز 311','الفيزياء 4','⚡','cb'],['كيم 315','الكيمياء 4','🧪','cb'],['حيا 316','الأحياء 4','🧬','cb'],
 ['دين 301','السلوك الاجتماعي في الإسلام','🕌','12'],['عرب 301','اللغة العربية 5','📚','12'],['انج 301','English – General Skills','🔤','12'],['اجا 103','تاريخ العالم الحديث والمعاصر','🏛️','12'],
 ['وطن 201','التربية للمواطنة وحقوق الإنسان','🇧🇭','pm'],['وطن 301','التربية للمواطنة','🇧🇭','cb'],['فنو 211','الرسم والتلوين','🎨','pm']];

/* الصفوف والمسارات التي تظهر في الصفحة الرئيسية */
const TRACKS={pm:{grade:'الصف الثالث الثانوي',name:'مسار فيزياء ورياضيات',sem:'الفصل الدراسي الأول',e:'⚡'},cb:{grade:'الصف الثالث الثانوي',name:'مسار كيمياء وأحياء',sem:'الفصل الدراسي الأول',e:'🧬'}};
const LOCKED={g10:'الصف الأول الثانوي يُفتح في الفصل الدراسي الثاني'};
const TRK=()=>TRACKS[DONE._track]?DONE._track:'';
const inTrack=s=>!!TRK()&&(s[3]===TRK()||s[3]==='12');
const mine=()=>SUBJ.map((s,i)=>[s,i]).filter(([s])=>inTrack(s));
/* مواد المسار الآخر: لمن عنده تحسين أو إعادة مادة من المسار الآخر (المواد المشتركة لا تتكرر) */
const other=()=>SUBJ.map((s,i)=>[s,i]).filter(([s])=>!!TRK()&&!!TRACKS[s[3]]&&s[3]!==TRK());
const usable=s=>!!s&&!LOCKED[s[3]]&&(s[3]==='12'||!!TRACKS[s[3]]);
const card=([s,i])=>{const S=SUBJECTS[s[0]];let n=0,d=0;if(S)S.units.forEach(u=>u.lessons.forEach(([id])=>{if(S.lessons[id]&&S.lessons[id].cards){n++;if(DONE[s[0]+':'+id])d++}}));
 if(!n)return `<div class="card off"><span class="e">${s[2]}</span><b>${s[1]}</b><small>${s[0]} • قريبًا</small></div>`;
 return `<a class="card" href="#/${i}"><span class="e">${s[2]}</span><b>${s[1]}</b><small>${s[0]} • ${d}/${n} درس</small><span class="bar"><i style="width:${d/n*100}%"></i></span></a>`};

let SI=-1,CUR='',UNITS=[],LESSONS={},VIEW={};
const has=id=>{const L=LESSONS[id];return !!(L&&L.cards&&L.cards.length)};
const key=id=>CUR+':'+id;
const title=id=>{for(const u of UNITS)for(const l of u.lessons)if(l[0]===id)return l[1]};
const order=()=>UNITS.flatMap(u=>u.lessons.map(l=>l[0])).filter(has);
/* مادة باللغة الإنجليزية (lang:'en'): الصفحة من اليسار لليمين وبعناوين إنجليزية */
const EN=()=>!!(CUR&&SUBJECTS[CUR]&&SUBJECTS[CUR].lang==='en');
const tr=(ar,en)=>EN()?en:ar;
const go=h=>{const en=EN();if(window.simStop)simStop();app.dir=en?'ltr':'rtl';app.lang=en?'en':'ar';app.innerHTML=h;scrollTo(0,0);if(window.mountSims)mountSims(app)};
const simOf=id=>typeof hasSim==='function'&&hasSim(CUR,id);
const back=(h,t)=>`<a class="back" href="${h}">${tr('→ '+t,'← '+t)}</a>`;
const strip=s=>String(s).replace(/<[^>]+>/g,'');
const norm=s=>strip(s).replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[ً-ْ]/g,'').toLowerCase();

/* أسئلة درس مع مرجع لكل سؤال (لحفظ الأخطاء) */
const qsOf=(c,id)=>{const L=SUBJECTS[c].lessons[id];return (L&&L.questions||[]).map((q,i)=>Object.assign({},q,{k:c+'|'+id+'|'+i}))};
/* الأسئلة المكتوبة (عرّف، علّل، احسب...) من js/written.js */
const wsOf=(c,id)=>((typeof WRITTEN!=='undefined'&&WRITTEN[c]&&WRITTEN[c][id])||[]).map(q=>Object.assign({w:1},q));
const allOf=(c,id)=>shuf(qsOf(c,id)).concat(wsOf(c,id));
const byKey=k=>{const [c,id,i]=k.split('|');const L=SUBJECTS[c]&&SUBJECTS[c].lessons[id];return L&&L.questions[i]?Object.assign({},L.questions[i],{k}):null};

function setSubject(i){if(SI===i)return true;const s=SUBJ[i];if(!s||!SUBJECTS[s[0]]||LOCKED[s[3]])return false;SI=i;CUR=s[0];UNITS=SUBJECTS[CUR].units;LESSONS=SUBJECTS[CUR].lessons;return true}

/* ---------------- الرئيسية ---------------- */
/* اختيار الصف والمسار (يُحفظ على جهاز الطالب) */
function pickTrack(){SI=-1;CUR='';
 go(`<h1 class="h1">أهلًا بك في StudyBH 👋 <small>اختر صفك ومسارك</small></h1>
 <p class="sub">كل درس فيه تلخيص وأسئلة، وفي نهاية كل فصل تقويم. يمكنك تغيير اختيارك في أي وقت.</p>
 <div class="grid">${Object.entries(TRACKS).map(([k,t])=>`<a class="card" href="#/track/${k}"><span class="e">${t.e}</span><b>${t.grade}</b><small>${t.name} • ${t.sem}</small></a>`).join('')}
 <div class="card off"><span class="e">🔒</span><b>الصف الأول الثانوي</b><small>${LOCKED.g10}</small></div></div>
 <p class="foot">المحتوى مكتوب بأسلوبنا ويتبع خطة المحتوى الدراسي الرسمية لوزارة التربية والتعليم – مملكة البحرين.</p>`)}

function home(){
 if(!TRK())return pickTrack();
 SI=-1;CUR='';const T=TRACKS[TRK()],last=DONE._last,li=last&&last.h?+String(last.h).split('/')[1]:NaN,lastOk=last&&last.h&&usable(SUBJ[li]);
 go(`<h1 class="h1">${T.grade} <small>${T.name} • ${T.sem}</small></h1>
 <p class="sub">كل درس فيه تلخيص وأسئلة، وفي نهاية كل فصل تقويم. <a href="#/track">تغيير الصف أو المسار</a></p>
 <input id="find" class="find" type="search" placeholder="ابحث عن درس… (مثال: النهايات، الأحماض، المتجهات)" oninput="find(this.value)">
 <div id="found"></div>
 ${lastOk?`<a class="resume" href="${last.h}">أكمل من حيث توقفت: <b>${last.t}</b></a>`:''}
 <a class="resume" href="#/grades">🧮 حاسبة الدرجات: كم أحتاج في الامتحان النهائي؟</a>
 <div class="grid">${mine().map(card).join('')}</div>
 ${(()=>{const O=other(),k=O.length&&O[0][0][3];return O.length?`<details class="more"><summary>📚 مواد ${TRACKS[k].name} — لمن عنده تحسين أو إعادة مادة من المسار الآخر</summary><div class="grid">${O.map(card).join('')}</div></details>`:''})()}
 <p class="foot">📱 ثبّت الموقع على جوالك: من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية»، ويعمل بعدها حتى بدون إنترنت.</p>
 <p class="foot">المحتوى مكتوب بأسلوبنا ويتبع خطة المحتوى الدراسي الرسمية لوزارة التربية والتعليم – مملكة البحرين.</p>`)}

function find(v){const out=document.getElementById('found');v=norm(v.trim());if(v.length<2){out.innerHTML='';return}
 const res=[];mine().concat(other()).forEach(([s,i])=>{const S=SUBJECTS[s[0]];if(!S)return;S.units.forEach(u=>u.lessons.forEach(([id,t])=>{const L=S.lessons[id];if(!L||!L.cards)return;
  const inT=norm(t).includes(v),inC=!inT&&L.cards.some(c=>norm(c.title+' '+c.html).includes(v));if(inT||inC)res.push([inT?0:1,i,id,t,s[1]])}))});
 res.sort((a,b)=>a[0]-b[0]);
 out.innerHTML=res.length?`<div class="results">${res.slice(0,12).map(r=>`<a class="li" href="#/${r[1]}/${r[2]}"><span class="n">${r[2]}</span><span class="t">${r[3]}</span><small>${r[4]}</small></a>`).join('')}</div>`:'<p class="sub">لا توجد نتائج.</p>'}

/* ---------------- صفحة المادة ---------------- */
function list(){const sj=SUBJ[SI],wrong=(DONE._wrong||[]).filter(k=>k.startsWith(CUR+'|')).length;
 go(`${back('#/',tr('كل المواد','All subjects'))}<h1 class="h1">${sj[2]} ${sj[1]} <small>${CUR}</small></h1>
 <div class="acts"><a class="act" href="#/${SI}/exam">📝 ${tr('استعد لامتحان','Prepare for an exam')}</a><a class="act" href="#/${SI}/final">${tr('اختبار شامل للمادة','Practice exam')}</a><a class="act" href="#/grades/${SI}">🧮 ${tr('حاسبة الدرجات','Grade calculator')}</a>${wrong?`<a class="act" href="#/${SI}/review">${tr('راجع أخطائي','Review my mistakes')} (${wrong})</a>`:''}</div>`+
 UNITS.map((u,ui)=>`<section class="unit"><h2>${u.name}</h2>
  ${u.lessons.map(([id,t])=>has(id)?`<a class="li" href="#/${SI}/${id}"><span class="n">${id}</span><span class="t">${t}</span>${simOf(id)?'<span class="chip-i">🧪 تفاعلي</span>':''}${DONE[key(id)]?'<span class="ok">✓</span>':''}</a>`
   :`<div class="li off"><span class="n">${id}</span><span class="t">${t}</span><small>${tr('قريبًا','Coming soon')}</small></div>`).join('')}
  ${unitQs(ui).length>=4?`<a class="li test" href="#/${SI}/T${ui}"><span class="n">✎</span><span class="t">${tr('تقويم الفصل','Unit test')}</span>${DONE[key('T'+ui)]?'<span class="ok">✓</span>':''}</a>`:''}
 </section>`).join(''))}

/* تقويم الفصل: الأسئلة المكتوبة للفصل + عينة من أسئلة دروسه */
function unitQs(ui){const u=UNITS[ui],own=(u.test||[]).map(q=>Object.assign({},q)),pool=[];
 u.lessons.forEach(([id])=>pool.push(...qsOf(CUR,id)));
 return own.concat(shuf(pool).slice(0,Math.max(0,12-own.length)))}

/* ---------------- الدرس ---------------- */
function lesson(id,tab){const L=LESSONS[id];if(!has(id))return list();VIEW={id,tab};
 const o=order(),i=o.indexOf(id),prev=o[i-1],next=o[i+1],base=`#/${SI}/${id}`;
 DONE._last={h:base,t:title(id)+' – '+SUBJ[SI][1]};save();
 const [pa,na]=EN()?['← ',' →']:['→ ',' ←'];
 go(`${back('#/'+SI,SUBJ[SI][1])}<h1 class="h1">${title(id)} <small>${tr('الدرس','Lesson')} ${id}</small></h1>
 <div class="tabs"><a class="${tab!=='q'?'on':''}" href="${base}">${tr('التلخيص','Summary')}</a><a class="${tab==='q'?'on':''}" href="${base}/q">${tr('الأسئلة','Questions')} (${L.questions.length+wsOf(CUR,id).length})</a></div>`+
 (tab!=='q'
  ?`${L.goals&&L.goals.length?`<div class="goals"><b>${tr('أهداف الدرس','Learning goals')}</b><ul>${L.goals.map(g=>`<li>${g}</li>`).join('')}</ul></div>`:''}
   <div class="sum">${L.cards.map(c=>`<section><h3>${c.title}</h3>${c.html}</section>`).join('')}${simOf(id)?simsHTML(CUR,id):''}</div>
   <a class="btn" href="${base}/q">${tr('اختبر نفسك: '+(L.questions.length+wsOf(CUR,id).length)+' أسئلة','Test yourself: '+(L.questions.length+wsOf(CUR,id).length)+' questions')}</a>`
  :quizHTML(allOf(CUR,id)))+
 `<div class="pn">${prev?`<a href="#/${SI}/${prev}">${pa}${title(prev)}</a>`:'<span></span>'}${next?`<a href="#/${SI}/${next}">${title(next)}${na}</a>`:''}</div>`)}

function quizPage(id,h,sub,list,note){VIEW={id};
 go(`${back('#/'+SI,SUBJ[SI][1])}<h1 class="h1">${h} <small>${sub}</small></h1>${note?`<p class="sub">${note}</p>`:''}`+(list.length?quizHTML(list):`<p class="sub">${tr('لا توجد أسئلة هنا الآن.','No questions here right now.')}</p>`))}

/* ---------------- نظام الدرجات في البحرين ----------------
   أعمال الفصل 40: الامتحان الأول (من 25) + الامتحان الثاني (من 25) + الأعمال (من 50) = 100 ← تُحوَّل إلى 40
   الامتحان النهائي 60، وفي الفيزياء والكيمياء والأحياء: نظري 40 + عملي 20 */
const SCI=['فيز 102','كيم 102','حيا 102','فيز 311','فيز 312','كيم 315','كيم 317','حيا 316'];
const isSci=c=>SCI.includes(c);

/* حاسبة الدرجات */
function grades(pre){if(!TRK())return pickTrack();SI=-1;CUR='';const G=DONE._grades||(DONE._grades={}),MS=mine().concat(other());let ci=pre!=null&&MS.some(([,i])=>i===pre)?pre:MS[0][1];
 go(`${back('#/','الرئيسية')}<h1 class="h1">🧮 حاسبة الدرجات <small>كم أحتاج في النهائي؟</small></h1>
 <p class="sub">اكتب درجاتك، وستعرف مجموعك الحالي والدرجة التي تحتاجها في الامتحان النهائي. تُحفظ درجاتك على جهازك فقط.</p>
 <div class="gcalc"><label>المادة <select id="gs">${MS.map(([s,i])=>`<option value="${i}"${i===ci?' selected':''}>${s[1]} (${s[0]})${inTrack(s)?'':' – المسار الآخر'}</option>`).join('')}</select></label><div id="gf"></div><div id="gr"></div></div>`);
 const gs=document.getElementById('gs');gs.onchange=()=>{ci=+gs.value;form()};
 function form(){const c=SUBJ[ci][0],sci=isSci(c),v=G[c]||(G[c]={e1:'',e2:'',cw:'',fin:'',lab:sci?20:''});
  /* ph = ملاحظة قصيرة تظهر تحت الخانة (لا داخلها، لأن الخانة ضيقة) */
  const f=(k,l,max,ph)=>`<label>${l} <small>(من ${max})</small><input dir="ltr" type="number" min="0" max="${max}" step="0.5" data-k="${k}" data-max="${max}" value="${v[k]}" placeholder="0 – ${max}">${ph?`<span class="gh">${ph}</span>`:''}</label>`;
  document.getElementById('gf').innerHTML=`<fieldset><legend>أعمال الفصل (40)</legend>${f('e1','الامتحان الأول',25)}${f('e2','الامتحان الثاني',25)}${f('cw','الأعمال والمشاركة والمشاريع',50,'إن لم تعرفها ضع تقديرك')}</fieldset>
   <fieldset><legend>النهائي (60)</legend>${sci?f('lab','العملي',20)+f('fin','الامتحان النهائي (النظري)',40,'اتركه فارغًا إن لم تختبر بعد'):f('fin','الامتحان النهائي',60,'اتركه فارغًا إن لم تختبر بعد')}</fieldset>`;
  /* لا تتجاوز الدرجة حدها الأعلى ولا تقل عن صفر: نصحح الرقم في الخانة نفسها */
  document.querySelectorAll('#gf input').forEach(i=>i.oninput=()=>{let x=i.value===''?'':Math.max(0,Math.min(+i.dataset.max,+i.value));if(x!==''&&String(x)!==i.value)i.value=x;i.classList.toggle('capped',x!==''&&+i.dataset.max===x);v[i.dataset.k]=x;save();calc()});calc()}
 function calc(){const c=SUBJ[ci][0],sci=isSci(c),v=G[c],n=k=>v[k]===''?null:+v[k];
  if(n('e1')==null||n('e2')==null||n('cw')==null){document.getElementById('gr').innerHTML='<p class="sub">اكتب درجات الامتحانين والأعمال لترى النتيجة.</p>';return}
  /* أعمال الفصل تُقرَّب لأقرب نصف درجة (مثال: 39.8 ← 40) */
  const raw=(n('e1')+n('e2')+n('cw'))/100*40,sem=Math.round(raw*2)/2,lab=sci?(n('lab')||0):0,finMax=sci?40:60;
  let h=`<div class="gbig">أعمال الفصل: <b>${fx2(sem)}</b> من 40</div>${raw!==sem?`<p class="sub">(${fx2(raw)} قبل التقريب لأقرب نصف درجة)</p>`:''}`;
  if(n('fin')!=null){const t=sem+lab+n('fin');h+=`<div class="gbig">المجموع النهائي: <b>${fx2(t)}</b> من 100</div>`}
  else{const have=sem+lab;h+=`<p class="sub">معك الآن ${fx2(have)} من 100${sci?' (مع العملي)':''}. لتحصل على:</p><table><tr><th>المجموع</th><th>تحتاج في النهائي${sci?' (النظري)':''}</th></tr>${[95,90,80,70,60,50].map(T=>{const need=T-have;
   return `<tr><td>${T}</td><td>${need<=0?'✔ مضمون':need>finMax?'غير ممكن':`<b>${fx2(need)}</b> من ${finMax} (${Math.round(need/finMax*100)}%)`}</td></tr>`}).join('')}</table>`}
  document.getElementById('gr').innerHTML=h}
 form()}
const fx2=v=>String(Math.round(v*100)/100);
/* العدد مع المعدود: 1 درس، 2 درسان... 3–10 دروس، 11+ درسًا */
const cnt=(n,one,few,many)=>n===1?one+' واحد':n===2?(one==='درس'?'درسان':'سؤالان'):`${n} ${n<=10?few:many}`;

/* الاستعداد لامتحان: يختار الطالب الامتحان والفصول التي حددها المعلم */
let EXAM=null;
function examSetup(){const sj=SUBJ[SI],sci=isSci(CUR);
 /* كل الدروس المكتوبة بالترتيب. الافتراضي: الأول ≈ أول 40% من الدروس، الثاني ≈ الـ 40% التالية، النهائي = الكل (والطالب يعدّل حسب معلمه) */
 const all=order(),N=all.length,a=Math.round(N*.4),b=Math.round(N*.8);
 /* [رمز، الاسم، الدرجة، عدد أسئلة الاختيار، عدد الأسئلة المكتوبة، الدروس المحددة افتراضيًا] */
 const kinds=[['1','الامتحان الأول',25,10,4,all.slice(0,a)],['2','الامتحان الثاني',25,10,4,all.slice(a,b)],['f',sci?'الامتحان النهائي (النظري)':'الامتحان النهائي',sci?40:60,20,7,all]];
 let k=0;const F=EXAM_FORMAT[CUR];
 go(`${back('#/'+SI,sj[1])}<h1 class="h1">📝 استعد لامتحان <small>${sj[1]}</small></h1>
 <p class="sub">اختر الامتحان، ثم حدد الدروس التي قال معلمك إنها مقررة (اضغط على اسم الفصل لتحديد كل دروسه). ستحصل على اختبار تدريبي من هذه الدروس فقط، فيه أسئلة اختيار وأسئلة مكتوبة مثل الامتحان الحقيقي، ونتيجتك محسوبة من درجته.</p>
 ${F?`<details class="fmt"><summary>📋 كيف يأتي الامتحان النهائي؟</summary>${F}<p class="sub">حسب امتحان نهاية الفصل الثاني 2025/2026.</p></details>`:''}
 <div class="seg" id="ek">${kinds.map((x,i)=>`<button class="sbtn${i===0?' on':''}" data-i="${i}" type="button">${x[1]} <small>(من ${x[2]})</small></button>`).join('')}</div>
 <div class="ex-units" id="eu"></div><button class="btn" id="eg">ابدأ الاختبار التدريبي</button><p class="sub" id="en"></p>`);
 const eu=document.getElementById('eu'),en=document.getElementById('en');
 function units(){const sel=new Set(kinds[k][5]);
  eu.innerHTML=UNITS.map((u,ui)=>{const ls=u.lessons.filter(([id])=>has(id));if(!ls.length)return '';
   return `<div class="ex-u"><label class="chk u"><input type="checkbox" data-u="${ui}"> <b>${u.name}</b></label>${ls.map(([id,t])=>`<label class="chk l"><input type="checkbox" data-l="${id}" data-u="${ui}"${sel.has(id)?' checked':''}> <span class="n">${id}</span> ${t}</label>`).join('')}</div>`}).join('');
  eu.querySelectorAll('input[data-l]').forEach(c=>c.onchange=sync);
  eu.querySelectorAll('input:not([data-l])').forEach(c=>c.onchange=()=>{eu.querySelectorAll(`input[data-l][data-u="${c.dataset.u}"]`).forEach(x=>x.checked=c.checked);sync()});sync()}
 /* مربع الفصل: محدد إذا كانت كل دروسه محددة، ونصف محدد إذا كان بعضها */
 function sync(){eu.querySelectorAll('input:not([data-l])').forEach(c=>{const ls=[...eu.querySelectorAll(`input[data-l][data-u="${c.dataset.u}"]`)],n=ls.filter(x=>x.checked).length;c.checked=n===ls.length;c.indeterminate=n>0&&n<ls.length});count()}
 function pick(){return [...eu.querySelectorAll('input[data-l]')].filter(c=>c.checked).map(c=>c.dataset.l)}
 /* أسئلة الدروس المحددة + أسئلة تقويم الفصل إذا حُدد الفصل كاملًا */
 function pool(ids){const s=new Set(ids);return UNITS.flatMap(u=>{const ls=u.lessons.map(l=>l[0]).filter(has),full=ls.length&&ls.every(id=>s.has(id));return (full?u.test||[]:[]).concat(ls.filter(id=>s.has(id)).flatMap(id=>qsOf(CUR,id)))})}
 const wpool=ids=>ids.flatMap(id=>wsOf(CUR,id));
 /* اختبار يشبه الحقيقي: أسئلة اختيار أولًا ثم أسئلة مكتوبة */
 /* موضوع تعبير واحد فقط (السؤال الذي درجته 10 أو أكثر) */
 const build=ids=>{const x=kinds[k],w=shuf(wpool(ids)),big=w.filter(q=>(q.m||2)>=10).slice(0,1),small=w.filter(q=>(q.m||2)<10);
  return shuf(pool(ids)).slice(0,x[3]).concat(small.slice(0,x[4]-big.length),big)};
 function count(){const ids=pick(),p=pool(ids).length+wpool(ids).length,n=build(ids).length;en.textContent=p?`${k===2&&ids.length===all.length?'النهائي يشمل المنهج كاملًا: ':''}اخترت ${cnt(ids.length,'درس','دروس','درسًا')} فيها ${cnt(p,'سؤال','أسئلة','سؤالًا')}، وسيأتيك ${cnt(n,'سؤال','أسئلة','سؤالًا')} منها عشوائيًا.`:'اختر درسًا واحدًا على الأقل.'}
 document.querySelectorAll('#ek .sbtn').forEach(b=>b.onclick=()=>{k=+b.dataset.i;document.querySelectorAll('#ek .sbtn').forEach(x=>x.classList.toggle('on',x===b));units()});
 document.getElementById('eg').onclick=()=>{const ids=pick(),L=build(ids);if(!L.length)return;const x=kinds[k];
  EXAM={si:SI,name:x[1],max:x[2],list:L,units:k===2&&ids.length===all.length?'المنهج كاملًا':ids.length>6?`${cnt(ids.length,'درس','دروس','درسًا')} (${ids[0]} – ${ids[ids.length-1]})`:'الدروس '+ids.join('، ')};nav('#/'+SI+'/exam/go')};
 units()}
function examGo(){if(!EXAM||EXAM.si!==SI)return examSetup();
 quizPage('exam',EXAM.name,SUBJ[SI][1],EXAM.list.map(q=>Object.assign({},q)),`${cnt(EXAM.list.length,'سؤال','أسئلة','سؤالًا')} من: ${EXAM.units}. في الأسئلة المكتوبة اكتب إجابتك على ورقة ثم صحّحها بنفسك. في النهاية تظهر درجتك من ${EXAM.max}.`);VIEW.scale=EXAM.max}

/* شكل الامتحان النهائي لكل مادة (من امتحان نهاية الفصل الثاني 2025/2026) */
const EXAM_FORMAT={
 'ريض 152':'<ul><li>المدة ساعتان، والدرجة 60.</li><li>السؤال الأول (20): 10 أسئلة اختيار من متعدد.</li><li>السؤال الثاني (20): 7 فراغات تكملها بالناتج.</li><li>السؤال الثالث (20): 5 مسائل تحلها بالخطوات (4 درجات لكل مسألة).</li><li>الأسئلة كلها من الإحداثيات وحساب المثلثات والدائرة.</li></ul>',
 'فيز 102':'<ul><li>المدة ساعة ونصف، و26 سؤالًا.</li><li>الأسئلة 1–20: اختيار من متعدد.</li><li>الأسئلة 21–26: مسائل حسابية (4 درجات) وقراءة منحنيات (درجتان).</li><li>المسائل من: معادلات الحركة، والتسارع، وقانون نيوتن الثاني (مثل الشد في حبل مصعد).</li></ul>',
 'كيم 102':'<ul><li>المدة ساعة ونصف، وخمسة أسئلة.</li><li>الأول: 6 أسئلة اختيار (منها أسئلة على جدول دوري).</li><li>الثاني: شكل (مثل التحليل الكهربائي للماء)، وحساب الكتلة الذرية المتوسطة، وتعليلات.</li><li>الثالث: أكمل جداول تسمية المركبات الأيونية والتساهمية، وجدول الجسيمات، والمصطلحات.</li><li>الرابع: موازنة المعادلات، والمعادلة الأيونية الكاملة والنهائية.</li><li>الخامس: مسائل المول (الكتلة وعدد أفوجادرو).</li></ul>',
 'حيا 102':'<ul><li>المدة ساعة ونصف.</li><li>الأول (30): 10 أسئلة اختيار + 5 صح أو خطأ.</li><li>الثاني (10): اكتب اسم العضو (الجهاز التناسلي).</li><li>الثالث (10): رتّب مراحل تضاعف الفيروس في دورة التحلل.</li><li>الرابع (10): شكل الجنين والأغشية: سمِّ الأجزاء واذكر وظائفها.</li></ul>',
 'عرب 102':'<ul><li>المدة ساعتان.</li><li>الإنتاج الكتابي (30): قصة أو نص سردي لا يتجاوز 150 كلمة.</li><li>النص المقرر (35): أسئلة فهم ومعجم وبلاغة (جناس، سجع، طباق) ومؤشرات السرد ومشتقات.</li><li>النص الخارجي (35): أبيات لم تدرسها: الغرض والعنوان والأساليب والمشتقات (صفة مشبهة، صيغة مبالغة، اسم مفعول) والمصدر.</li></ul>',
 'انج 102':'<ul><li>Two hours.</li><li>Listening (20): true / false about a conversation.</li><li>Reading (30): multiple choice (10), true / false (10), reference words such as <i>It, They, This</i> (10).</li><li>Use of English (20): grammar choices (10) and vocabulary in context (10).</li><li>Writing (30): 150–200 words (e.g. a blog post or a newspaper article). Marked on task, organisation, vocabulary and grammar (7.5 each).</li></ul>',
 'دين 302':'<ul><li>المدة ساعتان.</li><li>الأول (18): صح أو خطأ.</li><li>الثاني (12): اختيار من متعدد.</li><li>الثالث (15): المفهوم المناسب للتعريف، واستخراج الأدب من النص، وتمييز (ضابط، وسيلة، سبب، أثر، نوع).</li><li>الرابع (15): إكمال الآيات، والاستدلال بنص، والتعليل، ومعاني الكلمات (سورة الكهف 42–44).</li></ul>',
 'اجا 102':'<ul><li>المدة ساعتان.</li><li>الأول (20): اختيار من متعدد + قراءة نص وأسئلة عليه.</li><li>الثاني (12): صح أو خطأ.</li><li>الثالث (16): وضّح وعلّل.</li><li>الرابع (12): خريطة العالم: اكتب اسم الدولة المشار إليها بالرقم.</li></ul>'
};
const nav=h=>{location.hash=h};

/* ---------------- بعد الإجابة ---------------- */
function onAnswer(it,ok){if(!it.k)return;const w=new Set(DONE._wrong||[]);ok?w.delete(it.k):w.add(it.k);DONE._wrong=[...w];save()}
function quizDone(c,n){
 if(VIEW.scale){const s=document.getElementById('score'),m=Math.round(c/n*VIEW.scale*2)/2;if(s)s.insertAdjacentHTML('afterbegin',`<div class="gbig">درجتك التقديرية: <b>${m}</b> من ${VIEW.scale}</div>`);return}
 if(VIEW.id&&!/^(final|review|exam)$/.test(VIEW.id)&&c/n>=0.6){DONE[key(VIEW.id)]=1;save()}}
function retry(){route()}

/* ---------------- التوجيه ---------------- */
function route(){const p=decodeURIComponent(location.hash.replace(/^#\/?/,'')).split('/').filter(Boolean);
 if(p[0]==='track'){if(TRACKS[p[1]])DONE._track=p[1];else delete DONE._track;save();return nav('#/')}
 if(p[0]==='grades')return grades(p[1]!=null?+p[1]:null);
 if(!p.length||!setSubject(+p[0]))return home();
 const [, a, b]=p;
 if(!a)return list();
 if(a==='exam')return b==='go'?examGo():examSetup();
 if(a==='final'){const all=UNITS.flatMap(u=>u.lessons.flatMap(([id])=>qsOf(CUR,id)));return quizPage('final',tr('اختبار شامل','Practice exam'),SUBJ[SI][1],shuf(all).slice(0,25),tr('25 سؤالًا من كل دروس المادة، بترتيب عشوائي — مثل الامتحان النهائي.','25 random questions from all lessons, like the final exam.'))}
 if(a==='review'){const l=(DONE._wrong||[]).filter(k=>k.startsWith(CUR+'|')).map(byKey).filter(Boolean);return quizPage('review',tr('راجع أخطائي','Review my mistakes'),SUBJ[SI][1],shuf(l),tr('الأسئلة التي أخطأت فيها. عندما تجيب عن سؤال بشكل صحيح يُحذف من هذه القائمة.','Questions you got wrong. A question leaves this list when you answer it correctly.'))}
 if(/^T\d+$/.test(a)){const ui=+a.slice(1);if(UNITS[ui])return quizPage(a,tr('تقويم الفصل','Unit test'),UNITS[ui].name,unitQs(ui))}
 return lesson(a,b)}
addEventListener('hashchange',route);
route();
