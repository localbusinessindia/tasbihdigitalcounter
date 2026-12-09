/* Tasbih Digital Counter - shared counter logic (English + language pages).
   Strings and dhikr presets come from /i18n.js (window.TDC_I18N). */
(()=>{
const $=s=>document.querySelector(s),C=565.5;
const I=window.TDC_I18N||{ui:{en:{}},presets:[],groups:[],m:{}};
const LANG=((document.documentElement.lang||'en').split('-')[0]);
const UI=Object.assign({},I.ui.en,I.ui[LANG]||{});
const T=(k,...a)=>String(UI[k]!==undefined?UI[k]:k).replace(/\{(\d+)\}/g,(m,i)=>a[i]!==undefined?a[i]:'');
const MEAN=(id,fallback)=>{if(LANG==='en')return fallback;const m=(I.m||{})[LANG];return m&&m[id]?m[id]:''};
const D=I.presets;
const saveText={"en": ["Saved on this device", "Not saved: storage unavailable"], "ar": ["تم الحفظ على هذا الجهاز", "لم يتم الحفظ: التخزين غير متاح"], "ur": ["اس آلے پر محفوظ ہے", "محفوظ نہیں ہوا: اسٹوریج دستیاب نہیں"], "id": ["Tersimpan di perangkat ini", "Tidak tersimpan: penyimpanan tidak tersedia"], "tr": ["Bu cihazda kaydedildi", "Kaydedilmedi: depolama kullanılamıyor"]};
const saveLabels=saveText[LANG]||saveText.en;
const SEQ=['sub','alh','akb'],SG=[33,33,34];
const SLEEP_ORDERS=[{seq:['akb','sub','alh'],goals:[34,33,33],label:'34-33-33'},{seq:['sub','alh','akb'],goals:[33,33,34],label:'33-33-34'}];
const sleepOrder=()=>SLEEP_ORDERS[S.sleepVariant?1:0];
let S={cur:'sub',goal:33,c:{},life:0,day:'',today:0,last:'',streak:0,sun:0,sleep:0,custom:[],vib:1,snd:0,wake:0,theme:'auto',dailyGoal:100,bestDay:0,bestCount:0,history:{},focus:0,sleepVariant:0,step:1,lastStep:1};
const defaults=JSON.parse(JSON.stringify(S));
function clean(o){
 if(!o||typeof o!=='object'||Array.isArray(o))throw new Error('bad backup');
 const R={},n=(v,max)=>Number.isFinite(v)&&v>=0?Math.min(Math.floor(v),max):null,dre=/^\d{4}-\d{1,2}-\d{1,2}$/;
 for(const k of['life','today','streak']){const v=n(o[k],1e9);if(v!==null)R[k]=v}
 {const v=n(o.goal,1e5);if(v!==null)R.goal=v}
 {const v=n(o.step,1000);if(v!==null&&v>0)R.step=v}
 {const v=n(o.lastStep,1000);if(v!==null&&v>0)R.lastStep=v}
 for(const k of['sun','sleep','vib','snd','wake','focus','sleepVariant'])if(k in o)R[k]=o[k]?1:0;
 {const v=n(o.dailyGoal,1e5);if(v!==null&&v>0)R.dailyGoal=v}
 if(typeof o.bestDay==='string'&&dre.test(o.bestDay))R.bestDay=o.bestDay;
 {const v=n(o.bestCount,1e9);if(v!==null)R.bestCount=v}
 if(o.history&&typeof o.history==='object'&&!Array.isArray(o.history)){R.history={};for(const k of Object.keys(o.history).sort((a,b)=>new Date(a)-new Date(b)).slice(-90)){const v=n(o.history[k],1e9);if(/^\d{4}-\d{1,2}-\d{1,2}$/.test(k)&&v!==null)R.history[k]=v}}
 if(o.sun&&o.sleep){R.sun=1;R.sleep=0}
 if(['auto','light','dark'].includes(o.theme))R.theme=o.theme;
 for(const k of['day','last'])if(typeof o[k]==='string'&&(o[k]===''||dre.test(o[k])))R[k]=o[k];
 if(o.c&&typeof o.c==='object'&&!Array.isArray(o.c)){R.c={};for(const k of Object.keys(o.c)){const v=n(o.c[k],1e9);if(/^(?:[a-z]{3}|c\d{1,16})$/.test(k)&&v!==null)R.c[k]=v}}
 if(Array.isArray(o.custom))R.custom=o.custom.filter(x=>Array.isArray(x)&&typeof x[0]==='string'&&/^c\d{1,16}$/.test(x[0])&&typeof x[2]==='string'&&x[2].trim()).slice(0,200).map(x=>[x[0],'',x[2].trim().slice(0,60),'',n(x[4],100000)??0]);
 if(typeof o.cur==='string')R.cur=o.cur;
 return R}
try{Object.assign(S,clean(JSON.parse(localStorage.getItem('tdc')||'{}')))}catch(e){}
if(!D.some(x=>x[0]===S.cur)&&!S.custom.some(x=>x[0]===S.cur))S.cur='sub';
const dstr=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const dh=id=>D.find(x=>x[0]==id)||S.custom.find(x=>x[0]==id)||D[0];
const params=new URLSearchParams(location.search);
if(params.get('routine')||params.get('study')||params.get('dhikr')){S.step=1;S.focus=0}if(params.get('play'))S.focus=0;
if(params.get('routine')==='after-salah'){if(!S.sun){SEQ.forEach(k=>S.c[k]=0);S.sun=1;S.sleep=0;S.cur='sub';S.goal=33}}
else if(params.get('routine')==='bedtime'){const v=params.get('variant')==='33-33-34'?1:0;if(!S.sleep||S.sleepVariant!==v){S.sun=0;S.sleep=1;S.sleepVariant=v;const o=sleepOrder();o.seq.forEach(k=>S.c[k]=0);S.cur=o.seq[0];S.goal=o.goals[0]}}
else if(params.get('study')==='names'){S.sun=0;S.sleep=0;const id='c9999999999999999';if(!S.custom.some(x=>x[0]===id))S.custom.push([id,'',T('study'),'',0]);S.cur=id;S.goal=0}
else if(params.get('dhikr')&&D.some(x=>x[0]===params.get('dhikr'))){S.sun=0;S.sleep=0;S.cur=params.get('dhikr');const qgoal=parseInt(params.get('goal')||'',10);S.goal=params.get('goal')==='0'?0:(qgoal>0&&qgoal<=100000?qgoal:dh(S.cur)[4])}
let ac,lock,storageOk=true;
function tone(f,at,len,vol){try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.frequency.value=f;g.gain.setValueAtTime(vol||.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+len+.02)}catch(e){}}
function beep(){tone(880,0,.04)}
function chime(){tone(660,0,.16,.1);tone(880,.18,.16,.1);tone(1175,.36,.32,.1)}
const vibrationSupported=typeof navigator!=='undefined'&&typeof navigator.vibrate==='function';
function vib(p){if(S.vib&&vibrationSupported){try{navigator.vibrate(p)}catch(e){}}}
function showDeviceNote(message){const note=$('#deviceNote'),btn=$('#vib');if(!note||!btn)return;if(!vibrationSupported){S.vib=0;btn.disabled=true;btn.textContent=T('vibUnavailable');btn.setAttribute('aria-pressed','false');note.textContent=message||T('noteUnsup');return}btn.disabled=false;btn.textContent=T('vib',S.vib?T('on'):T('off'));btn.setAttribute('aria-pressed',String(!!S.vib));note.textContent=message||(S.vib?T('noteOn'):T('noteOff'))}
function fill(){
 const sel=$('#dsel');sel.textContent='';
 const mk=x=>{const o=document.createElement('option');o.value=x[0];o.textContent=x[2];return o};
 (I.groups||[]).forEach(g=>{const items=D.filter(x=>x[5]===g);if(!items.length)return;const og=document.createElement('optgroup');og.label=T('g_'+g);items.forEach(x=>og.appendChild(mk(x)));sel.appendChild(og)});
 if(S.custom.length){const og=document.createElement('optgroup');og.label=T('g_mine');S.custom.forEach(x=>og.appendChild(mk(x)));sel.appendChild(og)}
 sel.value=S.cur}
function applyStatic(){
 document.querySelectorAll('[data-i]').forEach(e=>{e.textContent=T(e.dataset.i)});
 document.querySelectorAll('[data-ia]').forEach(e=>{e.setAttribute('aria-label',T(e.dataset.ia))});
}
const stepNow=()=>(S.sun||S.sleep)?1:Math.max(1,S.step||1);
function render(){
 const d=dh(S.cur),n=S.c[S.cur]||0,g=S.goal,st=stepNow();
 $('#ar').textContent=d[1];$('#tr').textContent=d[2];$('#mn').textContent=MEAN(d[0],d[3]);
 $('#n').textContent=n;$('#n').classList.remove('count-pop');void $('#n').offsetWidth;$('#n').classList.add('count-pop');$('#g').textContent=g?T('of',g):T('noLimit');
 document.querySelectorAll('#goals [data-g]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.g===g)));
 $('#ring').style.strokeDashoffset=g?C*(1-Math.min(1,n/g)):C;
 syncDay();
 $('#st').textContent=S.today;$('#sl').textContent=S.life;$('#ss').textContent=(S.last===dstr()||S.last===dstr(-1))?S.streak:0;
 $('#best').textContent=S.bestCount||S.bestDay||0;
 $('#dailyProgress').textContent=Math.min(100,Math.round((S.today/Math.max(1,S.dailyGoal))*100))+'%';
 $('#dailyGoalBtn').textContent=T('dailyGoal',S.dailyGoal);
 $('#dailyGoalText').textContent=S.today>=S.dailyGoal?T('dayDone'):T('goalLeft',S.dailyGoal-S.today);
 $('#sleepOrder').textContent=T('sleepOrder',sleepOrder().label);
 $('#focus').setAttribute('aria-pressed',String(!!S.focus));
 document.body.classList.toggle('focus-mode',!!S.focus);
 $('#exitFocus').hidden=!S.focus;
 const ss=$('#stepSel');if(ss){if(![...ss.options].some(o=>+o.value===S.step)){const o=document.createElement('option');o.value=S.step;o.textContent=S.step;ss.appendChild(o)}ss.value=String(S.step||1);ss.disabled=!!(S.sun||S.sleep)}
 $('#tap').setAttribute('aria-label',st>1?T('tapAria2',n,g?T('of',g):T('noLimit'),st):T('tapAria',n,g?T('of',g):T('noLimit')));
 document.querySelectorAll('#goals [data-g]').forEach(b=>b.classList.toggle('on',+b.dataset.g===g));
 [['sun',S.sun],['sleep',S.sleep],['vib',S.vib],['snd',S.snd],['wake',S.wake]].forEach(([k,v])=>$('#'+k).setAttribute('aria-pressed',!!v));showDeviceNote();
 $('#dsel').value=S.cur;
 const t=S.theme;if(t=='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.dataset.theme=t;
 const history=$('#historyBars');if(history){history.replaceChildren();const ds=Array.from({length:7},(_,i)=>dstr(i-6)),max=Math.max(1,...ds.map(k=>S.history[k]||0));ds.forEach(k=>{const row=document.createElement('div');row.className='history-row';const day=document.createElement('span');day.textContent=k.split('-').slice(1).join('/');const track=document.createElement('span');track.className='history-track';track.setAttribute('aria-hidden','true');const bar=document.createElement('span');bar.className='history-fill';bar.style.width=((S.history[k]||0)/max*100)+'%';track.append(bar);const count=document.createElement('b');count.textContent=S.history[k]||0;row.append(day,track,count);history.append(row)})}
 try{localStorage.setItem('tdc',JSON.stringify(S));storageOk=true;const label=$('.save-label');if(label)label.textContent='● '+saveLabels[0]}catch(e){const label=$('.save-label');if(label)label.textContent=saveLabels[1];if(storageOk){storageOk=false;$('#deviceNote').textContent=T('noStorage')}}
}
function syncDay(){if(S.day!==dstr()){S.day=dstr();S.today=S.history&&S.history[dstr()]?S.history[dstr()]:0;undoLog=[]}}
let undoLog=[];
function tap(){
 syncDay();undoLog.push({id:S.cur,prev:S.c[S.cur]||0,goal:S.goal,sun:S.sun,sleep:S.sleep,step:stepNow(),last:S.last,streak:S.streak,bestCount:S.bestCount,bestDay:S.bestDay});if(undoLog.length>10000)undoLog.shift();
 const st=stepNow(),prev=S.c[S.cur]||0,n=S.c[S.cur]=prev+st;S.life+=st;S.today+=st;S.lastStep=st;
 S.history=S.history||{};S.history[dstr()]=(S.history[dstr()]||0)+st;
 const todayRecord=S.history[dstr()]||0;
 if(todayRecord>S.bestCount){S.bestCount=todayRecord;S.bestDay=dstr()}
 if(S.last!==dstr()){S.streak=S.last===dstr(-1)?S.streak+1:1;S.last=dstr()}
 const hit=S.goal&&n>=S.goal&&prev<S.goal;
 if(S.snd&&!hit)beep();
 if(hit){
  vib([120,60,120]);if(S.snd)chime();
  const bedtime=sleepOrder(),activeSeq=S.sleep?bedtime.seq:(S.sun?SEQ:null),activeGoals=S.sleep?bedtime.goals:(S.sun?SG:null);
  const i=activeSeq?activeSeq.indexOf(S.cur):-1;
  if(activeSeq&&i>-1&&i<2){S.cur=activeSeq[i+1];S.goal=activeGoals[i+1];$('#msg').textContent=T('next',dh(S.cur)[2])}
  else if(S.sleep||S.sun){$('#msg').textContent=S.sleep?T('bedDone'):T('salahDone');S.sun=0;S.sleep=0}
  else $('#msg').textContent=T('goalDone');
 }else{vib(12);$('#msg').textContent=''}
 render();
}
$('#tap').onclick=tap;
$('#dsel').onchange=e=>{undoLog=[];S.cur=e.target.value;S.goal=dh(S.cur)[4];S.sun=0;S.sleep=0;$('#msg').textContent='';render()};
$('#goals').onclick=e=>{if(e.target.dataset.g!==undefined){undoLog=[];S.sun=0;S.sleep=0;S.goal=+e.target.dataset.g;render()}};
$('#cg').onclick=()=>{const raw=prompt(T('pGoal'));const v=Number(raw);if(Number.isInteger(v)&&v>0&&v<=1e5){undoLog=[];S.sun=0;S.sleep=0;S.goal=v;render()}};
if($('#stepSel'))$('#stepSel').onchange=e=>{const v=parseInt(e.target.value,10);S.step=v>0&&v<=1000?v:1;render()};
function undo(){syncDay();const e=undoLog.pop();if(!e){if(LANG==='en')$('#msg').textContent='No recent tap to undo. Use Reset to start this count again.';return;}S.cur=e.id;S.c[e.id]=e.prev;S.goal=e.goal;S.sun=e.sun;S.sleep=e.sleep;S.life=Math.max(0,S.life-e.step);S.today=Math.max(0,S.today-e.step);S.history[dstr()]=Math.max(0,(S.history[dstr()]||0)-e.step);S.last=e.last;S.streak=e.streak;S.bestCount=e.bestCount;S.bestDay=e.bestDay;$('#msg').textContent='';render()}
$('#minus').onclick=undo;
$('#reset').onclick=()=>{if(confirm(T('confirmReset'))){undoLog=[];S.c[S.cur]=0;$('#msg').textContent='';render()}};
$('#sun').onclick=()=>{undoLog=[];S.sun=S.sun?0:1;S.sleep=0;if(S.sun){SEQ.forEach(k=>S.c[k]=0);S.cur='sub';S.goal=33}render()};
$('#sleep').onclick=()=>{undoLog=[];S.sleep=S.sleep?0:1;S.sun=0;if(S.sleep){const o=sleepOrder();o.seq.forEach(k=>S.c[k]=0);S.cur=o.seq[0];S.goal=o.goals[0]}render()};
$('#sleepOrder').onclick=()=>{undoLog=[];S.sleepVariant=S.sleepVariant?0:1;if(S.sleep){const o=sleepOrder();o.seq.forEach(k=>S.c[k]=0);S.cur=o.seq[0];S.goal=o.goals[0]}render()};
$('#dailyGoalBtn').onclick=()=>{const v=Number(prompt(T('pDaily'),String(S.dailyGoal)));if(Number.isInteger(v)&&v>0&&v<=100000){S.dailyGoal=v;render()}};
$('#focus').onclick=()=>{S.focus=S.focus?0:1;render()};
$('#exitFocus').onclick=()=>{S.focus=0;render()};
$('#shareCard').onclick=async()=>{
 const text=T('shareBody',S.today,S.dailyGoal,S.life);
 if(navigator.share){try{await navigator.share({title:T('shareTitle'),text})}catch(e){}}
 else if(navigator.clipboard&&navigator.clipboard.writeText){try{await navigator.clipboard.writeText(text);$('#msg').textContent=T('copied')}catch(e){alert(text)}}
 else alert(text);
};
$('#add').onclick=()=>{undoLog=[];const t=(prompt(T('pName'))||'').trim().slice(0,60);if(t){const raw=prompt(T('pTarget'),'33');if(raw===null)return;const target=Number(raw);if(!Number.isInteger(target)||target<0||target>100000){alert(T('badTarget'));return}const id='c'+Date.now();S.custom.push([id,'',t,'',target]);S.cur=id;S.goal=target;S.sun=0;S.sleep=0;fill();render()}};
$('#vib').onclick=()=>{if(!vibrationSupported){showDeviceNote();return}S.vib=S.vib?0:1;let testMessage=S.vib?T('noteOn'):T('noteOff');if(S.vib){try{const ok=navigator.vibrate(60);testMessage=ok===false?T('testFail'):T('testOk')}catch(e){testMessage=T('testFail')}}else{try{navigator.vibrate(0)}catch(e){}}render();showDeviceNote(testMessage)};
$('#snd').onclick=()=>{S.snd=S.snd?0:1;if(S.snd)beep();render()};
async function lk(){try{if(S.wake&&'wakeLock' in navigator)lock=await navigator.wakeLock.request('screen');else if(lock){lock.release();lock=null}}catch(e){}}
$('#wake').onclick=()=>{S.wake=S.wake?0:1;lk();render()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.wake)lk()});
$('#theme').onclick=()=>{S.theme={auto:'light',light:'dark',dark:'auto'}[S.theme]||'auto';render()};
$('#exp').onclick=()=>{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.href=u;a.download='tasbih-backup.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500)};
$('#impbtn').onclick=()=>$('#imp').click();
$('#imp').onchange=e=>{const f=e.target.files[0];if(!f)return;if(f.size>1e6){alert(T('bigBackup'));e.target.value='';return}f.text().then(t=>{try{const c=clean(JSON.parse(t));if(!confirm(T('confirmImport'))){e.target.value='';return}undoLog=[];S=Object.assign(JSON.parse(JSON.stringify(defaults)),c);if(!D.some(x=>x[0]===S.cur)&&!S.custom.some(x=>x[0]===S.cur))S.cur='sub';fill();render();$('#msg').textContent=T('imported')}catch(x){alert(T('badBackup'))}e.target.value=''})};
window.TDC={record(id,n){syncDay();undoLog=[];n=Math.max(1,n|0);if(id&&dh(id)&&dh(id)[0]===id)S.c[id]=(S.c[id]||0)+n;S.life+=n;S.today+=n;S.history=S.history||{};S.history[dstr()]=(S.history[dstr()]||0)+n;const r=S.history[dstr()];if(r>S.bestCount){S.bestCount=r;S.bestDay=dstr()}if(S.last!==dstr()){S.streak=S.last===dstr(-1)?S.streak+1:1;S.last=dstr()}render()}};
{const f=params.get('from'),bb=$('#backBar'),bl=$('#backGuide');if(bb&&bl&&f&&/^\/[a-z0-9-]{2,60}$/.test(f)){bl.href=f;bb.hidden=false}}
applyStatic();fill();render();document.addEventListener('visibilitychange',()=>{if(!document.hidden){render();}});
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
})();
