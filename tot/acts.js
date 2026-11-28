/* ═══ دورة ToT — الأنشطة الحيّة: التعريفات + Firestore (مشترك بين الشاشة والتلفون) ═══ */
const QS=new URLSearchParams(location.search);
const TOT={PID:'vak-quiz-96d5f',KEY:'AIzaSyADogtO8s6kDuTrs1Tup6J4acY47T5DmdM',COL:'lawha',K:'tot',
  SES:(QS.get('s')||'tot-20261130').replace(/[^\w-]/g,''),DEMO:QS.has('demo'),
  BASE:/^(localhost|127\.|\[::1\]|$)/.test(location.hostname)?'https://haydarvsky.github.io/TOT/':location.href.replace(/[^/]*([?#].*)?$/,'')};
const FS_ROOT=`https://firestore.googleapis.com/v1/projects/${TOT.PID}/databases/(default)/documents`;
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const CRIT=['وضوح الهدف','تسلسل الشرح','التيسير والتفاعل','ارتباط النشاط بالهدف','التحقق من التعلّم','ضبط الوقت'];
const ACTS={
  taaruf:{t:'عرّفنا بنفسك',sub:'نصف دقيقة، وتظهر على الشاشة مباشرة',done:'أهلاً بك! انظر إلى الشاشة',f:[
    {k:'f',type:'text',q:'ما مجال خبرتك؟',ph:'مثال: المحاسبة، التمريض، التصوير',max:28},
    {k:'m',type:'text',q:'ما المهارة التي تتمنى أن تدرّب الناس عليها؟',ph:'مهارة واحدة محددة',max:60},
    {k:'e',type:'one',q:'أين أنت من التدريب؟',o:['لم أدرّب بعد','جرّبت مرة أو مرتين','أدرّب أحياناً','مدرّب ممارس']},
    {k:'w',type:'word',q:'المدرّب الناجح في كلمة واحدة',sug:['ملهم','واضح','ممتع','متمكّن','قريب','منظّم']}]},
  hadaf:{t:'اكتب هدف جلستك',sub:'هدف واحد، يُرى ويُقاس',done:'وصل هدفك إلى الجدار، راجعه مع زميلك',f:[
    {k:'h',type:'area',q:'في نهاية الجلسة سيكون المشارك قادراً على أن…',ph:'فعل يُرى + محتوى + معيار + ظرف',max:170},
    {k:'d',type:'one',q:'هدفك يخاطب…',o:['العقل: معرفة','اليد: مهارة','القلب: اتجاه']}]},
  bidaya:{t:'قبل أن نبدأ',sub:'دقيقة واحدة، وبلا تفكير طويل',done:'وصلت بدايتك. سنعود إليها في آخر الليلة',f:[
    {k:'m',type:'text',q:'ما المهارة التي اخترتها من عمود S؟',ph:'مهارة واحدة صغيرة',max:60},
    {k:'b',type:'area',q:'لو بدأت جلستك الآن، ما أول جملة تقولها؟',ph:'اكتبها كما ستقولها بالضبط',max:150},
    {k:'w',type:'one',q:'أيّ الخمس أصعب عليك؟',o:['البداية','الشرح','تشغيل الحضور','التأكد أنهم تعلّموا','الختام']}]},
  baad:{t:'قبل أن تغادر',sub:'ثلاثة أسئلة سريعة',done:'شكراً لك. انظر إلى الشاشة: قبل وبعد',f:[
    {k:'b',type:'area',q:'جملتك الأولى الآن، بعد التعديل',ph:'كما ستقولها غداً',max:150},
    {k:'x',type:'area',q:'أهم ما خرجت به الليلة',ph:'جملة واحدة',max:120},
    {k:'z',type:'emo',q:'جاهزيتك لتقديم الغد',o:['😰','😟','🙂','😀','🔥']}]},
  nashat:{t:'نشاط جلستك',sub:'كما ستقوله أمام المشاركين',done:'وصل نشاطك إلى الشاشة، اعرضه على جارك',f:[
    {k:'t',type:'one',q:'أيّ نشاط اخترت؟',o:['جرّبها بيدك','حلّ هذا الموقف','ناقش جارك','غير ذلك']},
    {k:'i',type:'area',q:'تعليماتك كما ستقولها',ph:'ماذا؟ مع مَن؟ كم دقيقة؟ ما الناتج؟',max:170},
    {k:'v',type:'area',q:'كيف تتأكد أنهم تعلّموا؟',ph:'الدليل الذي ستراه في دقيقتين',max:120}]},
  tazkira:{t:'تذكرة الخروج',sub:'ثلاثة أسئلة قبل أن تغادر',done:'شكراً لك، نراك غداً',f:[
    {k:'x',type:'area',q:'أهم ما خرجت به اليوم',ph:'جملة واحدة',max:120},
    {k:'q',type:'area',q:'سؤال ما زال في ذهنك',ph:'اختياري',max:120,opt:1},
    {k:'z',type:'emo',q:'جاهزيتك لتقديم الغد',o:['😰','😟','🙂','😀','🔥']}]},
  qalaq:{t:'قبل أن نبدأ',sub:'بصراحة، ولا تظهر الأسماء',done:'وصل صوتك، انظر إلى الشاشة',f:[
    {k:'c',type:'one',q:'أكثر ما يقلقك في التقديم اليوم؟',o:['رهبة البداية','ضبط الوقت','سؤال لا أعرف جوابه','صمت القاعة','نسيان المحتوى','مشارك صعب']},
    {k:'z',type:'emo',q:'جاهزيتك الآن',o:['😰','😟','🙂','😀','🔥']}]},
  mawqif:{t:'ماذا تفعل لو…؟',sub:'ثلاثة مواقف من القاعة',done:'سنناقش اختياراتكم الآن',f:[
    {k:'a',type:'one',q:'مشارك يقاطعك كل دقيقتين ويأخذ الحديث إلى تجاربه',o:['أطلب منه الصمت أمام الجميع','أشكره، وأحدد وقتاً لكل مداخلة، وأعطي الكلمة لغيره','أتجاهله تماماً حتى يتوقف']},
    {k:'b',type:'one',q:'طرحتَ سؤالاً، فساد القاعة صمت تام',o:['أجيب أنا فوراً وأكمل','أنتظر ثواني، ثم أعيد صياغته أو أحوّله إلى ثنائيات','أعاتبهم على قلة التفاعل']},
    {k:'c',type:'one',q:'سُئلتَ سؤالاً لا تعرف جوابه',o:['أرتجل إجابة حتى لا أُحرج','أقول: سؤال مهم، سأبحث وأعود إليك، وأسأل القاعة عن خبرتها','أقول إنه خارج الموضوع']}],
    best:{a:1,b:1,c:1}},
  rajia:{t:'ملاحظاتك لزميلك',sub:'محددة، على الأداء لا على الشخص',done:'وصلت ملاحظاتك، قيّم الزميل التالي',multi:1,f:[
    {k:'p',type:'who',q:'مَن يقدّم الآن؟'},
    {k:'r',type:'stars',q:'قيّم الأداء',o:CRIT},
    {k:'g',type:'area',q:'نجمة: أعجبني أنّه…',ph:'موقف محدد رأيته',max:110},
    {k:'i',type:'area',q:'أمنية: ليته…',ph:'اقتراح واحد قابل للتنفيذ',max:110,opt:1}]}
};

/* ── Firestore ── */
const FV={s:v=>({stringValue:String(v)}),i:v=>({integerValue:String(v)})};
function fsFields(rec){return {k:FV.s(TOT.K),s:FV.s(TOT.SES),a:FV.s(rec.a),u:FV.s(rec.u||''),n:FV.s(rec.n||''),d:FV.s(JSON.stringify(rec.d||{})),ts:FV.i(Date.now())}}
async function fsSet(id,rec){
  const r=await fetch(`${FS_ROOT}/${TOT.COL}/${id}?key=${TOT.KEY}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:fsFields(rec)})});
  if(!r.ok)throw new Error('fs '+r.status);return r.json();
}
async function fsDel(name){return fetch(`https://firestore.googleapis.com/v1/${name}?key=${TOT.KEY}`,{method:'DELETE'})}
async function fsAll(){
  const r=await fetch(`${FS_ROOT}:runQuery?key=${TOT.KEY}`,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({structuredQuery:{from:[{collectionId:TOT.COL}],where:{fieldFilter:{field:{fieldPath:'s'},op:'EQUAL',value:{stringValue:TOT.SES}}},limit:1500}})});
  if(!r.ok)throw new Error('fs '+r.status);
  const j=await r.json(),out=[];
  j.forEach(x=>{if(!x.document)return;const f=x.document.fields||{},S=k=>f[k]&&f[k].stringValue||'';
    if(S('k')!==TOT.K)return;let d={};try{d=JSON.parse(S('d')||'{}')}catch(e){}
    out.push({id:x.document.name,a:S('a'),u:S('u'),n:S('n'),d,ts:+(f.ts&&f.ts.integerValue||0)})});
  return out.sort((a,b)=>a.ts-b.ts);
}
