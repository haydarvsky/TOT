/* ═══ دورة ToT — محرّك العرض: تنقّل، خطوات كشف، مؤقّتات، كيو آر، بثّ حيّ ═══ */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const KC=['#D97706','#1E7A46','#B4513E','#2E6F8E','#083528'];
const PAL=['#D97706','#1E7A46','#B4513E','#083528','#E9A94F','#2E6F8E'];

/* ── الأيقونات ── */
const IC={
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12.5h5"/>',
eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
ear:'<path d="M7 9a5.5 5.5 0 1 1 10.4 2.5c-.9 1.7-2.4 2.3-2.9 4-.5 1.900-1.300 3.500-3.500 3.500A3 3 0 0 1 8 16"/><path d="M10 9.500a2.500 2.500 0 0 1 5 0c0 1.500-1.500 1.800-2 3"/>',
hand:'<path d="M8 12V5.500a1.500 1.500 0 0 1 3 0V11m0-6.500a1.500 1.500 0 0 1 3 0V11m0-4.500a1.500 1.500 0 0 1 3 0V12m0-2.500a1.500 1.500 0 0 1 3 0V15a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.800-3L3.800 15a1.700 1.700 0 0 1 2.700-2L8 14.500"/>',
book:'<path d="M12 6c-2-1.500-5-2-8-1.500v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500v-13C17 4 14 4.500 12 6zM12 6v13"/>',
bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.300 1 2.100h5c0-.8.4-1.600 1-2.100A6 6 0 0 0 12 3z"/>',
flag:'<path d="M5 21V4M5 4c4-2 7 2 13 0v9c-6 2-9-2-13 0"/>',
check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.500l3 3 5.500-6.500"/>',
star:'<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900-4.300-4.100 5.900-.8z"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',
play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.500v7l5.500-3.500z"/>',
puzzle:'<path d="M10 4h4v3a1.800 1.800 0 1 0 3.500 0h2.500v5h-2.500a1.800 1.800 0 1 0 0 3.500H20V20h-5v-2.500a1.800 1.800 0 1 0-3.500 0V20H4v-5h2.500a1.800 1.800 0 1 0 0-3.500H4V7h6z"/>',
map:'<path d="M9 4L3 6.500v13.500l6-2.500 6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20"/>',
heart:'<path d="M12 20s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 7.500 2.800C19.500 15.400 12 20 12 20z"/>',
brain:'<path d="M9.500 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 1.500 4.500A3 3 0 0 0 12 18V6.500A2.500 2.500 0 0 0 9.500 4zM14.500 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-1.500 4.500A3 3 0 0 1 12 18"/>',
compass:'<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>',
layers:'<path d="M12 3l9 5-9 5-9-5zM3 12.500l9 5 9-5M3 16.500l9 5 9-5"/>',
pen:'<path d="M4 20l1-4.500L16.500 4a2.100 2.100 0 0 1 3 3L8 18.500zM14 6.500l3 3"/>',
search:'<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>',
bridge:'<path d="M2 17h20M2 9c5 0 5 5 10 5s5-5 10-5M6 11.500V17M12 14v3M18 11.500V17M2 6v14M22 6v14"/>',
chart:'<path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-7"/>',
coffee:'<path d="M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h1.500a2.500 2.500 0 0 1 0 5H17M8 3c0 1.500 1 1.500 1 3M12 3c0 1.500 1 1.500 1 3"/>',
rocket:'<path d="M12 15l-3-3c.5-4 3-8 9-9 -1 6-5 8.500-9 9zM9 12l-4 1 2.500-4.500M12 15l-1 4 4.500-2.500M6.500 17.500c-1 1-1.500 3-1.500 3s2-.5 3-1.500"/><circle cx="14.500" cy="9.500" r="1.300"/>',
shield:'<path d="M12 3l8 3v6c0 4.500-3.400 7.800-8 9-4.600-1.200-8-4.500-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>',
question:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.600 2.600 0 1 1 3.600 2.400c-.7.400-1.100 1-1.100 1.800M12 17v.2"/>',
volume:'<path d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
body:'<circle cx="12" cy="4.500" r="2.200"/><path d="M5 9h14M12 9v6M12 15l-3.500 6M12 15l3.500 6"/>',
repeat:'<path d="M4 11a7 7 0 0 1 12-4.500L19 9M19 4v5h-5M20 13a7 7 0 0 1-12 4.500L5 15M5 20v-5h5"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.500" cy="6" r="1"/><circle cx="4.500" cy="12" r="1"/><circle cx="4.500" cy="18" r="1"/>',
key:'<circle cx="8" cy="15" r="4.500"/><path d="M11.500 11.500L20 3M16 7l3 3M13.500 9.500l2 2"/>',
gift:'<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1.500-4-6-3.500-5-1s5 1 5 1zM12 7c1.500-4 6-3.500 5-1s-5 1-5 1z"/>',
phone:'<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18.500h2"/>',
smile:'<circle cx="12" cy="12" r="9"/><path d="M8.500 14a4 4 0 0 0 7 0M9 9.500v.2M15 9.500v.2"/>',
alert:'<path d="M12 3.500l9.500 16.500h-19zM12 10v4.500M12 17.500v.2"/>',
scale:'<path d="M12 4v16M7 20h10M5 7h14M5 7l-2.500 6a3 3 0 0 0 5 0zM19 7l-2.500 6a3 3 0 0 0 5 0z"/>',
zap:'<path d="M13 2.500L4.500 13.500H11l-1 8 8.500-11H12z"/>',
sprout:'<path d="M12 21v-9M12 12c0-4-3-6-7.500-6 0 4 3 6 7.500 6zM12 14.500c0-3.500 2.500-5.500 7-5.500 0 3.500-2.500 5.500-7 5.500z"/>',
link:'<path d="M10 14a4.500 4.500 0 0 0 6.400 0l3-3a4.500 4.500 0 0 0-6.400-6.400l-1 1M14 10a4.500 4.500 0 0 0-6.400 0l-3 3a4.500 4.500 0 0 0 6.400 6.400l1-1"/>',
ticket:'<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4zM14 6v12"/>',
story:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6"/>',
image:'<rect x="3" y="5" width="18" height="14" rx="2.500"/><circle cx="8.500" cy="10" r="1.500"/><path d="M21 16l-5-5-8 8"/>',
hash:'<path d="M9 4L7 20M17 4l-2 16M4 9h16M3.500 15h16"/>',
door:'<path d="M6 21V4h10v17M3 21h18M13 12.500v.2"/>',
moon:'<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>',
shuffle:'<path d="M3 7h3.500c5 0 6 10 11 10H21M21 17l-3-3M21 17l-3 3M3 17h3.500c1.500 0 2.600-.9 3.600-2.200M21 7h-3.500c-1.500 0-2.600.9-3.600 2.200M21 7l-3-3M21 7l-3 3"/>'
};
function icons(root=document){$$('.ic[data-i]',root).forEach(e=>{if(!e.firstChild)e.innerHTML=`<svg viewBox="0 0 24 24">${(IC[e.dataset.i]||IC.star).replace(/(\d)00\b/g,'$1')}</svg>`})}

/* ── الهيكل ── */
const stage=$('#stage'),slides=$$('.slide');
stage.insertAdjacentHTML('beforeend',`
<div class="chrome" id="top"><div class="brand"><span class="sdm"><img src="tot/img/sadeem-mark.png" alt="سديم"></span><b class="x">×</b><i class="logo"></i>مدرّب معتمد ToT<small>${document.body.dataset.day||''}</small></div><div class="slot"><span id="sec"></span><span class="t" id="tm"></span></div></div>
<div class="chrome" id="bot"><span>أ. حيدر المعاتيق — منصة سديم للتدريب</span><div id="nav"><button id="bp" aria-label="السابق"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><span id="count"></span><button id="bn" aria-label="التالي"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button></div></div>
<div id="prog"></div><div id="help">→ ← تنقّل &nbsp; G الفهرس &nbsp; F ملء الشاشة &nbsp; T المؤقّت</div>
<div id="qrov"><div class="q"></div><b></b><span></span></div><div id="zoomov"><div></div></div>`);
document.body.insertAdjacentHTML('beforeend','<div id="ov"><div class="gd"></div></div>');
slides.forEach(s=>{$$('.a',s).forEach((e,i)=>e.style.setProperty('--i',e.dataset.i2||i));
  $$('.orbit',s).forEach(o=>{const n=$$('.nd',o);o.style.setProperty('--n',n.length);n.forEach((e,i)=>e.style.setProperty('--k',i))});
  $$('.stairs .st,.tbar .sg',s).forEach(e=>e.style.setProperty('--k',[...e.parentNode.children].indexOf(e)))});
document.querySelectorAll('[data-c]').forEach(e=>e.style.setProperty('--c',e.dataset.c));
icons();
let cur=0,step=0;
const maxStep=s=>Math.max(0,...$$('[data-s]',s).map(e=>+e.dataset.s));
function showSteps(s,n){$$('[data-s]',s).forEach(e=>e.classList.toggle('shown',+e.dataset.s<=n));s.dataset.step=n;s.dispatchEvent(new CustomEvent('step',{detail:n}))}
function go(i,full){
  if(i<0||i>=slides.length)return;
  slides[cur].classList.remove('on');cur=i;const s=slides[cur];
  step=full?maxStep(s):0;showSteps(s,step);
  void s.offsetWidth;s.classList.add('on');
  stage.classList.toggle('isdark',s.classList.contains('dark'));
  $('#sec').textContent=s.dataset.sec||'';$('#tm').textContent=s.dataset.t||'';
  $('#count').textContent=ar(cur+1)+' / '+ar(slides.length);
  $('#prog').style.width=((cur+1)/slides.length*100)+'%';
  $$('[data-count]',s).forEach(countUp);
  history.replaceState(null,'','#'+(cur+1));
  liveKick();s.dispatchEvent(new Event('enter'));
}
function next(){const s=slides[cur];if(step<maxStep(s)){showSteps(s,++step)}else go(cur+1)}
function prev(){if(step>0){showSteps(slides[cur],--step)}else go(cur-1,true)}
$('#bn').onclick=next;$('#bp').onclick=prev;
addEventListener('keydown',e=>{
  if(e.target.matches('input,textarea'))return;
  if(['ArrowLeft','PageDown',' ','Enter'].includes(e.key)){e.preventDefault();next()}
  else if(['ArrowRight','PageUp','Backspace'].includes(e.key)){e.preventDefault();prev()}
  else if(e.key==='Home')go(0);else if(e.key==='End')go(slides.length-1);
  else if(/^[gGل]$/.test(e.key))ovToggle();
  else if(/^[fFب]$/.test(e.key)){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}
  else if(/^[tTف]$/.test(e.key)){const t=$('.timer',slides[cur]);t&&t.click()}
  else if(e.key==='Escape'){$('#qrov').classList.remove('on');$('#zoomov').classList.remove('on');$('#ov').classList.remove('on')}
});
let tx=null;addEventListener('touchstart',e=>tx=e.touches[0].clientX);
addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;if(dx>70)next();else if(dx<-70)prev();tx=null});
function fit(){stage.style.setProperty('--k',Math.min(innerWidth/1280,innerHeight/720))}
addEventListener('resize',fit);fit();
/* الفهرس */
const gd=$('#ov .gd');
slides.forEach((s,i)=>{const b=document.createElement('button');b.innerHTML=`<small>${ar(i+1)}${s.dataset.t?' — '+s.dataset.t:''}</small>${esc(s.dataset.n||s.dataset.sec||'')}`;if(s.classList.contains('div'))b.classList.add('sec');b.onclick=()=>{go(i);ovToggle()};gd.appendChild(b)});
function ovToggle(){const o=$('#ov');o.classList.toggle('on');$$('button',gd).forEach((b,i)=>b.classList.toggle('cur',i===cur))}
/* عدّاد */
function countUp(e){const to=+e.dataset.count,t0=performance.now(),d=1300;(function f(t){const p=Math.min(1,(t-t0)/d),v=Math.round(to*(1-Math.pow(1-p,3)));e.textContent=ar(v)+(e.dataset.suf||'');p<1&&requestAnimationFrame(f)})(t0)}

/* ── تفاعلات عامة ── */
$$('.flip').forEach(f=>f.onclick=()=>f.classList.toggle('f'));
$$('[data-pick]').forEach(g=>{ /* مجموعة عناصر تُظهر شرحاً في لوحة .info */
  const tgt=$(g.dataset.pick),its=$$('[data-h]',g);
  const sel=e=>{its.forEach(x=>x.classList.toggle('sel',x===e));tgt.style.setProperty('--c',e.dataset.c||getComputedStyle(e).getPropertyValue('--c')||'#D97706');
    tgt.innerHTML=`<h3>${e.dataset.h}</h3><p>${e.dataset.p||''}</p>${e.dataset.ex?`<div class="ex">${e.dataset.ex}</div>`:''}`;tgt.animate([{opacity:.2,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})};
  its.forEach(e=>e.onclick=ev=>{ev.stopPropagation();sel(e)});its[0]&&sel(its[0]);
});
$$('[data-toggle]').forEach(b=>b.onclick=()=>{$$(b.dataset.toggle).forEach(x=>x.classList.toggle('shown'))});

/* ── المؤقّت ── */
let AC;function beep(n=3){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();for(let i=0;i<n;i++){const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=i===n-1?880:660;o.connect(g);g.connect(AC.destination);const t=AC.currentTime+i*.32;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.25,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.28);o.start(t);o.stop(t+.3)}}catch(e){}}
function mkTimer(el){
  const C=2*Math.PI*45;let total=Math.round(parseFloat(el.dataset.min)*60),left=total,iv=null;
  el.innerHTML=`<div class="rg"><svg viewBox="0 0 100 100"><circle class="tk" cx="50" cy="50" r="45"/><circle class="fg" cx="50" cy="50" r="45" stroke-dasharray="${C}" stroke-dashoffset="0"/></svg><div class="tx"></div></div><small>${el.dataset.label||'اضغط للبدء'}</small>`;
  const fg=$('.fg',el),tx=$('.tx',el),sm=$('small',el);
  const paint=()=>{tx.textContent=ar(Math.floor(left/60))+':'+ar(String(left%60).padStart(2,'0'));fg.style.strokeDashoffset=C*(1-left/total);el.classList.toggle('low',left<=Math.min(30,total*.2)&&left>0&&!!iv)};
  const stop=()=>{clearInterval(iv);iv=null;el.classList.remove('run')};
  el.reset=(m)=>{stop();if(m)total=Math.round(m*60);left=total;el.classList.remove('end','low');sm.textContent=el.dataset.label||'اضغط للبدء';paint()};
  el.start=()=>{if(iv)return;if(left<=0)left=total;el.classList.remove('end');el.classList.add('run');sm.textContent='اضغط للإيقاف — نقرتان للإعادة';
    iv=setInterval(()=>{left--;paint();if(left<=0){stop();el.classList.add('end');sm.textContent='انتهى الوقت';beep();el.dispatchEvent(new Event('done'))}},1000)};
  el.onclick=()=>iv?(stop(),sm.textContent='متوقف — اضغط للمتابعة'):el.start();
  el.ondblclick=()=>el.reset();paint();
}
$$('.timer').forEach(mkTimer);

/* ── QR ── */
function qrUrl(e){const u=new URL(e.dataset.href||'m.html',TOT.BASE);if(e.dataset.a)u.searchParams.set('a',e.dataset.a);u.searchParams.set('s',TOT.SES);return u.href}
function qrSvg(t){const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let p='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))p+=`M${c} ${r}h1v1h-1z`;return `<svg viewBox="-1 -1 ${n+2} ${n+2}" shape-rendering="crispEdges"><path fill="#083528" d="${p}"/></svg>`}
$$('.qr').forEach(e=>{const u=qrUrl(e);e.innerHTML=qrSvg(u);e.title=u;
  e.onclick=ev=>{ev.stopPropagation();const o=$('#qrov');$('.q',o).innerHTML=qrSvg(u);$('b',o).textContent=e.dataset.cap||'امسح الرمز بكاميرا تلفونك';$('span',o).textContent=u.replace(/^https?:\/\//,'');o.classList.add('on')}});
$('#qrov').onclick=()=>$('#qrov').classList.remove('on');
$('#zoomov').onclick=()=>$('#zoomov').classList.remove('on');
$$('a[data-ses]').forEach(a=>{const u=new URL(a.getAttribute('href'),location.href);u.searchParams.set('s',TOT.SES);a.href=u.href});

/* ── البثّ الحيّ ── */
let DATA=[],liveT=null,liveBusy=false,firstLoad=true;const seen=new Set();
const rowsOf=a=>DATA.filter(d=>d.a===a);
function demoData(){
  const N=['سارة','محمد','فاطمة','علي','نور','يوسف','زينب','أحمد','مريم','حسين','دانة','خالد','ريم','جاسم'],
   F=['المحاسبة','التمريض','التصوير','الموارد البشرية','البرمجة','الإسعافات','التسويق','اللغة العربية','الإدارة','التصميم','المبيعات','التغذية','الخط العربي','القانون'],
   M=['قراءة القوائم المالية','قياس العلامات الحيوية','تصوير المنتجات بالتلفون','إجراء مقابلة التوظيف','كتابة أول دالة','الإنعاش القلبي الرئوي','كتابة إعلان مقنع','التشكيل الصحيح','إدارة اجتماع قصير','اختيار الألوان','إغلاق الصفقة','قراءة الملصق الغذائي','رسم حرف النون','صياغة عقد بسيط'],
   W=['ملهم','واضح','ممتع','متمكّن','قريب','ملهم','منظّم','صبور','ملهم','واضح','مرح','ممتع','واضح','ملهم'],
   H=['أن يقرأ المشارك قائمة الدخل ويستخرج منها صافي الربح خلال خمس دقائق بلا أخطاء','أن يقيس المشارك ضغط الدم يدوياً لزميله بفارق لا يتجاوز ٥ ملم عن قراءة المدرب','أن يلتقط المشارك ثلاث صور لمنتج واحد بإضاءة النافذة تستوفي قائمة المعايير','أن يصوغ المشارك خمسة أسئلة سلوكية لمقابلة توظيف وفق نموذج STAR خلال عشر دقائق','أن يكتب المشارك دالة تجمع رقمين وتعمل بلا أخطاء من أول تشغيل','أن يؤدي المشارك ثلاثين ضغطة صدرية على الدمية بالعمق والإيقاع الصحيحين'];
  const n=Math.min(N.length,4+Math.floor((Date.now()-demoT0)/1600)),out=[];
  for(let i=0;i<n;i++){const u='u'+i,b={u,n:N[i],ts:i};
    out.push({...b,id:'t'+i,a:'taaruf',d:{f:F[i],m:M[i],e:(i*7)%4,w:W[i]}});
    if(i<H.length)out.push({...b,id:'h'+i,a:'hadaf',d:{h:H[i],d:i%3}});
    if(i<5){const T=TOPICS[i],wr=(o,k)=>(o.b+k)%3;
      out.push({...b,id:'b'+i,a:'bidaya',d:{tp:i,m:T.t,h:[wr(T.hook,1),T.hook.b,wr(T.hook,2),wr(T.hook,1),T.hook.b][i],q2:[1,2,0,1,2][i],a:[T.act.b,wr(T.act,1),wr(T.act,2),T.act.b,wr(T.act,1)][i],v:[wr(T.chk,1),wr(T.chk,2),T.chk.b,wr(T.chk,1),wr(T.chk,2)][i],q5:[0,0,0,1,0][i],w:[0,2,2,3,0][i],c:[35,50,25,60,40][i]}});
      if(i<4)out.push({...b,id:'e'+i,a:'baad',d:{tp:i,m:T.t,h:T.hook.b,q2:2,a:T.act.b,v:[T.chk.b,T.chk.b,T.chk.b,wr(T.chk,1)][i],q5:1,c:[80,85,70,90][i],z:[3,4,3,4][i]}});
      out.push({...b,id:'n'+i,a:'nashat',d:{tp:i,m:T.t,t:[0,0,1,0,2][i],w:[1,1,2,1,0][i],m2:0,n:[0,1,3,1,2][i],v:[2,0,2,1,3][i]}})}
    if(i<5){const T=TOPICS[i],el=Math.floor((Date.now()-demoT0)/2600);
      out.push({...b,id:'k'+i,a:'haqiba',d:{m:T.t,p:[0,1,2,3,4].map(j=>+(j<Math.min(5,el-i+[3,2,4,1,3][i]))),f:7}});
      out.push({...b,id:'a1'+i,a:'ai1',d:{p:[1,0,1,2,3][i],u:[0,1,2,1,3][i],w:[2,0,2,4,1][i],q1:[0,1,0,0,1][i],q2:[0,1,0,1,0][i],q3:[0,1,1,0,1][i],c:[20,45,30,35,60][i]}});
      if(i<4)out.push({...b,id:'a2'+i,a:'ai2',d:{q1:1,q2:0,q3:[1,1,1,0][i],c:[80,90,75,85][i],z:[3,4,3,4][i]}})}
    out.push({...b,id:'z'+i,a:'tazkira',d:{x:['الهدف يُرى ويُقاس','لماذا قبل ماذا','النشاط يخدم الهدف','وزّع الدقائق قبل الدخول'][i%4],q:i%3?'':'كيف أختصر الشرح؟',z:2+i%3}});
    out.push({...b,id:'q'+i,a:'qalaq',d:{c:[0,1,0,2,3,0,1,4,2,0,5,1,0,3][i],z:1+i%4}});
    out.push({...b,id:'m'+i,a:'mawqif',d:{a:[1,1,0,1,2,1][i%6],b:[1,0,1,1][i%4],c:[1,1,0,1,1,2][i%6]}});
    for(let p=0;p<3;p++)if(i!==p)out.push({...b,id:'r'+i+p,a:'rajia',d:{p:N[p],r:CRIT.map((_,k)=>3+((i+k+p)%3)),g:['بدأ بسؤال شدّ الجميع','ربط المثال بعملنا اليومي','نشاطه قصير ومرتبط بالهدف'][(i+p)%3],i:['ليته ترك وقتاً أطول للتطبيق','ليته خفّف سرعة الكلام',''][(i+p)%3]}});
  }
  return out;
}
const demoT0=Date.now();
async function liveFetch(){
  if(liveBusy)return;liveBusy=true;
  try{DATA=TOT.DEMO?demoData():await fsAll();stage.classList.remove('offline')}catch(e){stage.classList.add('offline')}
  liveBusy=false;liveRender();firstLoad=false;
}
function liveKick(){
  clearInterval(liveT);liveT=null;
  if(liveEls().length){liveFetch();liveT=setInterval(liveFetch,TOT.DEMO?1800:4000)}
}
function liveEls(){const s=slides[cur];return (s.dataset.live?[s]:[]).concat($$('[data-live]',s))}
function liveRender(){liveEls().forEach(e=>{const f=W[e.dataset.live];f&&f(e,rowsOf(e.dataset.a))})}
function hue(s){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return PAL[h%PAL.length]}
function emptyMsg(e,t){if(!$('.empty',e))e.innerHTML=`<span class="empty">${t||'بانتظار أول مشاركة'} <i></i><i></i><i></i></span>`}
function sync(box,rows,html,cls){ /* إضافة/تحديث/حذف عناصر بلا إعادة رسم كامل */
  const em=$('.empty',box);em&&em.remove();const ids=new Set(rows.map(r=>r.id));
  [...box.children].forEach(c=>{if(!ids.has(c.dataset.id))c.remove()});
  rows.forEach(r=>{let c=[...box.children].find(x=>x.dataset.id===r.id);const h=html(r);
    if(!c){c=document.createElement('div');c.className=cls;c.dataset.id=r.id;box.prepend(c)}
    if(c._h!==h){c.innerHTML=h;c._h=h;c.style.setProperty('--c',hue(r.n||r.id))}});
}
const qRight=(a,r,k)=>{const A=ACTS[a],f=A.f.find(x=>x.k===k);if(f&&f.by){const T=TOPICS[r.d.tp];return !!T&&r.d[k]===T[f.by].b}return r.d[k]===A.best[k]};
const W={
  count(e,rows){const v=ar(new Set(rows.map(r=>r.u||r.id)).size);if(e.textContent!==v){e.textContent=v;e.classList.add('bump');setTimeout(()=>e.classList.remove('bump'),320)}},
  chips(e,rows){if(!rows.length)return emptyMsg(e,'بانتظار أول مشارك');const k=e.dataset.sub;
    sync(e,rows,r=>`<span class="av">${esc((r.n||'؟').trim()[0])}</span>${esc(r.n)}${k&&r.d[k]?` <small>${esc(r.d[k])}</small>`:''}`,'chipL')},
  bars(e,rows){const fld=ACTS[e.dataset.a].f.find(f=>f.k===e.dataset.k),o=fld.o,cnt=o.map((_,i)=>rows.filter(r=>r.d[fld.k]===i).length),mx=Math.max(1,...cnt),best=e.dataset.best;
    if(e.children.length!==o.length)e.innerHTML=o.map((t,i)=>`<div class="r" style="--c:${PAL[i%PAL.length]}"><span class="nm">${fld.ic?(fld.ic[i]?`<img class="lg" src="tot/img/ai/${fld.ic[i]}.svg" alt="">`:`<i class="lg">…</i>`):''}${esc(t)}</span><span class="tr"><i></i></span><span class="v"></span></div>`).join('');
    [...e.children].forEach((r,i)=>{$('i',r).style.width=(cnt[i]/mx*100)+'%';$('.v',r).textContent=ar(cnt[i]);r.classList.toggle('best',best!=null&&+best===i&&e.classList.contains('reveal'))})},
  cloud(e,rows){const k=e.dataset.k,m={};rows.forEach(r=>{const w=(r.d[k]||'').trim();if(w)m[w]=(m[w]||0)+1});const ws=Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,26);
    if(!ws.length)return emptyMsg(e);const mx=ws[0][1],sig=JSON.stringify(ws);if(e._s===sig)return;e._s=sig;
    e.innerHTML=ws.map(([w,c],i)=>`<span style="font-size:${22+Math.round(c/mx*40)}px;--c:${hue(w)};animation-delay:${i*40}ms">${esc(w)}</span>`).sort(()=>.5-Math.random()).join('')},
  wall(e,rows){const k=e.dataset.k,k2=e.dataset.sub;rows=rows.filter(r=>(r.d[k]||'').trim());if(!rows.length)return emptyMsg(e);
    sync(e,rows,r=>`<b>${e.dataset.anon?'':esc(r.n)}</b>${esc(r.d[k])}${k2&&r.d[k2]!=null&&r.d[k2]!==''?`<small>${esc(typeof r.d[k2]==='number'?(ACTS[e.dataset.a].f.find(f=>f.k===k2).o[r.d[k2]]||''):r.d[k2])}</small>`:''}`,'note');
    $$('.note',e).forEach(n=>n.onclick=()=>{$('#zoomov div').innerHTML=n.innerHTML;$('#zoomov').classList.add('on')})},
  avg(e,rows){const v=rows.map(r=>r.d[e.dataset.k]).filter(x=>typeof x==='number');const o=ACTS[e.dataset.a].f.find(f=>f.k===e.dataset.k).o;
    e.textContent=v.length?o[Math.round(v.reduce((a,b)=>a+b,0)/v.length)]:'—'},
  stat(e,rows){const v=rows.map(r=>r.d[e.dataset.k]).filter(x=>typeof x==='number'),m=v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):null;
    e.textContent=m==null?'—':ar(m)+'٪';(e.closest('.gz')||e).style.setProperty('--p',m==null?0:m)},
  quiz(e,rows){const A=ACTS[e.dataset.a],ks=A.score,v=rows.map(r=>ks.filter(k=>qRight(e.dataset.a,r,k)).length),m=v.length?v.reduce((a,b)=>a+b,0)/v.length:null;
    e.textContent=m==null?'—':ar(m.toFixed(1).replace(/\.0$/,''))+' / '+ar(ks.length);(e.closest('.gz')||e).style.setProperty('--p',m==null?0:m/ks.length*100)},
  qrows(e,rows){const A=ACTS[e.dataset.a],ks=A.score,PA=e.dataset.pre||'bidaya',pre=rowsOf(PA),n=rows.length;
    const pc=(a,R,k)=>R.length?Math.round(R.filter(r=>qRight(a,r,k)).length/R.length*100):0;
    if(e.children.length!==ks.length)e.innerHTML=ks.map(k=>{const f=A.f.find(f=>f.k===k);return `<div class="qr2"><span>${esc(f.lb||f.q)}</span><div><u class="b1"><i></i></u><u class="b2"><i></i></u></div><b></b></div>`}).join('');
    [...e.children].forEach((r,i)=>{const k=ks[i],a=pc(PA,pre,k),b=pc(e.dataset.a,rows,k);$('.b1 i',r).style.width=a+'%';$('.b2 i',r).style.width=(n?b:0)+'%';$('b',r).textContent=n?ar(a)+'٪ ← '+ar(b)+'٪':ar(a)+'٪'})},
  kit(e,rows){rows=rows.filter(r=>r.n&&r.d&&Array.isArray(r.d.p));const tot=$('.kit-n',e.closest('.slide'));
    if(tot){const d=rows.reduce((s,r)=>s+r.d.p.filter(Boolean).length,0);tot.textContent=ar(d)+' / '+ar(Math.max(1,rows.length)*5)}
    if(!rows.length)return emptyMsg(e,'تظهر الحقائب مع أول بطاقة');
    sync(e,rows,r=>`<span class="av">${esc(r.n.trim()[0])}</span><div class="kn"><b>${esc(r.n)}</b><small>${esc(r.d.m||'')}</small></div><div class="kp">${r.d.p.map((x,i)=>`<i class="${x?'ok':''}" style="--c:${KC[i]}">${ar(i+1)}</i>`).join('')}</div><em class="${r.d.p.every(Boolean)?'full':''}">${ar(r.d.p.filter(Boolean).length)}/٥</em>`,'kitrow');
    $$('.kitrow',e).forEach(x=>x.onclick=ev=>{ev.stopPropagation();const on=x.classList.contains('now');$$('.kitrow',e).forEach(y=>y.classList.remove('now'));x.classList.toggle('now',!on)})},
  topics(e,rows){rows=rows.filter(r=>TOPICS[r.d.tp]);if(!rows.length)return emptyMsg(e,'بانتظار أول اختيار');
    sync(e,rows,r=>`<span class="av">${esc((r.n||'؟').trim()[0])}</span><b>${esc(r.n)}</b><small>${esc(TOPICS[r.d.tp].t)}</small>`,'tprow')}
};

/* ── منصّة العروض المصغّرة ── */
const ST={key:'tot-stage-'+TOT.SES,order:[],i:0};
try{Object.assign(ST,JSON.parse(localStorage.getItem(ST.key)||'{}'))}catch(e){}
const stSave=()=>{try{localStorage.setItem(ST.key,JSON.stringify({order:ST.order,i:ST.i}))}catch(e){}};
function roster(){const m=new Map();rowsOf('taaruf').concat(rowsOf('bidaya')).forEach(r=>m.set(r.n,r));return m}
function stAnnounce(){const n=ST.order[ST.i];if(n&&!TOT.DEMO)fsSet('tot-now-'+TOT.SES,{a:'now',n,d:{i:ST.i}}).catch(()=>{})}
W.stage=function(e){
  const R=roster();[...R.keys()].forEach(n=>{if(!ST.order.includes(n))ST.order.push(n)});
  ST.order=ST.order.filter(n=>R.has(n));if(ST.i>=ST.order.length)ST.i=Math.max(0,ST.order.length-1);
  const nm=ST.order[ST.i],r=R.get(nm),fb=rowsOf('rajia').filter(x=>x.d.p===nm).length;
  $('.sg-name',e).textContent=nm||'بانتظار المشاركين';$('.sg-skill',e).textContent=r?r.d.m||r.d.f||'':'يظهر هنا من يسجّل في نشاط التعارف';
  {const pl=$('.sg-plan',e);if(pl){const x=rowsOf('baad').concat(rowsOf('bidaya')).find(y=>y.n===nm),T=x&&TOPICS[x.d.tp];
    pl.innerHTML=T?[['البداية',T.hook.o[x.d.h]],['النشاط',T.act.o[x.d.a]],['التأكد',T.chk.o[x.d.v]]].filter(z=>z[1]).map(z=>`<span><i>${z[0]}</i>${esc(z[1])}</span>`).join(''):''}}
  $('.sg-pos',e).textContent=ST.order.length?ar(ST.i+1)+' من '+ar(ST.order.length):'';
  $('.sg-fb',e).textContent=ar(fb);
  const sig=ST.order.join('|')+ST.i;if(e._s!==sig){e._s=sig;
    $('.sg-list',e).innerHTML=ST.order.map((n,i)=>`<button class="${i===ST.i?'on':i<ST.i?'dn':''}" data-i="${i}"><i>${ar(i+1)}</i>${esc(n)}</button>`).join('');
    $$('.sg-list button',e).forEach(b=>b.onclick=ev=>{ev.stopPropagation();stGo(+b.dataset.i,e)})}
};
function stGo(i,e){if(i<0||i>=ST.order.length)return;ST.i=i;stSave();stAnnounce();$$('.timer',e).forEach(t=>t.reset());W.stage(e)}
$$('[data-live="stage"]').forEach(e=>{
  $('.sg-next',e).onclick=ev=>{ev.stopPropagation();stGo(ST.i+1,e)};$('.sg-prev',e).onclick=ev=>{ev.stopPropagation();stGo(ST.i-1,e)};
  $('.sg-shuf',e).onclick=ev=>{ev.stopPropagation();ST.order.sort(()=>Math.random()-.5);ST.i=0;stSave();stAnnounce();W.stage(e)};
  const [t1,t2]=$$('.timer',e);t1&&t2&&t1.addEventListener('done',()=>setTimeout(()=>t2.start(),1500));
});
/* ── رادار التغذية الراجعة ── */
W.radar=function(e,rows){
  const by={};rows.forEach(r=>{if(r.d.p)(by[r.d.p]=by[r.d.p]||[]).push(r)});const names=Object.keys(by);
  if(!names.length){$('.rd-chart',e).innerHTML='<span class="empty">تظهر النتائج مع أول تقييم <i></i><i></i><i></i></span>';return}
  if(!e._sel||!by[e._sel]||e._auto){const now=ST.order[ST.i];e._sel=by[now]?now:(by[e._sel]?e._sel:names[0])}
  const sig=names.join('|');if(e._n!==sig){e._n=sig;}
  $('.rd-names',e).innerHTML=names.map(n=>`<button class="${n===e._sel?'on':''}">${esc(n)} <i>${ar(by[n].length)}</i></button>`).join('');
  $$('.rd-names button',e).forEach((b,i)=>b.onclick=ev=>{ev.stopPropagation();e._sel=names[i];e._auto=0;W.radar(e,rowsOf('rajia'))});
  const rs=by[e._sel],N=CRIT.length,avg=CRIT.map((_,k)=>{const v=rs.map(r=>r.d.r&&r.d.r[k]).filter(x=>x>0);return v.length?v.reduce((a,b)=>a+b,0)/v.length:0});
  const P=(k,v,R=128)=>{const a=-Math.PI/2+k*2*Math.PI/N;return [200+Math.cos(a)*R*v/5,178+Math.sin(a)*R*v/5]};
  let g='';for(let l=1;l<=5;l++)g+=`<polygon points="${CRIT.map((_,k)=>P(k,l).join(',')).join(' ')}" fill="none" stroke="rgba(8,53,40,${l===5?.3:.12})" stroke-width="1.2"/>`;
  CRIT.forEach((c,k)=>{const [x,y]=P(k,5),[lx,ly]=P(k,6.15);g+=`<line x1="200" y1="178" x2="${x}" y2="${y}" stroke="rgba(8,53,40,.12)"/><text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" font-size="14.5" font-weight="700" fill="#083528">${c}</text><text x="${lx}" y="${ly+17}" text-anchor="middle" font-size="14" font-weight="700" fill="#D97706">${ar(avg[k].toFixed(1))}</text>`});
  const pts=avg.map((v,k)=>P(k,v).join(',')).join(' ');
  $('.rd-chart',e).innerHTML=`<svg viewBox="0 0 400 360" style="width:100%;height:100%;overflow:visible">${g}<polygon points="${pts}" fill="rgba(217,119,6,.28)" stroke="#D97706" stroke-width="3" stroke-linejoin="round" style="transition:all .8s"/>${avg.map((v,k)=>{const [x,y]=P(k,v);return `<circle cx="${x}" cy="${y}" r="5" fill="#D97706"/>`}).join('')}</svg>`;
  const tot=avg.filter(x=>x).length?avg.reduce((a,b)=>a+b,0)/avg.filter(x=>x).length:0;
  $('.rd-score',e).textContent=ar(tot.toFixed(1));
  $('.rd-g',e).innerHTML=rs.filter(r=>r.d.g).slice(-5).map(r=>`<li>${esc(r.d.g)}</li>`).join('')||'<li class="mut">—</li>';
  $('.rd-i',e).innerHTML=rs.filter(r=>r.d.i).slice(-5).map(r=>`<li>${esc(r.d.i)}</li>`).join('')||'<li class="mut">—</li>';
};
/* مسح بيانات الجلسة (زر صغير في الغلاف) */
$$('.wipe').forEach(b=>b.onclick=async ev=>{ev.stopPropagation();const only=b.dataset.a;
  if(TOT.DEMO){alert('هذه بيانات تجريبية للعرض فقط، ولا شيء يُمسح منها.');return}
  if(!confirm(only?'مسح نتائج هذا الاستبيان فقط؟':'مسح كل مشاركات هذه الجلسة ('+TOT.SES+')؟'))return;
  const all=(await fsAll()).filter(d=>!only||d.a===only);await Promise.all(all.map(d=>fsDel(d.id)));
  if(!only){try{localStorage.removeItem(ST.key)}catch(e){}ST.order=[];ST.i=0}liveFetch()});

go(Math.min(slides.length-1,Math.max(0,(parseInt(location.hash.slice(1))||1)-1)));
addEventListener('hashchange',()=>{const n=parseInt(location.hash.slice(1));if(n&&n-1!==cur)go(n-1)});
