const school=(()=>{
const {url,key}=window.DP_CLASS,enabled=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)&&key.startsWith('sb_publishable_'),prefix='dp.class.',authKey=prefix+'login',out=prefix+'queue'
let auth,rows=[],selected,working=false,posting,refreshing,seconds=0,last=Date.now(),touch=last
try{if(enabled)auth=JSON.parse(sessionStorage.getItem(authKey))}catch{}
let me=null,student=false
async function verify(){
 if(!enabled||!auth?.access_token)return false
 const profile=await api('me')
 if(!profile?.id||profile.id!==auth.profile?.id||typeof profile.teacher!=='boolean')throw Error('403')
 const initial=!me
 me=profile;student=!me.teacher
 if(initial&&student)track()
 return true
}
const read=k=>sessionStorage.getItem(prefix+k)
const write=(k,v)=>sessionStorage.setItem(prefix+k,v)
const el=id=>document.getElementById(id)
function clear(){for(const k of Object.keys(sessionStorage))if(k.startsWith(prefix))sessionStorage.removeItem(k)}
async function request(path,body,jwt){
 const r=await fetch(url+path,{signal:AbortSignal.timeout(20000),method:'POST',headers:{apikey:key,'Content-Type':'application/json',...(jwt?{Authorization:'Bearer '+jwt}:{})},body:JSON.stringify(body)})
 if(!r.ok)throw Error(String(r.status))
 return r.json()
}
const token=(type,b)=>request('/auth/v1/token?grant_type='+type,b)
async function api(action,b={}){
 if(auth.expires_at<Date.now()/1000+60){
 refreshing??=token('refresh_token',{refresh_token:auth.refresh_token}).then(x=>{
 auth={...x,profile:auth.profile}
 if(auth.profile&&sessionStorage.getItem(authKey))sessionStorage.setItem(authKey,JSON.stringify(auth))
 }).finally(()=>refreshing=null)
 await refreshing
 }
 return request('/functions/v1/classroom',{action,...b},auth.access_token)
}
function restore(profile,events){
 rememberRounds(events)
 const detective={name:'',history:Array.from({length:7},()=>[]),round:null,date:''},place={},p={name:profile.name,land:'',business:'',icon:0,cash:10000,coins:0,xp:0,history:Array.from({length:49},()=>[]),round:null}
 detective.name=p.name
 for(const r of events){
 const k=r.game,x=r.extra,date=new Date(r.created_at).toLocaleDateString('en-GB',{timeZone:'Asia/Colombo'})
 if(r.area==='detective'){detective.history[k].push(r.score);detective.date=date}
 if(r.area==='place'){place[k]??={done:true,scores:[]};place[k].scores.push(r.score)}
 if(r.area==='farm'){
 p.land=x.land||p.land;p.business=x.business||p.business;p.icon=x.icon??p.icon
 if(!r.practice){
 p.history[k].push({date,mark:Math.round(r.score*100)/100,seconds:x.seconds||0})
 p.coins+=x.coins||0;p.xp+=x.xp||0;p.investment=x.investment||p.investment;p.sale=x.sale||p.sale
 }
 }
 }
 p.cash+=(p.sale||0)-(p.investment||0)
 const put=(k,v)=>sessionStorage.setItem(prefix+k,JSON.stringify(v))
 put('dp.g6.detective.v1',detective);put('dp.place.practice.1',place)
 if(p.land||p.history.some(h=>h.length))put('dp.entrepreneur.1',{people:[p],active:0})
}
async function login(b){
 const id=b.id.trim()
 auth=await token('password',{email:id.includes('@')?id:'dp6-'+id.toLowerCase()+'@example.com',password:b.password})
 auth.profile=await api('me')
 const events=[]
 if(!auth.profile.teacher)for(;;){
 const {items}=await api('results',{offset:events.length})
 events.push(...items);if(items.length<250)break
 }
 clear()
 if(!auth.profile.teacher)restore(auth.profile,events)
 sessionStorage.setItem(authKey,JSON.stringify(auth))
 location.reload()
}
const queue=()=>JSON.parse(sessionStorage.getItem(out)||'[]')
const pending=new Map()
function loading(label){
 const token={}
 function paint(){
 const node=el('dpWait')
 if(!node)return
 node.hidden=!pending.size
 node.textContent=Array.from(pending.values()).pop()||''
 }
 pending.set(token,label);paint()
 return ()=>{pending.delete(token);paint()}
}
function syncLabel(){
 if(!student||!el('schoolStatus'))return
 el('schoolStatus').dataset.loading=posting?'yes':'no'
 el('schoolStatus').textContent=posting?t('Syncing…','සුරකිමින්…'):queue().length?t('Pending sync','සුරැකීමට ඇත'):t('Results synced','ප්‍රතිඵල සුරැකිණි')
}
async function flush(){
 if(!student)return
 if(posting)return posting
 posting=(async()=>{
 while(queue().length){
 const event=queue()[0]
 await api('record',event)
 sessionStorage.setItem(out,JSON.stringify(queue().filter(e=>e.event_id!==event.event_id)))
 }
 })().catch(()=>{}).finally(()=>{posting=null;syncLabel()})
 syncLabel()
 return posting
}
function recent(){
 try{return JSON.parse(read('recent'))||[]}catch{return []}
}
function rememberRounds(rows){
 try{write('recent',JSON.stringify(rows.slice(-5).map(({area,game,score,practice,created_at})=>({area,game,score,practice,created_at}))))}catch{}
}
function record(area,game,score,practice=false,hints=0,extra={},questions){
 if(!student)return
 try{
 sessionStorage.setItem(out,JSON.stringify([...queue(),{event_id:crypto.randomUUID(),area,game,score,practice,hints,extra,...(me.tracking&&questions?{questions}:{})}]))
 rememberRounds([...recent(),{area,game,score,practice,created_at:new Date().toISOString()}])
 syncLabel();flush()
 }catch{alert(t('Could not save this result.','මෙම ප්‍රතිඵලය සුරැකිය නොහැක.'))}
}
async function tick(){
 if(!seconds)return
 const duration=Math.min(seconds,90);seconds=0
 try{await api('tick',{seconds:duration})}catch{seconds=Math.min(90,seconds+duration)}
}
function track(){
 setTimeout(flush,0)
 for(const e of ['pointerdown','keydown','scroll','pointermove'])window.addEventListener(e,()=>touch=Date.now(),{passive:true})
 setInterval(()=>{
 const now=Date.now()
 if(!document.hidden&&document.hasFocus()&&now-touch<60000&&now-last<10000)seconds+=Math.floor((now-last)/1000)
 last=now
 },5000)
 setInterval(()=>{tick();flush()},60000)
 window.addEventListener('online',flush)
 document.addEventListener('visibilitychange',()=>{last=Date.now();if(document.hidden)tick()})
 window.addEventListener('beforeunload',e=>{if(queue().length){e.preventDefault();e.returnValue=true}})
}
const button=(label,action)=>`<button type="button" data-do="${action}">${label}</button>`
const password=()=>`<label>${t('New password · 12–64 characters','නව මුරපදය · අක්ෂර 12–64')}<input name="password" type="password" required minlength="12" maxlength="64" autocomplete="new-password"></label>`
function bar(){
 if(!me)return
 el('schoolBar').innerHTML=`<details><summary><svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg><span>${esc(me.name)}</span></summary><div><b>${esc(me.name)}</b><small>${me.teacher?t('Teacher','ගුරුවරයා'):t('Student ID','ශිෂ්‍ය අංකය')+' · '+esc(me.code||'')}</small> <small id="schoolStatus" role="status"></small> ${button(me.teacher?t('Teacher dashboard','ගුරු පුවරුව'):t('My account','මගේ ගිණුම'),'open')}${student?button(t('My progress','මගේ ප්‍රගතිය'),'progress'):''}${button(t('Sign out','ඉවත් වන්න'),'logout')}</div></details>`
 syncLabel()
}
const dialog=()=>el('classDialog'),content=()=>el('classContent')
function message(msg){if(el('classMessage'))el('classMessage').textContent=msg}
function open(){
 if(me?.teacher){location.hash='#teacher-dashboard';return}
 const d=dialog()
 d.innerHTML=`<div class="classHead"><b>Dinuka Perera · Mathematics</b>${button('✕','close')}</div><p id="classMessage" role="status"></p><div id="classContent"></div>`
 d.showModal()
 if(student)content().innerHTML=`<h2>${esc(me.name)}</h2><p>${esc(me.code)} · ${t('Sign in again to load results from another device. Finish your current game before signing out.','වෙනත් උපාංගයක ප්‍රතිඵල බැලීමට නැවත පිවිසෙන්න. ඉවත් වීමට පෙර ක්‍රීඩාව අවසන් කරන්න.')}</p>${button(t('Sync now','දැන් සුරකින්න'),'sync')}${button(t('My progress','මගේ ප්‍රගතිය'),'progress')}`

}
const stamp=date=>date?new Date(date).toLocaleString('en-GB',{timeZone:'Asia/Colombo',dateStyle:'short',timeStyle:'short'}):'—'
const mins=s=>Math.round(s/60)
const avg=r=>r.average==null?'—':r.average+'%'
const filtered=()=>rows.filter(r=>(!val("status")||(r.enabled?"active":"archived")===val("status"))&&[r.code,r.name,r.class_name].join(' ').toLowerCase().includes((el('classSearch')?.value||'').trim().toLowerCase()))
function list(){
 const data=filtered()
 el('rosterRows').innerHTML=!data.length?`<tr><td colspan="7">${t('No students match this view.','මෙහි පෙන්වීමට සිසුන් නැත.')}</td></tr>`:data.map(r=>`<tr><td>${button(esc(r.name),'detail:'+r.id)}<small>${esc(r.code)} · ${esc(r.class_name)} · ${r.medium.toUpperCase()} ${r.enabled?'':'⏸'}</small><div class="accountAction">${r.enabled?button(t('Remove student','සිසුවා ඉවත් කරන්න'),'remove:'+r.id):button(t('Restore student','සිසුවා යළි එක් කරන්න'),'restore:'+r.id)}</div></td><td>${r.completed}/67</td><td>${avg(r)}</td><td>${r.attempts}</td><td>${r.practice_count}</td><td>${mins(r.active_seconds)}</td><td>${stamp(r.last_seen)}</td></tr>`).join('')
 el('classCount').textContent=data.length
}
function roster(){
 content().innerHTML=`<h2>${t('My students','මගේ සිසුන්')} · <span id="classCount"></span></h2>
 ${me.tracking?'':'<p role="status">'+t('Question tracking is off. Update the classroom Edge Function to start recording individual answers.','එක් එක් ප්‍රශ්නයට දුන් පිළිතුරු සුරැකීමට classroom Edge Function යාවත්කාලීන කරන්න.')+'</p>'}
 ${cards([[t('Active accounts','සක්‍රිය ගිණුම්'),rows.filter(x=>x.enabled).length],[t('Archived','අක්‍රිය ගිණුම්'),rows.filter(x=>!x.enabled).length],[t('Active · last 7 days','පසුගිය දින 7 තුළ භාවිත කළ'),rows.filter(x=>Date.now()-Date.parse(x.last_seen)<604800000).length],[t('Attempts','උත්සාහ'),rows.reduce((n,x)=>n+Number(x.attempts),0)]])}
 <details><summary>＋ ${t('Add a student','සිසුවකු එක් කරන්න')}</summary><form data-action="create"><label>${t('Student ID','ශිෂ්‍ය අංකය')}<input name="code" required pattern="[A-Za-z0-9\\-]{4,24}" placeholder="DP06001"></label><label>${t('Name','නම')}<input required name="name" maxlength="60"></label><label>${t('Class','පන්තිය')}<input name="class_name" required maxlength="60"></label><label>${t('Medium','මාධ්‍යය')}<select name="medium"><option value="si">සිංහල</option><option value="en">English</option></select></label>${password()}<button>${t('Create account','ගිණුම සාදන්න')}</button></form></details>
 <div class="filters"><select id="status"><option value="">${t("All students","සියලු සිසුන්")}</option><option value="active" selected>${t("Active","සක්‍රිය")}</option><option value="archived">${t("Archived","අක්‍රිය")}</option></select><input id="classSearch" placeholder="${t('Search name, ID or class','නම, අංකය හෝ පන්තිය')}">${button(t('Refresh','යාවත්කාලීන කරන්න'),'roster')}${button('CSV','csv')}</div>
 <div class="classGrid"><table><thead><tr>${t(['Student','Completed','Average','Attempts','Practice','Active min ≈','Last active'],['සිසුවා','අවසන් කළ','සාමාන්‍යය','උත්සාහ','පුහුණුව','මිනිත්තු ≈','අවසන් වර']).map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody id="rosterRows"></tbody></table></div><p>${t('Select a student for results. Completion counts 7 missions, 11 place-value games and 49 adventure games. Average includes retries and practice but excludes timed counts. Sri Lanka time.','ප්‍රතිඵල බැලීමට නම තෝරන්න. මෙහෙයුම් 7ක් හා ක්‍රීඩා 60ක් සලකා බලයි. සාමාන්‍යයට නැවත උත්සාහ හා පුහුණුව ඇතුළත් වේ. කාලයට කරන ක්‍රීඩාවේ ගණන ඇතුළත් නොවේ. වේලාව ශ්‍රී ලංකාව අනුවයි.')}</p>`
 list()
}
let events=[],generation=0,groups=[]
const field=v=>esc(v||'').replaceAll('"','&quot;')
const cards=items=>`<div class="metrics">${items.map(([label,value])=>`<div>${label}<strong>${value}</strong></div>`).join('')}</div>`
const val=id=>el(id)?.value||''
async function teacherPage(id,notice=''){
 if(!me?.teacher)return
 const gen=++generation
 selected=null;events=[]
 document.querySelector('main').innerHTML=`<section id="teacherPage"><div class="tools">${button('← '+(id?t('All students','සියලු සිසුන්'):t('Home','මුල් පිටුව')),id?'roster':'home')}${button('↻ '+t('Refresh','යාවත්කාලීන කරන්න'),'refresh')}</div><p role="status" id="classMessage"></p><div id="classContent"></div></section>`
 const root=el('teacherPage'),current=()=>generation===gen&&root===el('teacherPage')
 root.onclick=e=>{const key=e.target.closest('[data-do]')?.dataset.do;if(key)act(key)}
 root.onsubmit=e=>{e.preventDefault();act(e.target.dataset.action,Object.fromEntries(new FormData(e.target)))}
 root.oninput=e=>{if(e.target.closest('.filters'))id?activitiesList():list()}
 window.scrollTo(0,0)
 const done=loading(id?t('Loading results…','ප්‍රතිඵල ලබා ගනිමින්…'):t('Loading students…','සිසුන්ගේ තොරතුරු ලබා ගනිමින්…'))
 try{
 const data=await api('roster')
 if(!current())return
 rows=data
 if(!id){roster();message(notice);return}
 const r=rows.find(x=>x.id===id)
 if(!r){message(t('Student not found.','සිසුවා හමු නොවීය.'));return}
 let usage=[]
 for(let offset=0;;offset+=250){
 const batch=await api('results',{id,offset})
 if(!current())return
 if(!offset)usage=batch.usage||[]
 events.push(...batch.items)
 if(batch.items.length<250)break
 }
 selected=r;detail(r,usage);message(notice)
 }catch{if(current())message(t('Could not load records. Check your connection and refresh.','දත්ත ලබාගත නොහැක. සම්බන්ධතාව පරීක්ෂා කර යළි උත්සාහ කරන්න.'))}finally{done()}
}
function detail(r,usage){
 const save=`<button>${t('Save','සුරකින්න')}</button>`
 content().innerHTML=`<h1>${esc(r.name)}</h1><p>${esc(r.code)} · ${esc(r.class_name)} · ${r.medium.toUpperCase()} · ${r.enabled?t('Active','සක්‍රියයි'):t('Archived','අක්‍රියයි')}</p>
 ${cards([[t('Completed','අවසන් කළ'),r.completed+'/67'],[t('Average','සාමාන්‍යය'),avg(r)],[t('Attempts','උත්සාහ'),r.attempts],[t('Practice','පුහුණුව'),r.practice_count],[t('Active min ≈','මිනිත්තු ≈'),mins(r.active_seconds)]])}
 <p>${t('Last active','අවසන් වරට භාවිත කළේ')} · ${stamp(r.last_seen)} · ${r.hints} ${t('hints','ඉඟි')}</p>
 <div class="tools">${button('↓ CSV · '+t('Attempts','උත්සාහ'),'export')}</div>
 <details><summary>${t('Manage student','ශිෂ්‍ය ගිණුම කළමනාකරණය')}</summary>
 ${me.management?`<form data-action="edit"><label>${t('Name','නම')}<input name="name" required maxlength="60" value="${field(r.name)}"></label><label>${t('Class','පන්තිය')}<input name="class_name" required maxlength="60" value="${field(r.class_name)}"></label><label>${t('Medium','මාධ්‍යය')}<select name="medium"><option value="si">සිංහල</option><option value="en" ${r.medium==='en'?'selected':''}>English</option></select></label>${save}</form>`:t('Update the classroom Edge Function to edit or permanently delete accounts.','ගිණුම් සංස්කරණයට හෝ ස්ථිරව මකා දැමීමට classroom Edge Function යාවත්කාලීන කරන්න.')}
 <details><summary>${t('Reset password','මුරපදය වෙනස් කරන්න')}</summary><form data-action="reset">${password()}${save}</form></details>
 <p>${t('Archiving blocks sign-in and keeps results.','ගිණුම අක්‍රිය කළ විට පිවිසීම නවතී. ප්‍රතිඵල සුරැකේ.')}</p>
 ${button(r.enabled?t('Archive student','ගිණුම අක්‍රිය කරන්න'):t('Restore access','ගිණුම සක්‍රිය කරන්න'),'access')}
 ${!r.enabled&&me.management?`<details class="danger"><summary>${t('Permanently delete student','ගිණුම ස්ථිරව මකන්න')}</summary><form data-action="delete"><label>${t('All results and usage will be lost forever. Type the student ID to confirm','සියලු ප්‍රතිඵල හා භාවිත දත්ත ස්ථිරව මැකේ. තහවුරු කිරීමට ශිෂ්‍ය අංකය ලියන්න')} · ${esc(r.code)}<input name="confirmation" required autocomplete="off"></label><button>${t('Delete permanently','ස්ථිරව මකන්න')}</button></form></details>`:''}</details>
 <details><summary>${t('Recent usage by day','දින අනුව මෑත භාවිතය')}</summary>${usage.map(x=>`<p>${esc(x.day)} · ${Math.floor(x.seconds/60)} ${t('min','මිනිත්තු')} ${x.seconds%60} ${t('sec','තත්පර')}</p>`).join('')||'—'}</details>
 <h2>${t('Activity results','ක්‍රියාකාරකම්වල ප්‍රතිඵල')}</h2>
 <p>${t('Open an activity to see every attempt, newest first. Sri Lanka time. Latest and best include practice.','සියලු උත්සාහ බැලීමට ක්‍රියාකාරකම තෝරන්න. අලුත්ම උත්සාහය මුලින් පෙන්වයි. වේලාව ශ්‍රී ලංකාව අනුවයි. නවතම හා හොඳම ලකුණුවලට පුහුණුවත් ඇතුළත් වේ.')}</p>
 <div class="filters"><input type="search" id="gameSearch" placeholder="${t('Find activity','ක්‍රියාකාරකම සොයන්න')}"><select id="gameStatus">${t(['All activities','Completed','Practice only','Not started'],['සියල්ල','අවසන් කළ','පුහුණුව පමණයි','ආරම්භ කර නැත']).map((s,i)=>`<option value="${i}">${s}</option>`).join('')}</select></div><div id="activityRows"></div>`
 const names=[titles(),pv.names(),farm.names()]
 groups=[['detective',7,t('Number Detective','සංඛ්‍යා රහස් පරීක්ෂක')],['place',11,t('Place Value','ස්ථානීය අගය')],['farm',49,t('Little Entrepreneur','පුංචි ව්‍යවසායකයා')]].map(([area,count,label],i)=>({label,games:Array.from({length:count},(_,j)=>{
 const game=j+(i===1?1:0),name=i===1?names[i][game][1]:names[i][game],items=events.filter(x=>x.area===area&&x.game===game)
 return {name,items,state:!items.length?3:items.some(x=>!x.practice)?1:2,unit:i===1&&game===10?t(' solved',' නිවැරදියි'):'%'}
 })}))
 activitiesList()
}
function activitiesList(){
 const q=val('gameSearch').toLowerCase().trim(),status=+val('gameStatus')
 el('activityRows').innerHTML=groups.map(({label,games})=>{
 const shown=games.filter(g=>(!status||g.state===status)&&g.name.toLowerCase().includes(q))
 return !shown.length?'':`<h3>${label} · ${games.filter(g=>g.state===1).length}/${games.length}</h3>`+shown.map(({name,items,state,unit})=>{
 if(!items.length)return `<div class="pending">${esc(name)} · ${t('Not started','ආරම්භ කර නැත')}</div>`
 return `<details><summary>${esc(name)} ${state===2?t('· Practice only','· පුහුණුව පමණයි'):''}<small>${items.length} ${t('attempts','උත්සාහ')} · ${t('Latest','නවතම')} ${items[0].score}${unit} · ${t('Best','හොඳම')} ${Math.max(...items.map(x=>x.score))}${unit}</small></summary>${items.map(x=>`<p>${stamp(x.created_at)} · <b>${x.score}${unit}</b> · ${x.practice?t('Practice','පුහුණුව'):t('Game','ක්‍රීඩාව')} · ${t('Hints','ඉඟි')} ${x.hints}${x.extra?.seconds!=null?' · '+x.extra.seconds+t(' sec',' තත්පර'):''}</p>`).join('')}</details>`
 }).join('')
 }).join('')||t('No matches','ගැළපෙන ප්‍රතිඵල නැත')
}
function csv(){
 const data=[['Student ID','Name','Class','Medium','Completed of 67','Mean %','Attempts','Practice','Hints','Active seconds','Last seen UTC'],...filtered().map(r=>[r.code,r.name,r.class_name,r.medium,r.completed,r.average,r.attempts,r.practice_count,r.hints,r.active_seconds,r.last_seen])]
 download(data,'Grade-6-results.csv')
}
function download(data,filename){
 const cell=x=>'"'+String(x??'').replace(/^\s*[=+@-]/,"'$&").replaceAll('"','""')+'"'
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\ufeff'+data.map(row=>row.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
 a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
async function act(action,b){
 if(working)return
 working=true
 const operation=action.split(':')[0]
 const finish=['remove','restore','create','edit','reset','access','delete','logout'].includes(operation)?loading(operation==='logout'?t('Signing out…','ඉවත් වෙමින්…'):t('Saving changes…','වෙනස්කම් සුරකිමින්…')):()=>{}
 try{
 const [op,id]=action.split(':')
 message('')
 switch(op){
 case 'open':await open();break
 case 'close':dialog().close();break
 case 'login':await login(b);break
 case 'home':go(0);break
 case 'refresh':await teacherPage(location.hash.split('/')[1]);break
 case 'roster':if(selected||location.hash.includes('/'))location.hash='#teacher-dashboard';else await teacherPage();break
 case 'remove':case 'restore':{
 const r=rows.find(row=>row.id===id),restore=op==='restore',version=generation
 if(!me?.teacher||!r||r.enabled===restore)break
 const question=restore?t('Restore this student and allow sign-in?','සිසුවා යළි එක් කර පිවිසීමට ඉඩ දෙන්නද?'):t('Remove this student from the active list and block sign-in? Results will be kept. You can restore the account under Archived.','සිසුවා සක්‍රිය ලැයිස්තුවෙන් ඉවත් කර පිවිසීම නවත්වන්නද? ප්‍රතිඵල සුරැකේ. අක්‍රිය ගිණුම් ලැයිස්තුවෙන් යළි එක් කළ හැකියි.')
 if(!confirm(r.name+' ('+r.code+')\n\n'+question))break
 await api('access',{id:r.id,enabled:restore})
 if(version!==generation||!el('teacherPage'))break
 const search=val('classSearch'),status=val('status')
 r.enabled=restore
 roster()
 el('status').value=status
 el('classSearch').value=search
 list()
 message(restore?t('Student restored.','සිසුවා යළි එක් කළා.'):t('Student removed. Select Archived to restore access.','සිසුවා ඉවත් කළා. යළි එක් කිරීමට අක්‍රිය ගිණුම් තෝරන්න.'))
 break
 }
 case 'detail':location.hash='#student-results/'+id;break
 case 'export':download([['Activity','Date (Sri Lanka)','Mode','Score','Unit','Hints','Seconds'],...groups.flatMap(g=>g.games.flatMap(a=>a.items.map(x=>[a.name,stamp(x.created_at),x.practice?'Practice':'Game',x.score,a.unit,x.hints,x.extra?.seconds])))],selected.code+'-results.csv');break
 case 'csv':csv();break
 case 'progress':dialog().close();go(2);break
 case 'sync':message(t('Syncing…','සුරකිමින්…'));el('classMessage').dataset.loading='yes';try{await flush()}finally{if(el('classMessage'))el('classMessage').dataset.loading='no'};message(el('schoolStatus').textContent);break
 case 'logout':
 await Promise.all([flush(),tick()])
 if(queue().length&&!confirm(t('Unsynced results will be lost. Sign out anyway?','සුරැකී නැති ප්‍රතිඵල මැකෙනු ඇත. ඉවත් වන්නද?')))break
 document.documentElement.classList.add('locked');dialog().close();clear()
 try{await fetch(url+'/auth/v1/logout?scope=local',{method:'POST',signal:AbortSignal.timeout(5000),headers:{apikey:key,Authorization:'Bearer '+auth.access_token}})}catch{}
 clear();location.reload();break
 case 'create':case 'edit':case 'delete':case 'reset':case 'access':
 const before=generation,studentId=selected?.id
 if(op==='delete'&&b.confirmation!==selected.code){message(t('Student ID does not match.','ශිෂ්‍ය අංකය නොගැළපේ.'));break}
 if(op==='access'&&!confirm(esc(selected.code)+' · '+t('Change access?','පිවිසීම වෙනස් කරන්නද?')))break
 await api(op,op==='create'?b:{...b,id:selected.id,enabled:!selected.enabled})
 if(before!==generation||!el('teacherPage'))break
 if(op==='delete')location.hash='#teacher-dashboard'
 else await teacherPage(studentId,t('Saved','සුරැකිණි'))
 break
 }
 }catch(e){
 message(e.message==='409'?t('Check the ID or password. The ID may already exist.','අංකය හෝ මුරපදය පරීක්ෂා කරන්න.'):t('Could not complete this request. Check your login, account access and connection.','පිවිසුම් තොරතුරු හා අන්තර්ජාල සම්බන්ධතාව පරීක්ෂා කරන්න.'))
 }finally{finish();working=false}
}
if(enabled){
 const profileMenu=()=>document.querySelector('#schoolBar details[open]')
 document.addEventListener('click',e=>{
 const menu=profileMenu()
 if(menu&&(!menu.contains(e.target)||e.target.closest('button')))menu.open=false
 })
 document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return
 const menu=profileMenu()
 if(menu){menu.open=false;menu.querySelector('summary').focus()}
 })
 for(const root of [el('schoolBar'),dialog()])root.addEventListener('click',e=>{
 const action=e.target.closest('[data-do]')?.dataset.do
 if(action)act(action)
 })
 dialog().addEventListener('submit',e=>{e.preventDefault();act(e.target.dataset.action,Object.fromEntries(new FormData(e.target)))})
 dialog().addEventListener('input',e=>{if(e.target.id==='classSearch')list()})
 dialog().addEventListener('close',()=>{dialog().innerHTML='';rows=[];selected=null})
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
}
return {bar,record,recent:()=>recent().reverse(),loading,teacherPage,read,write,verify,login,enabled,get me(){return me},get student(){return student}}
})()