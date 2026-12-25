/* عُلا على الخادم: يعمل قبل app.js، فيحمّل الحالة من القاعدة ويحفظ المتغير منها فقط */
(()=>{const C=window.OL_CFG,RX=/^ula-\d+$/,SS=sessionStorage,tok=()=>SS.getItem('ol_t')||'';
const post=(fn,a,sync)=>{if(sync){const x=new XMLHttpRequest();x.open('POST',C.url+'/rest/v1/rpc/'+fn,false);x.setRequestHeader('Content-Type','application/json');x.setRequestHeader('apikey',C.key);try{x.send(JSON.stringify(a))}catch(e){return{err:'تعذّر الاتصال بالخادم. تحقق من الإنترنت.'}}let d=null;try{d=x.responseText?JSON.parse(x.responseText):null}catch(e){}return x.status<300?{d}:{err:d&&d.message||'تعذّر الاتصال.'}}
 return fetch(C.url+'/rest/v1/rpc/'+fn,{method:'POST',headers:{'Content-Type':'application/json',apikey:C.key},body:JSON.stringify(a)}).then(async r=>{const d=await r.json().catch(()=>null);return r.ok?{d}:{err:d&&d.message||'تعذّر الاتصال.'}},()=>({err:'تعذّر الاتصال بالخادم. تحقق من الإنترنت.'}))};
const say=t=>{const e=document.getElementById('toast');if(e){e.textContent=t;e.hidden=false;clearTimeout(say.t);say.t=setTimeout(()=>e.hidden=true,6000)}};
const gate=m=>{window.OL_STOP=true;const g=document.createElement('div');g.id='olg';g.innerHTML=`<style>#olg{position:fixed;inset:0;z-index:99;background:var(--paper,#F7F6F1);display:grid;place-items:center;padding:20px}#olg form{background:#fff;border:1px solid var(--line,#ddd);border-radius:14px;padding:26px;width:min(100%,380px);display:grid;gap:14px}#olg h1{font-size:24px;color:var(--brand,#14493A);margin:0}#olg input{min-height:48px;font:inherit;border:1px solid var(--line,#ccc);border-radius:10px;padding:0 14px}#olg button{min-height:48px;font:inherit;font-weight:600;border:0;border-radius:10px;background:var(--brand,#14493A);color:#fff}#olg p{margin:0}</style><form><h1>عُلا</h1><p>اكتب رمز الدخول، ثم اختر حسابك.</p><p style="font-size:14px;opacity:.8">نموذج أولي ببيانات افتراضية لأغراض العرض. لا تكتب فيه كلمة مرورك الجامعية.</p><label for="olc">رمز الدخول</label><input id="olc" type="password" autocomplete="current-password" required><p role="alert" style="color:#9B2C2C">${m||''}</p><button>دخول</button></form>`;document.body.appendChild(g);
 g.querySelector('form').onsubmit=async e=>{e.preventDefault();const b=g.querySelector('button');b.disabled=true;const r=await post('ol_enter',{p_code:g.querySelector('#olc').value});b.disabled=false;if(r.d){SS.setItem('ol_t',r.d);location.reload()}else g.querySelector('[role=alert]').textContent=r.err||'الرمز غير صحيح.'};g.querySelector('#olc').focus()};
if(!tok()){gate();return}
const L=post('ol_load',{p_token:tok()},true);if(L.err){if(/AUTH/.test(L.err)){SS.removeItem('ol_t');gate('انتهت الجلسة. ادخل من جديد.')}else gate(L.err);return}
/* عضوان افتراضيان مشتركان بين الأنظمة، لتجربة الربط دون أسماء الزملاء */
FAC.push({id:'f90',n:'عضو تجريبي (مثال)',rank:AR[2],dept:'قسم القانون',load:0});SPEC.f90='القانون التجاري';
SCH.push({id:'c90',n:'معيد تجريبي (مثال)',dept:'قسم القانون',col:SL,rank:'معيد',type:'خارجي',uni:'جامعة افتراضية',deg:'ماجستير',start:dd(30),end:dd(760),pct:0,rep:null,stage:0});
const P=L.d.people,day=v=>new Date(v+'T12:00:00+03:00').getTime();
for(const f of FAC)if(P[f.id]){f.no=P[f.id].no;if(P[f.id].rank)f.rank=P[f.id].rank}
for(const s of SCH){const p=P[s.id];if(p){s.no=p.no;if(p.s)s.start=day(p.s);if(p.e)s.end=day(p.e);if(p.st!==undefined)s.stage=p.st}}
window.__ol={link:L.d.link,out:L.d.out,people:P};
const V={},J={};let base=null;const k=(c,i)=>c+'\u0001'+i;
if(L.d.recs.length){base={};for(const[c,i,d,v]of L.d.recs){V[k(c,i)]=v;J[k(c,i)]=JSON.stringify(d);if(c==='_')base[i]=d.v;else if(c==='_a')base[i]??=[];else(base[c]??=[]).push(d)}}
if(base&&base.reg)base.reg.q=L.d.inq.filter(e=>!base.reg.ev.some(x=>x.id===e.id));
const pos={};const flat=S=>{const o={};for(const[c,v]of Object.entries(S)){if(c==='role'||c==='by')continue;if(Array.isArray(v)&&(v.length?v.every(x=>x&&x.id):V[k('_a',c)])){o[k('_a',c)]={};v.forEach((x,i)=>{o[k(c,x.id)]=x;pos[k(c,x.id)]=i===0&&v.length>1?-1:1})}else o[k('_',c)]={v}}return o};
let busy=false,next=null;
const push=async S=>{const n=flat(S),ch=[];let ti=0;for(const[q,d]of Object.entries(n)){const j=JSON.stringify(d);if(J[q]!==j){const[c,id]=q.split('\u0001');ch.push({c,id,d,v:V[q]||0,o:V[q]?null:(L.d.recs.length||pushed)?(pos[q]||1)*(Date.now()/1e3)+ti++/1e3:ti++})}}for(const q in J)if(!(q in n)){const[c,id]=q.split('\u0001');ch.push({c,id,d:null,v:V[q]})}
 if(!ch.length)return;const r=await post('ol_save',{p_token:tok(),p_role:S.role||S.by||SS.getItem('ol_r')||'none',p_ch:ch});
 if(r.err){if(/AUTH/.test(r.err)){SS.removeItem('ol_t');location.reload();return}say(r.err+' لم يُحفظ آخر تعديل، وستُفتح آخر نسخة محفوظة.');setTimeout(()=>location.reload(),2600);return}
 if(r.d.stale){say('عدّل مستخدم آخر البيانات قبلك. تُفتح الآن آخر نسخة، فأعد خطوتك.');setTimeout(()=>location.reload(),2600);return}
 pushed=true;for(const x of ch){const q=k(x.c,x.id);if(x.d===null){delete J[q];delete V[q]}else{J[q]=JSON.stringify(x.d);V[q]=(V[q]||0)+1}}if(r.d.reload)location.reload()};
let pushed=false;const run=async()=>{if(busy)return;busy=true;try{while(next){const s=next;next=null;await push(s)}}finally{busy=false}};
const G=Storage.prototype.getItem,T=Storage.prototype.setItem;
Storage.prototype.getItem=function(q){if(this===localStorage&&RX.test(q)){if(!base)return null;return JSON.stringify({...base,role:SS.getItem('ol_r')||null,by:SS.getItem('ol_b')||null})}return G.call(this,q)};
Storage.prototype.setItem=function(q,v){if(this===localStorage&&RX.test(q)){const S=JSON.parse(v);S.role?T.call(SS,'ol_r',S.role):SS.removeItem('ol_r');S.by?T.call(SS,'ol_b',S.by):SS.removeItem('ol_b');next=S;run();return}return T.call(this,q,v)};
window.addEventListener('beforeunload',e=>{if(busy||next)e.preventDefault()});
window.__olIdle=()=>!busy&&!next;
})();
