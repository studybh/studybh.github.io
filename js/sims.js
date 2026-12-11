/* ============================================================
   تجارب تفاعلية «جرّب بنفسك»: محاكاة للفيزياء والأحياء وخرائط للجغرافيا
   - SIM_FOR: أي تجربة تظهر في أي درس:  'رمز المادة': {'رقم الدرس': [['اسم التجربة', {خيارات}]]}
   - كل تجربة في SIMS لها عنوان t ودالة m(el, خيارات) ترسمها داخل el
   - الخرائط تُحمَّل من بيانات Natural Earth (ملكية عامة) عبر حزمتي world-atlas و us-atlas
   ============================================================ */

const SIM_FOR={
 'فيز 102':{
  '2-1':[['motion',{note:'النقاط في الأعلى هي موقع السيارة بعد كل ثانية (مخطط الحركة). كلما زادت السرعة تباعدت النقاط.'}]],
  '2-2':[['motion',{note:'الموقع d يُقاس من نقطة الأصل 0. جرّب موقعًا ابتدائيًا سالبًا (يسار الأصل) وسرعة سالبة.'}]],
  '2-3':[['motion',{note:'عندما تكون السرعة منتظمة يكون منحنى الموقع–الزمن خطًا مستقيمًا، وميله يساوي السرعة المتجهة. جرّب سرعات مختلفة وقارن الميل.'}]],
  '2-4':[['motion',{note:'السرعة المتجهة السالبة تعني الحركة نحو اليسار. لاحظ أن منحنى السرعة–الزمن خط أفقي عندما تكون السرعة منتظمة.'}]],
  '3-1':[['motion',{acc:1,note:'أعطِ السيارة تسارعًا: يصبح منحنى الموقع–الزمن منحنيًا، ومنحنى السرعة–الزمن خطًا مائلًا ميله يساوي التسارع. إذا كانت إشارة التسارع عكس إشارة السرعة تتباطأ السيارة.'}]],
  '3-2':[['motion',{acc:1,note:'جرّب: <span dir="ltr">v₀ = 0</span> و <span dir="ltr">a = 2</span> ثم احسب d بعد 4 s من المعادلة <span dir="ltr">d = d₀ + v₀t + ½at²</span> وقارن بالتجربة.'}]],
  '3-3':[['freefall',{}]],
  '4-1':[['newton2',{}]],
  '4-2':[['elevator',{}],['terminal',{}]],
  '4-3':[['newton3',{}]]
 },
 'حيا 102':{
  '2-2':[['classify',{}]],
  '3-1':[['bacteria',{}]],
  '3-2':[['virus',{}]],
  '4-2':[['fetus',{}]]
 },
 'اجا 102':{
  '10':[['mapPoles',{}]],
  '12':[['mapUSA',{}]],
  '13':[['mapEU',{}]],
  '15':[['mapNIC',{}]],
  '16':[['mapBrazil',{}]]
 }
};

/* ---------------- أدوات عامة ---------------- */
let SIM_STOP=[];
function simStop(){SIM_STOP.forEach(f=>{try{f()}catch(e){}});SIM_STOP=[]}
const hasSim=(c,id)=>!!(SIM_FOR[c]&&SIM_FOR[c][id]);
function simsHTML(c,id){return (SIM_FOR[c]&&SIM_FOR[c][id]||[]).map(([k],i)=>SIMS[k]?`<section class="lab"><h3>🧪 جرّب بنفسك: ${SIMS[k].t}</h3><div class="sim" data-sim="${k}" data-i="${i}" data-l="${id}"></div></section>`:'').join('')}
function mountSims(root){root.querySelectorAll('.sim[data-sim]').forEach(el=>{
 const e=(SIM_FOR[CUR]&&SIM_FOR[CUR][el.dataset.l]||[])[+el.dataset.i],o=e?e[1]:{};
 try{SIMS[el.dataset.sim].m(el,o)}catch(err){el.textContent='تعذّر تشغيل هذه التجربة.';console.error(err)}})}

const cssv=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const colors=()=>({p:cssv('--p'),tx:cssv('--tx'),mut:cssv('--mut'),line:cssv('--line'),card:cssv('--card'),bg:cssv('--bg'),pl:cssv('--pl'),bad:cssv('--bad'),ok:cssv('--ok'),acc:cssv('--acc'),blue:'#3b6fd8',purple:'#8e5bd6',orange:'#d9822b'});
const fx=(v,d=1)=>{const r=(+v).toFixed(d);return r==='-0.0'||r==='-0'?r.slice(1):r};
const FONT='Tajawal, sans-serif';

function mk(p,tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;p.appendChild(e);return e}
function ctl(el){return mk(el,'div','simctl')}
function slider(p,label,unit,min,max,step,val,on){
 const w=mk(p,'label','sl',`<span>${label}: <b dir="ltr"></b> <small dir="ltr">${unit}</small></span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}">`);
 const i=w.querySelector('input'),b=w.querySelector('b'),show=()=>{b.textContent=String(+(+i.value).toFixed(2))};
 i.oninput=()=>{show();on(+i.value)};show();return i}
function btn(p,txt,on,cls){const b=mk(p,'button','sbtn'+(cls?' '+cls:''),txt);b.type='button';b.onclick=on;return b}
function seg(p,items,val,on){const w=mk(p,'div','seg');const bs=items.map(([v,t])=>{const b=btn(w,t,()=>{bs.forEach(x=>x.classList.remove('on'));b.classList.add('on');on(v)});if(v===val)b.classList.add('on');return b});return w}
function readout(el){return mk(el,'div','simout')}
function note(el,t){if(t)mk(el,'p','simnote',t)}
function canvas(el,W,H){const c=mk(el,'canvas','simc'),r=Math.min(2,window.devicePixelRatio||1);c.width=W*r;c.height=H*r;c.style.aspectRatio=W+'/'+H;const x=c.getContext('2d');x.scale(r,r);x.W=W;x.H=H;return x}
function loop(fn){let id,last=performance.now();const f=n=>{const dt=Math.min(0.05,(n-last)/1000);last=n;fn(dt);id=requestAnimationFrame(f)};id=requestAnimationFrame(f);SIM_STOP.push(()=>cancelAnimationFrame(id))}
function later(fn,ms){const id=setTimeout(fn,ms);SIM_STOP.push(()=>clearTimeout(id))}

/* نص على اللوحة: rtl للعربية */
function T(x,s,X,Y,o={}){x.save();x.font=`${o.b?'700 ':''}${o.s||12}px ${FONT}`;x.fillStyle=o.c||x.C.mut;x.textAlign=o.a||'center';x.textBaseline=o.bl||'middle';x.direction=o.rtl?'rtl':'ltr';x.fillText(s,X,Y);x.restore()}
function arrow(x,x1,y1,x2,y2,c,label,lo){const L=Math.hypot(x2-x1,y2-y1);if(L<3)return;const an=Math.atan2(y2-y1,x2-x1),h=Math.min(10,L*.5);
 x.save();x.strokeStyle=x.fillStyle=c;x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(x1,y1);x.lineTo(x2-h*.6*Math.cos(an),y2-h*.6*Math.sin(an));x.stroke();
 x.beginPath();x.moveTo(x2,y2);x.lineTo(x2-h*Math.cos(an-.45),y2-h*Math.sin(an-.45));x.lineTo(x2-h*Math.cos(an+.45),y2-h*Math.sin(an+.45));x.closePath();x.fill();x.restore();
 if(label){const d=lo||14;T(x,label,x2+d*Math.cos(an),y2+d*Math.sin(an),{c,b:1,s:13})}}

/* رسم بياني: b={x,y,w,h}، o={tmax,ymin,ymax,xl,yl,title} */
function plot(x,b,o){const C=x.C;x.save();
 x.fillStyle=C.card;x.fillRect(b.x,b.y,b.w,b.h);x.strokeStyle=C.line;x.lineWidth=1;x.strokeRect(b.x+.5,b.y+.5,b.w,b.h);
 const X=t=>b.x+t/o.tmax*b.w,Y=v=>b.y+b.h-(v-o.ymin)/(o.ymax-o.ymin)*b.h;
 x.setLineDash([3,4]);for(let i=1;i<4;i++){x.beginPath();x.moveTo(b.x+b.w*i/4,b.y);x.lineTo(b.x+b.w*i/4,b.y+b.h);x.stroke()}x.setLineDash([]);
 if(o.ymin<0&&o.ymax>0){x.strokeStyle=C.mut;x.beginPath();x.moveTo(b.x,Y(0));x.lineTo(b.x+b.w,Y(0));x.stroke();T(x,'0',b.x-6,Y(0),{a:'right',s:11})}
 T(x,String(o.ymax),b.x-6,b.y+6,{a:'right',s:11});T(x,String(o.ymin),b.x-6,b.y+b.h-4,{a:'right',s:11});
 T(x,'0',b.x,b.y+b.h+11,{s:11});T(x,String(o.tmax),b.x+b.w,b.y+b.h+11,{s:11});
 T(x,o.xl||'t (s)',b.x+b.w/2,b.y+b.h+12,{s:11});if(o.yl)T(x,o.yl,b.x+4,b.y-9,{a:'left',s:12,b:1,c:C.tx});
 x.restore();return {X,Y}}
function curve(x,P,f,t0,t1,c,w,dash){if(t1<=t0)return;x.save();x.strokeStyle=c;x.lineWidth=w||2.5;if(dash)x.setLineDash(dash);x.beginPath();const n=Math.max(2,Math.ceil((t1-t0)*40));for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n,X=P.X(t),Y=P.Y(f(t));i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.restore()}
function clip(x,b,fn){x.save();x.beginPath();x.rect(b.x,b.y,b.w,b.h);x.clip();fn();x.restore()}

const SIMS={};

/* ================= الفيزياء ================= */

/* مختبر الحركة: موقع، سرعة متجهة، تسارع + مخطط الحركة + منحنيات */
SIMS.motion={t:'مختبر الحركة',m(el,o){
 const acc=!!o.acc,TM=10;let d0=-30,v0=5,a=0,t=0,run=false,msg='';
 const c=ctl(el);
 slider(c,'الموقع الابتدائي d₀','m',-40,40,5,d0,v=>{d0=v;reset()});
 slider(c,'السرعة المتجهة الابتدائية v₀','m/s',-10,10,1,v0,v=>{v0=v;reset()});
 if(acc)slider(c,'التسارع a','m/s²',-3,3,.5,a,v=>{a=v;reset()});
 const b=ctl(el),pb=btn(b,'▶ تشغيل',()=>{if(t>=TM||msg)reset();run=!run;lab()},'pri');btn(b,'↺ إعادة',()=>reset());
 const x1=canvas(el,640,120),x2=canvas(el,640,230),out=readout(el);note(el,o.note);
 const C=x1.C=x2.C=colors();
 const pos=t=>d0+v0*t+.5*a*t*t,vel=t=>v0+a*t,VM=acc?40:15;
 function lab(){pb.textContent=run?'⏸ إيقاف':'▶ تشغيل'}
 function reset(){t=0;run=false;msg='';lab();draw()}
 function draw(){
  const x=x1,PX=m=>20+(m+50)/100*600;x.clearRect(0,0,640,120);x2.clearRect(0,0,640,230);
  x.strokeStyle=C.mut;x.lineWidth=2;x.beginPath();x.moveTo(20,86);x.lineTo(620,86);x.stroke();
  for(let m=-50;m<=50;m+=10){x.lineWidth=m===0?2:1;x.beginPath();x.moveTo(PX(m),80);x.lineTo(PX(m),92);x.stroke();T(x,String(m),PX(m),106,{s:11,c:m===0?C.tx:C.mut,b:m===0})}
  T(x,'d (m)',630,70,{a:'right',s:11});
  for(let k=0;k<=Math.floor(t+1e-9);k++){const p=pos(k);if(Math.abs(p)<=50){x.fillStyle=C.acc;x.beginPath();x.arc(PX(p),14,4,0,7);x.fill()}}
  T(x,'كل نقطة = موقع السيارة بعد كل 1 s',626,30,{a:'right',s:11,rtl:1});
  const p=Math.max(-52,Math.min(52,pos(t))),X=PX(p);
  x.fillStyle=C.p;x.beginPath();x.roundRect(X-17,60,34,16,5);x.fill();x.beginPath();x.roundRect(X-10,52,20,10,4);x.fill();
  x.fillStyle=C.tx;[X-10,X+10].forEach(w=>{x.beginPath();x.arc(w,78,4.5,0,7);x.fill()});
  const v=vel(t);if(Math.abs(v)>.05)arrow(x,X,44,X+v*4,44,C.blue,'v',12);
  const P=plot(x2,{x:44,y:22,w:250,h:180},{tmax:TM,ymin:-50,ymax:50,yl:'منحنى الموقع – الزمن   d (m)'});
  clip(x2,{x:44,y:22,w:250,h:180},()=>curve(x2,P,pos,0,t,C.p));
  const Q=plot(x2,{x:374,y:22,w:250,h:180},{tmax:TM,ymin:-VM,ymax:VM,yl:'منحنى السرعة – الزمن   v (m/s)'});
  clip(x2,{x:374,y:22,w:250,h:180},()=>curve(x2,Q,vel,0,t,C.blue));
  out.innerHTML=`<span>t = <b>${fx(t)}</b> s</span><span>d = <b>${fx(pos(t))}</b> m</span><span>v = <b>${fx(vel(t))}</b> m/s</span>${acc?`<span>a = <b>${fx(a)}</b> m/s²</span>`:''}${msg?`<span class="w" dir="rtl">${msg}</span>`:''}`}
 loop(dt=>{if(!run)return;t=Math.min(TM,t+dt);if(Math.abs(pos(t))>50){msg='خرجت السيارة من المسار — اضغط إعادة.';run=false;lab()}if(t>=TM){run=false;lab()}draw()});
 draw()}};

/* السقوط الحر */
SIMS.freefall={t:'السقوط الحر',m(el){
 let h=45,g=9.8,t=0,run=false;
 const c=ctl(el);slider(c,'ارتفاع السقوط h','m',5,100,5,h,v=>{h=v;reset()});
 seg(c,[[9.8,'🌍 الأرض 9.8'],[3.7,'🔴 المريخ 3.7'],[1.6,'🌙 القمر 1.6']],g,v=>{g=v;reset()});
 const b=ctl(el),pb=btn(b,'⬇ أسقط الكرة',()=>{if(T1()<=t)reset();run=true},'pri');btn(b,'↺ إعادة',()=>reset());
 const x=canvas(el,640,330),out=readout(el);const C=x.C=colors();
 note(el,'في غياب مقاومة الهواء تسقط كل الأجسام بالتسارع نفسه g مهما كانت كتلتها. النقاط البرتقالية مواقع الكرة كل 0.25 s: تتباعد لأن السرعة تزداد.');
 const T1=()=>Math.sqrt(2*h/g),fall=t=>.5*g*t*t;
 function reset(){t=0;run=false;draw()}
 function draw(){x.clearRect(0,0,640,330);const G=310,K=2.9,Y=d=>G-(h-d)*K;
  x.fillStyle=C.line;x.fillRect(20,G,300,4);x.fillStyle=C.pl;x.fillRect(40,G-h*K,60,h*K);x.strokeStyle=C.p;x.strokeRect(40.5,G-h*K+.5,60,h*K);
  x.strokeStyle=C.mut;x.lineWidth=1;x.beginPath();x.moveTo(250,G);x.lineTo(250,G-100*K);x.stroke();
  for(let m=0;m<=100;m+=20){x.beginPath();x.moveTo(246,G-m*K);x.lineTo(254,G-m*K);x.stroke();T(x,m+' m',262,G-m*K,{a:'left',s:10})}
  for(let k=.25;k<t;k+=.25)if(fall(k)<h){x.fillStyle=C.acc;x.beginPath();x.arc(150,Y(fall(k)),3.5,0,7);x.fill()}
  const d=Math.min(h,fall(t));x.fillStyle=C.bad;x.beginPath();x.arc(150,Y(d)-8,8,0,7);x.fill();
  const v=g*Math.min(t,T1());if(v>.1)arrow(x,190,Y(d)-8,190,Y(d)-8+Math.min(60,v*1.6),C.blue,'v',12);
  const tm=Math.max(1,Math.ceil(T1())),vm=Math.ceil(g*tm/5)*5,B={x:360,y:22,w:260,h:270};
  const P=plot(x,B,{tmax:tm,ymin:0,ymax:vm,yl:'منحنى السرعة – الزمن   v (m/s)'});
  curve(x,P,s=>g*s,0,T1(),C.line,2,[5,5]);curve(x,P,s=>g*s,0,Math.min(t,T1()),C.blue);
  const done=t>=T1();
  out.innerHTML=`<span>t = <b>${fx(Math.min(t,T1()),2)}</b> s</span><span>v = g t = <b>${fx(v)}</b> m/s</span><span>المسافة = ½ g t² = <b>${fx(d)}</b> m</span>${done?`<span class="w" dir="rtl">وصلت الأرض بعد ${fx(T1(),2)} s بسرعة ${fx(g*T1())} m/s</span>`:''}`}
 loop(dt=>{if(!run)return;t+=dt;if(t>=T1()){t=T1();run=false}draw()});
 draw()}};

/* قانون نيوتن الثاني + مخطط الجسم الحر */
SIMS.newton2={t:'القوة والحركة (قانون نيوتن الثاني)',m(el){
 let F=30,m=5,Ff=10,v=0,s=0;const g=9.8;
 const c=ctl(el);slider(c,'قوة الدفع F','N',0,100,5,F,q=>F=q);slider(c,'الكتلة m','kg',1,20,1,m,q=>m=q);slider(c,'أقصى احتكاك Ff','N',0,60,5,Ff,q=>Ff=q);
 const b=ctl(el);btn(b,'↺ أوقف الصندوق',()=>{v=0});
 const x=canvas(el,640,250),out=readout(el);const C=x.C=colors();
 note(el,'إذا كانت قوة الدفع أقل من أقصى احتكاك يبقى الصندوق ساكنًا (المحصلة صفر). اجعل الدفع والاحتكاك صفرًا والصندوق يتحرك: يستمر بسرعة منتظمة — هذا قانون نيوتن الأول.');
 let f=0,a=0;
 loop(dt=>{
  if(v<=1e-6){v=0;if(F>Ff){f=Ff}else{f=F}}else f=Ff;
  a=(F-f)/m;if(v===0&&a<0)a=0;v=Math.max(0,v+a*dt);if(v===0&&F<=Ff)a=0;s+=v*dt;
  x.clearRect(0,0,640,250);const G=180,side=38+m*2.6,cx=320,cy=G-side/2;
  x.fillStyle=C.line;x.fillRect(0,G,640,3);x.strokeStyle=C.mut;x.lineWidth=1;
  const off=(s*40)%40;for(let i=-1;i<18;i++){const X=i*40-off;x.beginPath();x.moveTo(X,G+3);x.lineTo(X-10,G+14);x.stroke()}
  x.fillStyle=C.pl;x.strokeStyle=C.p;x.lineWidth=2;x.fillRect(cx-side/2,G-side,side,side);x.strokeRect(cx-side/2,G-side,side,side);T(x,m+' kg',cx-side/2-6,G-8,{a:'right',c:C.p,b:1});
  const k=2.2,kg=.6,W=m*g;
  arrow(x,cx,cy,cx+F*k,cy,C.ok,'F');arrow(x,cx,cy,cx-f*k,cy,C.bad,'Ff');
  arrow(x,cx,cy,cx,cy+W*kg,C.blue,'Fg',14);arrow(x,cx,cy,cx,cy-W*kg,C.purple,'FN',14);
  x.fillStyle=C.tx;x.beginPath();x.arc(cx,cy,3.5,0,7);x.fill();
  T(x,'مخطط الجسم الحر: كل سهم قوة، وطوله يتناسب مع مقدارها',632,16,{a:'right',s:11,rtl:1});
  out.innerHTML=`<span>F<sub>g</sub> = m g = <b>${fx(W)}</b> N</span><span>F<sub>N</sub> = <b>${fx(W)}</b> N</span><span>F<sub>f</sub> = <b>${fx(f)}</b> N</span><span>ΣF = <b>${fx(F-f)}</b> N</span><span>a = ΣF / m = <b>${fx(a,2)}</b> m/s²</span><span>v = <b>${fx(v)}</b> m/s</span>`})}};

/* الوزن الظاهري في المصعد */
SIMS.elevator={t:'الوزن الظاهري في المصعد',m(el){
 let m=60,a=0,v=0,mode='rest',off=0;const g=9.8;
 const c=ctl(el);slider(c,'كتلتك m','kg',30,100,5,m,q=>m=q);
 seg(c,[['rest','ساكن'],['up','يتسارع لأعلى (2 m/s²)'],['down','يتسارع لأسفل (2 m/s²)'],['free','سقوط حر']],mode,q=>{mode=q;v=0});
 const x=canvas(el,640,260),out=readout(el);const C=x.C=colors();
 note(el,'قراءة الميزان (الوزن الظاهري): <span dir="ltr">F = m(g + a)</span>، حيث a موجب لأعلى. في السقوط الحر تصبح القراءة صفرًا: انعدام الوزن.');
 loop(dt=>{a={rest:0,up:2,down:-2,free:-g}[mode];v+=a*dt;if(Math.abs(v)>6)v=Math.sign(v)*6*(mode==='rest'?0:1);if(mode==='rest')v=0;off=(off+v*dt*40)%30;
  const R=Math.max(0,m*(g+a));x.clearRect(0,0,640,260);
  x.strokeStyle=C.line;x.lineWidth=1;for(let i=-1;i<10;i++){const Y=i*30+off;x.beginPath();x.moveTo(60,Y);x.lineTo(80,Y);x.moveTo(260,Y);x.lineTo(280,Y);x.stroke()}
  x.fillStyle=C.pl;x.strokeStyle=C.p;x.lineWidth=2;x.fillRect(90,30,160,200);x.strokeRect(90,30,160,200);
  x.fillStyle=C.mut;x.fillRect(135,210,70,12);
  x.strokeStyle=C.tx;x.lineWidth=3;x.lineCap='round';x.beginPath();x.arc(170,110,13,0,7);x.moveTo(170,123);x.lineTo(170,170);x.moveTo(170,135);x.lineTo(150,155);x.moveTo(170,135);x.lineTo(190,155);x.moveTo(170,170);x.lineTo(155,208);x.moveTo(170,170);x.lineTo(185,208);x.stroke();
  const k=.12;arrow(x,215,118,215,118+m*g*k,C.blue,'Fg',14);arrow(x,125,190,125,190-R*k,C.purple,'F',14);
  if(Math.abs(a)>0)arrow(x,30,130,30,130-Math.sign(a)*40,C.acc,'a',14);
  x.fillStyle=C.card;x.strokeStyle=C.line;x.lineWidth=1;x.beginPath();x.roundRect(330,40,290,170,14);x.fill();x.stroke();
  T(x,'قراءة الميزان',475,66,{rtl:1,s:14,c:C.mut});T(x,fx(R,0)+' N',475,112,{s:40,b:1,c:R<m*g-1?C.blue:R>m*g+1?C.bad:C.tx});
  T(x,R<m*g-1?(R<1?'انعدام الوزن!':'تشعر أنك أخف'):R>m*g+1?'تشعر أنك أثقل':'تساوي وزنك الحقيقي',475,160,{rtl:1,s:15,b:1,c:C.tx});
  T(x,'وزنك الحقيقي mg = '+fx(m*g,0)+' N',475,190,{s:12});
  out.innerHTML=`<span>F = m(g + a) = ${m} × (9.8 ${a<0?'−':'+'} ${fx(Math.abs(a))}) = <b>${fx(R,0)}</b> N</span>`})}};

/* القوة المعيقة والسرعة الحدية */
SIMS.terminal={t:'القوة المعيقة والسرعة الحدية',m(el){
 const OB={tennis:['كرة تنس',9,'#a8c43a'],basket:['كرة سلة',20,'#d9822b'],para:['مظلي بعد فتح المظلة',5,'#3b6fd8']};
 let k='tennis',t=0,v=0,run=false,off=0;const g=9.8,TM=6,done={};
 const c=ctl(el);seg(c,Object.keys(OB).map(q=>[q,OB[q][0]]),k,q=>{k=q;reset()});
 const b=ctl(el);btn(b,'⬇ أسقط',()=>{if(t>=TM)reset();run=true},'pri');btn(b,'↺ إعادة',()=>reset());
 const x=canvas(el,640,280),out=readout(el);const C=x.C=colors();
 note(el,'كلما زادت السرعة زادت القوة المعيقة، حتى تتساوى مع الوزن فتصبح المحصلة صفرًا ويسقط الجسم بسرعة ثابتة هي السرعة الحدية. جرّب الأجسام الثلاثة وقارن المنحنيات.');
 const vf=s=>{const vt=OB[k][1];return vt*Math.tanh(g*s/vt)};
 function reset(){t=0;v=0;run=false}
 loop(dt=>{if(run){t=Math.min(TM,t+dt);if(t>=TM){run=false;done[k]=1}}v=vf(t);off=(off+v*dt*(run?6:0))%40;
  const vt=OB[k][1],r=(v/vt)**2;x.clearRect(0,0,640,280);
  x.strokeStyle=C.line;for(let i=-1;i<9;i++){const Y=i*40-off;x.beginPath();x.moveTo(30,Y);x.lineTo(50,Y);x.moveTo(250,Y);x.lineTo(270,Y);x.stroke()}
  const cx=150,cy=140;
  if(k==='para'){x.fillStyle=OB.para[2];x.beginPath();x.arc(cx,cy-30,42,Math.PI,0);x.fill();x.strokeStyle=C.mut;x.lineWidth=1;x.beginPath();[-42,-14,14,42].forEach(d=>{x.moveTo(cx+d,cy-30);x.lineTo(cx,cy+8)});x.stroke();x.fillStyle=C.tx;x.beginPath();x.arc(cx,cy+12,6,0,7);x.fill();x.fillRect(cx-3,cy+16,6,14)}
  else{x.fillStyle=OB[k][2];x.beginPath();x.arc(cx,cy,k==='basket'?22:12,0,7);x.fill()}
  const L=70;arrow(x,cx+55,cy,cx+55,cy+L,C.blue,'Fg',14);arrow(x,cx-55,cy,cx-55,cy-L*r,C.bad,'Fd',14);
  const P=plot(x,{x:330,y:24,w:290,h:220},{tmax:TM,ymin:0,ymax:22,yl:'منحنى السرعة – الزمن   v (m/s)'});
  Object.keys(done).forEach(q=>{if(q!==k)curve(x,P,s=>OB[q][1]*Math.tanh(g*s/OB[q][1]),0,TM,OB[q][2]+'66',2)});
  x.save();x.setLineDash([5,5]);x.strokeStyle=C.mut;x.beginPath();x.moveTo(330,P.Y(vt));x.lineTo(620,P.Y(vt));x.stroke();x.restore();T(x,'السرعة الحدية '+vt+' m/s',616,P.Y(vt)-9,{a:'right',s:11,rtl:1});
  curve(x,P,vf,0,t,OB[k][2],3);
  out.innerHTML=`<span>t = <b>${fx(t)}</b> s</span><span>v = <b>${fx(v)}</b> m/s</span><span>F<sub>d</sub> / F<sub>g</sub> = <b>${Math.round(r*100)}%</b></span>${r>.99?'<span class="w" dir="rtl">وصل إلى السرعة الحدية: المحصلة = صفر</span>':''}`})}};

/* قانون نيوتن الثالث: متزلجان يدفع أحدهما الآخر */
SIMS.newton3={t:'قانون نيوتن الثالث',m(el){
 let m1=60,m2=40,F=200,t=-1,x1=0,x2=0,v1=0,v2=0;const TP=.5;
 const c=ctl(el);slider(c,'كتلة A','kg',30,100,5,m1,q=>{m1=q;reset()});slider(c,'كتلة B','kg',30,100,5,m2,q=>{m2=q;reset()});slider(c,'قوة الدفع','N',50,400,50,F,q=>{F=q;reset()});
 const b=ctl(el);btn(b,'🤜 ادفع',()=>{reset();t=0},'pri');btn(b,'↺ إعادة',()=>reset());
 const x=canvas(el,640,210),out=readout(el);const C=x.C=colors();
 note(el,'القوتان متساويتان في المقدار ومتعاكستان في الاتجاه وتؤثران في جسمين مختلفين، لكن الأصغر كتلة يكتسب تسارعًا وسرعة أكبر (<span dir="ltr">a = F / m</span>).');
 function reset(){t=-1;x1=x2=v1=v2=0}
 function body(X,mass,col,lbl){const s=.6+mass/100;x.fillStyle=col;x.beginPath();x.arc(X,108-40*s,12*s,0,7);x.fill();x.fillRect(X-11*s,108-28*s,22*s,48*s);x.fillRect(X-12*s,108+20*s,24*s,5);T(x,lbl,X,170,{b:1,c:C.tx,s:14})}
 loop(dt=>{if(t>=0){t+=dt;const p=t<TP;if(p){v1-=F/m1*dt;v2+=F/m2*dt}x1+=v1*dt;x2+=v2*dt;if(x2*40>300||-x1*40>300)reset()}
  x.clearRect(0,0,640,210);x.fillStyle=C.pl;x.fillRect(0,138,640,22);T(x,'جليد أملس (احتكاك مهمل)',632,152,{a:'right',s:11,rtl:1});
  const A=300+x1*40,B=340+x2*40;body(A,m1,C.blue,'A');body(B,m2,C.orange,'B');
  if(t>=0&&t<TP){arrow(x,A,70,A-F*.25,70,C.bad,'F على A',34);arrow(x,B,70,B+F*.25,70,C.bad,'F على B',34)}
  out.innerHTML=`<span>F<sub>A على B</sub> = F<sub>B على A</sub> = <b>${F}</b> N</span><span>a<sub>A</sub> = F / m = <b>${fx(F/m1,2)}</b> m/s²</span><span>a<sub>B</sub> = <b>${fx(F/m2,2)}</b> m/s²</span><span>v<sub>A</sub> = <b>${fx(Math.abs(v1),2)}</b> m/s</span><span>v<sub>B</sub> = <b>${fx(v2,2)}</b> m/s</span>`})}};

/* ================= الأحياء ================= */

/* المفتاح التصنيفي: صنّف المخلوق إلى مملكته */
SIMS.classify={t:'صنّف المخلوق (مفتاح ثنائي)',m(el){
 const KEY={
  q1:['هل خليته بدائية النوى (بلا غشاء نووي)؟','q2','q3'],
  q2:['هل يحتوي جداره الخلوي على الببتيدوجلايكان؟','K:البكتيريا الحقيقية (فوق مملكة البكتيريا)','K:البكتيريا البدائية (فوق مملكة البدائيات)'],
  q3:['هل جدار خلاياه من الكايتين ويمتص غذاءه؟','K:الفطريات','q4'],
  q4:['هل هو وحيد الخلية غالبًا أو بسيط التركيب بلا أنسجة حقيقية؟','K:الطلائعيات','q5'],
  q5:['هل يصنع غذاءه بالبناء الضوئي وجداره من السليلوز؟','K:النباتات','K:الحيوانات']};
 const ORG=[
  ['🍄','عيش الغراب','عديد الخلايا، حقيقي النوى، جدار خلاياه من الكايتين، يمتص غذاءه من المواد المتحللة.','الفطريات'],
  ['🍞','عفن الخبز','خيوط دقيقة تنمو على الخبز، خلاياها حقيقية النوى وجدارها من الكايتين، يمتص غذاءه.','الفطريات'],
  ['🫧','الأميبا','وحيدة الخلية، حقيقية النوى، بلا جدار خلوي، تبتلع غذاءها.','الطلائعيات'],
  ['🟢','طحلب أخضر وحيد الخلية','وحيد الخلية، حقيقي النوى، يقوم بالبناء الضوئي.','الطلائعيات'],
  ['🌴','النخلة','عديدة الخلايا ولها أنسجة، حقيقية النوى، تقوم بالبناء الضوئي، جدار خلاياها من السليلوز.','النباتات'],
  ['🐪','الجمل','عديد الخلايا وله أنسجة، حقيقي النوى، خلاياه بلا جدار خلوي، يتغذى على غيره.','الحيوانات'],
  ['🦠','الإشريكية القولونية E. coli','وحيدة الخلية، بلا غشاء نووي، جدارها يحتوي على الببتيدوجلايكان، تعيش في الأمعاء.','البكتيريا الحقيقية'],
  ['♨️','بكتيريا الينابيع الحارة','وحيدة الخلية، بلا غشاء نووي، تعيش في مياه شديدة الحرارة، جدارها بلا ببتيدوجلايكان.','البكتيريا البدائية']];
 let org,node,path,score=0,n=0;const box=mk(el,'div','key');
 function start(){org=ORG[Math.floor(Math.random()*ORG.length)];node='q1';path=[];show()}
 function show(){
  const head=`<div class="org"><span class="e">${org[0]}</span><div><b>${org[1]}</b><p>${org[2]}</p></div></div>`;
  const trail=path.length?`<div class="trail">${path.map(p=>`<span>${p}</span>`).join('')}</div>`:'';
  if(node.startsWith('K:')){const k=node.slice(2),ok=k.startsWith(org[3]);
   box.innerHTML=`${head}${trail}<div class="res ${ok?'right':'wrong'}">${ok?'✔ صحيح!':'✘ ليس صحيحًا.'} وصلتَ إلى: <b>${k}</b>${ok?'':`<br>الصحيح: <b>${org[3]}</b> — راجع صفاته في الأعلى.`}</div><p class="sub">نتيجتك: ${score} من ${n}</p>`;
   btn(box,'مخلوق آخر ←',start,'pri');return}
  const q=KEY[node];box.innerHTML=`${head}${trail}<div class="kq">${q[0]}</div>`;const r=mk(box,'div','simctl');
  btn(r,'نعم',()=>step(q,1),'pri');btn(r,'لا',()=>step(q,2))}
 function step(q,i){path.push(q[0].replace(/^هل /,'').replace(/؟$/,'')+(i===1?' ✔':' ✘'));node=q[i];if(node.startsWith('K:')){n++;if(node.slice(2).startsWith(org[3]))score++}show()}
 note(el,'اقرأ صفات المخلوق، ثم أجب عن أسئلة المفتاح بنعم أو لا حتى تصل إلى مملكته.');
 el.prepend(box);start()}};

/* نمو البكتيريا بالانشطار الثنائي */
SIMS.bacteria={t:'نمو البكتيريا بالانشطار الثنائي',m(el){
 let gen=20,T=0,run=false;const TM=300;
 const c=ctl(el);slider(c,'زمن الجيل (كل كم دقيقة تنقسم)','min',20,60,10,gen,v=>{gen=v;draw()});
 const ts=slider(c,'الزمن','min',0,TM,10,T,v=>{T=v;run=false;draw()});
 const b=ctl(el);btn(b,'▶ شغّل',()=>{if(T>=TM)T=0;run=true},'pri');btn(b,'↺ إعادة',()=>{T=0;run=false;ts.value=0;ts.oninput()});
 const x=canvas(el,640,270),out=readout(el);const C=x.C=colors();
 note(el,'في الظروف المثالية تنقسم كل خلية إلى خليتين كل جيل، فيتضاعف العدد: 1، 2، 4، 8… في الطبيعة يتوقف هذا النمو بسبب نقص الغذاء وتراكم الفضلات.');
 let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,PTS=[];for(let i=0;i<512;i++){const r=105*Math.sqrt(rnd()),a=rnd()*6.283;PTS.push([135+r*Math.cos(a),135+r*Math.sin(a),rnd()*3.14])}
 const N=t=>2**Math.floor(t/gen+1e-9);
 function draw(){const n=N(T);x.clearRect(0,0,640,270);x.fillStyle=C.card;x.strokeStyle=C.mut;x.lineWidth=2;x.beginPath();x.arc(135,135,120,0,7);x.fill();x.stroke();
  x.strokeStyle=C.p;x.lineWidth=4;x.lineCap='round';for(let i=0;i<Math.min(n,512);i++){const [X,Y,a]=PTS[i];x.beginPath();x.moveTo(X-4*Math.cos(a),Y-4*Math.sin(a));x.lineTo(X+4*Math.cos(a),Y+4*Math.sin(a));x.stroke()}
  if(n>512)T(x,'أكثر من 512 خلية!',135,135,{rtl:1,b:1,s:16,c:C.tx});
  const ym=N(TM),P=plot(x,{x:330,y:24,w:290,h:215},{tmax:TM,ymin:0,ymax:ym,xl:'t (min)',yl:'عدد الخلايا'});
  x.save();x.strokeStyle=C.line;x.lineWidth=2;x.beginPath();for(let t=0;t<=TM;t+=1){const X=P.X(t),Y=P.Y(N(t));t?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();
  x.strokeStyle=C.p;x.lineWidth=3;x.beginPath();for(let t=0;t<=T;t+=1){const X=P.X(t),Y=P.Y(N(t));t?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.restore();
  const g=Math.floor(T/gen+1e-9);out.dir='rtl';out.innerHTML=`<span>الزمن = <b>${T}</b> min</span><span>عدد الأجيال n = <b>${g}</b></span><span>عدد الخلايا = 2<sup>${g}</sup> = <b>${n.toLocaleString('en')}</b></span>`}
 loop(dt=>{if(!run)return;T=Math.min(TM,T+dt*30);ts.value=Math.floor(T/10)*10;ts.previousElementSibling.querySelector('b').textContent=Math.floor(T);if(T>=TM)run=false;draw()});
 draw()}};

/* دورتا التحلل والاندماج */
SIMS.virus={t:'تضاعف الفيروس خطوة بخطوة',m(el){
 const ST={lytic:[['الالتصاق','يلتصق الفيروس بمستقبلات خاصة على سطح الخلية العائلة.'],['الدخول','يحقن الفيروس مادته الوراثية (الأحمر) داخل الخلية، ويبقى غلافه البروتيني في الخارج.'],['التضاعف','تُجبَر الخلية على نسخ المادة الوراثية للفيروس وصنع بروتينات غلافه.'],['التجميع','تتجمع الأجزاء فتتكون فيروسات جديدة كاملة داخل الخلية.'],['التحلل والانطلاق','تنفجر الخلية (تتحلل) وتخرج الفيروسات الجديدة لتصيب خلايا أخرى.']],
  lyso:[['الالتصاق','يلتصق الفيروس بمستقبلات خاصة على سطح الخلية العائلة.'],['الدخول','يحقن الفيروس مادته الوراثية (الأحمر) داخل الخلية.'],['الاندماج','يندمج DNA الفيروس مع DNA الخلية (الأزرق) ويبقى كامنًا دون أن يؤذيها.'],['انقسام الخلية','كلما انقسمت الخلية نُسخ DNA الفيروس معها، فينتقل إلى كل الخلايا الجديدة.'],['التنشيط','قد ينشط DNA الفيروس لاحقًا فينفصل ويدخل دورة التحلل — لذلك تتأخر الأعراض (مثل الهربس).']]};
 let cy='lytic',s=0;
 const c=ctl(el);seg(c,[['lytic','دورة التحلل'],['lyso','دورة الاندماج']],cy,v=>{cy=v;s=0;draw()});
 const x=canvas(el,640,280),cap=mk(el,'div','vcap'),b=ctl(el);
 const pv=btn(b,'→ السابق',()=>{if(s>0){s--;draw()}}),nx=btn(b,'التالي ←',()=>{if(s<4){s++;draw()}},'pri');
 const C=x.C=colors();
 function phage(X,Y,sc,full,rot){x.save();x.translate(X,Y);x.rotate(rot||0);x.scale(sc,sc);x.lineWidth=1.6;x.strokeStyle=C.tx;x.fillStyle=C.card;
  x.beginPath();for(let i=0;i<6;i++){const a=Math.PI/3*i+Math.PI/6;x.lineTo(13*Math.cos(a),-20+13*Math.sin(a))}x.closePath();x.fill();x.stroke();
  if(full){x.strokeStyle=C.bad;x.lineWidth=2;x.beginPath();for(let i=0;i<=12;i++)x.lineTo(-7+i*1.2,-20+3*Math.sin(i*1.3));x.stroke();x.strokeStyle=C.tx;x.lineWidth=1.6}
  x.strokeRect(-3,-7,6,20);x.beginPath();x.moveTo(-3,13);x.lineTo(-11,23);x.moveTo(3,13);x.lineTo(11,23);x.stroke();x.restore()}
 function dna(X,Y,len,col,w){x.save();x.strokeStyle=col;x.lineWidth=w||2.5;x.beginPath();for(let i=0;i<=len;i+=2)x.lineTo(X-len/2+i,Y+4*Math.sin(i/3));x.stroke();x.restore()}
 function host(X,Y,R,ins,broken){x.save();x.lineWidth=2.5;const seg=(a0,a1,col)=>{x.strokeStyle=col;x.beginPath();for(let a=a0;a<=a1+1e-6;a+=.05){const r=R+3*Math.sin(a*14);x.lineTo(X+r*Math.cos(a),Y+r*.7*Math.sin(a))}x.stroke()};
  if(broken){seg(.3,6.0,C.blue)}else if(ins){seg(1.1,6.283,C.blue);seg(0,1.12,C.bad)}else seg(0,6.283,C.blue);x.restore()}
 function cell(X,Y,rx,ry,lysed){x.save();x.fillStyle=C.pl;x.strokeStyle=C.p;x.lineWidth=3;if(lysed)x.setLineDash([22,16]);x.beginPath();x.ellipse(X,Y,rx,ry,0,0,7);if(!lysed)x.fill();x.stroke();x.restore()}
 function draw(){x.clearRect(0,0,640,280);const L=cy==='lytic';
  if(s===3&&!L){cell(165,165,140,80);cell(475,165,140,80);host(195,170,40,1);host(505,170,40,1);T(x,'خليتان جديدتان، في كل منهما DNA الفيروس',320,22,{rtl:1,s:12})}
  else if(s===4&&L){cell(320,170,250,90,1);[[90,66,-.6],[180,42,-.2],[300,38,0],[420,44,.3],[540,66,.6],[600,150,1.2],[40,160,-1.3],[200,255,3],[450,255,3.3]].forEach(([X,Y,r])=>phage(X,Y,.9,1,r))}
  else{cell(320,170,250,90);
   if(s===0)phage(300,59,1.2,1);else if(s<=2&&!(L&&s===2))phage(300,59,1.2,0);
   if(L){host(430,175,45,0,s>=2);if(s===1)dna(300,112,40,C.bad);
    if(s===2){[[160,140],[220,200],[300,150],[260,110],[370,230],[180,210]].forEach(([X,Y])=>dna(X,Y,34,C.bad));phage(470,120,.7,0);phage(200,245,.7,0);phage(530,215,.7,0)}
    if(s===3)[[150,150],[230,200],[300,130],[380,220],[480,120],[540,190]].forEach(([X,Y])=>phage(X,Y,.85,1))}
   else{host(400,175,55,s>=2);if(s===1)dna(300,112,40,C.bad);
    if(s===4){dna(220,170,46,C.bad);phage(150,230,.7,0);T(x,'↩ يدخل دورة التحلل',200,135,{rtl:1,s:13,b:1,c:C.bad})}}}
  T(x,`${s+1} / 5`,20,18,{a:'left',s:12});
  cap.innerHTML=`<b>${s+1}. ${ST[cy][s][0]}</b> — ${ST[cy][s][1]}`;pv.disabled=s===0;nx.disabled=s===4}
 note(el,'الأزرق: DNA الخلية العائلة • الأحمر: المادة الوراثية للفيروس.');draw()}};

/* نمو الجنين شهرًا بشهر */
SIMS.fetus={t:'نمو الجنين شهرًا بشهر',m(el){
 const D=[[0.5,'أقل من 1 g',['يبدأ القلب بالنبض.','تبدأ الأنبوبة العصبية (أصل الدماغ والحبل الشوكي) بالتكوّن.']],
  [3,'≈ 2 g',['تبدأ جميع الأعضاء الرئيسة بالتكوّن.','تظهر الأطراف والأصابع.']],
  [8,'≈ 30 g',['تتكون الأظافر.','يمكن تمييز الأعضاء التناسلية الخارجية.','نهاية أخطر فترة على الجنين.']],
  [15,'≈ 120 g',['يتحرك الجنين وتقوى عظامه.','نمو سريع في الحجم.']],
  [25,'≈ 350 g',['تشعر الأم بحركته.','يغطي جلده شعر ناعم.']],
  [30,'≈ 700 g',['تنفتح العينان.','يزداد الوزن، والرئتان ما زالتا غير ناضجتين.']],
  [38,'≈ 1.2 kg',['يتراكم الدهن تحت الجلد.','ينمو الدماغ بسرعة.']],
  [45,'≈ 2 kg',['يستمر نضج الرئتين.','زيادة سريعة في الوزن.']],
  [50,'≈ 3.3 kg',['تكتمل الرئتان.','يتخذ الجنين عادة وضع الرأس إلى الأسفل استعدادًا للولادة.']]];
 let mo=1;const c=ctl(el);slider(c,'الشهر','',1,9,1,mo,v=>{mo=v;draw()});
 const x=canvas(el,640,150),info=mk(el,'div','fet');const C=x.C=colors();
 function draw(){const [L,W,f]=D[mo-1],tri=mo<=3?0:mo<=6?1:2;x.clearRect(0,0,640,150);
  ['الثلث الأول','الثلث الثاني','الثلث الأخير'].forEach((t,i)=>{const X=620-(i+1)*200+10;x.fillStyle=i===tri?C.p:C.line;x.beginPath();x.roundRect(X,12,190,26,8);x.fill();T(x,t,X+95,25,{rtl:1,b:1,c:i===tri?'#fff':C.mut})});
  const K=11,X0=40;x.strokeStyle=C.mut;x.lineWidth=1;x.beginPath();x.moveTo(X0,120);x.lineTo(X0+50*K,120);x.stroke();
  for(let i=0;i<=50;i+=5){x.beginPath();x.moveTo(X0+i*K,120);x.lineTo(X0+i*K,i%10?126:130);x.stroke();if(!(i%10))T(x,i+' cm',X0+i*K,140,{s:10})}
  x.fillStyle=C.p;x.beginPath();x.roundRect(X0,96,Math.max(4,L*K),16,6);x.fill();
  const r=Math.max(3,L*K*.16);x.fillStyle=C.acc;x.beginPath();x.arc(X0+Math.max(4,L*K)+r+6,104-r+8,r,0,7);x.fill();
  T(x,'≈ '+L+' cm',X0+Math.max(4,L*K)+2*r+14,104,{a:'left',b:1,c:C.tx});
  info.innerHTML=`<b>الشهر ${mo}</b> — الطول ≈ <span dir="ltr">${L} cm</span> • الكتلة <span dir="ltr">${W}</span><ul>${f.map(s=>`<li>${s}</li>`).join('')}</ul>`}
 note(el,'القيم تقريبية وتختلف من جنين لآخر.');draw()}};

/* ================= الخرائط ================= */
const WORLD_URL='https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json',USA_URL='https://cdn.jsdelivr.net/npm/us-atlas@3/states-albers-10m.json';
const TOPO={};
function topo(u){return TOPO[u]||(TOPO[u]=fetch(u).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).catch(e=>{delete TOPO[u];throw e}))}
function topoFeatures(t,obj){const tr=t.transform;
 const arcs=t.arcs.map(a=>{if(!tr)return a;let X=0,Y=0;return a.map(p=>{X+=p[0];Y+=p[1];return [X*tr.scale[0]+tr.translate[0],Y*tr.scale[1]+tr.translate[1]]})});
 const arc=i=>i<0?arcs[~i].slice().reverse():arcs[i],ring=r=>{const o=[];r.forEach((i,k)=>{const a=arc(i);o.push(...(k?a.slice(1):a))});return o};
 return t.objects[obj].geometries.map(g=>({id:g.id,polys:g.type==='Polygon'?[g.arcs.map(ring)]:g.type==='MultiPolygon'?g.arcs.map(p=>p.map(ring)):[]}))}
/* إسقاط ألبرز الذي بُنيت به خريطة الولايات المتحدة (لوضع المدن عليها) */
function albersUSA([lon,lat]){const r=Math.PI/180,y0=29.5*r,n=(Math.sin(y0)+Math.sin(45.5*r))/2,c=1+Math.sin(y0)*(2*n-Math.sin(y0)),r0=Math.sqrt(c)/n;
 const raw=(l,p)=>{const R=Math.sqrt(c-2*n*Math.sin(p))/n,a=l*n;return [R*Math.sin(a),r0-R*Math.cos(a)]};
 const [cx,cy]=raw(-.6*r,38.7*r),[X,Y]=raw((lon+96)*r,lat*r);return [487.5+1300*(X-cx),305-1300*(Y-cy)]}

const AR={'840':'الولايات المتحدة','156':'الصين','392':'اليابان','410':'كوريا الجنوبية','158':'تايوان','356':'الهند','076':'البرازيل','484':'المكسيك','702':'سنغافورة','344':'هونغ كونغ',
 '056':'بلجيكا','250':'فرنسا','276':'ألمانيا','380':'إيطاليا','442':'لوكسمبورغ','528':'هولندا','208':'الدنمارك','372':'أيرلندا','826':'المملكة المتحدة','300':'اليونان','620':'البرتغال','724':'إسبانيا','040':'النمسا','246':'فنلندا','752':'السويد','196':'قبرص','203':'التشيك','233':'إستونيا','348':'المجر','428':'لاتفيا','440':'ليتوانيا','470':'مالطا','616':'بولندا','703':'سلوفاكيا','705':'سلوفينيا','100':'بلغاريا','642':'رومانيا','191':'كرواتيا'};
const DOTS={'702':[103.82,1.35],'344':[114.17,22.32],'470':[14.44,35.9],'442':[6.13,49.75]};
const EU_JOIN=[['1951',['056','250','276','380','442','528']],['1973',['208','372','826']],['1981',['300']],['1986',['620','724']],['1995',['040','246','752']],['2004',['196','203','233','348','428','440','470','616','703','705']],['2007',['100','642']],['2013',['191']]];
const EU27=EU_JOIN.flatMap(e=>e[1]).filter(i=>i!=='826');
const BH={p:[50.55,26.07],n:'البحرين',info:'نحن هنا 📍',c:'#d64545'};
const legend=items=>`<div class="legend">${items.map(([c,t])=>`<span><i style="background:${c}"></i>${t}</span>`).join('')}</div>`;

/* خريطة قابلة للضغط مع اختبار «أين تقع؟»
   cfg: url, obj, bbox[lon0,lat0,lon1,lat1] أو proj للخرائط الجاهزة، fill(id)→{c,n,g}|null، dots[], markers[{p,n,info,c,q}], click(id)→html، quiz:false */
function mapView(el,cfg){
 const top=mk(el,'div','simctl'),box=mk(el,'div','map','<p class="sub">جارٍ تحميل الخريطة…</p>'),info=mk(el,'div','mapinfo',cfg.hint||'اضغط على دولة ملوّنة لمعرفة اسمها.');
 const api={update(){},info};let Q=null,svg;
 if(cfg.quiz!==false)btn(top,'🎯 اختبرني: أين تقع؟',()=>startQuiz(),'pri');
 topo(cfg.url).then(t=>{
  let W,H,P;if(cfg.bbox){const [a,b,c,d]=cfg.bbox,k=Math.cos((b+d)/2*Math.PI/180);W=1000;H=Math.round(W*(d-b)/((c-a)*k));P=([lon,lat])=>[(lon-a)/(c-a)*W,(d-lat)/(d-b)*H]}else{W=975;H=610;P=p=>p}
  const feats=topoFeatures(t,cfg.obj).filter(f=>f.id!=='010');
  /* حلقة تعبر خط الطول 180 تُقسم حتى لا يظهر خط أفقي عبر الخريطة */
  const ring=r=>{let s='',cut=false;r.forEach((p,i)=>{const q=P(p),j=i&&cfg.bbox&&Math.abs(p[0]-r[i-1][0])>180;if(j)cut=true;s+=(i&&!j?'L':'M')+q[0].toFixed(1)+','+q[1].toFixed(1)});return cut?s:s+'Z'};
  const d=f=>f.polys.map(poly=>poly.map(ring).join('')).join('');
  const mp=m=>cfg.bbox?P(m.p):albersUSA(m.p);
  box.innerHTML=`<svg class="mapsvg" viewBox="0 0 ${W} ${H}">${feats.map(f=>`<path data-id="${f.id}" d="${d(f)}"><title></title></path>`).join('')}
   ${(cfg.dots||[]).map(id=>{const q=P(DOTS[id]);return `<circle class="dot" data-id="${id}" cx="${q[0]}" cy="${q[1]}" r="7"><title></title></circle>`}).join('')}
   ${(cfg.markers||[]).map((m,i)=>{const q=mp(m);return `<g class="mk" data-m="${i}"><circle cx="${q[0]}" cy="${q[1]}" r="8" style="fill:${m.c||'#d64545'}"/><text x="${q[0]}" y="${m.below?q[1]+30:q[1]-14}" text-anchor="${q[0]<130?'start':q[0]>W-130?'end':'middle'}">${m.n}</text></g>`}).join('')}</svg>`;
  svg=box.querySelector('svg');
  api.update=()=>svg.querySelectorAll('[data-id]').forEach(e=>{const f=cfg.fill(e.dataset.id);e.style.fill=f?f.c:'';e.classList.toggle('on',!!f);e.querySelector('title').textContent=f&&f.n||''});
  api.update();
  svg.addEventListener('click',ev=>{const e=ev.target.closest('[data-id],[data-m]');if(!e)return;const id=e.dataset.id,mi=e.dataset.m;
   if(Q)return check(id,mi);
   if(mi!=null){const m=cfg.markers[mi];info.innerHTML=`<b>${m.n}</b>${m.info?' — '+m.info:''}`;return}
   if(cfg.click){info.innerHTML=cfg.click(id);return}
   const f=cfg.fill(id);info.innerHTML=f?`<b>${f.n}</b>${f.g?' — '+f.g:''}`:'هذه الدولة ليست من دول هذا الدرس.'});
 }).catch(()=>{box.innerHTML='<p class="sub">تعذّر تحميل الخريطة. تأكد من اتصالك بالإنترنت ثم أعد فتح الدرس.</p>'});
 function items(){const out=[],seen=new Set();
  if(svg)svg.querySelectorAll('[data-id].on').forEach(e=>{const id=e.dataset.id,f=cfg.fill(id);if(f&&f.n&&!seen.has(id)){seen.add(id);out.push({n:f.n,id})}});
  (cfg.markers||[]).forEach((m,i)=>{if(m.q)out.push({n:m.n,m:String(i)})});return out}
 function ask(){info.innerHTML=`🎯 (${Q.i+1}/${Q.items.length}) أين تقع <b>${Q.items[Q.i].n}</b>؟ اضغط عليها في الخريطة.`}
 function startQuiz(){if(!svg)return;const it=shuf(items()).slice(0,5);if(!it.length)return;Q={items:it,i:0,c:0,busy:0};ask()}
 function check(id,mi){if(Q.busy)return;const it=Q.items[Q.i],ok=it.id!=null?id===it.id:mi===it.m;if(ok)Q.c++;
  const sel=it.id!=null?`[data-id="${it.id}"]`:`[data-m="${it.m}"]`;svg.querySelectorAll(sel).forEach(e=>e.classList.add('flash'));
  info.innerHTML=ok?`✔ صحيح! هذه <b>${it.n}</b>.`:`✘ ليست هذه. <b>${it.n}</b> هي الوامضة.`;Q.busy=1;
  later(()=>{svg.querySelectorAll('.flash').forEach(e=>e.classList.remove('flash'));if(!Q)return;Q.busy=0;Q.i++;
   if(Q.i>=Q.items.length){info.innerHTML=`انتهى الاختبار — النتيجة: <b>${Q.c} / ${Q.items.length}</b>`;Q=null}else ask()},1500)}
 return api}

SIMS.mapPoles={t:'خريطة الأقطاب الاقتصادية',m(el){
 const G=[['#3b6fd8','الولايات المتحدة',['840']],['#8e5bd6','الاتحاد الأوروبي',EU27],['#d9822b','شرق آسيا',['156','392','410','158']]];
 mk(el,'div','',legend(G.map(g=>[g[0],g[1]])));
 mapView(el,{url:WORLD_URL,obj:'countries',bbox:[-170,-58,190,80],dots:['442','470'],markers:[BH],
  fill:id=>{const g=G.find(g=>g[2].includes(id));return g?{c:g[0],n:AR[id],g:g[1]}:null}})}};

SIMS.mapNIC={t:'خريطة الدول حديثة التصنيع',m(el){
 const G=[['#d9822b','النمور الآسيوية',['410','158','702','344']],['#0e9f8e','دول حديثة التصنيع أخرى',['076','484','356','156']]];
 mk(el,'div','',legend(G.map(g=>[g[0],g[1]])));
 mapView(el,{url:WORLD_URL,obj:'countries',bbox:[-170,-58,190,80],dots:['702','344'],markers:[BH],
  fill:id=>{const g=G.find(g=>g[2].includes(id));return g?{c:g[0],n:AR[id],g:g[1]}:null}})}};

SIMS.mapEU={t:'كيف كبر الاتحاد الأوروبي؟',m(el){
 const STEPS=[['1951','المجموعة الأوروبية للفحم والصلب: 6 دول مؤسسة.'],['1957','معاهدة روما: السوق الأوروبية المشتركة.'],['1973','انضمام الدنمارك وأيرلندا والمملكة المتحدة.'],['1981','انضمام اليونان.'],['1986','انضمام إسبانيا والبرتغال.'],['1992','معاهدة ماستريخت: تأسيس الاتحاد الأوروبي.'],['1995','انضمام النمسا وفنلندا والسويد.'],['2002','بدء تداول عملات اليورو الورقية والمعدنية.'],['2004','أكبر توسع: انضمام 10 دول.'],['2007','انضمام بلغاريا ورومانيا.'],['2013','انضمام كرواتيا.'],['2020','خروج المملكة المتحدة (بريكست).']];
 let si=0;const yr=()=>+STEPS[si][0];
 const joined=id=>{const e=EU_JOIN.find(e=>e[1].includes(id));return e?+e[0]:null};
 const c=ctl(el),cap=mk(el,'div','vcap');
 const s=slider(c,'السنة','',0,STEPS.length-1,1,0,v=>{si=v;upd()});s.previousElementSibling.querySelector('b').textContent=STEPS[0][0];
 mk(el,'div','',legend([['#0e9f8e','دول أعضاء'],['#d9822b','انضمت في هذه السنة'],['#d64545','خرجت']]));
 const map=mapView(el,{url:WORLD_URL,obj:'countries',bbox:[-25,33,45,71],dots:['442','470'],hint:'حرّك شريط السنة لترى الدول الأعضاء، واضغط على دولة لمعرفة اسمها وسنة انضمامها.',
  fill:id=>{const j=joined(id),y=yr();if(j==null||j>y)return null;if(id==='826'&&y>=2020)return {c:'#d64545',n:AR[id],g:'انضمت 1973 وخرجت 2020'};
   return {c:j===y?'#d9822b':'#0e9f8e',n:AR[id],g:'عضو منذ '+j}}});
 function upd(){s.previousElementSibling.querySelector('b').textContent=STEPS[si][0];const n=Object.keys(AR).filter(id=>{const j=joined(id);return j!=null&&j<=yr()&&!(id==='826'&&yr()>=2020)}).length;
  cap.innerHTML=`<b>${STEPS[si][0]}</b> — ${STEPS[si][1]} <span class="sub">(عدد الدول الأعضاء: ${n})</span>`;map.update()}
 upd()}};

SIMS.mapUSA={t:'أحزمة الإنتاج في الولايات المتحدة',m(el){
 const B=[['حزام الصناعة','#3b6fd8',['36','42','34','25','09','44','39','26','17','18','55'],'الشمال الشرقي ومنطقة البحيرات: مركز تقليدي للصناعات الثقيلة.'],
  ['حزام الشمس','#d9822b',['06','04','32','35','48','40','05','22','28','01','13','12','45','37','47'],'الجنوب والغرب: صناعات حديثة كالطيران والإلكترونيات والتقنية.'],
  ['حزام الذرة','#c9a227',['19','17','18','39','31','27','29','46'],'في وسط البلاد.'],
  ['حزام القمح','#8e5bd6',['20','38','40','30','31','46','08','53'],'في السهول الوسطى.'],
  ['حزام القطن','#c94f7c',['48','13','28','05','01','37','22','45','47'],'في الجنوب.']];
 let L=0;const c=ctl(el),cap=mk(el,'div','vcap');
 seg(c,B.map((b,i)=>[i,b[0]]),0,v=>{L=v;upd()});
 const map=mapView(el,{url:USA_URL,obj:'states',quiz:false,hint:'اختر حزامًا من الأزرار، واضغط على أي ولاية لترى الأحزمة التي تقع فيها.',
  markers:[{p:[-121.89,37.34],n:'وادي السيليكون',info:'مركز شركات التقنية في كاليفورنيا.',c:'#d64545'},{p:[-74.01,40.71],n:'نيويورك',info:'وول ستريت: من أكبر الأسواق المالية في العالم.',c:'#d64545'}],
  fill:id=>B[L][2].includes(id)?{c:B[L][1],n:B[L][0]}:null,
  click:id=>{const h=B.filter(b=>b[2].includes(id)).map(b=>b[0]);return h.length?'هذه الولاية ضمن: <b>'+h.join('، ')+'</b>':'هذه الولاية ليست ضمن الأحزمة المذكورة في الدرس.'}});
 function upd(){cap.innerHTML=`<b style="color:${B[L][1]}">${B[L][0]}</b> — ${B[L][3]}`;map.update()}
 upd()}};

SIMS.mapBrazil={t:'خريطة البرازيل',m(el){
 mapView(el,{url:WORLD_URL,obj:'countries',bbox:[-82,-35,-30,8],hint:'اضغط على مدينة لمعرفة أهميتها.',
  markers:[{p:[-46.63,-23.55],below:1,n:'ساو باولو',info:'أكبر مركز صناعي في البرازيل (الجنوب الشرقي).',q:1},{p:[-43.2,-22.9],n:'ريو دي جانيرو',info:'مدينة صناعية وسياحية في الجنوب الشرقي.',q:1},{p:[-47.9,-15.8],n:'برازيليا',info:'العاصمة.',q:1},{p:[-60.02,-3.1],n:'ماناوس',info:'في قلب غابات الأمازون.',q:1,c:'#1d9a5b'}],
  fill:id=>id==='076'?{c:'#a7d8b8',n:'البرازيل',g:'أكبر دول أمريكا الجنوبية مساحة وسكانًا'}:null})}};
