/* ============================================================
   تجارب تفاعلية – الصف الثالث الثانوي
   (الفيزياء 4، الكيمياء 4، الأحياء 4، الرياضيات 5 و6)
   تستخدم الأدوات العامة من sims.js، لذا تُحمَّل بعده
   ============================================================ */
{
const PH={'1-1':[['coulomb',{}]],'1-2':[['efield',{}]],'1-3':[['capacitor',{}]],
 '2-1':[['ohm',{}]],'2-2':[['ohm',{power:1,note:'القدرة P = IV = I²R = V²/R. ارفع الجهد أو قلّل المقاومة وراقب كيف تزداد القدرة (والحرارة الناتجة في المقاوم).'}]],
 '3-1':[['circuit',{}]],'3-2':[['circuit',{par:1,note:'في المنزل تُوصل الأجهزة على التوازي: تلف جهاز لا يطفئ الباقي، وكل جهاز يأخذ جهد المصدر كاملًا. لكن كل جهاز تضيفه يزيد التيار الكلي، ولذلك نحتاج إلى المنصهر وقاطع الدائرة.'}]],
 '4-2':[['wireforce',{}]],'5-1':[['induction',{}]],'5-2':[['transformer',{}]]};
const CH={'1-3':[['ph',{}]],'1-4':[['titration',{}]],'2-2':[['alkane',{}]],'2-3':[['alkane',{kind:'ene'}]]};
const MA={'1-1':[['unitcircle',{}]],'1-3':[['unitcircle',{}]],'1-5':[['trigsolve',{}]],'2-3':[['limit',{}]],'2-5':[['transform',{}]],'3-1':[['limit',{}]],'3-3':[['tangent',{}]],'3-4':[['tangent',{}]]};
Object.assign(SIM_FOR,{
 'فيز 312':PH,'فيز 311':PH,'كيم 315':CH,'كيم 317':CH,
 'حيا 316':{'3-3':[['punnett',{}]],'4-1':[['punnett',{mode:'inc'}]],'5-1':[['punnett',{}]],'4-3':[['dna',{}]],'4-4':[['dna',{}]]},
 'ريض 364':MA,
 'ريض 365':{'4-1':[['vectors',{}]],'4-2':[['vectors',{}]],'4-3':[['vectors',{mode:'proj'}]],'5-1':[['polar',{}]],'5-2':[['polar',{}]],'5-3':[['complex',{}]],'6-2':[['binomial',{}]]}
});
}

/* ---------------- أدوات خاصة ---------------- */
/* عدد علمي مقروء: 3.2×10⁻⁵ */
function sciN(v,p=3){if(!isFinite(v))return v>0?'∞':'−∞';if(v===0)return '0';const a=Math.abs(v),e=Math.floor(Math.log10(a));
 if(e>=-2&&e<5)return String(+v.toPrecision(p));const m=v/10**e;return `${+m.toFixed(2)}×10<sup>${e}</sup>`}
const SUBD='₀₁₂₃₄₅₆₇₈₉',sub=n=>String(n).split('').map(d=>SUBD[d]||d).join('');
/* محاور رياضية: b={x,y,w,h}، o={x0,x1,y0,y1,gx,gy} */
function axes(x,b,o){const C=x.C,X=v=>b.x+(v-o.x0)/(o.x1-o.x0)*b.w,Y=v=>b.y+b.h-(v-o.y0)/(o.y1-o.y0)*b.h;
 x.save();x.fillStyle=C.card;x.fillRect(b.x,b.y,b.w,b.h);x.strokeStyle=C.line;x.lineWidth=1;
 const gx=o.gx||1,gy=o.gy||1;
 for(let v=Math.ceil(o.x0/gx)*gx;v<=o.x1+1e-9;v+=gx){x.beginPath();x.moveTo(X(v),b.y);x.lineTo(X(v),b.y+b.h);x.stroke()}
 for(let v=Math.ceil(o.y0/gy)*gy;v<=o.y1+1e-9;v+=gy){x.beginPath();x.moveTo(b.x,Y(v));x.lineTo(b.x+b.w,Y(v));x.stroke()}
 x.strokeStyle=C.mut;x.lineWidth=1.6;
 if(o.y0<0&&o.y1>0){x.beginPath();x.moveTo(b.x,Y(0));x.lineTo(b.x+b.w,Y(0));x.stroke()}
 if(o.x0<0&&o.x1>0){x.beginPath();x.moveTo(X(0),b.y);x.lineTo(X(0),b.y+b.h);x.stroke()}
 const ly=Math.min(b.y+b.h-8,Math.max(b.y+8,Y(0)+11)),lx=Math.min(b.x+b.w-8,Math.max(b.x+10,X(0)-10));
 for(let v=Math.ceil(o.x0/gx)*gx;v<=o.x1+1e-9;v+=gx)if(Math.abs(v)>1e-9&&(o.lx?Math.abs(Math.round(v/gx))%o.lx===0:1))T(x,String(+v.toFixed(2)),X(v),ly,{s:10});
 for(let v=Math.ceil(o.y0/gy)*gy;v<=o.y1+1e-9;v+=gy)if(Math.abs(v)>1e-9&&(o.ly?Math.abs(Math.round(v/gy))%o.ly===0:1))T(x,String(+v.toFixed(2)),lx,Y(v),{s:10,a:'right'});
 x.restore();return {X,Y,b}}
/* منحنى دالة مع قطع عند عدم التعريف أو القفزات الكبيرة */
function fplot(x,P,f,a,b,c,w,dash){const B=P.b;x.save();x.beginPath();x.rect(B.x,B.y,B.w,B.h);x.clip();
 x.strokeStyle=c;x.lineWidth=w||2.5;if(dash)x.setLineDash(dash);x.beginPath();let pen=false,py=null;const n=600;
 for(let i=0;i<=n;i++){const t=a+(b-a)*i/n,v=f(t);if(!isFinite(v)){pen=false;continue}const X=P.X(t),Y=P.Y(v);
  if(pen&&Math.abs(Y-py)>B.h*1.5)pen=false;pen?x.lineTo(X,Y):x.moveTo(X,Y);pen=true;py=Y}
 x.stroke();x.restore()}
function dot(x,X,Y,c,r=5,hollow){x.save();x.beginPath();x.arc(X,Y,r,0,7);if(hollow){x.fillStyle=x.C.card;x.fill();x.strokeStyle=c;x.lineWidth=2;x.stroke()}else{x.fillStyle=c;x.fill()}x.restore()}
const RED='#d9534f';

/* ================= الفيزياء 4 ================= */

/* قانون كولوم */
SIMS.coulomb={t:'قانون كولوم',m(el){let q1=6,q2=-3,r=.1;
 const c=ctl(el);slider(c,'الشحنة q₁','µC',-10,10,1,q1,v=>{q1=v;draw()});slider(c,'الشحنة q₂','µC',-10,10,1,q2,v=>{q2=v;draw()});
 const c2=ctl(el);slider(c2,'المسافة r','m',.02,.3,.01,r,v=>{r=v;draw()});
 const x=canvas(el,640,210),out=readout(el);x.C=colors();
 note(el,'F = K q₁q₂ / r² حيث K = 9×10⁹ N·m²/C². الشحنات المتشابهة تتنافر والمختلفة تتجاذب، والقوتان متساويتان مقدارًا ومتعاكستان اتجاهًا (القانون الثالث لنيوتن). ضاعف المسافة ولاحظ أن القوة تقل إلى الربع.');
 function draw(){const C=x.C;x.clearRect(0,0,640,210);const F=9e9*Math.abs(q1*q2)*1e-12/(r*r),half=40+(r/.3)*230,X1=320-half,X2=320+half,Y=95;
  const ball=(X,q)=>{const R=14+Math.abs(q)*1.3;x.fillStyle=q>0?RED:q<0?C.blue:C.mut;x.beginPath();x.arc(X,Y,R,0,7);x.fill();T(x,q>0?'+':q<0?'−':'0',X,Y+1,{c:'#fff',b:1,s:18});T(x,(q>0?'+':'')+q+' µC',X,Y+R+16,{s:12,c:C.tx})};
  x.strokeStyle=C.mut;x.lineWidth=1;x.setLineDash([4,4]);x.beginPath();x.moveTo(X1,175);x.lineTo(X2,175);x.stroke();x.setLineDash([]);
  T(x,'r = '+r.toFixed(2)+' m',320,192,{s:12,c:C.tx});
  ball(X1,q1);ball(X2,q2);
  if(F>0){const L=Math.min(130,22+30*Math.log10(1+F)),rep=q1*q2>0,y0=Y-42;
   arrow(x,X1,y0,X1+(rep?-L:L),y0,C.acc,'F',14);arrow(x,X2,y0,X2+(rep?L:-L),y0,C.acc,'F',14)}
  out.innerHTML=`<span>F = <b>${sciN(F)}</b> N</span><span dir="rtl">${F===0?'لا توجد قوة (إحدى الشحنتين صفر)':q1*q2>0?'قوة <b>تنافر</b>':'قوة <b>تجاذب</b>'}</span>`}
 draw()}};

/* المجال الكهربائي وخطوطه */
SIMS.efield={t:'خطوط المجال الكهربائي',m(el){let mode='d',tp=null;
 const c=ctl(el);seg(c,[['p','شحنة موجبة'],['n','شحنة سالبة'],['d','شحنتان مختلفتان'],['s','شحنتان متشابهتان'],['pl','لوحان متوازيان']],mode,v=>{mode=v;tp=null;draw()});
 const x=canvas(el,640,360),out=readout(el);x.C=colors();
 note(el,'اضغط في أي مكان لتضع شحنة اختبار موجبة صغيرة: يظهر اتجاه المجال (القوة عليها) ومقداره. خطوط المجال تخرج من الموجبة وتدخل في السالبة ولا تتقاطع، وتقاربها يعني مجالًا أقوى.');
 const W=640,H=360,chs=()=>({p:[[320,180,1]],n:[[320,180,-1]],d:[[220,180,1],[420,180,-1]],s:[[220,180,1],[420,180,1]]})[mode]||[];
 const E=(X,Y)=>{if(mode==='pl')return X>200&&X<440?[1,0]:[0,0];let ex=0,ey=0;for(const [cx,cy,q] of chs()){const dx=X-cx,dy=Y-cy,r2=dx*dx+dy*dy,r=Math.sqrt(r2);if(r<1)continue;ex+=q*dx/(r2*r);ey+=q*dy/(r2*r)}return [ex,ey]};
 x.canvas.onclick=e=>{const R=x.canvas.getBoundingClientRect();tp=[(e.clientX-R.left)*W/R.width,(e.clientY-R.top)*H/R.height];draw()};x.canvas.style.cursor='crosshair';
 function head(X,Y,ang,col){x.save();x.translate(X,Y);x.rotate(ang);x.fillStyle=col;x.beginPath();x.moveTo(6,0);x.lineTo(-5,-5);x.lineTo(-5,5);x.closePath();x.fill();x.restore()}
 function draw(){const C=x.C;x.clearRect(0,0,W,H);x.lineWidth=1.6;x.strokeStyle=C.p;
  if(mode==='pl'){x.fillStyle=RED;x.fillRect(192,40,8,280);x.fillStyle=C.blue;x.fillRect(440,40,8,280);
   for(let i=0;i<10;i++){T(x,'+',180,52+i*29,{c:RED,b:1,s:15});T(x,'−',462,52+i*29,{c:C.blue,b:1,s:15});const y=55+i*28;x.beginPath();x.moveTo(200,y);x.lineTo(440,y);x.stroke();head(320,y,0,C.p)}}
  else{const cs=chs(),src=cs.some(q=>q[2]>0)?cs.filter(q=>q[2]>0):cs,dir=cs.some(q=>q[2]>0)?1:-1;
   for(const [cx,cy] of src)for(let k=0;k<16;k++){const a=k/16*Math.PI*2;let X=cx+15*Math.cos(a),Y=cy+15*Math.sin(a);x.beginPath();x.moveTo(X,Y);const mids=[];
    for(let s=0;s<900;s++){const [ex,ey]=E(X,Y),n=Math.hypot(ex,ey);if(!n)break;X+=dir*ex/n*2.5;Y+=dir*ey/n*2.5;x.lineTo(X,Y);if(s===40||s===160)mids.push([X,Y]);
     if(X<-30||X>W+30||Y<-30||Y>H+30)break;if(cs.some(([qx,qy])=>Math.hypot(X-qx,Y-qy)<12&&s>8))break}
    x.stroke();for(const [mx,my] of mids){const [ex,ey]=E(mx,my);head(mx,my,Math.atan2(ey,ex),C.p)}}
   for(const [cx,cy,q] of cs){x.fillStyle=q>0?RED:C.blue;x.beginPath();x.arc(cx,cy,13,0,7);x.fill();T(x,q>0?'+':'−',cx,cy+1,{c:'#fff',b:1,s:17})}
   if(mode==='s'){dot(x,320,180,C.acc,5);T(x,'نقطة التعادل (E = 0)',320,160,{c:C.acc,b:1,s:12,rtl:1})}}
  let txt='<span dir="rtl">اضغط على الرسم لتضع شحنة اختبار</span>';
  if(tp){const [X,Y]=tp,[ex,ey]=E(X,Y),n=Math.hypot(ex,ey);dot(x,X,Y,C.acc,6);
   const Em=mode==='pl'?(n?2500:0):9e9*2e-6*n*1e6;
   if(n){const L=mode==='pl'?50:Math.min(80,18+12*Math.log10(1+Em/1e3));arrow(x,X,Y,X+ex/n*L,Y+ey/n*L,C.acc,'E',14)}
   txt=`<span>E ≈ <b>${sciN(Em)}</b> N/C</span><span dir="rtl">${n?'اتجاه القوة على شحنة الاختبار الموجبة = اتجاه المجال':mode==='pl'?'خارج اللوحين المجال يكاد يكون صفرًا':'المجال هنا صفر'}</span>${mode==='pl'?'<span dir="rtl">بين اللوحين المجال <b>منتظم</b>: المقدار والاتجاه نفسهما في كل نقطة</span>':'<span dir="rtl">كل شحنة = <span dir="ltr">2 µC</span>، وكل بكسل = <span dir="ltr">1 mm</span></span>'}`}
  out.innerHTML=txt}
 draw()}};

/* المكثف */
SIMS.capacitor={t:'المكثف ذو اللوحين المتوازيين',m(el){let A=100,d=4,V=12,K=1;
 const c=ctl(el);slider(c,'مساحة اللوح A','cm²',20,200,10,A,v=>{A=v;draw()});slider(c,'المسافة بين اللوحين d','mm',1,10,.5,d,v=>{d=v;draw()});
 const c2=ctl(el);slider(c2,'فرق الجهد V','V',0,24,1,V,v=>{V=v;draw()});seg(c2,[[1,'هواء K=1'],[3.7,'ورق K=3.7'],[5,'زجاج K=5']],K,v=>{K=v;draw()});
 const x=canvas(el,640,230),out=readout(el);x.C=colors();
 note(el,'C = q / ΔV، والسعة تزداد بزيادة مساحة اللوحين وبتقريبهما وبوضع مادة عازلة بينهما، ولا تتغير بتغيير الجهد: إذا ضاعفت الجهد تتضاعف الشحنة فقط. المجال بين اللوحين E = ΔV / d.');
 function draw(){const C=x.C;x.clearRect(0,0,640,230);const Cap=K*8.85e-12*A*1e-4/(d*1e-3),q=Cap*V,E=V/(d*1e-3);
  const h=60+Math.sqrt(A)*9,gap=18+d*16,X1=320-gap/2,X2=320+gap/2,y0=115-h/2;
  if(K>1){x.fillStyle=C.pl;x.fillRect(X1,y0,gap,h)}
  x.fillStyle=RED;x.fillRect(X1-8,y0,8,h);x.fillStyle=C.blue;x.fillRect(X2,y0,8,h);
  const nq=q>0?Math.round(Math.max(1,Math.min(14,2+3*Math.log10(q/1e-12)))):0;for(let i=0;i<nq;i++){const y=y0+8+i*(h-16)/Math.max(1,nq-1||1);T(x,'+',X1-20,y,{c:RED,b:1,s:14});T(x,'−',X2+20,y,{c:C.blue,b:1,s:14})}
  x.strokeStyle=C.acc;x.lineWidth=1.3;if(V>0)for(let i=0;i<5;i++){const y=y0+h*(i+.5)/5;arrow(x,X1+3,y,X2-3,y,C.acc)}
  x.strokeStyle=C.mut;x.lineWidth=2;x.beginPath();x.moveTo(X1-8,115);x.lineTo(90,115);x.lineTo(90,215);x.lineTo(550,215);x.lineTo(550,115);x.lineTo(X2+8,115);x.stroke();
  x.fillStyle=C.card;x.fillRect(300,200,40,30);x.fillStyle=C.tx;x.fillRect(312,203,3,24);x.fillRect(324,209,3,12);T(x,V+' V',380,215,{c:C.tx,b:1})
  out.innerHTML=`<span>C = <b>${sciN(Cap)}</b> F</span><span>q = CV = <b>${sciN(q)}</b> C</span><span>E = V/d = <b>${sciN(E)}</b> V/m</span>`}
 draw()}};

/* قانون أوم والقدرة */
SIMS.ohm={t:'قانون أوم',m(el,o){let V=6,R=10,s=0;
 const c=ctl(el);slider(c,'الجهد V','V',0,12,.5,V,v=>{V=v});slider(c,'المقاومة R','Ω',1,30,1,R,v=>{R=v});
 const x=canvas(el,640,260),out=readout(el);x.C=colors();note(el,o.note||'التيار I = V / R. منحنى (I–V) لمقاومة ثابتة خط مستقيم يمر بنقطة الأصل وميله 1/R، وهذا هو قانون أوم. النقاط المتحركة إلكترونات تتحرك عكس اتجاه التيار الاصطلاحي، وسرعتها تزداد مع التيار.');
 const P=[[30,40],[290,40],[290,220],[30,220]],per=2*(260+180);
 const at=t=>{t=((t%per)+per)%per;const L=[260,180,260,180];for(let i=0;i<4;i++){if(t<=L[i]){const a=P[i],b=P[(i+1)%4];return [a[0]+(b[0]-a[0])*t/L[i],a[1]+(b[1]-a[1])*t/L[i]]}t-=L[i]}return P[0]};
 loop(dt=>{s-=dt*60*(V/R);draw()});
 function draw(){const C=x.C,I=V/R,Pw=V*I;x.clearRect(0,0,640,260);
  x.strokeStyle=C.mut;x.lineWidth=3;x.beginPath();x.moveTo(30,40);x.lineTo(290,40);x.lineTo(290,220);x.lineTo(30,220);x.closePath();x.stroke();
  x.fillStyle=C.card;x.fillRect(110,28,100,24);x.strokeStyle=o.power?`rgba(217,83,79,${Math.min(1,.3+Pw/40)})`:C.tx;x.lineWidth=3;x.beginPath();x.moveTo(110,40);for(let i=0;i<8;i++)x.lineTo(118+i*12,i%2?30:50);x.lineTo(210,40);x.stroke();T(x,'R = '+R+' Ω',160,66,{c:C.tx,b:1,s:12});
  x.fillStyle=C.card;x.fillRect(18,110,24,40);x.fillStyle=C.tx;x.fillRect(16,118,28,3);x.fillRect(22,132,16,3);T(x,'+',52,118,{c:RED,b:1});T(x,V+' V',70,140,{c:C.tx,b:1,s:12});
  arrow(x,250,40,280,40,C.acc,'I',12);
  for(let k=0;k<16;k++){const [X,Y]=at(s+k*per/16);dot(x,X,Y,C.blue,3.5)}
  const G=axes(x,{x:360,y:20,w:250,h:200},{x0:0,x1:12,y0:0,y1:3,gx:2,gy:.5});T(x,'V (V)',612,236,{a:'right',s:11});T(x,'I (A)',366,12,{a:'left',s:11});
  fplot(x,G,v=>v/R,0,12,C.p,2.5);dot(x,G.X(V),G.Y(Math.min(3,I)),C.acc,6);
  out.innerHTML=`<span>I = V/R = <b>${fx(I,2)}</b> A</span><span>P = VI = <b>${fx(Pw,2)}</b> W</span><span>الميل = 1/R = <b>${fx(1/R,3)}</b></span>`}
 draw()}};

/* دوائر التوالي والتوازي */
SIMS.circuit={t:'دوائر التوالي والتوازي',m(el,o){let par=!!o.par,V=12,R1=4,R2=6,br=false;
 const c=ctl(el);seg(c,[[false,'توالٍ'],[true,'توازٍ']],par,v=>{par=v;draw()});const tb=btn(c,'💥 أتلف المصباح 1',()=>{br=!br;tb.textContent=br?'🔧 أصلح المصباح 1':'💥 أتلف المصباح 1';draw()});
 const c2=ctl(el);slider(c2,'الجهد V','V',0,24,1,V,v=>{V=v;draw()});slider(c2,'R₁','Ω',1,20,1,R1,v=>{R1=v;draw()});slider(c2,'R₂','Ω',1,20,1,R2,v=>{R2=v;draw()});
 const x=canvas(el,640,250),out=readout(el);x.C=colors();note(el,o.note||'التوالي: تيار واحد يمر في كل المقاومات، والجهد يتوزع عليها، و R = R₁ + R₂. التوازي: الجهد نفسه على كل فرع، والتيار يتوزع، و 1/R = 1/R₁ + 1/R₂. أتلف المصباح 1 في كل دائرة وقارن.');
 function bulb(X,Y,P,broken,label){const C=x.C,a=broken?0:Math.min(1,P/18);if(a>0){const g=x.createRadialGradient(X,Y,4,X,Y,46);g.addColorStop(0,`rgba(255,210,60,${a})`);g.addColorStop(1,'rgba(255,210,60,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,46,0,7);x.fill()}
  x.fillStyle=broken?C.line:a>0?`rgba(255,220,90,${.35+a*.65})`:C.card;x.strokeStyle=C.tx;x.lineWidth=2;x.beginPath();x.arc(X,Y,17,0,7);x.fill();x.stroke();
  if(broken){x.strokeStyle=RED;x.beginPath();x.moveTo(X-9,Y-9);x.lineTo(X+9,Y+9);x.moveTo(X+9,Y-9);x.lineTo(X-9,Y+9);x.stroke()}
  T(x,label,X,Y+32,{c:C.tx,b:1,s:12})}
 function draw(){const C=x.C;x.clearRect(0,0,640,250);let I,I1,I2,V1,V2,Req;
  if(!par){Req=R1+R2;I=br?0:V/Req;I1=I2=I;V1=I*R1;V2=I*R2}else{I1=br?0:V/R1;I2=V/R2;I=I1+I2;V1=br?0:V;V2=V;Req=br?R2:R1*R2/(R1+R2)}
  x.strokeStyle=C.mut;x.lineWidth=3;x.beginPath();
  if(!par){x.moveTo(60,40);x.lineTo(580,40);x.lineTo(580,215);x.lineTo(60,215);x.closePath();x.stroke();bulb(230,40,I*I*R1,br,'R₁ = '+R1+' Ω');bulb(410,40,I*I*R2,false,'R₂ = '+R2+' Ω')}
  else{x.moveTo(60,40);x.lineTo(500,40);x.lineTo(500,215);x.lineTo(60,215);x.closePath();x.moveTo(280,40);x.lineTo(280,215);x.stroke();bulb(280,125,br?0:V*V/R1,br,'');T(x,'R₁ = '+R1+' Ω',330,128,{c:C.tx,b:1,s:12,a:'left'});bulb(500,125,V*V/R2,false,'');T(x,'R₂ = '+R2+' Ω',550,128,{c:C.tx,b:1,s:12,a:'left'})}
  x.fillStyle=C.card;x.fillRect(48,105,24,40);x.fillStyle=C.tx;x.fillRect(46,115,28,3);x.fillRect(52,129,16,3);T(x,V+' V',100,128,{c:C.tx,b:1,s:12});
  out.innerHTML=`<span>R<sub>eq</sub> = <b>${fx(Req,2)}</b> Ω</span><span>I = <b>${fx(I,2)}</b> A</span><span>I₁ = <b>${fx(I1,2)}</b> A</span><span>I₂ = <b>${fx(I2,2)}</b> A</span><span>V₁ = <b>${fx(V1,2)}</b> V</span><span>V₂ = <b>${fx(V2,2)}</b> V</span>${br?`<span class="w" dir="rtl">${par?'المصباح 2 ما زال يعمل: كل فرع دائرة مستقلة.':'انقطعت الدائرة كلها: لا يوجد مسار آخر للتيار.'}</span>`:''}`}
 draw()}};

/* القوة على سلك يحمل تيارًا في مجال مغناطيسي */
SIMS.wireforce={t:'القوة المغناطيسية على سلك',m(el){let I=5,L=.5,B=.4,cr=1,bin=1;
 const c=ctl(el);slider(c,'التيار I','A',0,10,.5,I,v=>{I=v;draw()});slider(c,'طول السلك L','m',.1,1,.1,L,v=>{L=v;draw()});slider(c,'المجال B','T',0,1,.1,B,v=>{B=v;draw()});
 const c2=ctl(el);seg(c2,[[1,'التيار يمينًا →'],[-1,'← التيار يسارًا']],cr,v=>{cr=v;draw()});seg(c2,[[1,'⊗ المجال داخل الصفحة'],[-1,'⊙ المجال خارج الصفحة']],bin,v=>{bin=v;draw()});
 const x=canvas(el,640,260),out=readout(el);x.C=colors();
 note(el,'F = ILB عندما يكون السلك عموديًا على المجال. قاعدة اليد اليمنى: الأصابع في اتجاه المجال B، والإبهام في اتجاه التيار I، فتكون القوة F خارجة من باطن الكف. اعكس التيار أو المجال وراقب انعكاس القوة.');
 function draw(){const C=x.C;x.clearRect(0,0,640,260);const F=I*L*B,up=cr*bin>0;
  for(let i=0;i<12;i++)for(let j=0;j<5;j++){const X=35+i*52,Y=25+j*52;if(bin>0){x.strokeStyle=C.mut;x.lineWidth=1.5;x.beginPath();x.moveTo(X-5,Y-5);x.lineTo(X+5,Y+5);x.moveTo(X+5,Y-5);x.lineTo(X-5,Y+5);x.stroke()}else dot(x,X,Y,C.mut,3)}
  const w=120+L*360,X1=320-w/2,X2=320+w/2,Y=130;x.strokeStyle=C.tx;x.lineWidth=6;x.beginPath();x.moveTo(X1,Y);x.lineTo(X2,Y);x.stroke();
  if(I>0)arrow(x,320-cr*40,Y+24,320+cr*40,Y+24,C.blue,'I',14);
  if(F>0){const Lp=Math.min(105,15+F*25);arrow(x,320,Y,320,Y+(up?-Lp:Lp),C.acc,'F',16)}
  T(x,bin>0?'B داخل الصفحة':'B خارج الصفحة',620,246,{a:'right',s:11,rtl:1});
  out.innerHTML=`<span>F = ILB = <b>${fx(F,2)}</b> N</span><span dir="rtl">اتجاه القوة: <b>${F?(up?'إلى أعلى':'إلى أسفل'):'لا قوة'}</b></span>`}
 draw()}};

/* الحث الكهرومغناطيسي: ساق تنزلق على سكتين */
SIMS.induction={t:'القوة الدافعة الحثية EMF = BLv',m(el){let B=.5,L=.4,v=3,R=2,px=300;
 const c=ctl(el);slider(c,'المجال B','T',.1,1,.1,B,a=>{B=a});slider(c,'طول الساق L','m',.1,1,.1,L,a=>{L=a});
 const c2=ctl(el);slider(c2,'السرعة v','m/s',-6,6,1,v,a=>{v=a});slider(c2,'المقاومة R','Ω',1,10,1,R,a=>{R=a});
 const x=canvas(el,640,250),out=readout(el);x.C=colors();
 note(el,'المجال داخل الصفحة (⊗). عندما تتحرك الساق يتغير التدفق المغناطيسي عبر الدائرة فتتولد قوة دافعة حثية EMF = BLv وتيار I = EMF / R. حسب قانون لنز: التيار الحثي يولد مجالًا يعاكس التغير في التدفق. أوقف الساق (v = 0) فينعدم التيار.');
 loop(dt=>{px+=v*30*dt;if(px>590)px=140;if(px<140)px=590;draw()});
 function draw(){const C=x.C,emf=B*L*v,I=emf/R;x.clearRect(0,0,640,250);
  for(let i=0;i<12;i++)for(let j=0;j<4;j++){const X=40+i*52,Y=45+j*52;x.strokeStyle=C.line;x.lineWidth=1.5;x.beginPath();x.moveTo(X-4,Y-4);x.lineTo(X+4,Y+4);x.moveTo(X+4,Y-4);x.lineTo(X-4,Y+4);x.stroke()}
  const top=125-L*90,bot=125+L*90;x.strokeStyle=C.mut;x.lineWidth=4;x.beginPath();x.moveTo(60,top);x.lineTo(620,top);x.moveTo(60,bot);x.lineTo(620,bot);x.stroke();
  x.strokeStyle=C.tx;x.lineWidth=2.5;x.beginPath();x.moveTo(60,top);x.lineTo(60,125-25);for(let i=0;i<6;i++)x.lineTo(i%2?50:70,105+i*8);x.lineTo(60,150);x.lineTo(60,bot);x.stroke();T(x,'R',38,125,{c:C.tx,b:1});
  x.fillStyle=C.pl;x.globalAlpha=.6;x.fillRect(62,top+2,px-64,bot-top-4);x.globalAlpha=1;
  x.strokeStyle=C.p;x.lineWidth=8;x.beginPath();x.moveTo(px,top-8);x.lineTo(px,bot+8);x.stroke();
  if(v)arrow(x,px,bot+22,px+Math.sign(v)*45,bot+22,C.blue,'v',14);
  if(I){const d=I>0?-1:1;arrow(x,px+18,125-d*25,px+18,125+d*25,C.acc,'I',14);arrow(x,300-d*30,top-12,300+d*30,top-12,C.acc);arrow(x,300+d*30,bot+12,300-d*30,bot+12,C.acc)}
  out.innerHTML=`<span>EMF = BLv = <b>${fx(emf,2)}</b> V</span><span>I = <b>${fx(Math.abs(I),2)}</b> A</span><span dir="rtl">${v>0?'المساحة تزداد ← التدفق يزداد ← التيار عكس عقارب الساعة':v<0?'المساحة تقل ← التدفق يقل ← التيار مع عقارب الساعة':'لا حركة ← لا تغير في التدفق ← لا تيار'}</span>`}
 draw()}};

/* المحول الكهربائي */
SIMS.transformer={t:'المحول الكهربائي',m(el){let Np=200,Ns=600,Vp=120,Ip=3,ph=0;
 const c=ctl(el);slider(c,'لفات الملف الابتدائي Nₚ','',50,1000,50,Np,v=>{Np=v});slider(c,'لفات الملف الثانوي Nₛ','',50,2000,50,Ns,v=>{Ns=v});
 const c2=ctl(el);slider(c2,'الجهد الابتدائي Vₚ','V',10,240,10,Vp,v=>{Vp=v});slider(c2,'التيار الابتدائي Iₚ','A',.5,10,.5,Ip,v=>{Ip=v});
 const x=canvas(el,640,250),out=readout(el);x.C=colors();
 note(el,'Vₛ / Vₚ = Nₛ / Nₚ. في المحول المثالي القدرة الداخلة = القدرة الخارجة (VₚIₚ = VₛIₛ)، فإذا رفع المحول الجهد خفض التيار. يعمل المحول على التيار المتناوب فقط لأنه يحتاج إلى مجال مغناطيسي متغير.');
 loop(dt=>{ph+=dt*4;draw()});
 function coil(X,N,col){const n=Math.max(1,Math.min(20,Math.ceil(N/100))),y0=55,h=140;x.strokeStyle=col;x.lineWidth=3;for(let i=0;i<n;i++){const y=y0+(i+.5)*h/n;x.beginPath();x.ellipse(X,y,26,5,0,0,7);x.stroke()}}
 function wave(X0,amp,col){x.strokeStyle=col;x.lineWidth=2.5;x.beginPath();for(let i=0;i<=120;i++){const X=X0+i,Y=125-amp*Math.sin(i/120*Math.PI*4-ph);i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}
 function draw(){const C=x.C,Vs=Vp*Ns/Np,Is=Ip*Np/Ns,mx=Math.max(Vp,Vs);x.clearRect(0,0,640,250);
  x.strokeStyle=C.mut;x.lineWidth=26;x.strokeRect(215,45,210,160);coil(228,Np,C.blue);coil(412,Ns,RED);
  wave(20,70*Vp/mx,C.blue);wave(500,70*Vs/mx,RED);T(x,'Vₚ = '+Vp+' V',80,230,{c:C.blue,b:1});T(x,'Vₛ = '+fx(Vs,1)+' V',560,230,{c:RED,b:1});
  T(x,'Nₚ = '+Np,228,25,{c:C.blue,b:1,s:12});T(x,'Nₛ = '+Ns,412,25,{c:RED,b:1,s:12});
  out.innerHTML=`<span>Vₛ = <b>${fx(Vs,1)}</b> V</span><span>Iₛ = <b>${fx(Is,2)}</b> A</span><span>P = <b>${fx(Vp*Ip,1)}</b> W (في الملفين)</span><span dir="rtl">محول <b>${Ns>Np?'رافع للجهد':Ns<Np?'خافض للجهد':'لا يغيّر الجهد'}</b></span>`}
 draw()}};

/* ================= الكيمياء 4 ================= */

/* مقياس pH */
SIMS.ph={t:'مقياس الرقم الهيدروجيني pH',m(el){let pH=3;
 const c=ctl(el);slider(c,'الرقم الهيدروجيني pH','',0,14,.1,pH,v=>{pH=v;draw()});
 const x=canvas(el,640,170),out=readout(el);x.C=colors();
 note(el,'pH = −log[H₃O⁺] و pOH = −log[OH⁻] و pH + pOH = 14 عند 25°C. نقص pH بمقدار 1 يعني أن تركيز [H₃O⁺] زاد 10 أضعاف.');
 const ST=[[0,'#c0392b'],[2,'#e8572a'],[4,'#f39c12'],[6,'#f1c40f'],[7,'#5cb85c'],[8,'#1e9e6a'],[10,'#2e86c1'],[12,'#5b3c99'],[14,'#40004b']];
 const EX=[[1,'حمض المعدة'],[2.2,'الليمون'],[3,'الخل'],[5,'القهوة'],[7,'ماء نقي'],[8.3,'صودا الخبز'],[11,'الأمونيا'],[12.6,'المبيّض']];
 function draw(){const C=x.C;x.clearRect(0,0,640,170);const X=v=>30+v/14*580;
  const g=x.createLinearGradient(30,0,610,0);ST.forEach(([v,c])=>g.addColorStop(v/14,c));x.fillStyle=g;x.fillRect(30,40,580,34);
  for(let v=0;v<=14;v++)T(x,String(v),X(v),86,{s:11,c:C.tx});T(x,'حمضي',X(3),22,{c:RED,b:1,rtl:1});T(x,'متعادل',X(7),22,{c:'#2e8b57',b:1,rtl:1});T(x,'قاعدي',X(11),22,{c:C.blue,b:1,rtl:1});
  EX.forEach(([v,t],i)=>{x.strokeStyle=C.mut;x.lineWidth=1;x.beginPath();x.moveTo(X(v),94);x.lineTo(X(v),i%2?132:110);x.stroke();T(x,t,X(v),i%2?142:120,{s:11,rtl:1})});
  x.fillStyle=C.tx;x.beginPath();x.moveTo(X(pH),38);x.lineTo(X(pH)-8,26);x.lineTo(X(pH)+8,26);x.closePath();x.fill();x.strokeStyle=C.tx;x.lineWidth=3;x.strokeRect(X(pH)-2,40,4,34);
  const H=10**-pH,OH=10**-(14-pH);
  out.innerHTML=`<span>[H₃O⁺] = <b>${sciN(H)}</b> M</span><span>[OH⁻] = <b>${sciN(OH)}</b> M</span><span>pOH = <b>${fx(14-pH,1)}</b></span><span dir="rtl">المحلول <b>${pH<6.95?'حمضي':pH>7.05?'قاعدي':'متعادل'}</b></span>`}
 draw()}};

/* المعايرة */
SIMS.titration={t:'منحنى المعايرة',m(el){let weak=false,Vb=0,ind='ph';
 const c=ctl(el);seg(c,[[false,'HCl (حمض قوي)'],[true,'CH₃COOH (حمض ضعيف)']],weak,v=>{weak=v;draw()});
 seg(c,[['ph','فينولفثالين'],['mo','الميثيل البرتقالي'],['bb','أزرق بروموثيمول']],ind,v=>{ind=v;draw()});
 const c2=ctl(el);slider(c2,'حجم NaOH المضاف (0.1 M)','mL',0,50,.5,Vb,v=>{Vb=v;draw()});
 const x=canvas(el,640,300),out=readout(el);x.C=colors();
 note(el,'في الدورق 25 mL من حمض تركيزه 0.1 M. عند نقطة التكافؤ تتساوى مولات H⁺ و OH⁻. معايرة الحمض القوي بقاعدة قوية: التكافؤ عند pH = 7. الحمض الضعيف: التكافؤ عند pH أكبر من 7 لأن قاعدته المرافقة تتميأ، لذلك نختار كاشفًا يتغير لونه قرب هذه القيمة (الفينولفثالين).');
 const Ka=1.8e-5,pHof=v=>{const Vt=25+v,na=2.5,nb=.1*v;
  if(!weak){if(nb<na-1e-9)return -Math.log10((na-nb)/Vt);if(Math.abs(nb-na)<1e-9)return 7;return 14+Math.log10((nb-na)/Vt)}
  if(nb===0)return -Math.log10(Math.sqrt(Ka*.1));if(nb<na-1e-9)return -Math.log10(Ka)+Math.log10(nb/(na-nb));
  if(Math.abs(nb-na)<1e-9)return 14+Math.log10(Math.sqrt(1e-14/Ka*na/Vt));return 14+Math.log10((nb-na)/Vt)};
 const mix=(a,b,t)=>{const p=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),A=p(a),B=p(b);return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`};
 const col=p=>{const cl=(a,b,lo,hi)=>mix(a,b,Math.max(0,Math.min(1,(p-lo)/(hi-lo))));return ind==='ph'?cl('#f4f6f8','#e0418f',8.2,10):ind==='mo'?cl('#d7261e','#f2c200',3.1,4.4):(p<6?'#e3c800':p>7.6?'#2b6fd6':cl('#e3c800','#2b6fd6',6,7.6))};
 function draw(){const C=x.C;x.clearRect(0,0,640,300);const G=axes(x,{x:50,y:15,w:380,h:250},{x0:0,x1:50,y0:0,y1:14,gx:5,gy:2});
  T(x,'V (mL)',430,284,{a:'right',s:11});T(x,'pH',56,8,{a:'left',s:11});
  x.strokeStyle=C.mut;x.setLineDash([5,5]);x.lineWidth=1.2;x.beginPath();x.moveTo(G.X(25),15);x.lineTo(G.X(25),265);x.stroke();x.setLineDash([]);T(x,'التكافؤ',G.X(25)+4,26,{a:'left',s:11,rtl:0});
  fplot(x,G,pHof,0,50,C.line,2.5);fplot(x,G,pHof,0,Vb,C.p,3);const p=pHof(Vb);dot(x,G.X(Vb),G.Y(p),C.acc,6);
  x.fillStyle=col(p);x.strokeStyle=C.tx;x.lineWidth=2;x.beginPath();x.moveTo(510,120);x.lineTo(510,170);x.lineTo(465,250);x.lineTo(615,250);x.lineTo(570,170);x.lineTo(570,120);x.stroke();
  x.beginPath();x.moveTo(497,192);x.lineTo(583,192);x.lineTo(613,247);x.lineTo(467,247);x.closePath();x.fill();
  x.fillStyle=C.line;x.fillRect(534,15,12,85);x.fillStyle=C.blue;x.globalAlpha=.6;x.fillRect(536,17+Vb/50*80,8,80-Vb/50*80);x.globalAlpha=1;
  const reg=Vb<25-1e-9?'قبل نقطة التكافؤ (الحمض زائد)':Math.abs(Vb-25)<1e-9?'عند نقطة التكافؤ':'بعد نقطة التكافؤ (القاعدة زائدة)';
  out.innerHTML=`<span>V = <b>${Vb}</b> mL</span><span>pH = <b>${fx(p,2)}</b></span><span dir="rtl">${reg}</span>`}
 draw()}};

/* بناء الهيدروكربونات وتسميتها */
SIMS.alkane={t:'ابنِ هيدروكربونًا وسمِّه',m(el,o){let kind=o.kind||'ane',n=4,pos=1;
 const STEM=['ميث','إيث','بروب','بيوت','بنت','هكس','هبت','أوكت','نون','ديك'];
 const c=ctl(el);seg(c,[['ane','ألكان (أحادية)'],['ene','ألكين (ثنائية)'],['yne','ألكاين (ثلاثية)']],kind,v=>{kind=v;if(n<2&&v!=='ane')n=2;fix();draw()});
 const c2=ctl(el),ns=slider(c2,'عدد ذرات الكربون','',1,10,1,n,v=>{n=v;fix();draw()});const pw=mk(el,'div','simctl');
 const x=canvas(el,640,170),out=readout(el);x.C=colors();
 note(el,'الألكانات CₙH₂ₙ₊₂ والألكينات CₙH₂ₙ والألكاينات CₙH₂ₙ₋₂. نرقّم السلسلة من الطرف الأقرب إلى الرابطة المتعددة ونكتب رقم موقعها قبل الاسم. كل ذرة كربون تكوّن 4 روابط دائمًا.');
 function fix(){if(kind!=='ane'&&n<2){n=2}pos=Math.min(pos,Math.max(1,Math.floor(n/2)));pw.innerHTML='';
  if(kind!=='ane'&&n>=4){mk(pw,'span','',`موقع الرابطة ${kind==='ene'?'الثنائية':'الثلاثية'}:`);seg(pw,Array.from({length:Math.floor(n/2)},(_,i)=>[i+1,String(i+1)]),pos,v=>{pos=v;draw()})}}
 function draw(){const C=x.C;x.clearRect(0,0,640,170);const N=kind!=='ane'&&n<2?2:n,bond=i=>kind!=='ane'&&i===pos-1?(kind==='ene'?2:3):1;
  const sp=Math.min(60,560/Math.max(1,N-1)),X0=320-sp*(N-1)/2,Y=80,H=[];
  for(let i=0;i<N;i++){const bl=i>0?bond(i-1):0,br=i<N-1?bond(i):0;H.push(4-bl-br)}
  for(let i=0;i<N-1;i++){const b=bond(i),a=X0+i*sp+15,z=X0+(i+1)*sp-15;x.strokeStyle=C.tx;x.lineWidth=2.5;[[0],[-4,4],[-6,0,6]][b-1].forEach(d=>{x.beginPath();x.moveTo(a,Y+d);x.lineTo(z,Y+d);x.stroke()})}
  for(let i=0;i<N;i++){const X=X0+i*sp;x.fillStyle=C.p;x.beginPath();x.arc(X,Y,14,0,7);x.fill();T(x,'C',X,Y+1,{c:'#fff',b:1,s:14});T(x,'H'+sub(H[i]),X,Y+32,{c:C.tx,s:13});if(kind!=='ane'&&N>=4)T(x,String(i+1),X,Y-26,{s:11})}
  const h=kind==='ane'?2*N+2:kind==='ene'?2*N:2*N-2,num=kind!=='ane'&&N>=4?pos+'-':'',name=num+STEM[N-1]+(kind==='ane'?'ان':kind==='ene'?'ين':'اين');
  const cond=H.map((k,i)=>'C'+(k?'H'+(k>1?sub(k):''):'')+(i<N-1?['−','=','≡'][bond(i)-1]:'')).join('');
  out.innerHTML=`<span dir="rtl">الاسم: <b>${name}</b></span><span>C${sub(N)}H${sub(h)}</span><span>${cond}</span>`}
 fix();draw()}};

/* ================= الأحياء 4 ================= */

/* مربع بانيت */
SIMS.punnett={t:'مربع بانيت',m(el,o){let mode=o.mode||'com';
 const M={
  com:{t:'سيادة تامة (طول البازلاء)',p1:[['TT','TT'],['Tt','Tt'],['tt','tt']],p2:[['TT','TT'],['Tt','Tt'],['tt','tt']],d:a=>a,
   ch:(a,b)=>{const g=a===a.toLowerCase()&&b!==b.toLowerCase()?b+a:a+b;return [g,/T/.test(g)?'طويل':'قصير']},n:'T (الطول) سائد على t (القصر): يكفي أليل سائد واحد لظهور الصفة السائدة.'},
  inc:{t:'سيادة غير تامة (أزهار شب الليل)',p1:[['RR','RR'],['RW','RW'],['WW','WW']],p2:[['RR','RR'],['RW','RW'],['WW','WW']],d:a=>a,
   ch:(a,b)=>{const g=a==='W'&&b==='R'?'RW':a+b;return [g,g==='RR'?'أحمر':g==='WW'?'أبيض':'وردي']},n:'لا يسود أحد الأليلين على الآخر، فيظهر الفرد المتغاير بصفة وسطية (وردي).'},
  blood:{t:'فصائل الدم (أليلات متعددة)',p1:[['AA','IᴬIᴬ'],['AO','Iᴬi'],['BB','IᴮIᴮ'],['BO','Iᴮi'],['AB','IᴬIᴮ'],['OO','ii']],d:a=>({A:'Iᴬ',B:'Iᴮ',O:'i'})[a],
   ch:(a,b)=>{const s=[a,b].sort().join(''),D={A:'Iᴬ',B:'Iᴮ',O:'i'};const g=s.split('').map(k=>D[k]).join('');return [g,s.includes('A')&&s.includes('B')?'AB':s.includes('A')?'A':s.includes('B')?'B':'O']},n:'Iᴬ و Iᴮ متساويان في السيادة (فصيلة AB)، وكلاهما سائد على i.'},
  sex:{t:'مرتبطة بالجنس (عمى الألوان)',p1:[['NN','XᴺXᴺ'],['Nn','XᴺXⁿ'],['nn','XⁿXⁿ']],p2:[['NY','XᴺY'],['nY','XⁿY']],d:a=>a==='Y'?'Y':a==='N'?'Xᴺ':'Xⁿ',
   ch:(a,b)=>{if(b==='Y')return ['X'+(a==='N'?'ᴺ':'ⁿ')+'Y',a==='N'?'ذكر سليم':'ذكر مصاب'];const s=[a,b].sort().join('');return [s==='NN'?'XᴺXᴺ':s==='Nn'?'XᴺXⁿ':'XⁿXⁿ',s==='NN'?'أنثى سليمة':s==='Nn'?'أنثى حاملة':'أنثى مصابة']},n:'الجين على الكروموسوم X: الذكر (XY) يكفي أليل متنحٍّ واحد لإصابته، والأنثى تحتاج إلى أليلين، ومن لديها أليل واحد حاملة للصفة.'}};
 M.blood.p2=M.blood.p1;let g1,g2;
 const c=ctl(el);seg(c,Object.entries(M).map(([k,v])=>[k,v.t]),mode,v=>{mode=v;setup()});
 const pp=mk(el,'div',''),grid=mk(el,'div','pun'),out=readout(el),nt=mk(el,'p','simnote','');
 function setup(){const m=M[mode];g1=m.p1[Math.min(1,m.p1.length-1)][0];g2=(m.p2||m.p1)[mode==='sex'?0:1][0];pp.innerHTML='';
  const a=mk(pp,'div','simctl');mk(a,'span','',mode==='sex'?'<b>الأم:</b>':'<b>الأب الأول:</b>');seg(a,m.p1.map(([v,t])=>[v,t]),g1,v=>{g1=v;draw()});
  const b=mk(pp,'div','simctl');mk(b,'span','',mode==='sex'?'<b>الأب:</b>':'<b>الأب الثاني:</b>');seg(b,(m.p2||m.p1).map(([v,t])=>[v,t]),g2,v=>{g2=v;draw()});
  nt.textContent=m.n;draw()}
 function draw(){const m=M[mode],A=g1.split(''),B=mode==='sex'?[g2[0],'Y']:g2.split(''),cnt={},gc={};
  let h=`<table class="ptab"><tr><th></th>${B.map(b=>`<th>${m.d(b)}</th>`).join('')}</tr>`;
  for(const a of A){h+=`<tr><th>${m.d(a)}</th>`;for(const b of B){const [g,p]=m.ch(a,b);cnt[p]=(cnt[p]||0)+1;gc[g]=(gc[g]||0)+1;h+=`<td><b dir="ltr">${g}</b><small>${p}</small></td>`}h+='</tr>'}
  grid.innerHTML=h+'</table>';const f=o=>Object.entries(o).map(([k,v])=>`${k}: ${v}/4 (${v*25}%)`).join(' ، ');
  out.innerHTML=`<span dir="rtl">الطرز الجينية: <b dir="ltr">${f(gc)}</b></span><span dir="rtl">الطرز الشكلية: <b>${f(cnt)}</b></span>`}
 setup()}};

/* من DNA إلى بروتين */
SIMS.dna={t:'من DNA إلى بروتين',m(el){
 const CODE='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG',AA={F:'Phe',L:'Leu',S:'Ser',Y:'Tyr',C:'Cys',W:'Trp',P:'Pro',H:'His',Q:'Gln',R:'Arg',I:'Ile',M:'Met',T:'Thr',N:'Asn',K:'Lys',V:'Val',A:'Ala',D:'Asp',E:'Glu',G:'Gly','*':'توقف'};
 const idx={U:0,C:1,A:2,G:3},tr=c=>CODE[idx[c[0]]*16+idx[c[1]]*4+idx[c[2]]],comp={A:'T',T:'A',G:'C',C:'G'},rna={A:'U',T:'A',G:'C',C:'G'};
 let tpl='TACGGATTCCGAACT',prev=null,msg='';
 const b=ctl(el),inp=mk(b,'input','');inp.dir='ltr';inp.value=tpl;inp.maxLength=30;inp.style.cssText='flex:1;min-width:200px;font:600 1rem monospace;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--tx);letter-spacing:2px';
 inp.oninput=()=>{tpl=inp.value.toUpperCase().replace(/[^ATGC]/g,'');prev=null;msg='';draw()};
 btn(b,'🎲 جين عشوائي',()=>{const r=()=>'ATGC'[Math.random()*4|0];let s='TAC';for(let i=0;i<3;i++){let cd;do{cd=r()+r()+r()}while(tr(cd.split('').map(k=>rna[k]).join(''))==='*');s+=cd}s+=['ATT','ATC','ACT'][Math.random()*3|0];tpl=s;inp.value=s;prev=null;msg='';draw()},'pri');
 btn(b,'⚡ طفرة نقطية',()=>{if(tpl.length<9)return;const old=aas(tpl),i=3+(Math.random()*(tpl.length-6)|0),nb='ATGC'.replace(tpl[i],'')[Math.random()*3|0];tpl=tpl.slice(0,i)+nb+tpl.slice(i+1);inp.value=tpl;prev={old,i};
  const nw=aas(tpl),k=Math.floor(i/3);msg=old[k]===nw[k]?'طفرة <b>صامتة</b>: تغيّر الكودون لكن الحمض الأميني نفسه.':nw[k]==='*'?'طفرة <b>مُنهية</b>: ظهر كودون توقف مبكر فيقصر البروتين.':'طفرة <b>خاطئة التعبير</b>: تغيّر حمض أميني واحد.';draw()});
 const box=mk(el,'div','dnab'),out=readout(el);
 note(el,'النسخ (في النواة): يُبنى mRNA مكملًا لشريط DNA القالب، ويحل اليوراسيل U محل الثايمين T. الترجمة (في الرايبوسوم): كل 3 قواعد في mRNA كودون يحدد حمضًا أمينيًا، ويحمل tRNA الكودون المضاد. AUG كودون البدء (Met)، و UAA و UAG و UGA كودونات توقف.');
 const aas=t=>{const r=[];for(let i=0;i+3<=t.length;i+=3)r.push(tr(t.slice(i,i+3).split('').map(k=>rna[k]).join('')));return r};
 function draw(){const n=Math.floor(tpl.length/3),cod=[];for(let i=0;i<n;i++)cod.push(tpl.slice(i*3,i*3+3));
  const mark=(s,ci)=>s.split('').map((ch,j)=>prev&&ci*3+j===prev.i?`<u>${ch}</u>`:ch).join('');let stop=false;
  const rows=[['DNA القالب',c=>c],['DNA المكمل',c=>c.split('').map(k=>comp[k]).join('')],['mRNA',c=>c.split('').map(k=>rna[k]).join('')],['الكودون المضاد (tRNA)',c=>c.replace(/T/g,'U')]];
  let h='<table class="dtab">'+rows.map(([t,f])=>`<tr><th>${t}</th>${cod.map((c,ci)=>`<td>${mark(f(c),ci)}</td>`).join('')}</tr>`).join('');
  h+=`<tr><th>الحمض الأميني</th>${cod.map(c=>{const a=tr(c.split('').map(k=>rna[k]).join(''));const td=`<td class="${stop?'off':a==='*'?'stp':a==='M'?'st':''}">${AA[a]}</td>`;if(a==='*')stop=true;return td}).join('')}</tr></table>`;
  box.innerHTML=h;out.innerHTML=msg?`<span dir="rtl">${msg}</span>`:`<span dir="rtl">${n} كودونات</span>`}
 draw()}};

/* ================= الرياضيات 5 ================= */

/* دائرة الوحدة */
SIMS.unitcircle={t:'دائرة الوحدة',m(el){let th=135;
 const c=ctl(el);slider(c,'الزاوية θ','°',0,360,5,th,v=>{th=v;draw()});
 const x=canvas(el,640,320),out=readout(el);x.C=colors();
 note(el,'على دائرة الوحدة: الإحداثي x للنقطة = cos θ والإحداثي y = sin θ، و tan θ = sin θ / cos θ. لاحظ الإشارات في كل ربع، والزاوية المرجعية (الزاوية الحادة مع محور x). ولأن x² + y² = 1 فإن sin²θ + cos²θ = 1.');
 function draw(){const C=x.C,cx=200,cy=160,R=125,a=th*Math.PI/180,co=Math.cos(a),si=Math.sin(a);x.clearRect(0,0,640,320);
  x.strokeStyle=C.line;x.lineWidth=1.5;x.beginPath();x.moveTo(cx-150,cy);x.lineTo(cx+150,cy);x.moveTo(cx,cy-150);x.lineTo(cx,cy+150);x.stroke();
  x.strokeStyle=C.mut;x.lineWidth=2;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();
  x.strokeStyle=C.acc;x.lineWidth=2.5;x.beginPath();x.arc(cx,cy,28,0,-a,true);x.stroke();
  const PX=cx+R*co,PY=cy-R*si;x.strokeStyle=C.tx;x.lineWidth=2.5;x.beginPath();x.moveTo(cx,cy);x.lineTo(PX,PY);x.stroke();
  x.strokeStyle=C.blue;x.lineWidth=4;x.beginPath();x.moveTo(cx,cy);x.lineTo(PX,cy);x.stroke();x.strokeStyle=RED;x.beginPath();x.moveTo(PX,cy);x.lineTo(PX,PY);x.stroke();
  dot(x,PX,PY,C.p,7);T(x,`(${fx(co,2)}, ${fx(si,2)})`,PX+(co>=0?14:-14),PY+(si>=0?-14:16),{a:co>=0?'left':'right',c:C.tx,b:1,s:12});
  T(x,'cos θ',(cx+PX)/2,cy+(si>=0?14:-12),{c:C.blue,b:1,s:12});T(x,'sin θ',PX+(co>=0?-26:26),(cy+PY)/2,{c:RED,b:1,s:12});
  const q=th%90===0?'على محور':th<90?'الأول':th<180?'الثاني':th<270?'الثالث':'الرابع',ref=th<=90?th:th<=180?180-th:th<=270?th-180:360-th,tn=Math.abs(co)<1e-9?'غير معرّف':fx(si/co,3);
  const rows=[['الربع',q],['الزاوية المرجعية',ref+'°'],['sin θ',fx(si,3)],['cos θ',fx(co,3)],['tan θ',tn]];
  rows.forEach(([k,v],i)=>{T(x,k,620,60+i*42,{a:'right',rtl:1,s:13});T(x,v,430,60+i*42,{a:'left',c:C.p,b:1,s:15,rtl:1})});
  out.innerHTML=`<span>θ = <b>${th}°</b> = <b>${fx(th/180,3)}π</b> rad</span><span>sin²θ + cos²θ = <b>1</b></span>`}
 draw()}};

/* حل المعادلات المثلثية */
SIMS.trigsolve={t:'حل المعادلات المثلثية',m(el){let fn='sin',k=.5;
 const c=ctl(el);seg(c,[['sin','sin θ = k'],['cos','cos θ = k']],fn,v=>{fn=v;draw()});slider(c,'القيمة k','',-1,1,.05,k,v=>{k=v;draw()});
 const x=canvas(el,640,320),out=readout(el);x.C=colors();
 note(el,'لحل sin θ = k نرسم المستقيم الأفقي y = k فيقطع دائرة الوحدة في نقطتين (غالبًا)، كل منهما حل. ولحل cos θ = k نرسم المستقيم الرأسي x = k. الحل العام: نضيف 360°n.');
 function draw(){const C=x.C,cx=200,cy=160,R=125;x.clearRect(0,0,640,320);
  x.strokeStyle=C.line;x.lineWidth=1.5;x.beginPath();x.moveTo(cx-150,cy);x.lineTo(cx+150,cy);x.moveTo(cx,cy-150);x.lineTo(cx,cy+150);x.stroke();
  x.strokeStyle=C.mut;x.lineWidth=2;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();
  let s=[];if(fn==='sin'){const a=Math.asin(k)*180/Math.PI;s=[(a+360)%360,(180-a+360)%360]}else{const a=Math.acos(k)*180/Math.PI;s=[a,(360-a)%360]}
  s=[...new Set(s.map(v=>Math.round(v*10)/10))].sort((p,q)=>p-q);
  x.strokeStyle=C.acc;x.lineWidth=2.5;x.setLineDash([6,5]);x.beginPath();if(fn==='sin'){x.moveTo(cx-150,cy-k*R);x.lineTo(cx+150,cy-k*R)}else{x.moveTo(cx+k*R,cy-150);x.lineTo(cx+k*R,cy+150)}x.stroke();x.setLineDash([]);
  T(x,fn==='sin'?'y = '+k:'x = '+k,fn==='sin'?cx+150:cx+k*R,fn==='sin'?cy-k*R-10:cy-155+8,{c:C.acc,b:1,s:12,a:fn==='sin'?'right':'center'});
  s.forEach(v=>{const a=v*Math.PI/180,PX=cx+R*Math.cos(a),PY=cy-R*Math.sin(a);x.strokeStyle=C.p;x.lineWidth=2;x.beginPath();x.moveTo(cx,cy);x.lineTo(PX,PY);x.stroke();dot(x,PX,PY,C.p,7);T(x,v+'°',PX+(Math.cos(a)>=0?12:-12),PY+(Math.sin(a)>=0?-12:14),{a:Math.cos(a)>=0?'left':'right',c:C.p,b:1})});
  T(x,'الحلول في [0°, 360°):',620,80,{a:'right',rtl:1,s:14});s.forEach((v,i)=>T(x,'θ = '+v+'°',560,120+i*36,{c:C.p,b:1,s:18}));
  out.innerHTML=`<span>${fn} θ = ${k}</span><span>${s.map(v=>`θ = ${v}° + 360°n`).join(' ، ')}</span>`}
 draw()}};

/* التحويلات الهندسية للدوال الأم */
SIMS.transform={t:'الدوال الأم والتحويلات',m(el){let f='sq',a=1,h=2,k=1;
 const F={sq:['x²',t=>t*t],ab:['|x|',Math.abs],rt:['√x',t=>t>=0?Math.sqrt(t):NaN],cu:['x³',t=>t*t*t],in:['1/x',t=>t?1/t:NaN]};
 const c=ctl(el);seg(c,Object.entries(F).map(([k,v])=>[k,'f(x) = '+v[0]]),f,v=>{f=v;draw()});
 const c2=ctl(el);slider(c2,'a (تمدد/انعكاس)','',-3,3,.5,a,v=>{a=v;draw()});slider(c2,'h (أفقي)','',-5,5,1,h,v=>{h=v;draw()});slider(c2,'k (رأسي)','',-5,5,1,k,v=>{k=v;draw()});
 const x=canvas(el,640,360),out=readout(el);x.C=colors();
 note(el,'g(x) = a·f(x − h) + k. الخط المتقطع هو الدالة الأم. h موجبة ← انسحاب يمينًا، k موجبة ← انسحاب لأعلى، a سالبة ← انعكاس حول محور x، |a| > 1 ← توسع رأسي، 0 < |a| < 1 ← تضييق رأسي.');
 function draw(){const C=x.C;x.clearRect(0,0,640,360);const P=axes(x,{x:10,y:10,w:620,h:340},{x0:-9,x1:9,y0:-7,y1:7,gx:1,gy:1,lx:2,ly:2}),[nm,fn]=F[f];
  fplot(x,P,fn,-9,9,C.mut,2,[6,5]);fplot(x,P,t=>a*fn(t-h)+k,-9,9,C.p,3);
  const sg=(v,s)=>v===0?'':(v>0?` ${s==='h'?'−':'+'} ${Math.abs(v)}`:` ${s==='h'?'+':'−'} ${Math.abs(v)}`),inner='x'+sg(h,'h'),fx_=nm.replace('x',h?'('+inner+')':'x');
  const eq='g(x) = '+(a===1?'':a===-1?'−':a+'·')+fx_+sg(k,'k');const d=[];
  if(a<0)d.push('انعكاس حول محور x');if(Math.abs(a)>1)d.push('توسع رأسي بمعامل '+Math.abs(a));if(Math.abs(a)<1&&a!==0)d.push('تضييق رأسي بمعامل '+Math.abs(a));
  if(h)d.push(`انسحاب ${Math.abs(h)} ${h>0?'يمينًا':'يسارًا'}`);if(k)d.push(`انسحاب ${Math.abs(k)} ${k>0?'لأعلى':'لأسفل'}`);
  out.innerHTML=`<span><b>${eq}</b></span><span dir="rtl">${d.length?d.join(' ، '):'لا تحويل'}</span>`}
 draw()}};

/* النهايات والاتصال */
SIMS.limit={t:'النهايات والاتصال',m(el){let f='hole',hi=0;const HS=[1,.5,.1,.05,.01,.001];
 const F={hole:{t:'(x² − 4)/(x − 2)',c:2,fn:t=>Math.abs(t-2)<1e-12?NaN:(t*t-4)/(t-2),w:[-1,5,-1,7],L:'4',R:'4',res:'النهاية موجودة وتساوي 4، لكن f(2) غير معرفة ← عدم اتصال قابل للإزالة',hole:[2,4]},
  jump:{t:'x + 1 (x < 1) ، x + 3 (x ≥ 1)',c:1,fn:t=>t<1?t+1:t+3,w:[-2,4,-1,8],L:'2',R:'4',res:'النهاية من اليسار ≠ النهاية من اليمين ← النهاية غير موجودة (عدم اتصال قفزي)',hole:[1,2],fill:[1,4]},
  asy:{t:'1/(x − 1)',c:1,fn:t=>Math.abs(t-1)<1e-12?NaN:1/(t-1),w:[-2,4,-6,6],L:'−∞',R:'+∞',res:'الدالة تتزايد بلا حدود ← النهاية غير موجودة (عدم اتصال لانهائي، خط تقارب رأسي x = 1)'},
  con:{t:'x² − 1',c:2,fn:t=>t*t-1,w:[-1,4,-2,8],L:'3',R:'3',res:'النهاية = f(2) = 3 ← الدالة متصلة عند x = 2'}};
 const c=ctl(el);seg(c,[['hole','فجوة'],['jump','قفزة'],['asy','لانهائي'],['con','متصلة']],f,v=>{f=v;draw()});
 const c2=ctl(el);slider(c2,'اقترب من c: الخطوة رقم','',0,5,1,hi,v=>{hi=v;draw()});
 const x=canvas(el,640,320),out=readout(el);x.C=colors();
 note(el,'نقرّب x من c من اليسار (c − h) ومن اليمين (c + h) ونراقب قيم f(x). النهاية موجودة فقط إذا اقتربت القيمتان من العدد نفسه. والدالة متصلة عند c إذا كانت f(c) معرفة وتساوي النهاية.');
 function draw(){const C=x.C,o=F[f],h=HS[hi],[x0,x1,y0,y1]=o.w;x.clearRect(0,0,640,320);const P=axes(x,{x:10,y:10,w:400,h:300},{x0,x1,y0,y1,gx:1,gy:1});
  fplot(x,P,o.fn,x0,x1,C.p,3);if(o.hole)dot(x,P.X(o.hole[0]),P.Y(o.hole[1]),C.p,5,true);if(o.fill)dot(x,P.X(o.fill[0]),P.Y(o.fill[1]),C.p,5);
  x.strokeStyle=C.mut;x.setLineDash([4,4]);x.beginPath();x.moveTo(P.X(o.c),10);x.lineTo(P.X(o.c),310);x.stroke();x.setLineDash([]);
  const l=o.fn(o.c-h),r=o.fn(o.c+h);if(isFinite(l)&&l>y0&&l<y1)dot(x,P.X(o.c-h),P.Y(l),C.blue,6);if(isFinite(r)&&r>y0&&r<y1)dot(x,P.X(o.c+h),P.Y(r),RED,6);
  T(x,'f(x) = '+o.t,630,30,{a:'right',c:C.tx,b:1,s:12});
  T(x,'x',600,70,{c:C.mut,s:12});T(x,'f(x)',520,70,{c:C.mut,s:12});
  [[o.c-h,l,C.blue],[o.c+h,r,RED]].forEach(([xv,yv,cl],i)=>{T(x,String(+xv.toFixed(3)),600,100+i*30,{c:cl,b:1,s:13});T(x,isFinite(yv)?String(+yv.toFixed(3)):'—',520,100+i*30,{c:cl,b:1,s:13})});
  T(x,'من اليسار ← '+o.L,620,180,{a:'right',rtl:1,c:C.blue,b:1});T(x,'من اليمين ← '+o.R,620,210,{a:'right',rtl:1,c:RED,b:1});
  out.innerHTML=`<span>h = <b>${h}</b></span><span dir="rtl">${o.res}</span>`}
 draw()}};

/* المماس والمشتقة */
SIMS.tangent={t:'من القاطع إلى المماس',m(el){let f='sq',x0=1,h=1.5;
 const F={sq:{t:'x²',fn:t=>t*t,d:t=>2*t,ds:"f'(x) = 2x",w:[-3,3,-2,9]},cu:{t:'x³ − 3x',fn:t=>t*t*t-3*t,d:t=>3*t*t-3,ds:"f'(x) = 3x² − 3",w:[-3,3,-6,6]},nq:{t:'4 − x²',fn:t=>4-t*t,d:t=>-2*t,ds:"f'(x) = −2x",w:[-3,3,-6,6]}};
 const c=ctl(el);seg(c,Object.entries(F).map(([k,v])=>[k,'f(x) = '+v.t]),f,v=>{f=v;draw()});
 const c2=ctl(el);slider(c2,'النقطة x₀','',-2.5,2.5,.1,x0,v=>{x0=v;draw()});slider(c2,'h','',.01,2,.01,h,v=>{h=v;draw()});
 const x=canvas(el,640,330),out=readout(el);x.C=colors();
 note(el,'ميل القاطع بين x₀ و x₀ + h هو [f(x₀ + h) − f(x₀)] / h. صغّر h نحو الصفر: يقترب القاطع (البرتقالي) من المماس (الأخضر)، ويقترب ميله من المشتقة f\'(x₀). هذا هو تعريف المشتقة.');
 function draw(){const C=x.C,o=F[f],[a,b,y0,y1]=o.w;x.clearRect(0,0,640,330);const P=axes(x,{x:10,y:10,w:620,h:310},{x0:a,x1:b,y0,y1,gx:.5,gy:1,lx:2});
  fplot(x,P,o.fn,a,b,C.p,3);const y=o.fn(x0),m=o.d(x0),ms=(o.fn(x0+h)-y)/h;
  fplot(x,P,t=>y+m*(t-x0),a,b,'#2e9e5b',2.5,[7,5]);fplot(x,P,t=>y+ms*(t-x0),a,b,C.acc,2.5);
  dot(x,P.X(x0),P.Y(y),C.tx,6);dot(x,P.X(x0+h),P.Y(o.fn(x0+h)),C.acc,6);
  out.innerHTML=`<span>ميل القاطع = <b style="color:${C.acc}">${fx(ms,3)}</b></span><span>ميل المماس f'(${x0}) = <b style="color:#2e9e5b">${fx(m,3)}</b></span><span>${o.ds}</span>`}
 draw()}};

/* ================= الرياضيات 6 ================= */

/* المتجهات */
SIMS.vectors={t:'المتجهات في المستوى',m(el,o){let u=[3,4],v=[4,-1],mode=o.mode||'add';
 const c=ctl(el);slider(c,'u₁','',-6,6,1,u[0],a=>{u[0]=a;draw()});slider(c,'u₂','',-6,6,1,u[1],a=>{u[1]=a;draw()});
 const c2=ctl(el);slider(c2,'v₁','',-6,6,1,v[0],a=>{v[0]=a;draw()});slider(c2,'v₂','',-6,6,1,v[1],a=>{v[1]=a;draw()});
 const c3=ctl(el);seg(c3,[['add','u + v'],['sub','u − v'],['proj','مسقط u على v']],mode,a=>{mode=a;draw()});
 const x=canvas(el,640,400),out=readout(el);x.C=colors();
 note(el,'u + v بقاعدة المثلث (رأس u ثم v). الضرب الداخلي u·v = u₁v₁ + u₂v₂، وإذا كان صفرًا فالمتجهان متعامدان. الزاوية بينهما: cos θ = u·v / (|u||v|). المسقط: proj = (u·v / |v|²) v.');
 function vec(P,a,b,col,lb,dash){x.save();if(dash)x.setLineDash(dash);arrow(x,P.X(a[0]),P.Y(a[1]),P.X(b[0]),P.Y(b[1]),col,lb,16);x.restore()}
 function draw(){const C=x.C;x.clearRect(0,0,640,400);const P=axes(x,{x:120,y:0,w:400,h:400},{x0:-10,x1:10,y0:-10,y1:10,gx:1,gy:1,lx:2,ly:2});
  const O=[0,0],dt=u[0]*v[0]+u[1]*v[1],nu=Math.hypot(...u),nv=Math.hypot(...v);
  vec(P,O,u,C.blue,'u');vec(P,O,v,C.orange,'v');
  if(mode==='add'){const s=[u[0]+v[0],u[1]+v[1]];vec(P,u,s,C.orange,'',[5,4]);vec(P,O,s,'#2e9e5b','u+v')}
  if(mode==='sub'){const s=[u[0]-v[0],u[1]-v[1]];vec(P,v,u,'#2e9e5b','',[5,4]);vec(P,O,s,'#2e9e5b','u−v')}
  let pr=null;if(mode==='proj'&&nv){const k=dt/(nv*nv);pr=[k*v[0],k*v[1]];x.strokeStyle=C.mut;x.setLineDash([4,4]);x.beginPath();x.moveTo(P.X(u[0]),P.Y(u[1]));x.lineTo(P.X(pr[0]),P.Y(pr[1]));x.stroke();x.setLineDash([]);vec(P,O,pr,C.purple,'proj')}
  const ang=nu&&nv?Math.acos(Math.max(-1,Math.min(1,dt/(nu*nv))))*180/Math.PI:NaN;
  out.innerHTML=`<span>|u| = <b>${fx(nu,2)}</b></span><span>|v| = <b>${fx(nv,2)}</b></span><span>u·v = <b>${dt}</b>${dt===0&&nu&&nv?' ⟂ متعامدان':''}</span><span>θ = <b>${isFinite(ang)?fx(ang,1)+'°':'—'}</b></span>${mode==='add'?`<span>u + v = ⟨${u[0]+v[0]}, ${u[1]+v[1]}⟩</span>`:mode==='sub'?`<span>u − v = ⟨${u[0]-v[0]}, ${u[1]-v[1]}⟩</span>`:pr?`<span>proj = ⟨${fx(pr[0],2)}, ${fx(pr[1],2)}⟩</span>`:''}`}
 draw()}};

/* الإحداثيات القطبية */
SIMS.polar={t:'الإحداثيات القطبية',m(el){let r=3,th=60;
 const c=ctl(el);slider(c,'r','',-5,5,.5,r,v=>{r=v;draw()});slider(c,'θ','°',0,360,15,th,v=>{th=v;draw()});
 const x=canvas(el,640,360),out=readout(el);x.C=colors();
 note(el,'النقطة (r, θ): نبدأ من القطب ونتحرك مسافة r في اتجاه الزاوية θ. إذا كانت r سالبة نتحرك في الاتجاه المعاكس (θ + 180°). التحويل: x = r cos θ و y = r sin θ، والعكس: r = √(x² + y²) و tan θ = y/x.');
 function draw(){const C=x.C,cx=240,cy=180,S=32;x.clearRect(0,0,640,360);
  x.strokeStyle=C.line;x.lineWidth=1;for(let i=1;i<=5;i++){x.beginPath();x.arc(cx,cy,i*S,0,7);x.stroke();T(x,String(i),cx+i*S,cy+10,{s:10})}
  for(let a=0;a<360;a+=30){const t=a*Math.PI/180;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+170*Math.cos(t),cy-170*Math.sin(t));x.stroke();T(x,a+'°',cx+186*Math.cos(t),cy-180*Math.sin(t),{s:10})}
  const t=th*Math.PI/180,PX=cx+r*S*Math.cos(t),PY=cy-r*S*Math.sin(t);
  x.strokeStyle=C.acc;x.lineWidth=2.5;x.beginPath();x.arc(cx,cy,22,0,-t,true);x.stroke();
  if(r<0){x.strokeStyle=C.mut;x.setLineDash([5,4]);x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+5*S*Math.cos(t),cy-5*S*Math.sin(t));x.stroke();x.setLineDash([])}
  x.strokeStyle=C.p;x.lineWidth=3;x.beginPath();x.moveTo(cx,cy);x.lineTo(PX,PY);x.stroke();dot(x,PX,PY,C.p,7);
  const X=r*Math.cos(t),Y=r*Math.sin(t),z=v=>Math.abs(v)<1e-9?0:v;
  T(x,'(r, θ) = ('+r+', '+th+'°)',620,90,{a:'right',c:C.p,b:1,s:15});T(x,'(x, y) = ('+fx(z(X),2)+', '+fx(z(Y),2)+')',620,130,{a:'right',c:C.tx,b:1,s:15});
  T(x,'تمثيلات أخرى للنقطة نفسها:',620,180,{a:'right',rtl:1,s:13});T(x,'('+r+', '+(th+360)+'°)',620,210,{a:'right',s:13,c:C.tx});T(x,'('+(-r)+', '+((th+180)%360)+'°)',620,236,{a:'right',s:13,c:C.tx});
  out.innerHTML=`<span>x = r cos θ = <b>${fx(z(X),2)}</b></span><span>y = r sin θ = <b>${fx(z(Y),2)}</b></span>`}
 draw()}};

/* الأعداد المركبة ونظرية ديموافر */
SIMS.complex={t:'نظرية ديموافر',m(el){let r=1.1,th=40,n=4;
 const c=ctl(el);slider(c,'r','',.5,1.5,.05,r,v=>{r=v;draw()});slider(c,'θ','°',0,180,5,th,v=>{th=v;draw()});slider(c,'n','',1,8,1,n,v=>{n=v;draw()});
 const x=canvas(el,640,360),out=readout(el);x.C=colors();
 note(el,'z = r(cos θ + i sin θ). نظرية ديموافر: zⁿ = rⁿ(cos nθ + i sin nθ): نرفع المقياس للقوة n ونضرب الزاوية في n. لاحظ النقاط z ، z² ، z³ ... تدور حول الأصل، وتبتعد إذا r > 1 وتقترب إذا r < 1.');
 function draw(){const C=x.C,cx=230,cy=180;x.clearRect(0,0,640,360);let M=1;for(let k=1;k<=n;k++)M=Math.max(M,r**k);const S=160/M;
  x.strokeStyle=C.line;x.lineWidth=1.5;x.beginPath();x.moveTo(40,cy);x.lineTo(420,cy);x.moveTo(cx,10);x.lineTo(cx,350);x.stroke();T(x,'حقيقي',420,cy-10,{a:'right',s:11,rtl:1});T(x,'تخيلي',cx+6,18,{a:'left',s:11,rtl:1});
  x.setLineDash([4,4]);x.strokeStyle=C.mut;x.beginPath();x.arc(cx,cy,S,0,7);x.stroke();x.setLineDash([]);
  let px=cx,py=cy;for(let k=1;k<=n;k++){const R=r**k,a=k*th*Math.PI/180,X=cx+R*S*Math.cos(a),Y=cy-R*S*Math.sin(a);x.strokeStyle=k===n?C.p:C.line;x.lineWidth=k===n?3:1.5;x.beginPath();x.moveTo(cx,cy);x.lineTo(X,Y);x.stroke();
   if(k>1){x.strokeStyle=C.acc;x.lineWidth=1.5;x.beginPath();x.moveTo(px,py);x.lineTo(X,Y);x.stroke()}dot(x,X,Y,k===n?C.p:C.acc,k===n?7:4.5);T(x,k===1?'z':'z'+['','','²','³','⁴','⁵','⁶','⁷','⁸'][k],X+10,Y-10,{a:'left',s:12,c:C.tx,b:k===n});px=X;py=Y}
  const R=r**n,A=n*th,re=R*Math.cos(A*Math.PI/180),im=R*Math.sin(A*Math.PI/180),z=v=>Math.abs(v)<5e-4?0:v,fmtC=(a,b)=>`${fx(z(a),2)} ${z(b)<0?'−':'+'} ${fx(Math.abs(z(b)),2)}i`;
  T(x,'z = '+fmtC(r*Math.cos(th*Math.PI/180),r*Math.sin(th*Math.PI/180)),620,80,{a:'right',s:14,c:C.tx,b:1});
  T(x,'zⁿ = '+fx(R,3)+'(cos '+A+'° + i sin '+A+'°)',620,130,{a:'right',s:14,c:C.p,b:1});T(x,'= '+fmtC(re,im),620,160,{a:'right',s:14,c:C.p,b:1});
  out.innerHTML=`<span>rⁿ = ${fx(r,2)}<sup>${n}</sup> = <b>${fx(R,3)}</b></span><span>nθ = <b>${A}°</b></span>`}
 draw()}};

/* التوزيع ذو الحدين */
SIMS.binomial={t:'التوزيع ذو الحدين',m(el){let n=10,p=.5,k=5;
 const c=ctl(el);slider(c,'عدد المحاولات n','',1,20,1,n,v=>{n=v;draw()});slider(c,'احتمال النجاح p','',0,1,.05,p,v=>{p=v;draw()});const ks=slider(c,'عدد النجاحات k','',0,20,1,k,v=>{k=v;draw()});
 const x=canvas(el,640,260),out=readout(el);x.C=colors();
 note(el,'P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ. شروط التجربة ذات الحدين: عدد محاولات ثابت، ونتيجتان فقط (نجاح/فشل)، واحتمال النجاح ثابت، والمحاولات مستقلة. المتوسط μ = np والانحراف المعياري σ = √(np(1 − p)).');
 const C_=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r};
 function draw(){const C=x.C,kk=Math.min(k,n);x.clearRect(0,0,640,260);const P=[];for(let i=0;i<=n;i++)P.push(C_(n,i)*p**i*(1-p)**(n-i));const mx=Math.max(...P)||1,bw=560/(n+1);
  x.strokeStyle=C.mut;x.lineWidth=1;x.beginPath();x.moveTo(40,220);x.lineTo(610,220);x.stroke();
  P.forEach((v,i)=>{const h=v/mx*180,X=45+i*bw;x.fillStyle=i===kk?C.acc:i<kk?C.pl:C.line;x.fillRect(X+2,220-h,bw-4,h);T(x,String(i),X+bw/2,234,{s:11,c:i===kk?C.acc:C.mut,b:i===kk});if(n<=12)T(x,fx(v,3),X+bw/2,212-h,{s:10,c:C.tx})});
  const cum=P.slice(0,kk+1).reduce((a,b)=>a+b,0);
  out.innerHTML=`<span>P(X = ${kk}) = <b>${fx(P[kk],4)}</b></span><span>P(X ≤ ${kk}) = <b>${fx(cum,4)}</b></span><span>μ = np = <b>${fx(n*p,2)}</b></span><span>σ = <b>${fx(Math.sqrt(n*p*(1-p)),3)}</b></span>${k>n?`<span class="w" dir="rtl">k لا يمكن أن يكون أكبر من n، لذا نعرض k = ${n}</span>`:''}`}
 draw()}};
