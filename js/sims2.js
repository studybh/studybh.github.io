/* ============================================================
   تجارب تفاعلية – الرياضيات والكيمياء
   (تستخدم الأدوات العامة من sims.js، لذا تُحمَّل بعده)
   ============================================================ */

Object.assign(SIM_FOR,{
 'ريض 152':{
  '1-2':[['matrix',{op:'add'}]],
  '1-3':[['matrix',{op:'mul'}]],
  '1-4':[['cramer',{}]],
  '2-1':[['coord',{}]],
  '2-3':[['trig',{}]],
  '2-4':[['trig',{elev:1}]],
  '2-5':[['triangle',{}]],
  '3-1':[['circum',{}]],
  '3-2':[['inscribed',{central:1}]],
  '3-4':[['inscribed',{}]],
  '3-5':[['tangent',{}]],
  '3-6':[['circleeq',{}]]
 },
 'كيم 102':{
  '1-2':[['atom',{}]],
  '1-3':[['atom',{iso:1}]],
  '1-4':[['mole',{}]],
  '2-1':[['ptable',{}]],
  '2-2':[['naming',{}]],
  '2-3':[['naming',{}]],
  '3-1':[['balance',{}]]
 }
});

/* ---------------- أدوات مساعدة ---------------- */
const SVGNS='http://www.w3.org/2000/svg';
function svgEl(p,tag,at){const e=document.createElementNS(SVGNS,tag);for(const k in at)e.setAttribute(k,at[k]);p.appendChild(e);return e}
const r2=v=>Math.round(v*100)/100,r1=v=>Math.round(v*10)/10;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
/* كسر مختصر أو عدد صحيح */
function frac(n,d){if(d<0){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):`${n}/${d}`}
const sgn=v=>v<0?`(${v})`:String(v);
/* لوحة إحداثيات SVG: o={min,max} — تعيد دوال التحويل */
function plane(el,o){const S=440,N=o.max-o.min,wrap=mk(el,'div','plane');const s=svgEl(wrap,'svg',{viewBox:`0 0 ${S} ${S}`,class:'pl'});
 const X=v=>(v-o.min)/N*S,Y=v=>S-(v-o.min)/N*S;
 for(let v=o.min;v<=o.max;v++){const c=v===0?'ax':'gr';svgEl(s,'line',{x1:X(v),y1:0,x2:X(v),y2:S,class:c});svgEl(s,'line',{x1:0,y1:Y(v),x2:S,y2:Y(v),class:c});
  if(v&&v%2===0){svgEl(s,'text',{x:X(v),y:Y(0)+15,class:'tk'}).textContent=v;svgEl(s,'text',{x:X(0)-8,y:Y(v)+4,class:'tk',style:'text-anchor:end'}).textContent=v}}
 svgEl(s,'text',{x:S-8,y:Y(0)-8,class:'tk b'}).textContent='x';svgEl(s,'text',{x:X(0)+10,y:14,class:'tk b'}).textContent='y';
 const layer=svgEl(s,'g',{});
 const world=ev=>{const r=s.getBoundingClientRect();return [o.min+(ev.clientX-r.left)/r.width*N,o.max-(ev.clientY-r.top)/r.height*N]};
 return {s,X,Y,layer,world,S}}
/* نقطة قابلة للسحب: onMove(worldXY) */
function dragPt(svg,toWorld,onMove,col,lbl){const g=svgEl(svg,'g',{class:'dp'});const hit=svgEl(g,'circle',{r:20,class:'hit'}),c=svgEl(g,'circle',{r:8,style:`fill:${col}`}),t=lbl?svgEl(g,'text',{class:'dpl'}):null;if(t)t.textContent=lbl;
 g.addEventListener('pointerdown',e=>{e.preventDefault();g.setPointerCapture(e.pointerId);g.classList.add('drag')});
 g.addEventListener('pointermove',e=>{if(g.hasPointerCapture&&g.hasPointerCapture(e.pointerId))onMove(toWorld(e))});
 g.addEventListener('pointerup',e=>{g.classList.remove('drag')});
 return {g,set(x,y,lx,ly){c.setAttribute('cx',x);c.setAttribute('cy',y);hit.setAttribute('cx',x);hit.setAttribute('cy',y);if(t){t.setAttribute('x',x+(lx||12));t.setAttribute('y',y+(ly||-12))}}}}
function line(p,x1,y1,x2,y2,cls,st){return svgEl(p,'line',{x1,y1,x2,y2,class:cls||'',style:st||''})}
const CS=()=>colors();

/* ================= الرياضيات ================= */

/* آلة المصفوفات: جمع، طرح، ضرب في عدد، ضرب مصفوفتين — مع الخطوات */
SIMS.matrix={t:'آلة المصفوفات',m(el,o){
 let n=2,op=o.op||'add',k=3,A,B;
 const rnd=()=>Array.from({length:n},()=>Array.from({length:n},()=>Math.floor(Math.random()*11)-5));
 const c=ctl(el);seg(c,[[2,'2 × 2'],[3,'3 × 3']],n,v=>{n=v;A=rnd();B=rnd();build()});
 seg(c,[['add','A + B'],['sub','A − B'],['k','k × A'],['mul','A × B']],op,v=>{op=v;build()});
 const b=ctl(el);btn(b,'🎲 أرقام جديدة',()=>{A=rnd();B=rnd();build()});const sw=btn(b,'⇄ بدّل A و B',()=>{[A,B]=[B,A];build()});
 const ins=mk(el,'div','mins'),res=mk(el,'div','mres');
 note(el,op==='mul'?'غيّر الأرقام في الخانات وشاهد الناتج. جرّب زر «بدّل A و B» لترى أن A × B لا يساوي B × A غالبًا.':'غيّر الأرقام في الخانات وشاهد الناتج يتغير مباشرة.');
 function grid(name,Mx){const w=mk(ins,'div','mgrid',`<b>${name}</b>`);const g=mk(w,'div','mat mi');g.style.gridTemplateColumns=`repeat(${n},auto)`;
  Mx.forEach((row,i)=>row.forEach((v,j)=>{const inp=mk(g,'input');inp.type='number';inp.value=v;inp.oninput=()=>{Mx[i][j]=+inp.value||0;calc()}}))}
 function build(){ins.innerHTML='';sw.style.display=op==='k'?'none':'';
  if(op==='k'){const w=mk(ins,'div','mgrid','<b>k</b>');const i=mk(w,'input','kin');i.type='number';i.value=k;i.oninput=()=>{k=+i.value||0;calc()}}
  grid('A',A);if(op!=='k')grid('B',B);calc()}
 function calc(){let R,steps='';
  if(op==='add'||op==='sub'){const s=op==='add'?1:-1;R=A.map((r,i)=>r.map((v,j)=>v+s*B[i][j]));steps=`مثال: العنصر في الصف 1 والعمود 1 = ${A[0][0]} ${op==='add'?'+':'−'} ${sgn(B[0][0])} = ${R[0][0]}`}
  else if(op==='k'){R=A.map(r=>r.map(v=>k*v));steps=`نضرب كل عنصر في ${k}: مثلًا ${k} × ${sgn(A[0][0])} = ${R[0][0]}`}
  else{R=A.map((r,i)=>B[0].map((_,j)=>r.reduce((s,v,t)=>s+v*B[t][j],0)));
   steps=R.map((r,i)=>r.map((v,j)=>`<div>c<sub>${i+1}${j+1}</sub> = ${A[i].map((a,t)=>`${sgn(a)}×${sgn(B[t][j])}`).join(' + ')} = <b>${v}</b></div>`).join('')).join('')}
  const nm=op==='add'?'A + B':op==='sub'?'A − B':op==='k'?'k × A':'A × B';
  res.innerHTML=`<div class="mline" dir="ltr">${nm} = ${mat(R)}</div><div class="msteps" dir="ltr">${steps}</div>`}
 A=[[2,-1],[3,4]];B=[[1,5],[-2,0]];build()}};

/* المحددات وقاعدة كرامر */
SIMS.cramer={t:'حلّ نظام معادلات بقاعدة كرامر',m(el){
 let n=2,Mx=[[2,3,8],[1,-1,-1]];
 const c=ctl(el);seg(c,[[2,'معادلتان (x, y)'],[3,'ثلاث معادلات (x, y, z)']],n,v=>{n=v;Mx=v===2?[[2,3,8],[1,-1,-1]]:[[1,1,1,6],[2,-1,1,3],[1,2,-1,2]];build()});
 const eq=mk(el,'div','eqs'),res=mk(el,'div','mres');
 note(el,'غيّر المعاملات في المعادلات. إذا كان المحدد D = 0 فلا يوجد حل وحيد للنظام.');
 const V=['x','y','z'];
 const det2=m=>m[0][0]*m[1][1]-m[0][1]*m[1][0];
 const det3=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
 const det=m=>n===2?det2(m):det3(m);
 function build(){eq.innerHTML='';eq.dir='ltr';Mx.forEach((row,i)=>{const r=mk(eq,'div','eqr');row.forEach((v,j)=>{const inp=mk(r,'input');inp.type='number';inp.value=v;inp.oninput=()=>{Mx[i][j]=+inp.value||0;calc()};
  if(j<n)mk(r,'span','',` ${V[j]} ${j<n-1?'+':'='} `)})});calc()}
 function calc(){const C=Mx.map(r=>r.slice(0,n)),k=Mx.map(r=>r[n]);const D=det(C);
  const rep=j=>C.map((r,i)=>r.map((v,t)=>t===j?k[i]:v));
  const exp=m=>n===2?` = (${m[0][0]})(${m[1][1]}) − (${m[0][1]})(${m[1][0]})`:'';
  let h=`<div class="mline">D = ${mat(C,1)}${exp(C)} = <b>${D}</b></div>`;
  V.slice(0,n).forEach((v,j)=>{const m=rep(j),d=det(m);h+=`<div class="mline">D<sub>${v}</sub> = ${mat(m,1)}${exp(m)} = <b>${d}</b></div>`});
  if(D===0)h+=`<div class="w">D = 0 ← لا يوجد حل وحيد (إما لا حل أو عدد لا نهائي من الحلول).</div>`;
  else h+=`<div class="sol">${V.slice(0,n).map((v,j)=>{const d=det(rep(j));return `${v} = D<sub>${v}</sub> / D = ${d} / ${sgn(D)} = <b>${frac(d,D)}</b>`}).join('<br>')}</div>`;
  res.innerHTML=`<div dir="ltr">${h}</div>`}
 build()}};

/* المسافة ونقطة المنتصف */
SIMS.coord={t:'المسافة ونقطة المنتصف',m(el){
 const C=CS();let A=[-3,-2],B=[4,3];
 const P=plane(el,{min:-8,max:8}),out=readout(el);
 note(el,'اسحب النقطتين A و B. الخطان المتقطعان يكوّنان مثلثًا قائمًا: المسافة هي الوتر (نظرية فيثاغورس).');
 const L=P.layer,seg1=line(L,0,0,0,0,'lnP'),dx=line(L,0,0,0,0,'lnD'),dy=line(L,0,0,0,0,'lnD'),mid=svgEl(L,'circle',{r:6,style:`fill:${C.acc}`}),ml=svgEl(L,'text',{class:'dpl'});
 const snap=w=>[Math.max(-8,Math.min(8,Math.round(w[0]))),Math.max(-8,Math.min(8,Math.round(w[1])))];
 const pa=dragPt(P.s,P.world,w=>{A=snap(w);draw()},C.blue,'A'),pb=dragPt(P.s,P.world,w=>{B=snap(w);draw()},C.bad,'B');
 function draw(){const [x1,y1]=A,[x2,y2]=B,X=P.X,Y=P.Y;
  [seg1].forEach(l=>{l.setAttribute('x1',X(x1));l.setAttribute('y1',Y(y1));l.setAttribute('x2',X(x2));l.setAttribute('y2',Y(y2))});
  dx.setAttribute('x1',X(x1));dx.setAttribute('y1',Y(y1));dx.setAttribute('x2',X(x2));dx.setAttribute('y2',Y(y1));
  dy.setAttribute('x1',X(x2));dy.setAttribute('y1',Y(y1));dy.setAttribute('x2',X(x2));dy.setAttribute('y2',Y(y2));
  const mx=(x1+x2)/2,my=(y1+y2)/2;mid.setAttribute('cx',X(mx));mid.setAttribute('cy',Y(my));ml.setAttribute('x',X(mx)+10);ml.setAttribute('y',Y(my)+18);ml.textContent='M';
  pa.set(X(x1),Y(y1));pb.set(X(x2),Y(y2));
  const s=(x2-x1)**2+(y2-y1)**2,d=Math.sqrt(s);
  out.innerHTML=`<span>A(${x1}, ${y1})  B(${x2}, ${y2})</span><span>d = √((${x2} − ${sgn(x1)})² + (${y2} − ${sgn(y1)})²) = √(${(x2-x1)**2} + ${(y2-y1)**2}) = √${s}${Number.isInteger(d)?' = <b>'+d+'</b>':' ≈ <b>'+r2(d)+'</b>'}</span><span>M = ((${x1} + ${sgn(x2)}) / 2 , (${y1} + ${sgn(y2)}) / 2) = <b>(${mx}, ${my})</b></span>`}
 draw()}};

/* النسب المثلثية في المثلث القائم */
SIMS.trig={t:'النسب المثلثية',m(el,o){
 const C=CS();let th=35,h=10;const el2=!!o.elev;
 const c=ctl(el);slider(c,el2?'زاوية الارتفاع θ':'الزاوية θ','°',5,85,1,th,v=>{th=v;draw()});slider(c,el2?'طول خط النظر':'طول الوتر','',4,12,1,h,v=>{h=v;draw()});
 const wrap=mk(el,'div','plane'),s=svgEl(wrap,'svg',{viewBox:'0 0 440 300',class:'pl'}),out=readout(el);
 note(el,el2?'زاوية الارتفاع تُقاس من الخط الأفقي إلى خط النظر للأعلى. ارتفاع البرج هو الضلع المقابل للزاوية: الارتفاع = المسافة × tan θ.':'غيّر طول الوتر: تتغير أطوال الأضلاع لكن النسب sin و cos و tan تبقى نفسها ما دامت الزاوية نفسها.');
 const tri=svgEl(s,'polygon',{class:'tri'}),ra=svgEl(s,'polyline',{class:'ra'}),arc=svgEl(s,'path',{class:'arcp'});
 const lo=svgEl(s,'text',{class:'sl1'}),la=svgEl(s,'text',{class:'sl1'}),lh=svgEl(s,'text',{class:'sl1'}),lt=svgEl(s,'text',{class:'sl1 acc'});
 const sky=el2?svgEl(s,'text',{x:20,y:40,class:'sl1'}):null;
 function draw(){const r=th*Math.PI/180,K=26,opp=h*Math.sin(r),adj=h*Math.cos(r),x0=50,y0=270,x1=x0+adj*K,y1=y0-opp*K;
  tri.setAttribute('points',`${x0},${y0} ${x1},${y0} ${x1},${y1}`);ra.setAttribute('points',`${x1-14},${y0} ${x1-14},${y0-14} ${x1},${y0-14}`);
  arc.setAttribute('d',`M${x0+40},${y0} A40,40 0 0 0 ${x0+40*Math.cos(r)},${y0-40*Math.sin(r)}`);
  const set=(e,x,y,t)=>{e.setAttribute('x',x);e.setAttribute('y',y);e.textContent=t};
  set(lo,x1+10,(y0+y1)/2,(el2?'الارتفاع (المقابل) ':'المقابل ')+r1(opp));set(la,(x0+x1)/2,y0+20,(el2?'المسافة الأفقية (المجاور) ':'المجاور ')+r1(adj));
  set(lh,(x0+x1)/2-34,(y0+y1)/2-12,(el2?'خط النظر (الوتر) ':'الوتر ')+h);set(lt,x0+58,y0-10,'θ = '+th+'°');
  lo.setAttribute('style','text-anchor:start');
  out.innerHTML=`<span><bdi dir="ltr">sin θ</bdi> = المقابل ÷ الوتر = <bdi dir="ltr">${r1(opp)} ÷ ${h} = <b>${Math.sin(r).toFixed(3)}</b></bdi></span><span><bdi dir="ltr">cos θ</bdi> = المجاور ÷ الوتر = <bdi dir="ltr">${r1(adj)} ÷ ${h} = <b>${Math.cos(r).toFixed(3)}</b></bdi></span><span><bdi dir="ltr">tan θ</bdi> = المقابل ÷ المجاور = <bdi dir="ltr">${r1(opp)} ÷ ${r1(adj)} = <b>${Math.tan(r).toFixed(3)}</b></bdi></span>`;out.dir='rtl'}
 draw()}};

/* قانون الجيب وجيب التمام: مثلث رؤوسه قابلة للسحب */
SIMS.triangle={t:'قانون الجيب وقانون جيب التمام',m(el){
 const C=CS();let P=[[2,2],[11,3],[6,9]];
 const pl=plane(el,{min:0,max:12});pl.s.querySelectorAll('.tk').forEach(e=>e.remove());
 const out=readout(el);out.dir='rtl';
 note(el,'اسحب رؤوس المثلث. لاحظ أن النسب a / sin A و b / sin B و c / sin C متساوية دائمًا (قانون الجيب)، وأن قانون جيب التمام يتحقق.');
 const tri=svgEl(pl.layer,'polygon',{class:'tri'}),labs=[0,1,2].map(()=>svgEl(pl.layer,'text',{class:'sl1 acc'}));
 const pts=['A','B','C'].map((n,i)=>dragPt(pl.s,pl.world,w=>{P[i]=[Math.max(.3,Math.min(11.7,w[0])),Math.max(.3,Math.min(11.7,w[1]))];draw()},[C.blue,C.bad,C.ok][i],n));
 const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),D=180/Math.PI;
 function draw(){const [A,B,Cc]=P,a=dist(B,Cc),b=dist(A,Cc),c=dist(A,B);
  const An=Math.acos(Math.max(-1,Math.min(1,(b*b+c*c-a*a)/(2*b*c)))),Bn=Math.acos(Math.max(-1,Math.min(1,(a*a+c*c-b*b)/(2*a*c)))),Cn=Math.PI-An-Bn;
  tri.setAttribute('points',P.map(p=>pl.X(p[0])+','+pl.Y(p[1])).join(' '));
  P.forEach((p,i)=>pts[i].set(pl.X(p[0]),pl.Y(p[1])));
  [[B,Cc,'a'],[A,Cc,'b'],[A,B,'c']].forEach(([p,q,n],i)=>{const e=labs[i];e.setAttribute('x',pl.X((p[0]+q[0])/2));e.setAttribute('y',pl.Y((p[1]+q[1])/2)-6);e.textContent=n+' = '+r1(a*(n==='a')+b*(n==='b')+c*(n==='c'))});
  if(a<.3||b<.3||c<.3||Cn<.01){out.innerHTML='<span>اسحب الرؤوس بعيدًا عن بعضها.</span>';return}
  out.innerHTML=`<span dir="ltr">A = ${r1(An*D)}°   B = ${r1(Bn*D)}°   C = ${r1(Cn*D)}°   (المجموع 180°)</span>
   <span dir="ltr">a / sin A = ${r2(a/Math.sin(An))}   b / sin B = ${r2(b/Math.sin(Bn))}   c / sin C = ${r2(c/Math.sin(Cn))}</span>
   <span dir="ltr">c² = ${r2(c*c)}   ;   a² + b² − 2ab cos C = ${r2(a*a+b*b-2*a*b*Math.cos(Cn))}</span>`}
 draw()}};

/* المحيط وعلاقته بالقطر */
SIMS.circum={t:'لماذا المحيط = π × القطر؟',m(el){
 const C=CS();let r=2;const c=ctl(el);slider(c,'نصف القطر r','cm',1,3.5,.5,r,v=>{r=v;draw()});
 const wrap=mk(el,'div','plane'),s=svgEl(wrap,'svg',{viewBox:'0 0 600 300',class:'pl'}),out=readout(el);out.dir='rtl';
 note(el,'لو فردنا محيط أي دائرة على خط مستقيم لاتسع لثلاثة أقطار وجزء صغير (0.14 تقريبًا). هذه النسبة الثابتة هي π.');
 function draw(){s.innerHTML='';const K=24,d=2*r,Cc=Math.PI*d,cx=30+r*K;
  svgEl(s,'circle',{cx,cy:30+r*K,r:r*K,class:'circ'});line(s,cx-r*K,30+r*K,cx+r*K,30+r*K,'lnP');
  svgEl(s,'text',{x:cx,y:22+r*K,class:'sl1'}).textContent='d = '+d;
  const y=250;line(s,30,y,30+Cc*K,y,'lnB');svgEl(s,'text',{x:30+Cc*K/2,y:y+28,class:'sl1'}).textContent='المحيط مفرودًا = '+r2(Cc)+' cm';
  const col=[C.blue,C.bad,C.ok];for(let i=0;i<3;i++){svgEl(s,'rect',{x:30+i*d*K,y:y-16,width:d*K-2,height:10,rx:3,style:`fill:${col[i]}`});svgEl(s,'text',{x:30+(i+.5)*d*K,y:y-24,class:'sl1'}).textContent='قطر '+(i+1)}
  svgEl(s,'rect',{x:30+3*d*K,y:y-16,width:Math.max(2,(Cc-3*d)*K),height:10,rx:2,style:`fill:${C.acc}`});
  out.innerHTML=`<span dir="ltr">C = 2πr = 2 × 3.14 × ${r} ≈ <b>${r2(Cc)}</b> cm</span><span dir="ltr">C ÷ d = ${r2(Cc)} ÷ ${d} ≈ <b>3.14 = π</b></span>`}
 draw()}};

/* الزاوية المركزية والمحيطية والأقواس */
SIMS.inscribed={t:'الزوايا والأقواس في الدائرة',m(el,o){
 const C=CS(),cen=!!o.central;let a=[200,330,95];const R=150,O=[220,200];
 const wrap=mk(el,'div','plane'),s=svgEl(wrap,'svg',{viewBox:'0 0 440 400',class:'pl'}),out=readout(el);out.dir='rtl';
 note(el,cen?'اسحب النقطتين A و B على الدائرة. قياس القوس الأصغر AB يساوي قياس الزاوية المركزية AOB. طول القوس = (قياس القوس ÷ 360) × 2πr، وهنا r = 5 cm.':'اسحب A و B و P على الدائرة. الزاوية المحيطية APB تساوي دائمًا نصف قياس القوس المقابل لها، مهما حرّكت P (ما دامت خارج هذا القوس).');
 svgEl(s,'circle',{cx:O[0],cy:O[1],r:R,class:'circ'});svgEl(s,'circle',{cx:O[0],cy:O[1],r:4,style:`fill:${C.tx}`});svgEl(s,'text',{x:O[0]+10,y:O[1]+16,class:'dpl'}).textContent='O';
 const arcP=svgEl(s,'path',{class:'arcH'}),oa=line(s,0,0,0,0,'lnD'),ob=line(s,0,0,0,0,'lnD'),pa=line(s,0,0,0,0,'lnP'),pb=line(s,0,0,0,0,'lnP');
 const pt=d=>[O[0]+R*Math.cos(d*Math.PI/180),O[1]-R*Math.sin(d*Math.PI/180)];
 const ang=e=>{const r=s.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*440-O[0],y=(e.clientY-r.top)/r.height*400-O[1];return (Math.atan2(-y,x)*180/Math.PI+360)%360};
 const P=['A','B','P'].map((n,i)=>dragPt(s,e=>e,e=>{a[i]=Math.round(ang(e));draw()},[C.blue,C.bad,C.ok][i],n));
 if(cen){P[2].g.style.display='none';pa.style.display=pb.style.display='none'}
 function draw(){const [A,B,Pp]=a.map(pt);
  let d1=(a[1]-a[0]+360)%360,pIn=((a[2]-a[0]+360)%360)<d1;
  let arc,from=a[0],sweep;if(cen){arc=d1<=180?d1:360-d1;if(d1<=180){from=a[0];sweep=d1}else{from=a[1];sweep=360-d1}}else{arc=pIn?360-d1:d1;if(pIn){from=a[1];sweep=360-d1}else{from=a[0];sweep=d1}}
  const s0=pt(from),s1=pt(from+sweep);arcP.setAttribute('d',`M${s0[0]},${s0[1]} A${R},${R} 0 ${sweep>180?1:0} 0 ${s1[0]},${s1[1]}`);
  oa.setAttribute('x1',O[0]);oa.setAttribute('y1',O[1]);oa.setAttribute('x2',A[0]);oa.setAttribute('y2',A[1]);
  ob.setAttribute('x1',O[0]);ob.setAttribute('y1',O[1]);ob.setAttribute('x2',B[0]);ob.setAttribute('y2',B[1]);
  pa.setAttribute('x1',Pp[0]);pa.setAttribute('y1',Pp[1]);pa.setAttribute('x2',A[0]);pa.setAttribute('y2',A[1]);
  pb.setAttribute('x1',Pp[0]);pb.setAttribute('y1',Pp[1]);pb.setAttribute('x2',B[0]);pb.setAttribute('y2',B[1]);
  [A,B,Pp].forEach((p,i)=>P[i].set(p[0],p[1],(p[0]-O[0])/R*22,(p[1]-O[1])/R*22+4));
  const v1=[A[0]-Pp[0],A[1]-Pp[1]],v2=[B[0]-Pp[0],B[1]-Pp[1]],ins=Math.acos((v1[0]*v2[0]+v1[1]*v2[1])/(Math.hypot(...v1)*Math.hypot(...v2)||1))*180/Math.PI;
  out.innerHTML=cen?`<span>قياس القوس AB (المظلّل) = <b dir="ltr">${arc}°</b></span><span>الزاوية المركزية <bdi dir="ltr">∠AOB = <b>${arc}°</b></bdi></span><span>طول القوس = <bdi dir="ltr">(${arc} ÷ 360) × 2π × 5 ≈ <b>${r2(arc/360*2*Math.PI*5)}</b> cm</bdi></span>`
   :`<span>قياس القوس المقابل AB (المظلّل) = <b dir="ltr">${arc}°</b></span><span>الزاوية المحيطية <bdi dir="ltr">∠APB = <b>${r1(ins)}°</b></bdi></span><span>نصف القوس = <bdi dir="ltr">${arc} ÷ 2 = <b>${r1(arc/2)}°</b></bdi> ✔</span>`}
 draw()}};

/* المماس */
SIMS.tangent={t:'المماسان من نقطة خارجية',m(el){
 const C=CS(),R=90,O=[170,200];let Pp=[390,140];
 const wrap=mk(el,'div','plane'),s=svgEl(wrap,'svg',{viewBox:'0 0 440 400',class:'pl'}),out=readout(el);out.dir='rtl';
 note(el,'اسحب النقطة P خارج الدائرة. المماس عمودي على نصف القطر عند نقطة التماس، والقطعتان المماستان من نقطة خارجية متطابقتان. (نصف القطر هنا = 5 وحدات.)');
 svgEl(s,'circle',{cx:O[0],cy:O[1],r:R,class:'circ'});svgEl(s,'circle',{cx:O[0],cy:O[1],r:4,style:`fill:${C.tx}`});svgEl(s,'text',{x:O[0]-18,y:O[1]+16,class:'dpl'}).textContent='O';
 const L=[0,1,2,3,4].map(i=>line(s,0,0,0,0,i<2?'lnP':i<4?'lnD':'lnD')),ra=[0,1].map(()=>svgEl(s,'polyline',{class:'ra'})),tl=[0,1].map(i=>svgEl(s,'text',{class:'dpl'}));
 const p=dragPt(s,e=>{const r=s.getBoundingClientRect();return [(e.clientX-r.left)/r.width*440,(e.clientY-r.top)/r.height*400]},w=>{let dx=w[0]-O[0],dy=w[1]-O[1],d=Math.hypot(dx,dy);if(d<R*1.15){dx*=R*1.15/d;dy*=R*1.15/d}Pp=[Math.max(10,Math.min(430,O[0]+dx)),Math.max(10,Math.min(390,O[1]+dy))];draw()},C.bad,'P');
 function draw(){const dx=Pp[0]-O[0],dy=Pp[1]-O[1],d=Math.hypot(dx,dy),base=Math.atan2(dy,dx),ph=Math.acos(R/d);
  const T=[1,-1].map(sg=>[O[0]+R*Math.cos(base+sg*ph),O[1]+R*Math.sin(base+sg*ph)]);
  T.forEach((t,i)=>{const l=L[i];l.setAttribute('x1',Pp[0]);l.setAttribute('y1',Pp[1]);l.setAttribute('x2',t[0]);l.setAttribute('y2',t[1]);
   const m=L[i+2];m.setAttribute('x1',O[0]);m.setAttribute('y1',O[1]);m.setAttribute('x2',t[0]);m.setAttribute('y2',t[1]);
   const u=[(O[0]-t[0])/R,(O[1]-t[1])/R],len=Math.hypot(Pp[0]-t[0],Pp[1]-t[1]),v=[(Pp[0]-t[0])/len,(Pp[1]-t[1])/len],k=12;
   ra[i].setAttribute('points',`${t[0]+u[0]*k},${t[1]+u[1]*k} ${t[0]+u[0]*k+v[0]*k},${t[1]+u[1]*k+v[1]*k} ${t[0]+v[0]*k},${t[1]+v[1]*k}`);
   tl[i].setAttribute('x',t[0]-u[0]*18-6);tl[i].setAttribute('y',t[1]-u[1]*18+5);tl[i].textContent='T'+(i+1)});
  L[4].setAttribute('x1',O[0]);L[4].setAttribute('y1',O[1]);L[4].setAttribute('x2',Pp[0]);L[4].setAttribute('y2',Pp[1]);
  p.set(Pp[0],Pp[1]);const K=5/R,OP=d*K,PT=Math.sqrt(OP*OP-25);
  out.innerHTML=`<span>OP = <b>${r2(OP)}</b></span><span><bdi dir="ltr">PT₁ = PT₂ = √(OP² − r²) = √(${r2(OP*OP)} − 25) = <b>${r2(PT)}</b></bdi></span><span>الزاوية بين نصف القطر والمماس = <b dir="ltr">90°</b></span>`}
 draw()}};

/* معادلة الدائرة */
SIMS.circleeq={t:'معادلة الدائرة',m(el){
 const C=CS();let h=2,k=-1,r=4,pt=null;
 const c=ctl(el);slider(c,'h (الإحداثي x للمركز)','',-6,6,1,h,v=>{h=v;draw()});slider(c,'k (الإحداثي y للمركز)','',-6,6,1,k,v=>{k=v;draw()});slider(c,'نصف القطر r','',1,8,1,r,v=>{r=v;draw()});
 const eq=mk(el,'div','bigeq'),P=plane(el,{min:-10,max:10}),out=readout(el);out.dir='rtl';
 note(el,'غيّر المركز ونصف القطر وشاهد المعادلة. اضغط على أي نقطة في المستوى لتعرف: هل هي على الدائرة أم داخلها أم خارجها؟');
 const circ=svgEl(P.layer,'circle',{class:'circ2'}),cdot=svgEl(P.layer,'circle',{r:5,style:`fill:${C.p}`}),rl=line(P.layer,0,0,0,0,'lnD'),q=svgEl(P.layer,'circle',{r:6,style:`fill:${C.bad};display:none`});
 P.s.addEventListener('click',e=>{const w=P.world(e);pt=[Math.round(w[0]),Math.round(w[1])];draw()});
 const term=(v,s)=>v===0?`${s}²`:`(${s} ${v>0?'−':'+'} ${Math.abs(v)})²`;
 function draw(){circ.setAttribute('cx',P.X(h));circ.setAttribute('cy',P.Y(k));circ.setAttribute('r',P.X(r)-P.X(0));cdot.setAttribute('cx',P.X(h));cdot.setAttribute('cy',P.Y(k));
  rl.setAttribute('x1',P.X(h));rl.setAttribute('y1',P.Y(k));rl.setAttribute('x2',P.X(h+r));rl.setAttribute('y2',P.Y(k));
  eq.innerHTML=`<span dir="ltr">${term(h,'x')} + ${term(k,'y')} = ${r*r}</span><small>المركز (${h}, ${k}) ، نصف القطر ${r}</small>`;
  if(pt){q.style.display='';q.setAttribute('cx',P.X(pt[0]));q.setAttribute('cy',P.Y(pt[1]));const v=(pt[0]-h)**2+(pt[1]-k)**2,rr=r*r;
   out.innerHTML=`<span>النقطة (${pt[0]}, ${pt[1]}): <span dir="ltr">(${pt[0]} − ${sgn(h)})² + (${pt[1]} − ${sgn(k)})² = ${v}</span></span><span><b>${v===rr?'= '+rr+' ← النقطة على الدائرة':v<rr?'< '+rr+' ← النقطة داخل الدائرة':'> '+rr+' ← النقطة خارج الدائرة'}</b></span>`}
  else out.innerHTML='<span>اضغط على نقطة في المستوى.</span>'}
 draw()}};

/* ================= الكيمياء ================= */
/* العناصر 1–36: [الرمز، الاسم، الكتلة الذرية، المجموعة، الدورة، النوع m فلز / n لافلز / s شبه فلز / g غاز نبيل] */
const ELEM=[['H','الهيدروجين',1.008,1,1,'n'],['He','الهيليوم',4.003,18,1,'g'],['Li','الليثيوم',6.94,1,2,'m'],['Be','البيريليوم',9.012,2,2,'m'],['B','البورون',10.81,13,2,'s'],['C','الكربون',12.01,14,2,'n'],['N','النيتروجين',14.01,15,2,'n'],['O','الأكسجين',16.00,16,2,'n'],['F','الفلور',19.00,17,2,'n'],['Ne','النيون',20.18,18,2,'g'],
 ['Na','الصوديوم',22.99,1,3,'m'],['Mg','المغنيسيوم',24.31,2,3,'m'],['Al','الألومنيوم',26.98,13,3,'m'],['Si','السيليكون',28.09,14,3,'s'],['P','الفوسفور',30.97,15,3,'n'],['S','الكبريت',32.07,16,3,'n'],['Cl','الكلور',35.45,17,3,'n'],['Ar','الأرجون',39.95,18,3,'g'],
 ['K','البوتاسيوم',39.10,1,4,'m'],['Ca','الكالسيوم',40.08,2,4,'m'],['Sc','السكانديوم',44.96,3,4,'m'],['Ti','التيتانيوم',47.87,4,4,'m'],['V','الفاناديوم',50.94,5,4,'m'],['Cr','الكروم',52.00,6,4,'m'],['Mn','المنغنيز',54.94,7,4,'m'],['Fe','الحديد',55.85,8,4,'m'],['Co','الكوبلت',58.93,9,4,'m'],['Ni','النيكل',58.69,10,4,'m'],['Cu','النحاس',63.55,11,4,'m'],['Zn','الخارصين',65.38,12,4,'m'],
 ['Ga','الجاليوم',69.72,13,4,'m'],['Ge','الجرمانيوم',72.63,14,4,'s'],['As','الزرنيخ',74.92,15,4,'s'],['Se','السيلينيوم',78.97,16,4,'n'],['Br','البروم',79.90,17,4,'n'],['Kr','الكريبتون',83.80,18,4,'g']];
const TYPE={m:['فلز','#3b6fd8'],n:['لافلز','#1d9a5b'],s:['شبه فلز','#b7791f'],g:['غاز نبيل','#8e5bd6']};
const family=(g,z)=>z===1?'—':g===1?'الفلزات القلوية':g===2?'الفلزات القلوية الأرضية':g>=3&&g<=12?'العناصر الانتقالية':g===17?'الهالوجينات':g===18?'الغازات النبيلة':'—';
const FAM={'الفلزات القلوية':'#d64545','الفلزات القلوية الأرضية':'#d9822b','العناصر الانتقالية':'#3b6fd8','الهالوجينات':'#1d9a5b','الغازات النبيلة':'#8e5bd6','—':''};
/* صيغة كيميائية بأرقام سفلية: Fe2O3 ← Fe₂O₃ */
const chem=f=>f.replace(/(\d+)/g,'<sub>$1</sub>');

/* بناء الذرة */
SIMS.atom={t:'ابنِ ذرة',m(el,o){
 const C=CS();let p=11,nn=12,e=11;
 const c=ctl(el);slider(c,'البروتونات p','',1,20,1,p,v=>{p=v;draw()});slider(c,'النيوترونات n','',0,24,1,nn,v=>{nn=v;draw()});slider(c,'الإلكترونات e','',0,20,1,e,v=>{e=v;draw()});
 const b=ctl(el);btn(b,'ذرة متعادلة (e = p)',()=>{e=p;c.querySelectorAll('input')[2].value=p;c.querySelectorAll('input')[2].oninput()});
 const wrap=mk(el,'div','atomw'),s=svgEl(wrap,'svg',{viewBox:'0 0 320 320',class:'pl'}),card=mk(wrap,'div','acard');
 note(el,o.iso?'غيّر عدد النيوترونات فقط: يبقى العنصر نفسه (العدد الذري نفسه) ويتغير العدد الكتلي، أي تحصل على نظير آخر للعنصر.':'عدد البروتونات وحده يحدد نوع العنصر. غيّر الإلكترونات لتكوّن أيونًا موجبًا أو سالبًا.');
 function draw(){const E=ELEM[p-1],A=p+nn,q=p-e,common=Math.round(E[2])-p;s.innerHTML='';
  const shells=[2,8,8,2],R=[52,80,108,136];let left=e;
  shells.forEach((cap,i)=>{const k=Math.min(cap,left);left-=k;svgEl(s,'circle',{cx:160,cy:160,r:R[i],class:'shell'});for(let j=0;j<k;j++){const a=j/k*6.283+i*.4;svgEl(s,'circle',{cx:160+R[i]*Math.cos(a),cy:160+R[i]*Math.sin(a),r:5,style:`fill:${C.blue}`})}});
  svgEl(s,'circle',{cx:160,cy:160,r:30,style:`fill:${C.pl};stroke:${C.p}`});
  svgEl(s,'text',{x:160,y:156,class:'sl1',style:`fill:${C.bad}`}).textContent='p: '+p;svgEl(s,'text',{x:160,y:174,class:'sl1'}).textContent='n: '+nn;
  const ion=q===0?'ذرة متعادلة':q>0?`أيون موجب (${q}+) — فقد ${q} إلكترون`:`أيون سالب (${-q}−) — اكتسب ${-q} إلكترون`;
  card.innerHTML=`<div class="iso" dir="ltr"><span class="iz"><i>${A}</i><i>${p}</i></span><b>${E[0]}</b>${q?`<sup>${Math.abs(q)>1?Math.abs(q):''}${q>0?'+':'−'}</sup>`:''}</div>
   <div class="an">${E[1]}</div>
   <div>العدد الذري <b dir="ltr">Z = p = ${p}</b></div><div>العدد الكتلي <b dir="ltr">A = p + n = ${A}</b></div>
   <div>اسم النظير: <b>${E[1].replace(/^ال/,'')}-${A}</b></div><div>${ion}</div>
   <div class="sub">الأكثر شيوعًا في الطبيعة: ${E[0]}-${Math.round(E[2])} (${common} نيوترونًا)</div>`}
 draw()}};

/* تحويلات المول */
SIMS.mole={t:'آلة المول',m(el){
 const SUB=[['H2O','الماء',18.02],['CO2','ثاني أكسيد الكربون',44.01],['NaCl','كلوريد الصوديوم',58.44],['O2','الأكسجين',32.00],['Fe','الحديد',55.85],['CaCO3','كربونات الكالسيوم',100.09],['C6H12O6','الجلوكوز',180.16]];
 let si=0,kind='m',val=36;const NA=6.02e23;
 const c=ctl(el);const sel=mk(c,'select','msel');SUB.forEach((x,i)=>{const op=mk(sel,'option');op.value=i;op.textContent=`${x[1]} (${x[0]}) — M = ${x[2]} g/mol`});sel.onchange=()=>{si=+sel.value;calc()};
 seg(c,[['m','لديّ الكتلة (g)'],['n','لديّ عدد المولات (mol)'],['N','لديّ عدد الجسيمات']],kind,v=>{kind=v;val=v==='m'?36:v==='n'?2:1.204e24;inp.value=v==='N'?'1.204e24':val;calc()});
 const iw=mk(el,'div','simctl'),inp=mk(iw,'input','kin');inp.type='text';inp.value='36';inp.dir='ltr';inp.oninput=()=>{val=parseFloat(inp.value.replace('×10^','e'));calc()};
 mk(iw,'small','sub','للجسيمات اكتب مثلًا 3.01e23 (تعني 3.01 × 10²³)');
 const res=mk(el,'div','mres');
 note(el,'القانونان: عدد المولات n = الكتلة m ÷ الكتلة المولية M، وعدد الجسيمات = n × عدد أفوجادرو (6.02 × 10²³).');
 const sci=v=>{if(!isFinite(v))return '—';if(v===0)return '0';const e=Math.floor(Math.log10(Math.abs(v)));if(e>=-2&&e<5)return String(r2(v));return `${(v/10**e).toFixed(2)} × 10<sup>${e}</sup>`};
 function calc(){const [f,nm,M]=SUB[si];let m,n,N,st;
  if(!(val>=0)){res.innerHTML='<p class="sub">اكتب عددًا صحيحًا.</p>';return}
  if(kind==='m'){m=val;n=m/M;N=n*NA;st=[`n = m ÷ M = ${sci(m)} ÷ ${M} = <b>${sci(n)} mol</b>`,`N = n × N<sub>A</sub> = ${sci(n)} × 6.02 × 10<sup>23</sup> = <b>${sci(N)}</b>`]}
  else if(kind==='n'){n=val;m=n*M;N=n*NA;st=[`m = n × M = ${sci(n)} × ${M} = <b>${sci(m)} g</b>`,`N = n × N<sub>A</sub> = ${sci(n)} × 6.02 × 10<sup>23</sup> = <b>${sci(N)}</b>`]}
  else{N=val;n=N/NA;m=n*M;st=[`n = N ÷ N<sub>A</sub> = ${sci(N)} ÷ 6.02 × 10<sup>23</sup> = <b>${sci(n)} mol</b>`,`m = n × M = ${sci(n)} × ${M} = <b>${sci(m)} g</b>`]}
  res.innerHTML=`<div class="mline" dir="ltr">${chem(f)}</div><div class="msteps" dir="ltr">${st.map(s=>`<div>${s}</div>`).join('')}</div>`}
 calc()}};

/* الجدول الدوري التفاعلي */
SIMS.ptable={t:'الجدول الدوري (الدورات 1–4)',m(el){
 let mode='type',Q=null;
 const c=ctl(el);seg(c,[['type','لوّن حسب النوع'],['fam','لوّن حسب العائلة']],mode,v=>{mode=v;paint()});btn(c,'🎯 اختبرني',()=>startQ(),'pri');
 const leg=mk(el,'div',''),grid=mk(el,'div','ptable'),info=mk(el,'div','mapinfo','اضغط على أي عنصر لمعرفة معلوماته.');grid.dir='ltr';
 for(let g=1;g<=18;g++)mk(grid,'div','phd',String(g)).style.gridColumn=g+1;
 for(let pr=1;pr<=4;pr++){const h=mk(grid,'div','phd',String(pr));h.style.gridRow=pr+1;h.style.gridColumn=1}
 const cells=ELEM.map((E,i)=>{const d=mk(grid,'button','pc',`<small>${i+1}</small><b>${E[0]}</b>`);d.type='button';d.style.gridColumn=E[3]+1;d.style.gridRow=E[4]+1;d.title=E[1];d.onclick=()=>pick(i);return d});
 note(el,'الصفوف الأفقية دورات (1–4)، والأعمدة الرأسية مجموعات (1–18). عناصر المجموعة الواحدة لها خواص متشابهة.');
 function paint(){cells.forEach((d,i)=>{const E=ELEM[i];d.style.background=mode==='type'?TYPE[E[5]][1]:(FAM[family(E[3],i+1)]||'#8a94a3')});
  leg.innerHTML=legend(mode==='type'?Object.values(TYPE).map(t=>[t[1],t[0]]):Object.entries(FAM).filter(e=>e[1]).map(([t,c])=>[c,t]).concat([['#8a94a3','عناصر أخرى']]))}
 function pick(i){const E=ELEM[i];if(Q)return check(i);
  info.innerHTML=`<b>${E[1]} (${E[0]})</b> — العدد الذري ${i+1} • الكتلة الذرية ${E[2]} • الدورة ${E[4]} • المجموعة ${E[3]} • ${TYPE[E[5]][0]}${family(E[3],i+1)!=='—'?' • '+family(E[3],i+1):''}`}
 function ask(){const E=ELEM[Q.items[Q.i]];info.innerHTML=`🎯 (${Q.i+1}/5) اضغط على العنصر الموجود في <b>الدورة ${E[4]}</b> و<b>المجموعة ${E[3]}</b>`}
 function startQ(){Q={items:shuf(ELEM.map((_,i)=>i)).slice(0,5),i:0,c:0,busy:0};ask()}
 function check(i){if(Q.busy)return;const t=Q.items[Q.i],ok=i===t;if(ok)Q.c++;cells[t].classList.add('flash');Q.busy=1;
  info.innerHTML=ok?`✔ صحيح! إنه ${ELEM[t][1]} (${ELEM[t][0]}).`:`✘ ليس هذا. الصحيح: ${ELEM[t][1]} (${ELEM[t][0]}) — الوامض.`;
  later(()=>{cells[t].classList.remove('flash');if(!Q)return;Q.busy=0;Q.i++;if(Q.i>=5){info.innerHTML=`انتهى الاختبار — النتيجة: <b>${Q.c} / 5</b>`;Q=null}else ask()},1500)}
 paint()}};

/* كوّن مركبًا أيونيًا وسمِّه */
SIMS.naming={t:'كوّن مركبًا أيونيًا وسمِّه',m(el){
 const CAT=[['Na',1,'الصوديوم'],['K',1,'البوتاسيوم'],['Mg',2,'المغنيسيوم'],['Ca',2,'الكالسيوم'],['Al',3,'الألومنيوم'],['Fe',2,'الحديد (II)'],['Fe',3,'الحديد (III)'],['Cu',2,'النحاس (II)']];
 const AN=[['Cl',1,'كلوريد'],['Br',1,'بروميد'],['I',1,'يوديد'],['F',1,'فلوريد'],['O',2,'أكسيد'],['S',2,'كبريتيد'],['N',3,'نيتريد']];
 let ci=0,ai=0,goal=null,score=0,n=0;
 const ion=(s,q,sg)=>`${s}<sup>${q>1?q:''}${sg}</sup>`;
 mk(el,'p','sub','اختر أيونًا موجبًا (فلز):');const c1=mk(el,'div','seg ions');mk(el,'p','sub','واختر أيونًا سالبًا (لافلز):');const c2=mk(el,'div','seg ions');
 const b1=CAT.map((x,i)=>{const b=btn(c1,ion(x[0],x[1],'+')+(x[0]==='Fe'||x[0]==='Cu'?` <small>${x[2].match(/\(.*\)/)[0]}</small>`:''),()=>{ci=i;draw()});b.dir='ltr';return b});
 const b2=AN.map((x,i)=>{const b=btn(c2,ion(x[0],x[1],'−'),()=>{ai=i;draw()});b.dir='ltr';return b});
 const res=mk(el,'div','mres'),qb=ctl(el);
 btn(qb,'🎯 اختبرني: كوّن المركب المطلوب',()=>{goal=[Math.floor(Math.random()*CAT.length),Math.floor(Math.random()*AN.length)];draw()},'pri');
 note(el,'مجموع الشحنات في المركب الأيوني = صفر، لذلك نتبادل الشحنات ونختصرها لتكوين الصيغة. في الاسم نذكر الأيون السالب أولًا ثم الفلز.');
 function build(i,j){const [s,q]=CAT[i],[t,r]=AN[j],g=gcd(q,r),x=r/g,y=q/g;return {x,y,f:`${s}${x>1?x:''}${t}${y>1?y:''}`,name:`${AN[j][2]} ${CAT[i][2]}`}}
 function draw(){b1.forEach((b,i)=>b.classList.toggle('on',i===ci));b2.forEach((b,i)=>b.classList.toggle('on',i===ai));
  const k=build(ci,ai),[s,q]=CAT[ci],[t,r]=AN[ai];
  let h=`<div class="mline" dir="ltr">${chem(k.f)}</div><div class="cname">${k.name}</div>
   <div class="msteps" dir="ltr">${k.x} × (${q}+) + ${k.y} × (${r}−) = ${k.x*q} − ${k.y*r} = <b>0</b> ✔</div>`;
  if(goal){const g=build(...goal);h=`<div class="goal">🎯 كوّن: <b>${g.name}</b></div>`+h;
   if(k.f===g.f&&ci===goal[0]){h+=`<div class="res right">✔ صحيح! الصيغة ${chem(g.f)}</div>`;score++;n++;goal=null;later(()=>{},0)}
   else h+=`<p class="sub">اختر الأيونين المناسبين من الأزرار.</p>`}
  if(n)h+=`<p class="sub">النتيجة: ${score} من ${n}</p>`;
  res.innerHTML=h}
 draw()}};

/* موازنة المعادلات */
SIMS.balance={t:'وازن المعادلة',m(el){
 const EQ=[[['H2','O2'],['H2O']],[['N2','H2'],['NH3']],[['Na','Cl2'],['NaCl']],[['Mg','O2'],['MgO']],[['CH4','O2'],['CO2','H2O']],[['Fe','O2'],['Fe2O3']],[['Al','O2'],['Al2O3']],[['Mg','HCl'],['MgCl2','H2']],[['KClO3'],['KCl','O2']],[['C3H8','O2'],['CO2','H2O']],[['Zn','HCl'],['ZnCl2','H2']],[['Al','Cl2'],['AlCl3']]];
 let ei=0,co=[],solved=0;
 const atoms=f=>{const o={};f.replace(/([A-Z][a-z]?)(\d*)/g,(_,e,n)=>{o[e]=(o[e]||0)+(+n||1)});return o};
 const eqw=mk(el,'div','beq'),tab=mk(el,'div','btab'),b=ctl(el);eqw.dir='ltr';
 btn(b,'↺ ابدأ من جديد',()=>{load(ei)});btn(b,'معادلة أخرى ←',()=>load((ei+1)%EQ.length),'pri');
 note(el,'اضغط + و − لتغيير المعاملات (الأرقام الكبيرة أمام الصيغ) حتى يتساوى عدد ذرات كل عنصر في الطرفين. لا تغيّر الأرقام الصغيرة داخل الصيغ!');
 function load(i){ei=i;co=EQ[i][0].concat(EQ[i][1]).map(()=>1);draw()}
 function draw(){const [L,R]=EQ[ei],all=L.concat(R);eqw.innerHTML='';
  all.forEach((f,i)=>{if(i===L.length)mk(eqw,'span','arr','→');else if(i)mk(eqw,'span','pls','+');
   const w=mk(eqw,'span','sp');btn(w,'−',()=>{if(co[i]>1){co[i]--;draw()}},'cb');mk(w,'b','cf',String(co[i]));btn(w,'+',()=>{if(co[i]<9){co[i]++;draw()}},'cb');mk(w,'span','fm',chem(f))});
  const cnt=side=>{const o={};side.forEach(([f,c])=>{const a=atoms(f);for(const e in a)o[e]=(o[e]||0)+a[e]*c});return o};
  const l=cnt(L.map((f,i)=>[f,co[i]])),r=cnt(R.map((f,i)=>[f,co[L.length+i]]));const els=Object.keys(l);
  const ok=els.every(e=>l[e]===r[e]),low=co.reduce(gcd)===1;
  tab.innerHTML=`<table><tr><th>العنصر</th><th>المتفاعلات</th><th>النواتج</th><th></th></tr>${els.map(e=>`<tr><td dir="ltr">${e}</td><td>${l[e]}</td><td>${r[e]||0}</td><td>${l[e]===r[e]?'✔':'✘'}</td></tr>`).join('')}</table>
   ${ok?(low?`<div class="res right">✔ ممتاز! المعادلة موزونة.</div>`:`<div class="res wrong">موزونة، لكن يمكن قسمة كل المعاملات على ${co.reduce(gcd)}: استخدم أصغر أعداد صحيحة.</div>`):''}`}
 load(0)}};
