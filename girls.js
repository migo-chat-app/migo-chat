(function(){
const $=id=>document.getElementById(id);
const st=document.createElement('style');
st.textContent='#mgpres{display:none!important}#bar.mgE #send{display:none!important}#bar:not(.mgE) #mic{display:none!important}#bar.mgE #mic{background:#1f6f54!important}#bar.mgE #mic svg{stroke:#fff!important;fill:none}#mgbo{display:none;margin:10px 0 12px;padding:10px 10px 4px;border-radius:20px;background:linear-gradient(135deg,#0f5c46,#2a9d78);box-shadow:0 6px 18px #1f6f5440;color:#fff}#mgbo .hd{display:flex;align-items:center;gap:8px;margin-bottom:8px;font-weight:800;font-size:15px}#mgbo .hd i{width:9px;height:9px;border-radius:50%;background:#7dffb0;box-shadow:0 0 0 0 #7dffb0aa;animation:mgpl 1.8s infinite}#mgbo .hd s{display:none;margin-inline-start:auto;text-decoration:none;background:#ffffff30;border-radius:10px;padding:1px 9px;font-size:12px}@keyframes mgpl{70%{box-shadow:0 0 0 7px #7dffb000}100%{box-shadow:0 0 0 0 #7dffb000}}#mgbo .sc{max-height:188px;overflow-y:auto}#mgbo .r{display:flex;align-items:center;gap:8px;background:#ffffff1f;border:1px solid #ffffff26;border-radius:14px;padding:5px 8px;margin-bottom:6px;backdrop-filter:blur(2px)}#mgbo .r .av{width:30px!important;height:30px!important;font-size:13px!important;flex:none}#mgbo .r .n{flex:1;min-width:0;font-weight:700;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#fff}#mgbo .r button{border:0;border-radius:50%;width:30px;height:30px;background:#ffffff2e;display:flex;align-items:center;justify-content:center;padding:0;flex:none}#mgbo .r button.h{width:auto;border-radius:15px;padding:0 10px;background:#fff;color:#0f5c46;font-weight:800;font-size:12.5px;font-family:inherit;height:28px}#mgbo .r button svg{width:15px;height:15px;stroke:#fff;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#mgbo .e{font-size:12.5px;color:#ffffffcc;padding:2px 2px 10px}';
st.textContent+='#ppl,#ppx,#ppb{display:none!important}#mgvc #ppx{display:none!important}#mgvc #ppb{display:block!important}#mgvc{margin-top:10px}#mgvc .vt{display:flex;align-items:center;gap:8px;font-weight:800;margin-bottom:0}#mgvc .vt i{width:9px;height:9px;border-radius:50%;background:#2fbf71}';
st.textContent+='#mgvc{background:linear-gradient(135deg,#0f5c46,#2a9d78)!important;box-shadow:0 6px 18px #1f6f5440;border:0!important;color:#fff;border-radius:20px;padding:14px!important}#mgvc .vt{color:#fff;font-size:15px}#mgvc .vt i{background:#7dffb0;box-shadow:0 0 0 0 #7dffb0aa;animation:mgpl 1.8s infinite}#mgvc #ppx{white-space:pre-line;color:#ffffffe0!important;font-size:13px!important;line-height:1.9!important}#mgvc #ppb{display:none!important}#mgvc .sw{margin-inline-start:auto;width:54px;height:30px;border-radius:15px;background:#ffffff40;border:0;padding:0;position:relative;transition:background .2s;flex:none}#mgvc .sw::after{content:\"\";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 2px 6px #0004;transition:transform .2s}#mgvc .sw[aria-checked=true]{background:#7dffb0}#mgvc .sw[aria-checked=true]::after{transform:translateX(24px);background:#0f5c46}#mgvc #ppb_old{background:#fff!important;color:#0f5c46!important;border:0;border-radius:22px;font-weight:800;padding:9px 20px;font-family:inherit;box-shadow:0 2px 8px #0003}#mgvc #ppb.alt{background:#ffffff2e!important;color:#fff!important;box-shadow:none;border:1px solid #ffffff55}';
document.head.appendChild(st);
// visibility card in profile
function visCard(){try{const pr=$('pr'),x=$('ppx'),b=$('ppb');if(!pr||!x||!b)return;let c=$('mgvc');if(!c){c=document.createElement('div');c.id='mgvc';c.className='card';c.dir='rtl';c.innerHTML='<div class="vt"><i></i><span>تفعيل الظهور للاخرين</span><button type="button" class="sw" id="mgsw" role="switch" aria-label="ظهوري للناس" aria-checked="false"></button></div>';c.querySelector('#mgsw').onclick=()=>{const p=$('ppb');if(p)p.click()};const rc=$('prc');if(rc&&rc.parentNode===pr)rc.after(c);else pr.appendChild(c)}
 if(x.parentNode!==c){const t=x.previousElementSibling;if(t&&t.tagName==='B')t.style.display='none';c.append(x,b)}
 const on=typeof discOn!=='undefined'&&discOn;const want='';
 if(x.textContent!==want)x.textContent=want;const sw=$('mgsw');if(sw)sw.setAttribute('aria-checked',on?'true':'false')}catch(e){}}
setInterval(visCard,700);
// mic/send merge
function sync(){try{const t=$('txt'),m=$('mic'),b=$('bar');if(!t||!m||!b)return;const micOk=m.style.display!=='none';const empty=!t.value.trim();const mode=micOk&&empty;b.classList.toggle('mgE',mode)}catch(e){}}
setInterval(sync,250);document.addEventListener('input',sync,true);
// girls list
let fem=null,rows=[],box=null;const GK='mg_greeted';let gr=new Set();try{gr=new Set(JSON.parse(sessionStorage.getItem(GK)||'[]'))}catch(e){}function sg(c){gr.add(c);try{sessionStorage.setItem(GK,JSON.stringify([...gr]))}catch(e){}}
function mk(){if(box&&box.isConnected)return box;const v=$('pva');if(!v||!v.parentNode)return null;const T=v.parentNode;box=document.createElement('div');box.id='mgbo';box.dir='rtl';T.parentNode.insertBefore(box,T.nextSibling);return box}
function ic(p){return '<svg viewBox="0 0 24 24">'+p+'</svg>'}
async function open(code){try{const t=[...document.querySelectorAll('#tabs button')].find(b=>b.innerText.includes('الرسايل'));if(t)t.click();await new Promise(r=>setTimeout(r,500));await openChat(code);return true}catch(e){return false}}
function render(){const b=mk();if(!b)return;if(!fem){b.style.display='none';return}b.style.display='block';b.innerHTML='<div class="hd"><i></i><span>'+rows.length+' فاتحين</span></div>';const sc=document.createElement('div');sc.className='sc';
 if(!rows.length){const e=document.createElement('div');e.className='e';e.textContent='مفيش حد فاتح دلوقتي.';b.appendChild(e);return}
 for(const m of rows){const r=document.createElement('div');r.className='r';const av=document.createElement('span');av.className='av';try{setAv(av,m.display_name,m.code)}catch(e){}
  const n=document.createElement('span');n.className='n';n.textContent=(m.display_name||'').trim()||m.code;
  const h=document.createElement('button');h.type='button';h.className='h';h.textContent='👋 تحية';h.onclick=async()=>{h.disabled=true;if(await open(m.code)){sg(m.code);setTimeout(()=>{const t=$('txt');t.value='أهلاً 👋';$('send').click()},700)}else h.disabled=false};
  const ms=document.createElement('button');ms.type='button';ms.setAttribute('aria-label','رسالة');ms.innerHTML=ic('<path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z"/>');ms.onclick=async()=>{if(await open(m.code))setTimeout(()=>{const t=$('txt');if(t)t.focus()},600)};
  const c=document.createElement('button');c.type='button';c.setAttribute('aria-label','اتصال');c.innerHTML=ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>');c.onclick=async()=>{if(await open(m.code))setTimeout(()=>{const v=$('vc');if(v&&v.offsetParent)v.click()},1500)};
  r.append(av,n,gr.has(m.code)?ms:h,c);sc.appendChild(r)}b.appendChild(sc)}
async function poll(){try{if(window.__tab!=='p'||typeof sb==='undefined')return;
 if(fem===null){const r=await sb.rpc('my_gender');if(r.error||!r.data)return;fem=r.data;window.__mgg=fem}
 if(fem!=='female'&&fem!=='male'){render();return}
 const r=await sb.rpc('discover_opposite');if(!r.error){rows=(r.data||[]).filter(x=>typeof blockedCodes==='undefined'||!blockedCodes.has(x.code));}render()}catch(e){}}
setInterval(poll,6000);setTimeout(poll,1500);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#tabs button'))setTimeout(poll,1200)},true);
})();
// photo thumbnails: auto-load chat photos when they scroll into view (tap still enlarges)
(function(){try{const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);if(e.target.isConnected&&!e.target.disabled)e.target.click()}})},{rootMargin:'200px'});
function scan(){document.querySelectorAll('button.alt').forEach(b=>{if(!b.__mgi&&b.textContent==='صورة (اضغط للعرض)'){b.__mgi=1;b.style.cssText+=';min-width:120px;min-height:90px;border-radius:12px;opacity:.6';io.observe(b)}})}
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan()}catch(e){}})();
// photo viewer: tap a chat photo to see it full screen, tap again to close
document.addEventListener('click',e=>{try{const im=e.target;if(!im||im.tagName!=='IMG'||im.alt!=='صورة'||im.closest('#mgph'))return;e.stopImmediatePropagation();e.preventDefault();const o=document.createElement('div');o.id='mgph';o.style.cssText='position:fixed;inset:0;z-index:99999;background:#000e;display:flex;align-items:center;justify-content:center;padding:12px';const f=document.createElement('img');f.alt='';f.src=im.src;f.style.cssText='max-width:100%;max-height:100%;object-fit:contain;border-radius:8px';const x=document.createElement('button');x.type='button';x.textContent='✕';x.setAttribute('aria-label','إغلاق');x.style.cssText='position:absolute;top:14px;left:14px;width:42px;height:42px;border-radius:50%;border:0;background:#fff3;color:#fff;font-size:20px';o.append(f,x);o.onclick=()=>o.remove();document.body.appendChild(o)}catch(_){}},true);
// daily tasks card (uses existing checkin / my_checkins / my_missions / claim_mission; free in-app gifts only)
(function(){try{const $=id=>document.getElementById(id);
const MS=[['msgs5','ابعت 5 رسايل',5,'قلبين'],['post1','انشر منشور',1,'كأس'],['greet1','ابعت تحية لحد جديد',1,'قلب'],['room1','ادخل غرفة صوتية',1,'وردة'],['stay5','اقعد 5 دقايق في غرفة',300,'نجمة'],['photo1','ابعت صورة في شات',1,'بلالين'],['greet5','ابعت ترحيب لـ 5 ناس',5,'فراشة'],['conv3','ابدأ محادثة مع 3 ناس جداد',3,'قوس قزح']];const MIL=[3,5,7,10,14,21,30];
const st=document.createElement('style');st.textContent='#mgdt{background:linear-gradient(160deg,#fff,#eef8f2)!important;border:1px solid #cfe6da!important;border-radius:20px;padding:14px!important;box-shadow:0 4px 14px #1f6f5420}#mgdt .dh{display:flex;align-items:center;gap:8px}#mgdt .dh b{font-size:16px;color:#124a39;flex:1}#mgdt .ch{display:flex;align-items:center;gap:4px;background:#fff1e0;color:#c9701a;border-radius:99px;padding:4px 10px;font-weight:800;font-size:13px}#mgdt .ch svg{width:15px;height:15px}#mgdt .ck{width:100%;margin-top:12px;border:0;border-radius:14px;padding:12px;font:inherit;font-weight:800;font-size:15px;color:#fff;background:linear-gradient(135deg,#0f5c46,#2a9d78);box-shadow:0 4px 10px #1f6f5440}#mgdt .ck:disabled{background:#d9eadf;color:#4d7a66;box-shadow:none}#mgdt .nx{font-size:12px;color:#4a6a5c;margin:8px 2px 2px}#mgdt .mr{display:flex;align-items:center;gap:10px;margin-top:10px;background:#fff;border-radius:14px;padding:10px;border:1px solid #e0eee6}#mgdt .mt{flex:1;min-width:0}#mgdt .mt span{display:block;font-size:13px;font-weight:700;color:#233}#mgdt .mt small{display:block;font-size:11px;color:#6b8577;margin-top:2px}#mgdt .pb{height:6px;border-radius:9px;background:#e3efe8;margin-top:6px;overflow:hidden}#mgdt .pb i{display:block;height:100%;background:linear-gradient(90deg,#2a9d78,#7dd9a9);border-radius:9px}#mgdt .wi{width:38px;height:38px;border-radius:12px;background:#ffe4ec;display:flex;align-items:center;justify-content:center}#mgdt .wi svg{width:24px;height:24px}#mgdt .mb{border:0;border-radius:12px;padding:8px 12px;font:inherit;font-weight:800;font-size:13px;background:#ff9a3c;color:#fff}#mgdt .mb:disabled{background:#e6efe9;color:#8aa194}#mgdt .ms{font-size:12px;color:#1f6f5c;font-weight:700;min-height:16px;margin-top:8px;text-align:center}';document.head.appendChild(st);
let busy=0,msg='';
function build(){const pr=$('pr');if(!pr)return null;let c=$('mgdt');if(!c){c=document.createElement('div');c.id='mgdt';c.className='card';c.dir='rtl';const v=$('mgvc');if(v)v.before(c);else pr.appendChild(c)}return c}
async function draw(){if(busy)return;const c=build();if(!c||!c.offsetParent)return;busy=1;try{const [a,m]=await Promise.all([sb.rpc('my_checkins'),sb.rpc('my_missions')]);if(a.error||!a.data)return;const d=a.data,mi=m.data||{};const S=d.streak||0;const cyc=S>0?((S-1)%30)+1:0;const pos=d.today?cyc:(S>0&&S%30===0?0:cyc);const nextMil=MIL.find(x=>x>pos)||30;const left=nextMil-pos;
let h='<div class="dh"><b>مهام اليوم</b><span class="ch"><svg viewBox="0 0 24 24" fill="#ff9a3c"><path d="M12 2c1 3.5 4.5 5.5 4.5 10a4.5 4.5 0 0 1-9 0c0-2 1-3 1.5-4 .5 1.5 1.5 2 2 2 0-3-1-5 1-8z"/></svg>'+S+' يوم</span></div>';
h+='<button type="button" class="ck" id="mgck"'+(d.today?' disabled':'')+'>'+(d.today?'سجّلت حضور النهارده ✓':'سجّل حضور اليوم')+'</button>';
h+='<div class="nx">'+(d.today?'':'')+'هدية الحضور الجاية بعد '+left+(left===1?' يوم':' أيام')+' (يوم '+nextMil+' من 30). اللي بتاخده هدايا مجانية جوه التطبيق.</div><div id="mgml"></div><div class="ms" id="mgms"></div>';c.innerHTML=h;
const ml=c.querySelector('#mgml');MS.forEach(([k,t,n,rw])=>{const v=mi[k]||{done:0,claimed:false};const dn=Math.min(v.done||0,n);const r=document.createElement('div');r.className='mr';r.innerHTML='<div class="mt"><span></span><small></small><div class="pb"><i></i></div></div>';r.querySelector('span').textContent=t;r.querySelector('small').textContent=(k==='stay5'?Math.floor(dn/60)+'/'+(n/60)+' دقيقة':dn+'/'+n)+' | الجايزة: '+rw;r.querySelector('i').style.width=(dn/n*100)+'%';const b=document.createElement('button');b.type='button';b.className='mb';const inc=!v.claimed&&dn<n;b.textContent=v.claimed?'اتاخدت':inc?'لسه':'استلم';b.disabled=v.claimed||inc;b.onclick=async()=>{b.disabled=true;const x=await sb.rpc('claim_mission',{p_key:k});msg=x.error?'المهمة لسه ما خلصتش':'استلمت '+rw+' في حقيبتك';busy=0;draw()};r.appendChild(b);ml.appendChild(r)});
try{const wsx=await sb.rpc('wheel_status');const sp=!!(wsx.data&&wsx.data.spun);const wr=document.createElement('div');wr.className='mr';wr.style.background='linear-gradient(135deg,#fff3f7,#fff6ea)';wr.innerHTML='<div class="wi"><svg viewBox="0 0 24 24" fill="none" stroke="#e86a92" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/><circle cx="12" cy="12" r="2.5" fill="#fff"/></svg></div><div class="mt"><span>عجلة الحظ</span><small></small></div>';wr.querySelector('small').textContent=sp?'لفّيت النهارده، تعالى بكرة':'لفة مجانية كل يوم، الجوايز هدايا مجانية';const wb=document.createElement('button');wb.type='button';wb.className='mb';wb.id='mgwrow';wb.style.background=sp?'':'#e86a92';wb.textContent=sp?'شوف':'لف';wb.onclick=()=>{if(window.__mgOpenWheel)window.__mgOpenWheel()};wr.appendChild(wb);ml.prepend(wr)}catch(_){}
c.querySelector('#mgms').textContent=msg;
c.querySelector('#mgck').onclick=async()=>{const b=c.querySelector('#mgck');b.disabled=true;const x=await sb.rpc('checkin');if(x.error){msg=(x.error.message||'').includes('age_required')?'لازم تكمّل بيانات السن الأول':'مقدرتش أسجّل الحضور'}else{const g=x.data&&x.data.granted;msg=g?'اتسجّل حضورك وجاتلك هدية مجانية: '+((window.GNAMES||{})[g]||g):'اتسجّل حضورك'}busy=0;draw()}}finally{busy=0}}
window.__mgDaily=draw;setInterval(draw,3000)}catch(e){}})();
// room moderators: host appoints (max 3); mods can mute/unmute/kick regular members only (enforced server side)
window.mgM=function(m,d){try{if(room.host===myCode)return true;const me=(d.members||[]).find(x=>x.code===myCode);return !!(me&&me.role==='mod'&&m.role!=='host'&&m.role!=='mod')}catch(e){return false}};
(function(){try{const st=document.createElement('style');st.textContent='.mgmodb{background:#e7f3ff!important;color:#1b5fa8!important}.mgmodt{display:inline-block;background:#1b5fa8;color:#fff;border-radius:99px;padding:1px 8px;font-size:11px;font-weight:800;margin-inline-start:6px}';document.head.appendChild(st);
function deco(){const box=document.getElementById('rmm');if(!box||typeof room==='undefined'||!room||!room.mlist)return;const host=room.host===myCode;[...box.children].forEach((row,i)=>{const m=room.mlist[i];if(!m||row.dataset.mgd===m.code+m.role)return;row.dataset.mgd=m.code+m.role;row.querySelectorAll('.mgmodt,.mgmodb').forEach(e=>e.remove());const nm=row.children[1];if(m.role==='mod'&&nm){const t=document.createElement('span');t.className='mgmodt';t.textContent='مشرف';nm.appendChild(t)}
if(host&&m.code!==myCode&&m.role!=='host'){const b=document.createElement('button');b.type='button';b.className='alt mgmodb';b.style.padding='4px 8px';b.textContent=m.role==='mod'?'إلغاء الإشراف':'تعيين مشرف';b.onclick=async()=>{b.disabled=true;const x=await sb.rpc('set_room_mod',{p_room:room.id,p_code:m.code,p_on:m.role!=='mod'});if(x.error&&/too_many/.test(x.error.message))b.textContent='أقصى عدد 3 مشرفين';else if(typeof roomPing==='function')roomPing()};row.appendChild(b)}})}
setInterval(deco,500)}catch(e){}})();
// room members sheet: tap the people strip. Host: appoint/remove moderator, mute, kick. Moderator: mute/kick regular members.
(function(){try{const st=document.createElement('style');st.textContent='#mgsheet{position:fixed;inset:0;z-index:99998;background:#0008;display:flex;align-items:flex-end}#mgsheet .sh{background:#fff;color:#223;width:100%;max-height:75vh;overflow:auto;border-radius:22px 22px 0 0;padding:16px 14px 22px;direction:rtl}#mgsheet h3{margin:0 0 10px;font-size:16px;color:#124a39;display:flex;align-items:center}#mgsheet h3 span{flex:1}#mgsheet h3 button{border:0;background:#eef3f0;border-radius:50%;width:34px;height:34px;font-size:16px}#mgsheet .r{display:flex;align-items:center;gap:8px;padding:9px 0;border-top:1px solid #edf2ef;flex-wrap:wrap}#mgsheet .a{width:38px;height:38px;border-radius:50%;background:#2a9d78;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800}#mgsheet .n{flex:1;min-width:90px;font-weight:700;font-size:14px}#mgsheet .n small{display:inline-block;margin-inline-start:6px;border-radius:99px;padding:1px 8px;font-size:11px;color:#fff;background:#1b5fa8}#mgsheet .n small.h{background:#c9701a}#mgsheet .n small.m{background:#7a8f84}#mgsheet .b{border:0;border-radius:10px;padding:7px 10px;font:inherit;font-size:12px;font-weight:800;background:#e4f1ea;color:#1f6f5c}#mgsheet .b.k{background:#fde8e6;color:#c0392b}#mgsheet .b.o{background:#e7f3ff;color:#1b5fa8}#mgsheet .hn{font-size:12px;color:#6b8577;margin-top:8px}';document.head.appendChild(st);
let t=null,conf=null;
const ini=s=>(s||'?').trim().charAt(0);
function render(){const o=document.getElementById('mgsheet');if(!o)return;if(typeof room==='undefined'||!room||!room.mlist){o.remove();clearInterval(t);return}
const L=room.mlist,me=L.find(x=>x.code===myCode),host=room.host===myCode,mod=!!(me&&me.role==='mod');const sh=o.querySelector('.sh');sh.innerHTML='<h3><span></span><button type="button" aria-label="إغلاق">✕</button></h3>';sh.querySelector('span').textContent='الموجودين ('+L.length+')';sh.querySelector('button').onclick=()=>{o.remove();clearInterval(t)};
L.forEach(m=>{const r=document.createElement('div');r.className='r';const a=document.createElement('div');a.className='a';a.textContent=ini(m.name||m.code);const n=document.createElement('div');n.className='n';n.textContent=m.name||m.code;const tag=(c,x)=>{const s=document.createElement('small');if(c)s.className=c;s.textContent=x;n.appendChild(s)};if(m.role==='host')tag('h','المضيف');if(m.role==='mod')tag('','مشرف');if(m.code===myCode)tag('m','أنت');r.append(a,n);
const can=m.code!==myCode&&m.role!=='host'&&(host||(mod&&m.role!=='mod'));
if(can){const bt=(l,c,f)=>{const b=document.createElement('button');b.type='button';b.className='b '+c;b.textContent=l;b.onclick=async()=>{b.disabled=true;await f();render()};r.appendChild(b)};
if(host)bt(m.role==='mod'?'إلغاء الإشراف':'تعيين مشرف','o',async()=>{const x=await sb.rpc('set_room_mod',{p_room:room.id,p_code:m.code,p_on:m.role!=='mod'});if(x.error&&/too_many/.test(x.error.message))sh.dataset.err='أقصى عدد 3 مشرفين';if(typeof roomPing==='function')await roomPing()});
bt('كتم','',async()=>{await roomFn({action:'mute',room:room.id,code:m.code,muted:true})});bt('رفع الكتم','',async()=>{await roomFn({action:'mute',room:room.id,code:m.code,muted:false})});
bt(conf===m.code?'تأكيد الطرد':'طرد','k',async()=>{if(conf===m.code){conf=null;await roomFn({action:'kick',room:room.id,code:m.code});if(typeof roomPing==='function')await roomPing()}else conf=m.code})}
sh.appendChild(r)});
const hn=document.createElement('div');hn.className='hn';hn.textContent=host?'المشرف يقدر يكتم ويطرد الأعضاء العاديين بس. ينفع تعيّن لحد 3 مشرفين.':(mod?'إنت مشرف: تقدر تكتم وتطرد الأعضاء العاديين.':'');if(sh.dataset.err)hn.textContent=sh.dataset.err;if(hn.textContent)sh.appendChild(hn)}
document.addEventListener('click',e=>{try{if(!e.target.closest||!e.target.closest('#rmau'))return;if(document.getElementById('mgsheet'))return;const o=document.createElement('div');o.id='mgsheet';o.innerHTML='<div class="sh"></div>';o.addEventListener('click',ev=>{if(ev.target===o){o.remove();clearInterval(t)}});document.body.appendChild(o);conf=null;render();t=setInterval(render,2500)}catch(_){}},false)}catch(e){}})();
// lucky wheel (opened from the daily tasks card): one free spin per Cairo day, free in-app gifts only (server: spin_wheel / wheel_status)
(function(){try{const K=['flower','heart','star','balloon','coffee','cake','rainbow','butterfly'],CL=[['#ff7aa8','#e8457f'],['#ffb36b','#f08a2d'],['#4fd1a1','#1f9c76'],['#6ea0ff','#3d6fe0'],['#a98cf0','#7a52d6'],['#ffd86b','#e8b523'],['#59d3df','#22a1b3'],['#ff8f73','#e0553a']],AR={flower:'وردة',heart:'قلب',star:'نجمة',balloon:'بلالين',coffee:'قهوة',cake:'تورتة',rainbow:'قوس قزح',butterfly:'فراشة'};
const nm=k=>((window.GNAMES||{})[k])||AR[k]||k;const art=k=>(window.GART&&GART[k])||'';
const st=document.createElement('style');
let conic='';CL.forEach((c,i)=>{conic+=(i?',':'')+c[0]+' '+(i*45)+'deg '+((i+1)*45)+'deg'});
st.textContent='#mgwh{position:fixed;inset:0;z-index:99997;background:radial-gradient(circle at 50% 30%,#1c6b52,#0a2e24 70%);display:flex;align-items:center;justify-content:center;padding:14px;overflow:hidden}#mgwh .bx{width:100%;max-width:340px;text-align:center;direction:rtl;position:relative}#mgwh h3{margin:0;font-size:26px;font-weight:900;background:linear-gradient(180deg,#fff3b0,#f2b632);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 6px #0006)}#mgwh .sb{font-size:12.5px;color:#bfe6d6;margin:4px 0 14px}#mgwh .wr{position:relative;width:290px;height:305px;margin:0 auto}#mgwh .rg{position:absolute;left:10px;top:20px;width:270px;height:270px;border-radius:50%;background:conic-gradient(from 0deg,#fff1a8,#e8a91f,#fff1a8,#c98a10,#fff1a8,#e8a91f,#fff1a8,#c98a10,#fff1a8);box-shadow:0 0 0 3px #7a5208,0 0 34px #ffd35a88,0 14px 30px #0008}#mgwh .rg i{position:absolute;width:9px;height:9px;border-radius:50%;background:#fff8d6;box-shadow:0 0 8px #fff,0 0 14px #ffd35a;animation:mgwb 1.1s infinite}#mgwh .rg i:nth-child(odd){animation-delay:.55s}@keyframes mgwb{50%{opacity:.35}}#mgwh .ds{position:absolute;left:24px;top:34px;width:242px;height:242px;border-radius:50%;overflow:hidden;background:conic-gradient(from -22.5deg,'+conic+');box-shadow:inset 0 0 0 3px #fff9,inset 0 0 28px #0005;will-change:transform}#mgwh .ds:before{content:"";position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(from -23deg,#fffc 0 1.2deg,transparent 1.2deg 45deg)}#mgwh .ds:after{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 32% 26%,#fff6,transparent 52%),radial-gradient(circle,transparent 55%,#0003 100%)}#mgwh .ic{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;z-index:1;filter:drop-shadow(0 2px 3px #0005)}#mgwh .ic img,#mgwh .ic svg{width:100%;height:100%;object-fit:contain}#mgwh .hb{position:absolute;left:50%;top:155px;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff7c7,#e6a417 70%);box-shadow:0 0 0 3px #7a5208,0 4px 12px #0007;z-index:3;display:flex;align-items:center;justify-content:center;font-weight:900;color:#6b4300;font-size:13px}#mgwh .pt{position:absolute;top:2px;left:50%;margin-left:-16px;width:32px;height:44px;z-index:4;filter:drop-shadow(0 0 8px #ffd35a) drop-shadow(0 3px 3px #0008)}#mgwh .go{width:100%;margin-top:6px;border:0;border-radius:16px;padding:14px;font:inherit;font-weight:900;font-size:17px;color:#4a2f00;background:linear-gradient(180deg,#ffe58a,#f0a91b);box-shadow:0 5px 0 #a8730d,0 10px 20px #0006}#mgwh .go:active{transform:translateY(3px);box-shadow:0 2px 0 #a8730d}#mgwh .go:disabled{background:#2c5d4d;color:#8fc0ac;box-shadow:none}#mgwh .rs{min-height:20px;margin-top:10px;font-weight:800;color:#d8f5e8;font-size:14px}#mgwh .cx{margin-top:8px;border:0;background:none;color:#9fd0bd;font:inherit;font-size:13px}#mgwh .rc{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%) scale(.6);opacity:0;pointer-events:none;background:linear-gradient(160deg,#fffdf0,#ffeeb8);border-radius:24px;padding:20px 16px;box-shadow:0 0 0 3px #f2b632,0 0 50px #ffd35a,0 20px 40px #0009;z-index:6;transition:transform .5s cubic-bezier(.2,1.5,.4,1),opacity .3s;color:#4a2f00}#mgwh .rc.on{transform:translateY(-50%) scale(1);opacity:1;pointer-events:auto}#mgwh .rc .gi{width:96px;height:96px;margin:0 auto;animation:mgwp 1.2s ease-in-out infinite;filter:drop-shadow(0 6px 10px #0004)}#mgwh .rc .gi img{width:100%;height:100%;object-fit:contain}@keyframes mgwp{50%{transform:scale(1.12)}}#mgwh .rc b{display:block;font-size:22px;margin-top:6px;font-weight:900}#mgwh .rc small{display:block;font-size:13px;margin-top:4px;color:#7a5a1a}#mgwh .rc button{margin-top:12px;border:0;border-radius:14px;padding:11px 26px;font:inherit;font-weight:900;font-size:15px;color:#fff;background:linear-gradient(135deg,#0f5c46,#2a9d78)}#mgwh .cf{position:absolute;top:-14px;width:9px;height:14px;border-radius:2px;z-index:7;animation:mgwf 2.3s ease-in forwards;pointer-events:none}@keyframes mgwf{to{transform:translateY(110vh) rotate(720deg);opacity:.9}}';
document.head.appendChild(st);
function disc(){let s='<div class="ds" id="mgwg">';for(let i=0;i<8;i++)s+='<div class="ic" style="transform:rotate('+(i*45)+'deg) translateY(-84px)"><div style="width:100%;height:100%;transform:rotate('+(-i*45)+'deg)">'+art(K[i])+'</div></div>';return s+'</div>'}
function ring(){let s='<div class="rg">';for(let i=0;i<16;i++){const a=i*22.5*Math.PI/180;s+='<i style="left:'+(130.5+128*Math.sin(a)).toFixed(1)+'px;top:'+(130.5-128*Math.cos(a)).toFixed(1)+'px"></i>'}return s+'</div>'}
const PTR='<svg class="pt" viewBox="0 0 32 44"><defs><linearGradient id="mgwpg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#e8a91f"/></linearGradient></defs><path d="M16 42L3 14a14 14 0 1 1 26 0z" fill="url(#mgwpg)" stroke="#7a5208" stroke-width="2"/><circle cx="16" cy="13" r="5" fill="#fff" stroke="#7a5208" stroke-width="1.5"/></svg>';
let rot=0;
function confetti(o){const cs=['#ffd35a','#ff7aa8','#4fd1a1','#6ea0ff','#fff','#ff8f73'];for(let i=0;i<46;i++){const e=document.createElement('span');e.className='cf';e.style.left=(Math.random()*100)+'%';e.style.background=cs[i%cs.length];e.style.animationDelay=(Math.random()*.7)+'s';e.style.animationDuration=(1.8+Math.random()*1.2)+'s';e.style.transform='rotate('+(Math.random()*180)+'deg)';o.appendChild(e);setTimeout(()=>e.remove(),4200)}}
async function openW(){if(document.getElementById('mgwh'))return;const o=document.createElement('div');o.id='mgwh';o.innerHTML='<div class="bx"><h3>عجلة الحظ</h3><div class="sb">لفة مجانية واحدة كل يوم. الجوايز هدايا مجانية جوه التطبيق.</div><div class="wr">'+ring()+disc()+'<div class="hb">لف</div>'+PTR+'<div class="rc" id="mgwc"></div></div><div class="rs" id="mgwr"></div><button type="button" class="go" id="mgwgo">لف العجلة</button><button type="button" class="cx">إغلاق</button></div>';document.body.appendChild(o);o.onclick=e=>{if(e.target===o)o.remove()};o.querySelector('.cx').onclick=()=>o.remove();
const go=o.querySelector('#mgwgo'),rs=o.querySelector('#mgwr'),rc=o.querySelector('#mgwc');
const card=(g,msg)=>{rc.innerHTML='<div class="gi">'+art(g)+'</div><b></b><small></small><button type="button">تمام</button>';rc.querySelector('b').textContent='كسبت '+nm(g);rc.querySelector('small').textContent=msg;rc.querySelector('button').onclick=()=>rc.classList.remove('on');rc.classList.add('on')};
const locked=()=>{go.disabled=true;go.textContent='لفّيت النهارده، تعالى بكرة'};
const s=await sb.rpc('wheel_status');if(s.data&&s.data.spun){locked();rs.textContent='جايزة النهارده: '+nm(s.data.gift)}
o.querySelector('.hb').onclick=()=>{if(!go.disabled)go.click()};go.onclick=async()=>{go.disabled=true;rs.textContent='';const x=await sb.rpc('spin_wheel');if(x.error){const m=x.error.message||'';rs.textContent=/already/.test(m)?'لفّيت النهارده':/age/.test(m)?'لازم تكمّل بيانات السن الأول':'مقدرتش ألف دلوقتي';if(/already/.test(m))locked();else go.disabled=false;return}
const g=x.data.gift,i=Math.max(0,K.indexOf(g));const off=(Math.random()-.5)*26;rot+=360*6+((360-i*45+off)-(rot%360)+720)%360;const gg=o.querySelector('#mgwg');gg.style.transition='transform 5.2s cubic-bezier(.1,.78,.12,1)';gg.style.transform='rotate('+rot+'deg)';
setTimeout(()=>{try{navigator.vibrate&&navigator.vibrate([40,50,40])}catch(_){}confetti(o);card(g,'اتضافت في حقيبتك، جاهزة تبعتها هدية');rs.textContent='';locked()},5400)}}
window.__mgOpenWheel=openW}catch(e){}})();

// gift leaderboards: daily / last 7 days, top senders and receivers of free in-app gifts (counts only, opt-in visible users only)
(function(){try{
const st=document.createElement('style');st.textContent='#mglb{position:fixed;inset:0;z-index:99997;background:radial-gradient(circle at 50% 0,#1c6b52,#0a2e24 72%);display:flex;flex-direction:column;direction:rtl;color:#fff;font-family:inherit}#mglb .hd{display:flex;align-items:center;gap:10px;padding:16px 16px 6px}#mglb .hd h3{flex:1;margin:0;font-size:24px;font-weight:900;background:linear-gradient(180deg,#fff3b0,#f2b632);-webkit-background-clip:text;background-clip:text;color:transparent}#mglb .xb{width:36px;height:36px;border-radius:50%;border:0;background:#ffffff1f;color:#fff;font-size:18px}#mglb .sg{display:flex;background:#00000033;border-radius:14px;padding:3px;margin:8px 16px 0}#mglb .sg button{flex:1;border:0;border-radius:11px;padding:9px 4px;font:inherit;font-weight:800;font-size:13.5px;background:none;color:#a8d6c5}#mglb .sg button.on{background:linear-gradient(180deg,#ffe58a,#f0b02e);color:#4a3000;box-shadow:0 2px 8px #0005}#mglb .ls{flex:1;overflow:auto;padding:12px 16px 8px}#mglb .rw{display:flex;align-items:center;gap:10px;background:linear-gradient(135deg,#ffffff1c,#ffffff0d);border:1px solid #ffffff22;border-radius:16px;padding:10px 12px;margin-bottom:8px}#mglb .rw.t1{background:linear-gradient(135deg,#f2b63240,#ffffff10);border-color:#f2b63290;box-shadow:0 0 18px #f2b63233}#mglb .rw.me{outline:2px solid #7dd9a9}#mglb .rk{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:15px;color:#3a2500;background:#ffffff2a;flex:none}#mglb .rk.m{box-shadow:0 2px 8px #0006}#mglb .av{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:17px;color:#fff;flex:none}#mglb .nm{flex:1;min-width:0;font-weight:800;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#mglb .nm small{display:block;font-size:11px;color:#7dd9a9;font-weight:700}#mglb .cn{text-align:center;flex:none}#mglb .cn b{display:block;font-size:20px;color:#ffd35a;line-height:1}#mglb .cn span{font-size:10.5px;color:#bfe6d6}#mglb .em{text-align:center;color:#bfe6d6;padding:50px 20px;font-size:14px;line-height:1.7}#mglb .em svg{width:54px;height:54px;display:block;margin:0 auto 10px;opacity:.9}#mglb .mb2{margin:0 16px;border-radius:16px;padding:11px 14px;background:linear-gradient(135deg,#0f5c46,#2a9d78);font-weight:800;font-size:14px;text-align:center;box-shadow:0 4px 14px #0006}#mglb .ft{font-size:11px;color:#8dbfab;text-align:center;padding:8px 16px 14px}#mglbrow .mb{background:#f2b632!important;color:#4a3000!important}';document.head.appendChild(st);
const TR='<svg viewBox="0 0 24 24" fill="none" stroke="#e0951c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M8 20h8M10 17h4"/></svg>';
const COL=['#e86a92','#2a9d78','#4a8fe0','#e0951c','#9a6ae0','#d9574a','#1fa3b5'];
const MED=['linear-gradient(135deg,#fff1a8,#e8a91f)','linear-gradient(135deg,#f6f8fa,#aab4bd)','linear-gradient(135deg,#f5c9a0,#b9713a)'];
let per='day',kind='s';
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
async function load(o){const ls=o.querySelector('.ls'),mb=o.querySelector('.mb2');ls.textContent='';ls.appendChild(el('div','em','بنحمّل...'));let x;try{x=await sb.rpc('gift_board',{p_period:per})}catch(_){x={error:1}}
if(x.error||!x.data){ls.textContent='';ls.appendChild(el('div','em',x.error&&(x.error.message||'').includes('age_required')?'لازم تكمّل بيانات السن الأول':'مقدرتش أحمّل الترتيب دلوقتي'));mb.style.display='none';return}
const d=x.data,rows=kind==='s'?d.senders:d.receivers,me=d.me&&(kind==='s'?d.me.s:d.me.r);ls.textContent='';
if(!rows.length){const e=el('div','em','');e.innerHTML=TR;e.appendChild(el('div','',per==='day'?'لسه مفيش هدايا النهارده. ابعت هدية وتبقى أول واحد في الترتيب!':'لسه مفيش هدايا في آخر 7 أيام.'));ls.appendChild(e)}
rows.forEach(r=>{const w=el('div','rw'+(r.rk===1?' t1':'')+(r.me?' me':''));const k=el('div','rk'+(r.rk<=3?' m':''),r.rk);if(r.rk<=3)k.style.background=MED[r.rk-1];w.appendChild(k);const nm=(r.name||'?');const a=el('div','av',[...nm][0]||'?');a.style.background=COL[[...nm].reduce((s,c)=>s+c.charCodeAt(0),0)%COL.length];w.appendChild(a);const n=el('div','nm',nm);if(r.me)n.appendChild(el('small','','أنت'));w.appendChild(n);const c=el('div','cn');c.appendChild(el('b','',r.n));c.appendChild(el('span','','هدية'));w.appendChild(c);ls.appendChild(w)});
mb.style.display='';mb.textContent=me?('ترتيبك: #'+me.rk+' | '+me.n+' هدية'):(kind==='s'?'لسه ما بعتّش هدايا ':'لسه ما استلمتش هدايا ')+(per==='day'?'النهارده':'الأسبوع ده')}
function open(){if(document.getElementById('mglb'))return;const o=el('div');o.id='mglb';const h=el('div','hd');h.appendChild(el('h3','','ترتيب الهدايا'));const xb=el('button','xb','✕');xb.type='button';xb.onclick=()=>o.remove();h.appendChild(xb);o.appendChild(h);
const mk=(opts,get,set)=>{const g=el('div','sg');opts.forEach(([k,t])=>{const b=el('button','',t);b.type='button';b.dataset.k=k;if(get()===k)b.className='on';b.onclick=()=>{set(k);g.querySelectorAll('button').forEach(z=>z.className=z.dataset.k===k?'on':'');load(o)};g.appendChild(b)});return g};
o.appendChild(mk([['day','النهارده'],['week','آخر 7 أيام']],()=>per,v=>per=v));o.appendChild(mk([['s','الأكثر إرسالًا'],['r','الأكثر استقبالًا']],()=>kind,v=>kind=v));
o.appendChild(el('div','ls'));o.appendChild(el('div','mb2'));o.appendChild(el('div','ft','كله هدايا مجانية جوه التطبيق. اللي محظورين بينكم مش بيظهروا.'));document.body.appendChild(o);load(o)}
window.__mgOpenBoard=open;
function inject(){try{const w=document.getElementById('mgwrow');if(!w||document.getElementById('mglbrow'))return;const r=w.closest('.mr');if(!r)return;const n=el('div','mr');n.style.background='linear-gradient(135deg,#fff8e6,#fff3d6)';const i=el('div','wi');i.style.background='#ffefc2';i.innerHTML=TR;n.appendChild(i);const t=el('div','mt');t.appendChild(el('span','','ترتيب الهدايا'));t.appendChild(el('small','','أكتر ناس بعتت واستقبلت هدايا، يومي وأسبوعي'));n.appendChild(t);const b=el('button','mb','شوف');b.type='button';b.id='mglbrow';b.onclick=open;n.appendChild(b);r.after(n)}catch(_){}}
setInterval(inject,1000)
}catch(e){}})();

// seat system: host/mod choose "direct" or "needs approval" for taking a mic seat, approve/deny requests, lock/unlock seats (server enforced)
(function(){try{
const st=document.createElement('style');st.textContent='#mgrq{margin:6px 0}#mgrq .tg{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:#1f6f5c;background:#e6f4ed;border-radius:99px;padding:5px 12px;width:fit-content}#mgrq .tg svg{width:14px;height:14px}#mgrq .rq{display:flex;align-items:center;gap:8px;margin-top:6px;background:linear-gradient(135deg,#fff8e6,#fff1d0);border:1px solid #f2d9a0;border-radius:14px;padding:8px 10px}#mgrq .rq .av2{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900;flex:none}#mgrq .rq .tx{flex:1;min-width:0;font-size:13px;font-weight:800;color:#3a2a00}#mgrq .rq .tx small{display:block;font-size:11px;color:#8a6a1c;font-weight:700}#mgrq .rq button{border:0;border-radius:11px;padding:7px 12px;font:inherit;font-weight:800;font-size:13px}#mgrq .ok{background:linear-gradient(135deg,#0f5c46,#2a9d78);color:#fff}#mgrq .no{background:#ece7da;color:#6b5a2a}#mgrq .pd{display:flex;align-items:center;gap:8px;margin-top:6px;background:#e9f1ff;border:1px solid #c5d8f6;border-radius:14px;padding:8px 12px;font-size:13px;font-weight:800;color:#1b4f93}#mgrq .pd span{flex:1}#mgrq .pd button{border:0;border-radius:10px;padding:6px 10px;font:inherit;font-weight:800;background:#fff;color:#1b4f93}#mgss{grid-column:1/-1;text-align:right;background:linear-gradient(160deg,#fff,#eef8f2);border:1px solid #cfe6da;border-radius:16px;padding:12px}#mgss h4{margin:0 0 4px;font-size:15px;color:#124a39}#mgss p{margin:0 0 8px;font-size:12px;color:#5a7a6c;line-height:1.6}#mgss .sg2{display:flex;background:#dcebe3;border-radius:12px;padding:3px}#mgss .sg2 button{flex:1;border:0;border-radius:10px;padding:8px 4px;font:inherit;font-weight:800;font-size:13px;background:none;color:#4d7a66}#mgss .sg2 button.on{background:linear-gradient(135deg,#0f5c46,#2a9d78);color:#fff;box-shadow:0 2px 8px #1f6f5440}#mgss .ch2{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}#mgss .ch2 button{width:40px;height:40px;border-radius:12px;border:1px solid #cfe6da;background:#fff;font:inherit;font-weight:900;color:#124a39;display:flex;align-items:center;justify-content:center;flex-direction:column;line-height:1;padding:0}#mgss .ch2 button.lk{background:#fff0e0;border-color:#f0c48a;color:#b36a10}#mgss .ch2 button svg{width:13px;height:13px;margin-top:2px}';document.head.appendChild(st);
const $g=id=>document.getElementById(id);
const COL=['#e86a92','#2a9d78','#4a8fe0','#e0951c','#9a6ae0','#d9574a','#1fa3b5'];
const LKS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const MICS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
let SQ=null,note='',busy=0;
const err=e=>{const m=(e&&e.message)||'';return m.includes('no_free_seat')?'مفيش كرسي فاضي دلوقتي':m.includes('gone')?'الشخص ده خرج من الغرفة':m.includes('no_request')?'الطلب اتلغى':m.includes('not_host')?'ده للهوست أو المشرف بس':'مقدرتش أكمل'};
function render(){try{if(!room){const o=$g('mgrq');if(o)o.remove();return}let box=$g('mgrq');const anchor=$g('rmsg');if(!anchor)return;if(!box){box=el('div');box.id='mgrq';box.dir='rtl'}if(box.nextSibling!==anchor)anchor.before(box);
box.textContent='';if(!SQ)return;
if(SQ.mode==='approval'){const t=el('div','tg');t.innerHTML=MICS;t.appendChild(el('span','','المايك بموافقة الهوست'));box.appendChild(t)}
if(SQ.mgr)(SQ.reqs||[]).forEach(q=>{const r=el('div','rq');const nm=q.name||q.code||'?';const a=el('div','av2',[...nm][0]||'?');a.style.background=COL[[...nm].reduce((s,c)=>s+c.charCodeAt(0),0)%COL.length];r.appendChild(a);const tx=el('div','tx',nm);tx.appendChild(el('small','','طالب المايك'+(q.seat?' (مكان '+q.seat+')':'')));r.appendChild(tx);const ok=el('button','ok','قبول');ok.type='button';ok.onclick=async()=>{ok.disabled=true;const x=await sb.rpc('approve_seat',{p_room:room.id,p_code:q.code});if(x.error)note=err(x.error);else note='';poll()};const no=el('button','no','رفض');no.type='button';no.onclick=async()=>{no.disabled=true;await sb.rpc('deny_seat',{p_room:room.id,p_code:q.code});poll()};r.append(ok,no);box.appendChild(r)});
if(SQ.mine&&!SQ.mgr){const p=el('div','pd');p.appendChild(el('span','','طلبك مستني موافقة الهوست'));const c=el('button','','إلغاء');c.type='button';c.onclick=async()=>{await sb.rpc('cancel_seat_request',{p_room:room.id});poll()};p.appendChild(c);box.appendChild(p)}
if(note){const n=el('div','tg',note);n.style.background='#fdecec';n.style.color='#a33';box.appendChild(n)}
}catch(e){}}
async function poll(){if(busy||!room)return;busy=1;try{const id=room.id;const s=await sb.rpc('room_seats',{p_room:id});if(room&&room.id===id&&!s.error)SQ=s.data;render()}catch(_){}finally{busy=0}}
setInterval(()=>{if(room)poll();else if(SQ){SQ=null;render()}},2500);
// intercept empty-seat taps in approval mode for normal members
document.addEventListener('click',async e=>{try{const b=e.target.closest&&e.target.closest('#rmsg .rms');if(!b||!room||!SQ||SQ.mode!=='approval'||SQ.mgr)return;const lab=b.getAttribute('aria-label')||'';if(!lab.includes('فاضي'))return;if(document.querySelector('#rmsg .rms.me'))return;e.stopPropagation();e.preventDefault();if(SQ.mine){note='';render();return}const n=parseInt((lab.match(/\d+/)||[])[0],10)||null;const x=await sb.rpc('request_seat',{p_room:room.id,p_seat:n});note=x.error?err(x.error):'';poll()}catch(_){}},true);
// room menu: seat system section for host / moderators
const mb=$g('rmmore');if(mb)mb.addEventListener('click',async()=>{try{if(!room)return;const s=await sb.rpc('room_seats',{p_room:room.id});if(s.error||!s.data||!s.data.mgr)return;const w=document.querySelector('#rmovb>div');if(!w||w.querySelector('#mgss'))return;const D=s.data;const c=el('div');c.id='mgss';c.appendChild(el('h4','','نظام الكراسي'));c.appendChild(el('p','','مباشر: أي حد يطلع المايك فورًا. بموافقة: لازم يطلب وانت أو المشرف توافق.'));
const sg=el('div','sg2');[['direct','مباشر'],['approval','بموافقة']].forEach(([k,t])=>{const b=el('button',D.mode===k?'on':'',t);b.type='button';b.dataset.k=k;b.onclick=async()=>{const x=await sb.rpc('set_seat_mode',{p_room:room.id,p_mode:k});if(!x.error){sg.querySelectorAll('button').forEach(z=>z.className=z.dataset.k===k?'on':'');poll()}};sg.appendChild(b)});c.appendChild(sg);
c.appendChild(el('p','','')).style.marginTop='10px';c.lastChild.textContent='الكراسي: اضغط على كرسي لقفله أو فتحه';const ch=el('div','ch2');const locked=new Set(D.locked||[]);for(let i=1;i<=D.seats;i++){const b=el('button',locked.has(i)?'lk':'');b.type='button';b.appendChild(el('span','',i));if(locked.has(i))b.insertAdjacentHTML('beforeend',LKS);b.onclick=async()=>{const lk=!locked.has(i);const x=await sb.rpc('lock_seat',{p_room:room.id,p_seat:i,p_locked:lk});if(!x.error){if(lk)locked.add(i);else locked.delete(i);b.className=lk?'lk':'';b.textContent='';b.appendChild(el('span','',i));if(lk)b.insertAdjacentHTML('beforeend',LKS);poll()}};ch.appendChild(b)}c.appendChild(ch);w.appendChild(c)}catch(_){}});
}catch(e){}})();

/* ===== v17: messages list + online list screens ===== */
(function(){
if(window.__mgscr)return;window.__mgscr=1;
var q=function(id){return document.getElementById(id)};
var CSS=[
'#recent{order:-3!important;margin:-14px -14px 8px!important;padding:0!important;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 1px 3px #0002}',
'.mgh{display:flex;align-items:center;gap:8px;padding:13px 14px 4px}',
'.mght{position:relative;flex:none;padding-bottom:8px}',
'.mght b{font-size:22px;font-weight:800;color:#16241f;letter-spacing:-.2px}',
'.mght i{position:absolute;right:0;bottom:2px;width:26px;height:4px;border-radius:3px;background:linear-gradient(90deg,#2f9a74,#ffd166)}',
'.mghc{flex:1;background:none;border:0;color:#8a9a94;font-size:14px;padding:0;text-align:center}',
'.mgha{display:flex;gap:8px;flex:none}',
'.mgic{width:36px;height:36px;border-radius:50%;background:#eef7f2;border:0;padding:0;display:flex;align-items:center;justify-content:center}',
'.mgic svg{width:19px;height:19px;stroke:#1f6f54;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.mgq{display:flex;justify-content:space-between;gap:4px;padding:12px 8px 6px}',
'.mgqc{flex:1;background:none;border:0;padding:0;display:flex;flex-direction:column;align-items:center;gap:7px;position:relative}',
'.mgqc .mgqi{width:58px;height:58px;border-radius:999px;display:flex;align-items:center;justify-content:center;flex:none}',
'.mgqc .mgqi svg{width:26px;height:26px;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
'.mgqc b{font-size:12px;font-weight:600;color:#3b4a45}',
'.mgqc .soon{position:absolute;top:-4px;left:50%;margin-left:8px;background:#eef1f0;color:#8a9a94;font-size:8.5px;font-weight:700;padding:1px 5px;border-radius:7px}',
'.mgch{display:flex;gap:6px;overflow-x:auto;padding:6px 12px 11px;scrollbar-width:none;scroll-snap-type:x proximity}',
'.mgch::-webkit-scrollbar{display:none}',
'.mgch button{flex:none;border:0;border-radius:18px;background:#f4f6f5;color:#5d6b66;font-size:12px;padding:7px 10px;scroll-snap-align:center}',
'.mgch button.on{background:#e6f6ee;color:#177a5c;font-weight:700;box-shadow:inset 0 0 0 1px #bfe6d3}',
'.mgr{display:flex;align-items:center;gap:12px;width:100%;background:#fff;border:0;border-radius:0;padding:10px 12px;text-align:right;position:relative}',
'.mgr+.mgr{border-top:1px solid #f1f5f3}',
'.mgav{position:relative;flex:none;width:54px;height:54px;border-radius:19px;padding:2px;background:#e9eeec}',
'.mgav.live{background:linear-gradient(135deg,#2f9a74,#ffd166)}',
'.mgav .av{width:100%;height:100%;border-radius:17px;font-size:19px;background-size:cover;background-position:center;display:flex;align-items:center;justify-content:center}',
'.mgav .dot{position:absolute;bottom:-1px;left:-1px;width:13px;height:13px;border-radius:50%;background:#2fbf71;border:2.5px solid #fff}',
'.mgav .lv{position:absolute;bottom:-7px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,#e0457b,#f0703f);color:#fff;font-size:9px;font-weight:700;padding:1px 7px;border-radius:8px;border:1.5px solid #fff}',
'.mgmid{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}',
'.mgmid b{font-size:15px;font-weight:700;color:#16241f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.mgmid small{font-size:12.5px;color:#7d8b86;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.mgend{flex:none;display:flex;flex-direction:column;align-items:flex-start;gap:5px;min-width:52px}',
'.mgend .tm{font-size:11px;color:#9aa8a3}',
'.mgend .un{background:#1f8f66;color:#fff;font-size:11px;font-weight:700;min-width:19px;height:19px;border-radius:10px;display:flex;align-items:center;justify-content:center;padding:0 5px}',
'.mgemp{text-align:center;color:#7d8b86;font-size:13px;line-height:1.9;padding:22px 16px}',
'.mgpop{position:absolute;top:56px;left:12px;background:#fff;border-radius:12px;box-shadow:0 6px 22px #0003;z-index:9;overflow:hidden;min-width:160px}',
'.mgpop button{display:block;width:100%;background:#fff;color:#22312c;border:0;border-radius:0;padding:11px 14px;font-size:14px;text-align:right}',
'.mgpop button+button{border-top:1px solid #f1f5f3}',
'#pp .mgwrap{padding:0 0 6px}','#mgbo{display:none!important}','#ppt{display:none!important}','#ppl{display:block!important}',
'.mgban{display:flex;gap:9px;padding:2px 0 9px}',
'.mgbc{flex:1;border:0;border-radius:16px;padding:12px 11px;color:#fff;text-align:right;position:relative;overflow:hidden;min-height:92px;display:flex;flex-direction:column;justify-content:space-between}',
'.mgbc.g1{background:linear-gradient(140deg,#2f9a74,#12503c)}',
'.mgbc.g2{background:linear-gradient(140deg,#c8890b,#7a4a04)}',
'.mgbc .ttl{font-size:14px;font-weight:800;line-height:1.35}',
'.mgbc .sub{font-size:11px;opacity:.85;margin-top:2px}',
'.mgbc .cta{align-self:flex-start;background:#fff;color:#12503c;border-radius:12px;font-size:11.5px;font-weight:700;padding:4px 10px;margin-top:6px}',
'.mgwide{width:100%;border:0;border-radius:14px;padding:11px 13px;background:linear-gradient(120deg,#fff3d6,#ffe0b8);display:flex;align-items:center;gap:10px;text-align:right;color:#6b4405}',
'.mgwide .ic{width:34px;height:34px;border-radius:11px;background:#fff;display:flex;align-items:center;justify-content:center;flex:none}',
'.mgwide .ic svg{width:18px;height:18px;stroke:#c8890b;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.mgwide b{font-size:13.5px;display:block}',
'.mgwide small{font-size:11.5px;opacity:.8}',
'.mgprow{display:flex;align-items:center;justify-content:space-between;padding:14px 2px 8px}',
'.mgprow b{font-size:17px;color:#16241f}',
'.mgpill{display:flex;align-items:center;gap:5px;background:#eef1f0;color:#3b4a45;border:0;border-radius:18px;padding:7px 12px;font-size:12.5px;font-weight:600}',
'.mgpill.on{background:#e6f6ee;color:#177a5c}',
'.mgpill svg{width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.mgr2{display:flex;align-items:center;gap:10px;width:100%;background:#fff;border:0;border-radius:14px;padding:9px 11px 15px;text-align:right;box-shadow:0 1px 3px #0001;margin-bottom:8px}',
'.mgr2 .mgav{width:50px;height:50px;border-radius:17px}',
'.mgr2 .mgav .av{border-radius:15px;font-size:18px}',
'.mgr2 .mid{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}',
'.mgr2 .mid b{font-size:14.5px;font-weight:700;color:#16241f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.mgr2 .chips{display:flex;gap:5px;align-items:center}',
'.mgr2 .chip{background:#f1f5f3;color:#5d6b66;border-radius:9px;font-size:10.5px;padding:1px 7px;font-weight:600}',
'.mgr2 .act{display:flex;gap:8px;flex:none}',
'.mgr2 .rb2{width:42px;height:42px;border-radius:50%;border:0;padding:0;display:flex;align-items:center;justify-content:center;position:relative}',
'.mgr2 .rb2 svg{width:20px;height:20px;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
'.mgr2 .rb2.wave{background:linear-gradient(140deg,#fff0cf,#ffd88a)}',
'.mgr2 .rb2.wave svg{stroke:#a86a05}',
'.mgr2 .rb2.call{background:linear-gradient(140deg,#2f9a74,#12503c)}',
'.mgr2 .rb2.call svg{stroke:#fff}',
'.mgr2 .rb2 .lb{position:absolute;bottom:-8px;left:50%;transform:translateX(-50%);font-size:8.5px;font-weight:700;background:#fff;color:#8a9a94;border-radius:7px;padding:1px 5px;white-space:nowrap;line-height:1.2}',
'.mgr2 .rb2.call .lb{color:#1f8f66}',
'.mgtoast{position:fixed;bottom:78px;left:50%;transform:translateX(-50%);background:#16241f;color:#fff;font-size:13px;padding:9px 15px;border-radius:12px;z-index:60;box-shadow:0 6px 18px #0004;max-width:86%;text-align:center}'
].join('');
var st=document.createElement('style');st.id='mgscrcss';st.textContent=CSS;document.head.appendChild(st);

var LIVE=new Set(),liveAt=0,FRI=new Set(),friAt=0,FLT='all';
var IC={
 add:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M19 7v6M16 10h6"/></svg>',
 dots:'<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>',
 badge:'<svg viewBox="0 0 24 24" stroke="#c8890b"><path d="M12 3l2.4 4.6 5.1.8-3.7 3.6.9 5-4.7-2.4-4.7 2.4.9-5L4.5 8.4l5.1-.8z"/><path d="M8.5 20.5h7"/></svg>',
 bell:'<svg viewBox="0 0 24 24" stroke="#1f7a5c"><path d="M6 9a6 6 0 0 1 12 0c0 4 1.6 5.2 1.6 5.2H4.4S6 13 6 9z"/><path d="M10 18.5a2 2 0 0 0 4 0"/></svg>',
 people:'<svg viewBox="0 0 24 24" stroke="#1b7f8f"><circle cx="8.5" cy="8" r="3.2"/><circle cx="16" cy="9.5" r="2.6"/><path d="M2.6 19a6 6 0 0 1 11.6 0M14 19a5 5 0 0 1 7.2-3.4"/></svg>',
 compass:'<svg viewBox="0 0 24 24" stroke="#d9762a"><circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2 5.2-5.2 2 2-5.2z"/></svg>',
 pin:'<svg viewBox="0 0 24 24"><path d="M12 21s-7-5.2-7-11a7 7 0 0 1 14 0c0 5.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
 wave:'<svg viewBox="0 0 24 24"><path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/></svg>',
 phone:'<svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
 fire:'<svg viewBox="0 0 24 24"><path d="M12 3s5 4.2 5 9a5 5 0 0 1-10 0c0-1.6.6-2.8 1.4-3.8.4 1.4 1.1 2.2 1.1 2.2S11 7.6 12 3z"/></svg>'
};
function toast(m){var t=document.createElement('div');t.className='mgtoast';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2200)}
function ago(t){var d=new Date(t),n=Date.now(),s=Math.max(0,(n-d.getTime())/1000);
 if(s<60)return 'الآن';if(s<3600){var m=Math.floor(s/60);return 'قبل '+m+' دقيقة'}if(s<86400){var h=Math.floor(s/3600);return 'قبل '+h+' ساعة'}
 if(s<172800)return 'أمس';return d.toLocaleDateString('ar-EG',{day:'numeric',month:'short'})}
async function liveLoad(){if(Date.now()-liveAt<45000)return;liveAt=Date.now();try{var r=await sb.rpc('live_codes');if(!r.error&&r.data){var s=new Set();r.data.forEach(function(x){if(x&&x.code)s.add(x.code)});LIVE=s;try{rcRender()}catch(e){}}}catch(e){}}
async function friLoad(){if(Date.now()-friAt<120000)return;friAt=Date.now();try{var r=await sb.rpc('follow_list');if(!r.error&&r.data){var s=new Set();r.data.forEach(function(x){var c=x.code||x.friend_code||x.user_code||(x.p&&x.p.code);if(c)s.add(c)});FRI=s}}catch(e){}}

function mRender(){
 var R=q('recent');if(!R)return;
 var rows=(rcCache&&rcCache.rows)||[];
 R.innerHTML='';
 var h=document.createElement('div');h.className='mgh';
 var ttl=document.createElement('div');ttl.className='mght';ttl.innerHTML='<b>الرسائل</b><i></i>';
 var ct=document.createElement('button');ct.type='button';ct.className='mghc';ct.textContent='جهات الاتصال';
 ct.onclick=function(){try{setTab('p')}catch(e){}};
 var acts=document.createElement('div');acts.className='mgha';
 var bAdd=document.createElement('button');bAdd.type='button';bAdd.className='mgic';bAdd.setAttribute('aria-label','إضافة جهة اتصال');bAdd.innerHTML=IC.add;
 bAdd.onclick=function(){try{setTab('m')}catch(e){}var i=q('peerid');if(i){i.scrollIntoView({block:'center'});i.focus()}};
 var bMore=document.createElement('button');bMore.type='button';bMore.className='mgic';bMore.setAttribute('aria-label','خيارات');bMore.innerHTML=IC.dots;
 bMore.onclick=function(e){e.stopPropagation();var p=R.querySelector('.mgpop');if(p){p.remove();return}
  var pop=document.createElement('div');pop.className='mgpop';
  var r1=document.createElement('button');r1.type='button';r1.textContent='تحديث القائمة';r1.onclick=function(){pop.remove();try{loadRecent()}catch(e){};liveLoad()};
  var r2=document.createElement('button');r2.type='button';r2.textContent='إعدادات الإشعارات';r2.onclick=function(){pop.remove();try{setTab('m')}catch(e){};var b=q('pushbtn');if(b&&b.parentNode){b.scrollIntoView({block:'center'});if(getComputedStyle(b).display!=='none')b.focus()}};
  pop.append(r1,r2);R.appendChild(pop)};
 acts.append(bAdd,bMore);
 h.append(ttl,ct,acts);R.appendChild(h);

 var qs=document.createElement('div');qs.className='mgq';
 var circ=[
  {k:'official',l:'رسمى',bg:'#fff6e2',ic:IC.badge,soon:1},
  {k:'alerts',l:'تنبيه',bg:'#e6f6ee',ic:IC.bell},
  {k:'rel',l:'علاقات',bg:'#e3f2f6',ic:IC.people},
  {k:'moment',l:'لحظة',bg:'#fff0e4',ic:IC.compass}
 ];
 circ.forEach(function(c){
  var b=document.createElement('button');b.type='button';b.className='mgqc';
  var ci=document.createElement('span');ci.className='mgqi';ci.style.background=c.bg;ci.innerHTML=c.ic;
  var lb=document.createElement('b');lb.textContent=c.l;
  b.append(ci,lb);
  if(c.soon){var sp=document.createElement('span');sp.className='soon';sp.textContent='قريبًا';b.appendChild(sp)}
  b.onclick=function(){
   if(c.k==='official'){toast('الحسابات الرسمية لسه مش متاحة');return}
   if(c.k==='alerts'){FLT='unread';mRender();return}
   if(c.k==='rel'){FLT='rel';mRender();return}
   if(c.k==='moment'){try{setTab('b')}catch(e){}}
  };
  qs.appendChild(b);
 });
 R.appendChild(qs);

 var ch=document.createElement('div');ch.className='mgch';
 [['all','الكل'],['online','متصل'],['rel','العلاقات'],['unread','غير مقروءة'],['group','مجموعة']].forEach(function(c){
  var b=document.createElement('button');b.type='button';b.textContent=c[1];if(FLT===c[0])b.className='on';
  b.onclick=function(){FLT=c[0];mRender()};ch.appendChild(b);
 });
 R.appendChild(ch);

 var list=rows.filter(function(x){
  if(FLT==='all')return true;
  if(FLT==='unread')return x.un>0;
  if(FLT==='online')return onlineSet.has(x.p.code);
  if(FLT==='rel')return FRI.has(x.p.code);
  return false;
 });
 if(FLT==='group'){var e0=document.createElement('div');e0.className='mgemp';e0.textContent='مفيش محادثات جماعية لسه. الرسايل هنا فردية.';R.appendChild(e0);return}
 if(!list.length){var e=document.createElement('div');e.className='mgemp';
  e.textContent=FLT==='unread'?'مفيش رسايل غير مقروءة':FLT==='online'?'مفيش حد من محادثاتك فاتح دلوقتي':FLT==='rel'?'مفيش حد في العلاقات لسه':'مفيش محادثات لسه';
  R.appendChild(e);return}

 list.forEach(function(x){
  var b=document.createElement('button');b.type='button';b.className='mgr';
  var avw=document.createElement('span');avw.className='mgav'+(LIVE.has(x.p.code)?' live':'');
  var av=document.createElement('span');av.className='av';try{setAv(av,x.p.display_name,x.p.code)}catch(e){av.textContent=(x.p.display_name||'?').charAt(0)}
  avw.appendChild(av);
  if(onlineSet.has(x.p.code)){var d=document.createElement('i');d.className='dot';avw.appendChild(d)}
  if(LIVE.has(x.p.code)){var lv=document.createElement('i');lv.className='lv';lv.textContent='بث';avw.appendChild(lv)}
  var mid=document.createElement('span');mid.className='mgmid';
  var nm=document.createElement('b');nm.textContent=x.p.display_name||x.p.code;
  var pv=document.createElement('small');pv.textContent=(x.mine?'أنت: ':'')+(x.body||'');
  mid.append(nm,pv);
  var end=document.createElement('span');end.className='mgend';
  var tm=document.createElement('span');tm.className='tm';tm.textContent=ago(x.at);end.appendChild(tm);
  if(x.un){var un=document.createElement('span');un.className='un';un.textContent=x.un>99?'99+':x.un;end.appendChild(un)}
  b.append(avw,mid,end);
  b.onclick=function(){try{openChat(x.p.code)}catch(e){}};
  R.appendChild(b);
 });
}

function pRender(){
 var l=q('ppl');if(!l)return;
 var x=q('ppx');if(x)x.style.display='none';var mb=q('mgbo');if(mb)mb.style.display='none';l.style.display='block';
 var pb=q('ppb');
 if(pb){pb.className='mgpill'+(discOn?' on':'');pb.innerHTML=IC.pin+'<span>'+(discOn?'موقعك شغال':'فعّل الموقع')+'</span>'}
 l.innerHTML='';
 var wrap=document.createElement('div');wrap.className='mgwrap';
 var ban=document.createElement('div');ban.className='mgban';
 var c1=document.createElement('button');c1.type='button';c1.className='mgbc g1';
 c1.innerHTML='<div><div class="ttl">تطابق صوتي</div><div class="sub">مكالمة عشوائية مع حد فاتح</div></div><div class="cta">جرّب</div>';
 c1.onclick=function(){var v=q('pvm');if(v)v.click();else toast('التطابق الصوتي مش متاح دلوقتي')};
 var c2=document.createElement('button');c2.type='button';c2.className='mgbc g2';
 c2.innerHTML='<div><div class="ttl">غرف الحفلات</div><div class="sub">اقعد مع الناس في غرفة صوت</div></div><div class="cta">انضم</div>';
 c2.onclick=function(){try{setTab('r')}catch(e){}};
 ban.append(c1,c2);
 var wide=document.createElement('button');wide.type='button';wide.className='mgwide';
 wide.innerHTML='<span class="ic">'+IC.fire+'</span><span><b>تابع التفاعلات</b><small>شوف مين تفاعل معاك</small></span>';
 wide.onclick=function(){var v=q('pva');if(v)v.click();else toast('التفاعلات لسه مش متاحة')};
 wrap.append(ban,wide);
 var pr=document.createElement('div');pr.className='mgprow';
 var hb=document.createElement('b');hb.textContent='متصل';
 var pill=document.createElement('span');pill.className='mgpill'+(discOn?' on':'');pill.innerHTML=IC.pin+'<span>'+(discOn?'ظهورك شغال':'الظهور مقفول')+'</span>';
 pr.append(hb,pill);
 wrap.appendChild(pr);
 var n=0;
 (discRows||[]).forEach(function(m){
  if(n>=50)return;
  var code=m.code;if(!code||code===myCode||(typeof blockedCodes!=='undefined'&&blockedCodes.has(code)))return;
  n++;
  var row=document.createElement('div');row.className='mgr2';
  var avw=document.createElement('span');avw.className='mgav';
  var av=document.createElement('span');av.className='av';try{setAv(av,m.display_name,code)}catch(e){av.textContent=(m.display_name||'?').charAt(0)}
  avw.appendChild(av);
  var dot=document.createElement('i');dot.className='dot';avw.appendChild(dot);
  var mid=document.createElement('span');mid.className='mid';
  var nm=document.createElement('b');nm.textContent=m.display_name||code;
  var chips=document.createElement('span');chips.className='chips';
  var ch1=document.createElement('span');ch1.className='chip';ch1.textContent='فاتح دلوقتي';chips.appendChild(ch1);
  if(m.age){var ch2=document.createElement('span');ch2.className='chip';ch2.textContent=m.age+(m.gender==='female'?' ♀':m.gender==='male'?' ♂':'');chips.appendChild(ch2)}
  if(m.country){var ch3=document.createElement('span');ch3.className='chip';ch3.textContent=String(m.country).toUpperCase();chips.appendChild(ch3)}
  mid.append(nm,chips);
  var act=document.createElement('span');act.className='act';
  var wv=document.createElement('button');wv.type='button';wv.className='rb2 wave';wv.setAttribute('aria-label','ترحيب مجاني');
  wv.innerHTML=IC.wave+'<i class="lb">مجانا</i>';
  wv.onclick=async function(){
   var k='migo_wave_'+code;var last=+localStorage.getItem(k)||0;
   if(Date.now()-last<86400000){toast('بعتّله ترحيب قبل كده النهارده');return}
   wv.disabled=true;var f=await sb.rpc('find_profile',{c:code});var pr2=f.data&&f.data[0];
   if(!pr2){wv.disabled=false;toast('مقدرتش أبعت');return}
   var ins=await sb.from('messages').insert({recipient:pr2.id,body:'أهلاً 👋'});wv.disabled=false;
   if(ins.error){toast(/policy|row-level/.test(ins.error.message)?'مقدرتش أبعت (ممكن يكون محظور)':'الترحيب ماتبعتش');return}
   localStorage.setItem(k,String(Date.now()));toast('الترحيب اتبعت')};
  var cl=document.createElement('button');cl.type='button';cl.className='rb2 call';cl.setAttribute('aria-label','مكالمة');
  cl.innerHTML=IC.phone;
  cl.onclick=function(){try{setTab('m');openChat(code);setTimeout(function(){var v=q('vc');if(v&&getComputedStyle(v).display!=='none')v.click()},900)}catch(e){}};
  act.append(wv,cl);
  row.append(avw,mid,act);
  wrap.appendChild(row);
 });
 if(!n){var e=document.createElement('div');e.className='mgemp';e.textContent=discOn?'مفيش حد تاني فاتح دلوقتي.':'فعّل الظهور عشان تشوف الناس اللي فاتحين، وهيشوفوك.';wrap.appendChild(e)}
 l.appendChild(wrap);
}

window.rcRender=mRender;window.renderPeople=pRender;
setTimeout(function(){try{liveLoad();friLoad();rcRender()}catch(e){}},1500);
setInterval(function(){try{liveLoad();if(FLT!=='all')mRender()}catch(e){}},60000);
})();
/* v17: the header status line must not keep a new-message notice forever */
(function(){try{
 var st=document.getElementById('st');if(!st)return;
 var last='';
 function clearSoon(){setTimeout(function(){try{if(st.textContent===last)st.textContent=''}catch(e){}},6000)}
 var mo=new MutationObserver(function(){
  var t=st.textContent||'';
  if(t.indexOf('رسالة جديدة')>=0||t.indexOf('جاتلك')>=0){if(t!==last){last=t;clearSoon()}}
  else{last=''}
 });
 mo.observe(st,{childList:true,characterData:true,subtree:true});
}catch(e){}})();

/* ===== v18: entry (sign-in) screen ===== */
(function(){
if(window.__mgentry)return;window.__mgentry=1;
var q=function(id){return document.getElementById(id)};
/* one switch: apply the same background to the whole app */
var BG_APP=false;
var CSS=[
'#entry.mg{background:#0b241c!important;overflow:hidden}',
'#entry.mg .mgbg{position:absolute;inset:0;pointer-events:none;z-index:0}',
'#entry.mg .mgbg:before{content:"";position:absolute;inset:-20%;background:radial-gradient(60% 40% at 78% 6%,#2f9a74 0%,rgba(47,154,116,0) 62%),radial-gradient(55% 45% at 10% 96%,#123f31 0%,rgba(18,63,49,0) 70%),linear-gradient(160deg,#124434 0%,#0b241c 55%,#071a14 100%)}',
'#entry.mg .mgbg:after{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.16) 1px,transparent 1px);background-size:3px 3px;opacity:.35;mask-image:radial-gradient(70% 60% at 50% 30%,#000 0%,transparent 85%);-webkit-mask-image:radial-gradient(70% 60% at 50% 30%,#000 0%,transparent 85%)}',
'#entry.mg .mgring{position:absolute;width:420px;height:420px;border-radius:50%;border:1px solid rgba(255,209,102,.28);top:-170px;left:-120px}',
'#entry.mg .mgring.b{width:300px;height:300px;top:auto;bottom:-140px;left:auto;right:-110px;border-color:rgba(255,209,102,.18)}',
'#entry.mg .mgwrap{position:relative;z-index:1;flex:1;display:flex;flex-direction:column;justify-content:space-between;width:100%;max-width:430px;margin:0 auto;padding:0}',
'#entry.mg .mghero{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:46px 26px 10px;text-align:center}',
'#entry.mg .mglogo{width:88px;height:88px;border-radius:26px;box-shadow:0 18px 44px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.08) inset;position:relative}',
'#entry.mg .mglogo:after{content:"";position:absolute;inset:-9px;border-radius:34px;border:1px solid rgba(255,209,102,.35)}',
'#entry.mg h1{font-size:33px;font-weight:800;letter-spacing:normal;margin:22px 0 0;color:#fff}',
'#entry.mg .mgtag{font-size:14.5px;line-height:1.85;color:#cfe3da;margin-top:10px;max-width:290px}',
'#entry.mg .mgrule{width:46px;height:3px;border-radius:2px;background:linear-gradient(90deg,#ffd166,#2f9a74);margin:18px auto 0}',
'#entry.mg .mgsheet{position:relative;z-index:1;background:linear-gradient(180deg,rgba(9,32,25,.55),rgba(6,22,17,.92));backdrop-filter:blur(8px);border-top:1px solid rgba(255,255,255,.09);border-radius:26px 26px 0 0;padding:20px 22px calc(22px + env(safe-area-inset-bottom))}',
'#entry.mg .mgh{font-size:19px;font-weight:700;color:#fff;text-align:right;margin-bottom:12px}',
'#entry.mg .mgh{display:block;line-height:1.5}'+'#entry.mg .mgh small{display:block;font-size:12.5px;font-weight:400;color:#a9c3b8;margin-top:5px;letter-spacing:normal}',
'#entry.mg #eg{width:100%;background:#fff;color:#14231d;border:0;border-radius:16px;padding:14px 16px;font-size:16px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:10px;box-shadow:0 8px 22px rgba(0,0,0,.25)}',
'#entry.mg #ea{width:100%;background:rgba(255,255,255,.06);color:#fff;border:1px solid rgba(255,255,255,.22);border-radius:16px;padding:13px 16px;font-size:15.5px;margin-top:10px}',
'#entry.mg .mgnote{font-size:11.5px;color:#8fa89e;line-height:1.7;text-align:center;margin-top:9px}','#entry.mg .mgform{display:none;margin-top:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:14px}',
'#entry.mg .mgform.on{display:block}',
'#entry.mg .mgrow{display:flex;gap:10px}',
'#entry.mg .mgf{flex:1;min-width:0}',
'#entry.mg .mgf.a{flex:0 0 92px}',
'#entry.mg label{display:block;font-size:11.5px;color:#a9c3b8;margin:0 2px 6px}',
'#entry.mg input{width:100%;background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.16);border-radius:12px;color:#fff;font-size:16px;padding:11px 12px;text-align:right}',
'#entry.mg input:focus{outline:none;border-color:#ffd166}',
'#entry.mg .mggo{width:100%;margin-top:12px;background:linear-gradient(135deg,#ffd166,#e0a52e);color:#3a2606;border:0;border-radius:14px;padding:13px;font-size:16px;font-weight:800}',
'#entry.mg .mge{color:#ffb4a8;font-size:12.5px;min-height:16px;margin-top:8px;text-align:right}',
'#entry.mg .mgfine{font-size:11.5px;color:#93aca2;line-height:1.8;text-align:center;margin-top:12px}',
'#entry.mg .mgfine a{color:#cfe3da}',
'#entry.mg .mgskip{display:block;width:100%;background:none;border:0;color:#8fa89e;font-size:12.5px;padding:10px 0 0}',
'#entry.mg.mgb{background:#07231a!important}','#entry.mg.mgb .mgbg:before{content:"";position:absolute;inset:0;background:radial-gradient(90% 55% at 50% 118%,rgba(255,209,102,.32) 0%,rgba(255,209,102,0) 62%),radial-gradient(70% 50% at 16% -8%,#1e6b4f 0%,rgba(30,107,79,0) 66%),linear-gradient(180deg,#0a2c21 0%,#061d16 100%)}','#entry.mg.mgb .mgbg:after{content:"";position:absolute;inset:0;background-image:repeating-linear-gradient(115deg,rgba(255,255,255,.055) 0 1px,transparent 1px 9px);opacity:.55}','#entry.mg.mgb .mgring{display:none}','#entry.mg.mgb .mglogo{box-shadow:0 0 0 1px rgba(255,209,102,.5),0 0 46px rgba(255,209,102,.22)}','#entry.mg.mgb .mglogo:after{border-color:rgba(255,209,102,.22)}','#entry.mg.mgb .mgsheet{background:linear-gradient(180deg,rgba(6,26,20,.30),rgba(4,16,12,.95))}','body.mgbg{background:#0b241c!important}',
'body.mgbg:before{content:"";position:fixed;inset:0;z-index:-1;background:radial-gradient(60% 40% at 78% 4%,#1c5a45 0%,rgba(28,90,69,0) 62%),linear-gradient(160deg,#0f3529 0%,#0a231b 60%,#071a14 100%)}'
].join('');
var st=document.createElement('style');st.id='mgentrycss';st.textContent=CSS;document.head.appendChild(st);
if(BG_APP)document.body.classList.add('mgbg');

function build(){
 var e=q('entry');if(!e||e.dataset.mg)return false;
 var eg=q('eg'),ea=q('ea');
 if(!eg||!ea)return false;
 e.dataset.mg='1';e.classList.add('mg');var v='a';try{var h=(location.hash||'')+(location.search||'');if(/bg=b/.test(h))v='b'}catch(x){}if(v==='b')e.classList.add('mgb');
 var bg=document.createElement('div');bg.className='mgbg';bg.innerHTML='<i class="mgring"></i><i class="mgring b"></i>';
 var wrap=document.createElement('div');wrap.className='mgwrap';
 var hero=document.createElement('div');hero.className='mghero';
 hero.innerHTML='<img class="mglogo" src="icon.svg" alt=""><h1>ميجو شات</h1>'+
  '<div class="mgtag">رسايل ومكالمات صوتية وغرف، ومنشورات تشاركها مع الناس. من غير تحميل.</div><div class="mgrule"></div>';
 var sheet=document.createElement('div');sheet.className='mgsheet';
 var h=document.createElement('div');h.className='mgh';h.innerHTML='ادخل في ثانية<small>حسابك على المتصفح ده، من غير باسورد.</small>';
 // move the app's own buttons into my sheet so their handlers keep working
 var fine=document.createElement('div');fine.className='mgfine';
 fine.innerHTML='بمتابعتك توافق على الاستخدام. <a href="privacy.html" target="_blank">سياسة الخصوصية والشروط</a>';
 var form=document.createElement('div');form.className='mgform';form.id='mgform';
 form.innerHTML='<div class="mgrow"><div class="mgf"><label>اسمك</label><input id="mggn" maxlength="30" placeholder="اكتب اسمك" autocomplete="nickname"></div>'+
  '<div class="mgf a"><label>سنّك</label><input id="mgga" inputmode="numeric" type="number" min="18" max="99" placeholder="18+"></div></div>'+
  '<button type="button" class="mggo" id="mggo">يلا ندخل</button><div class="mge" id="mgge"></div>';
 var note=document.createElement('div');note.className='mgnote';note.textContent='الحساب بيفضل على المتصفح ده، لو مسحت بيانات الموقع أو غيّرت الموبايل مش هترجعله.';sheet.appendChild(h);sheet.appendChild(eg);sheet.appendChild(ea);sheet.appendChild(note);sheet.appendChild(form);sheet.appendChild(fine);
 wrap.appendChild(hero);wrap.appendChild(sheet);
 e.innerHTML='';e.appendChild(bg);e.appendChild(wrap);
 ea.addEventListener('click',function(ev){ev.preventDefault();ev.stopImmediatePropagation();form.classList.add('on');try{q('mggn').focus()}catch(x){}},true);
 q('mggo').onclick=function(){
  var nm=(q('mggn').value||'').trim(),a=parseInt(q('mgga').value,10),er=q('mgge');er.textContent='';
  if(!nm){er.textContent='اكتب اسمك الأول';return}
  if(!a||a<18||a>99){er.textContent='ميجو شات للي عمره 18 سنة أو أكتر. اكتب سنّك صح.';return}
  try{sessionStorage.setItem('mg_guest',JSON.stringify({n:nm,a:a}))}catch(x){}
  var h=ea.onclick;
  if(typeof h==='function'){try{h.call(ea)}catch(x){e.style.display='none'}}
  else{e.style.display='none';try{if(typeof init==='function')init()}catch(x){}}
 };
 return true;
}
function prefill(){
 var tries=0;
 var t=setInterval(function(){
  tries++;
  var raw=null;try{raw=sessionStorage.getItem('mg_guest')}catch(e){}
  var g=q('agegate');
  var visible=g&&g.style.display!=='none';
  if(visible&&raw){
   var d=null;try{d=JSON.parse(raw)}catch(e){}
   if(d&&d.n){
    var n=q('rgn'),a=q('aga');
    if(n&&!n.value)n.value=d.n;
    if(a&&!a.value)a.value=d.a;
    var skip=q('mgskipgate');
    if(!skip){
     skip=document.createElement('button');skip.type='button';skip.id='mgskipgate';skip.className='mgskip';
     skip.textContent='شوف التطبيق الأول، وأكمل بياناتك بعدين';
     skip.onclick=function(){g.style.display='none'};
     var okb=q('agok');if(okb&&okb.parentNode)okb.parentNode.insertBefore(skip,okb.nextSibling);else g.appendChild(skip);
    }
    clearInterval(t);try{sessionStorage.removeItem('mg_guest')}catch(e){}
    return;
   }
  }
  if(tries>60)clearInterval(t);
 },600);
}
function boot(){ if(!build()){setTimeout(boot,400);return} prefill(); }
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* ===== v19: crafted entry background + mark ===== */
(function(){
if(window.__mgcraft)return;window.__mgcraft=1;
var q=function(id){return document.getElementById(id)};
var LATTICE="url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><g fill='none' stroke='%23ffd166' stroke-width='.9' stroke-linejoin='round'><path d='M60 10 75 33 99 24 90 48 112 60 90 72 99 96 75 87 60 110 45 87 21 96 30 72 8 60 30 48 21 24 45 33Z'/><circle cx='60' cy='60' r='19'/><circle cx='60' cy='60' r='7'/><path d='M0 0 21 24M120 0 99 24M0 120 21 96M120 120 99 96'/></g></svg>\")";
var GRAIN="url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='140' height='140' filter='url(%23n)' opacity='.55'/></svg>\")";
var SKY="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='390' height='150' viewBox='0 0 390 150' preserveAspectRatio='none'><g fill='%23041610'><path d='M0 150V96h22V74h6v22h14v-10h10v10h16V84c0-9 8-16 17-16s17 7 17 16v12h12V96h18V78h6v18h20v-8h14v8h24V88h10v8h16V74l7-16 7 16v22h18v-9h12v9h20V84c0-10 9-18 19-18s19 8 19 18v12h14V96h18V78h6v18h26v54z'/><path d='M96 150V58l4-14 4 14v92zM286 150V64l3-12 3 12v86z'/><circle cx='100' cy='40' r='4'/><circle cx='290' cy='48' r='3.5'/></g></svg>";
var CSS=[
'#entry.mgc{background:#071a14!important}',
'#entry.mgc .mgbg:before{content:"";position:absolute;inset:0;background:radial-gradient(80% 42% at 50% 104%,rgba(255,196,74,.34) 0%,rgba(255,196,74,.10) 42%,rgba(255,196,74,0) 68%),radial-gradient(120% 58% at 50% -8%,#1d6a4f 0%,rgba(29,106,79,0) 70%),linear-gradient(178deg,#0c3527 0%,#082019 46%,#051510 100%)}',
'#entry.mgc .mgbg:after{content:"";position:absolute;inset:0;background-image:'+LATTICE+';background-size:120px 120px;opacity:.13;mask-image:radial-gradient(120% 78% at 50% 34%,#000 0%,rgba(0,0,0,.35) 62%,transparent 88%);-webkit-mask-image:radial-gradient(120% 78% at 50% 34%,#000 0%,rgba(0,0,0,.35) 62%,transparent 88%)}',
'#entry.mgc .mggrain{position:absolute;inset:0;background-image:'+GRAIN+';background-size:140px 140px;opacity:.07;mix-blend-mode:overlay;pointer-events:none}',
'#entry.mgc .mgvig{position:absolute;inset:0;background:radial-gradient(58% 42% at 50% 30%,transparent 0%,rgba(3,12,9,.45) 74%,rgba(2,9,7,.82) 100%);pointer-events:none}',
'#entry.mgc .mgsky{position:absolute;left:0;right:0;bottom:0;height:150px;background-image:url("'+SKY+'");background-size:100% 150px;background-repeat:no-repeat;opacity:.5;pointer-events:none}',
'#entry.mgc .mgring{display:none}',
'#entry.mgc .mglogo{background:none;box-shadow:none;border-radius:0}',
'#entry.mgc .mglogo:after{display:none}',
'#entry.mgc .mgmark{width:96px;height:96px;display:block;filter:drop-shadow(0 16px 30px rgba(0,0,0,.55))}',
'#entry.mgc .mgsheet{background:linear-gradient(180deg,rgba(5,20,15,.62) 0%,rgba(4,15,11,.96) 42%,#030d09 100%);border-top:1px solid rgba(255,209,102,.16);backdrop-filter:blur(10px)}',
'#entry.mgc h1{text-shadow:0 2px 18px rgba(0,0,0,.5)}',
'#entry.mgc .mgtag{color:#c8dcd3}',
'#entry.mgc .mgrule{background:linear-gradient(90deg,rgba(255,209,102,0),#ffd166 30%,#2f9a74 70%,rgba(47,154,116,0))}'
].join('');
var st=document.createElement('style');st.id='mgcraftcss';st.textContent=CSS;document.head.appendChild(st);
var MARK='<svg class="mgmark" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ميجو شات">'+
'<defs><linearGradient id="mgmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f7d5c"/><stop offset=".55" stop-color="#12503c"/><stop offset="1" stop-color="#0a2f24"/></linearGradient>'+
'<linearGradient id="mggd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe09a"/><stop offset="1" stop-color="#d9a02a"/></linearGradient></defs>'+
'<rect x="4" y="4" width="88" height="88" rx="24" fill="url(#mgmg)"/>'+
'<rect x="4.6" y="4.6" width="86.8" height="86.8" rx="23.4" fill="none" stroke="url(#mggd)" stroke-opacity=".55" stroke-width="1.2"/>'+
'<g fill="none" stroke="url(#mggd)" stroke-width="1.6" stroke-linejoin="round" opacity=".9">'+
'<path d="M48 15 56.4 32 74 24 66 42 84 48 66 54 74 72 56 64 48 81 40 64 22 72 30 54 12 48 30 42 22 24 40 32Z"/></g>'+
'<path d="M34 42h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H47l-8 8v-8h-5a4 4 0 0 1-4-4V46a4 4 0 0 1 4-4z" fill="#0a2f24"/>'+
'<g fill="#ffd166"><circle cx="41" cy="53" r="2.3"/><circle cx="48" cy="53" r="2.3"/><circle cx="55" cy="53" r="2.3"/></g></svg>';
function craft(){
 var e=q('entry');if(!e||e.dataset.craft)return false;
 if(!e.querySelector('.mgsheet'))return false;
 e.dataset.craft='1';e.classList.add('mgc');e.classList.remove('mgb');
 var bg=e.querySelector('.mgbg');
 if(bg){bg.innerHTML='<i class="mggrain" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none"></i><i class="mgvig" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none"></i><i class="mgsky" style="position:absolute;left:0;bottom:0;width:100%;height:150px;pointer-events:none"></i>'}
 var img=e.querySelector('.mglogo');
 if(img){var w=document.createElement('div');w.innerHTML=MARK;var svg=w.firstChild;img.parentNode.replaceChild(svg,img)}
 return true;
}
function boot(){ if(!craft())setTimeout(boot,350); }
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
