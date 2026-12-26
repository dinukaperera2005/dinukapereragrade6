const school=(()=>{
const {url,key}=window.DP_CLASS,enabled=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)&&key.startsWith('sb_publishable_'),prefix='dp.class.',authKey=prefix+'login',out=prefix+'queue'
let auth,rows=[],selected,working=false,posting,refreshing,seconds=0,last=Date.now(),touch=last
try{if(enabled)auth=JSON.parse(sessionStorage.getItem(authKey))}catch{}
const me=auth?.profile,student=me&&!me.teacher
const read=k=>(me?sessionStorage:localStorage).getItem(me?prefix+k:k)
const write=(k,v)=>(me?sessionStorage:localStorage).setItem(me?prefix+k:k,v)
const el=id=>document.getElementById(id)
function clear(){for(const k of Object.keys(sessionStorage))if(k.startsWith(prefix))sessionStorage.removeItem(k)}
async function request(path,body,jwt){
 const r=await fetch(url+path,{method:'POST',headers:{apikey:key,'Content-Type':'application/json',...(jwt?{Authorization:'Bearer '+jwt}:{})},body:JSON.stringify(body)})
 if(!r.ok)throw Error(String(r.status))
 return r.json()
}
const token=(type,b)=>request('/auth/v1/token?grant_type='+type,b)
async function api(action,b={}){
 if(auth.expires_at<Date.now()/1000+60){
 refreshing??=token('refresh_token',{refresh_token:auth.refresh_token}).then(x=>{
 auth={...x,profile:auth.profile}
 if(me&&sessionStorage.getItem(authKey))sessionStorage.setItem(authKey,JSON.stringify(auth))
 }).finally(()=>refreshing=null)
 await refreshing
 }
 return request('/functions/v1/classroom',{action,...b},auth.access_token)
}
function restore(profile,events){
 const detective=fresh(),place={},p={name:profile.name,land:'',business:'',icon:0,cash:10000,coins:0,xp:0,history:range(49).map(()=>[]),round:null}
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
function syncLabel(){
 if(!student||!el('schoolStatus'))return
 el('schoolStatus').textContent=queue().length?t('Pending sync','සුරැකීමට ඇත'):t('Results synced','ප්‍රතිඵල සුරැකිණි')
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
 return posting
}
function record(area,game,score,practice=false,hints=0,extra={}){
 if(!student)return
 try{
 sessionStorage.setItem(out,JSON.stringify([...queue(),{event_id:crypto.randomUUID(),area,game,score,practice,hints,extra}]))
 syncLabel();flush()
 }catch{alert(t('Could not save this result.','මෙම ප්‍රතිඵලය සුරැකිය නොහැක.'))}
}
async function tick(){
 if(!seconds)return
 const duration=Math.min(seconds,90);seconds=0
 try{await api('tick',{seconds:duration})}catch{seconds=Math.min(90,seconds+duration)}
}
if(student){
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
 if(!enabled)return
 el('schoolBar').innerHTML=`<div>${me?`<b>${esc(me.name)}</b> <small id="schoolStatus" role="status"></small>`:t('Guest · Saved on this browser','ආගන්තුක · ප්‍රගතිය මෙම බ්‍රවුසරයේ පමණි')} ${button(me?me.teacher?t('Teacher dashboard','ගුරු පුවරුව'):t('My account','මගේ ගිණුම'):t('Sign in','පිවිසෙන්න'),'open')}${me?button(t('Sign out','ඉවත් වන්න'),'logout'):''}</div>`
 syncLabel()
}
const dialog=()=>el('classDialog'),content=()=>el('classContent')
function message(msg){if(el('classMessage'))el('classMessage').textContent=msg}
function open(){
 const d=dialog()
 d.innerHTML=`<div class="classHead"><b>Dinuka Perera · Mathematics</b>${button('✕','close')}</div><p id="classMessage" role="status"></p><div id="classContent"></div>`
 d.showModal()
 if(!me){
 content().innerHTML=`<h2>${t('Class sign in','ගිණුමට පිවිසෙන්න')}</h2><form data-action="login"><label>${t('Student ID or teacher email','ශිෂ්‍ය අංකය හෝ ගුරුවරයාගේ විද්‍යුත් තැපැල් ලිපිනය')}<input name="id" required autocomplete="username"></label><label>${t('Password','මුරපදය')}<input name="password" type="password" required autocomplete="current-password"></label><button>${t('Sign in','පිවිසෙන්න')}</button></form><p>${t('Ask your teacher for a password reset. Guest scores stay separate. Signed-in results, hints and estimated active time are shared with your teacher. Sign out on shared devices.','මුරපදය අමතක නම් ගුරුවරයා අමතන්න. ආගන්තුක ප්‍රතිඵල වෙනම සුරැකේ. ගිණුමට පිවිසුණු පසු ප්‍රතිඵල, ඉඟි භාවිතය හා ක්‍රියාකාරී කාලය ගුරුවරයාට දැකිය හැකියි. භාවිතයෙන් පසු ගිණුමෙන් ඉවත් වන්න.')}</p>`
 }else if(student)content().innerHTML=`<h2>${esc(me.name)}</h2><p>${esc(me.code)} · ${t('Sign in again to load results from another device. Finish your current game before signing out.','වෙනත් උපාංගයක ප්‍රතිඵල බැලීමට නැවත පිවිසෙන්න. ඉවත් වීමට පෙර ක්‍රීඩාව අවසන් කරන්න.')}</p>${button(t('Sync now','දැන් සුරකින්න'),'sync')}${button(t('My progress','මගේ ප්‍රගතිය'),'progress')}`
 else return roster()
}
const stamp=date=>date?new Date(date).toLocaleString('en-GB',{timeZone:'Asia/Colombo',dateStyle:'short',timeStyle:'short'}):'—'
const mins=s=>Math.round(s/60)
const avg=r=>r.average==null?'—':r.average+'%'
const filtered=()=>rows.filter(r=>[r.code,r.name,r.class_name].join(' ').toLowerCase().includes((el('classSearch')?.value||'').trim().toLowerCase()))
function list(){
 const data=filtered()
 el('rosterRows').innerHTML=data.map(r=>`<tr><td>${button(esc(r.name),'detail:'+r.id)}<small>${esc(r.code)} · ${esc(r.class_name)} · ${r.medium.toUpperCase()} ${r.enabled?'':'⏸'}</small></td><td>${r.completed}/67</td><td>${avg(r)}</td><td>${r.attempts}</td><td>${r.practice_count}</td><td>${mins(r.active_seconds)}</td><td>${stamp(r.last_seen)}</td></tr>`).join('')
 el('classCount').textContent=data.length
}
async function roster(){
 selected=null
 rows=await api('roster')
 content().innerHTML=`<h2>${t('My students','මගේ සිසුන්')} · <span id="classCount"></span></h2>
 <details><summary>＋ ${t('Add a student','සිසුවකු එක් කරන්න')}</summary><form data-action="create"><label>${t('Student ID','ශිෂ්‍ය අංකය')}<input name="code" required pattern="[A-Za-z0-9\\-]{4,24}" placeholder="DP06001"></label><label>${t('Name','නම')}<input required name="name" maxlength="60"></label><label>${t('Class','පන්තිය')}<input name="class_name" required maxlength="60"></label><label>${t('Medium','මාධ්‍යය')}<select name="medium"><option value="si">සිංහල</option><option value="en">English</option></select></label>${password()}<button>${t('Create account','ගිණුම සාදන්න')}</button></form></details>
 <div class="classHead"><input id="classSearch" placeholder="${t('Search name, ID or class','නම, අංකය හෝ පන්තිය')}">${button(t('Refresh','යාවත්කාලීන කරන්න'),'roster')}${button('CSV','csv')}</div>
 <div class="classGrid"><table><thead><tr>${t(['Student','Completed','Average','Attempts','Practice','Active min ≈','Last active'],['සිසුවා','අවසන් කළ','සාමාන්‍යය','උත්සාහ','පුහුණුව','මිනිත්තු ≈','අවසන් වර']).map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody id="rosterRows"></tbody></table></div><p>${t('Select a student for results. Completion counts 7 missions, 11 place-value games and 49 adventure games. Average includes retries and practice but excludes timed counts. Sri Lanka time.','ප්‍රතිඵල බැලීමට නම තෝරන්න. මෙහෙයුම් 7ක් හා ක්‍රීඩා 60ක් සලකා බලයි. සාමාන්‍යයට නැවත උත්සාහ හා පුහුණුව ඇතුළත් වේ. කාලයට කරන ක්‍රීඩාවේ ගණන ඇතුළත් නොවේ. වේලාව ශ්‍රී ලංකාව අනුවයි.')}</p>`
 list()
}
async function detail(id,offset=0){
 const r=selected=rows.find(x=>x.id===id)
 const {items,usage}=await api('results',{id,offset})
 const gameName=x=>x.area==='place'?pv.names()[x.game][1]:x.area==='farm'?farm.names()[x.game]:titles()[x.game]
 content().innerHTML=`${button('← '+t('Students','සිසුන්'),'roster')}<h2>${esc(r.name)} · ${esc(r.code)}</h2>
 <p>${esc(r.class_name)} · ${avg(r)} · ${r.hints} ${t('hints','ඉඟි')}</p>
 ${button(r.enabled?t('Disable login','පිවිසීම නවතන්න'):t('Enable login','පිවිසීමට ඉඩ දෙන්න'),'access')}
 <details><summary>${t('Reset password','මුරපදය වෙනස් කරන්න')}</summary><form data-action="reset">${password()}<button>${t('Save','සුරකින්න')}</button></form></details>
 ${usage.length?`<details><summary>${t('Recent active days · estimated minutes','මෑතකදී භාවිත කළ දින · මිනිත්තු ආසන්න වශයෙන්')}</summary>${usage.map(x=>`<p>${x.day} · ${mins(x.seconds)}</p>`).join('')}</details>`:''}
 <div class="classGrid"><table><thead><tr>${t(['Date','Game','Result','Hints'],['දිනය','ක්‍රීඩාව','ප්‍රතිඵලය','ඉඟි']).map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${items.map(x=>`<tr><td>${stamp(x.created_at)}</td><td>${esc(gameName(x))} ${x.practice?t('· Practice','· පුහුණුව'):''}</td><td>${x.score}${x.area==='place'&&x.game===10?t(' solved',' නිවැරදියි'):'%'}</td><td>${x.hints}</td></tr>`).join('')}</tbody></table></div>
 ${offset?button('←','page:'+(offset-250)):''}${items.length===250?button('→','page:'+(offset+250)):''}`
}
function csv(){
 const data=[['Student ID','Name','Class','Medium','Completed of 67','Mean %','Attempts','Practice','Hints','Active seconds','Last seen UTC'],...filtered().map(r=>[r.code,r.name,r.class_name,r.medium,r.completed,r.average,r.attempts,r.practice_count,r.hints,r.active_seconds,r.last_seen])]
 const cell=x=>'"'+String(x??'').replace(/^\s*[=+@-]/,"'$&").replaceAll('"','""')+'"'
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\ufeff'+data.map(row=>row.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
 a.download='Grade-6-results.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
async function act(key,b){
 if(working)return
 working=true
 try{
 const [op,id]=key.split(':')
 message('')
 switch(op){
 case 'open':await open();break
 case 'close':dialog().close();break
 case 'login':await login(b);break
 case 'roster':await roster();break
 case 'detail':await detail(id);break
 case 'page':await detail(selected.id,+id);break
 case 'csv':csv();break
 case 'progress':dialog().close();go(2);break
 case 'sync':await flush();message(el('schoolStatus').textContent);break
 case 'logout':
 await Promise.all([flush(),tick()])
 if(queue().length&&!confirm(t('Unsynced results will be lost. Sign out anyway?','සුරැකී නැති ප්‍රතිඵල මැකෙනු ඇත. ඉවත් වන්නද?')))break
 try{await fetch(url+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+auth.access_token}})}catch{}
 clear();location.reload();break
 case 'create':case 'reset':case 'access':
 if(op==='access'&&!confirm(esc(selected.code)+' · '+t('Change access?','පිවිසීම වෙනස් කරන්නද?')))break
 await api(op,op==='create'?b:{...b,id:selected.id,enabled:!selected.enabled})
 await roster();message(t('Saved','සුරැකිණි'));break
 }
 }catch(e){
 message(e.message==='409'?t('Check the ID or password. The ID may already exist.','අංකය හෝ මුරපදය පරීක්ෂා කරන්න.'):t('Could not complete this request. Check your login, account access and connection.','පිවිසුම් තොරතුරු හා අන්තර්ජාල සම්බන්ධතාව පරීක්ෂා කරන්න.'))
 }finally{working=false}
}
if(enabled){
 for(const root of [el('schoolBar'),dialog()])root.addEventListener('click',e=>{
 const action=e.target.closest('[data-do]')?.dataset.do
 if(action)act(action)
 })
 dialog().addEventListener('submit',e=>{e.preventDefault();act(e.target.dataset.action,Object.fromEntries(new FormData(e.target)))})
 dialog().addEventListener('input',e=>{if(e.target.id==='classSearch')list()})
 dialog().addEventListener('close',()=>{dialog().innerHTML='';rows=[];selected=null})
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
}
return {bar,record,read,write,student,me}
})()