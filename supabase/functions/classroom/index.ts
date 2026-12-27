import { createClient } from 'npm:@supabase/supabase-js@2'
const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS','Cache-Control':'no-store'}
const reply=(value:unknown,status=200)=>Response.json(value,{headers:cors,status})
const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,{auth:{persistSession:false,autoRefreshToken:false}})
function check(condition:unknown){if(!condition)throw new Error('Invalid request')}
function read(result:any){if(result.error)throw result.error;return result.data}
const int=(x:number,max:number)=>Number.isInteger(x)&&x>=0&&x<=max
const clean=(x:unknown,max=60)=>typeof x==='string'?x.trim().slice(0,max):''
const email=(code:string)=>'dp6-'+code.toLowerCase()+'@example.com'
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response(null,{headers:cors})
 if(req.method!=='POST')return reply({},405)
 try{
 const jwt=req.headers.get('Authorization')?.match(/^Bearer (.+)$/)?.[1]
 if(!jwt)return reply({},401)
 const {data:{user},error}=await db.auth.getUser(jwt)
 if(error||!user)return reply({},401)
 const p=read(await db.from('dp_people').select('*').eq('id',user.id).maybeSingle())
 const payload=jwt.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')
 const iat=JSON.parse(atob(payload.padEnd(Math.ceil(payload.length/4)*4,'='))).iat
 if(!p?.enabled||iat<p.valid_after)return reply({},403)
 const raw=await req.text();check(raw.length<64000)
 const b=JSON.parse(raw),teacher=p.teacher===null
 if(b.action==='me'){
 if(!teacher)read(await db.rpc('dp_tick',{person:p.id,elapsed:0}))
 let community
 // Optional. Login must still work if the community migration is pending.
 if(!teacher&&b.community===true){
 try{
 const group=read(await db.from('dp_roster').select('completed').eq('teacher',p.teacher).eq('class_name',p.class_name).eq('enabled',true))
 const note=read(await db.from('dp_encouragement').select('body').eq('student',p.id).eq('teacher',p.teacher).maybeSingle())
 community={note:note?.body||'',trees:group.length>=3?group.reduce((n:number,r:any)=>n+Number(r.completed||0),0):null}
 }catch{community=null}
 }
 return reply({community,notes:teacher,id:p.id,name:p.name,teacher,medium:p.medium,code:p.code,management:teacher,tracking:true})
 }
 if(b.action==='questions'){
 check(teacher&&typeof b.event_id==='string'&&typeof b.id==='string')
 check(read(await db.from('dp_people').select('id').eq('teacher',p.id).eq('id',b.id).maybeSingle()))
 const row=read(await db.from('dp_attempts').select('area,game,practice,created_at,detail:extra->>detail').eq('student',b.id).eq('event_id',b.event_id).maybeSingle())
 check(row)
 const {detail,...meta}=row
 return reply({...meta,detail:detail?JSON.parse(detail):null})
 }
 if(b.action==='results'){
 const id=teacher?b.id:p.id
 if(teacher)check(read(await db.from('dp_people').select('id').eq('teacher',p.id).eq('id',id).maybeSingle()))
 const offset=int(b.offset,10000000)?b.offset:0
 const data=read(await db.from('dp_attempts').select('event_id,area,game,score,practice,hints,created_at,seconds:extra->seconds,coins:extra->coins,xp:extra->xp,investment:extra->investment,sale:extra->sale,icon:extra->icon,land:extra->land,business:extra->business').eq('student',id).order('created_at',{ascending:!teacher}).order('event_id').range(offset,offset+249))
 const items=data.map(({event_id,area,game,score,practice,hints,created_at,...extra}:any)=>({...(teacher?{event_id}:{}),area,game,score,practice,hints,created_at,extra}))
 const usage=teacher&&!offset?read(await db.from('dp_usage').select('day,seconds').eq('student',id).order('day',{ascending:false}).limit(30)):[]
 return reply({items,usage})
 }
 if(!teacher){
 if(b.action==='tick'){
 check(int(b.seconds,90));read(await db.rpc('dp_tick',{person:p.id,elapsed:b.seconds}));return reply({})
 }
 check(b.action==='record')
 const {event_id,area,game,score,practice,hints,extra={}}=b
 check(typeof event_id==='string'&&/^[a-f0-9-]{36}$/i.test(event_id))
 check(['detective','place','farm'].includes(area)&&int(game,area==='farm'?48:area==='place'?11:6)&&(area!=='place'||game>0))
 check(Number.isFinite(score)&&score>=0&&score<=(area==='place'&&game===10?5000:100)&&int(hints,31)&&typeof practice==='boolean'&&(!practice||area==='farm'))
 const safe:Record<string,unknown>={}
 // One compact, versioned payload per attempt. Excluded from bulk reads.
 if(b.questions!==undefined){
 const qs=b.questions
 const timed=area==='place'&&game===10
 const count=area==='farm'?(game===48?31:[5,20,8,8,12][game]||5):5
 check(Array.isArray(qs)&&(timed?qs.length>0&&qs.length<=500:qs.length===count))
 const value=(v:unknown)=>typeof v==='boolean'||Number.isSafeInteger(v)||typeof v==='string'&&v.length<=80
 const answer=(v:unknown)=>Array.isArray(v)?v.length<=8&&v.every(value):value(v)
 for(const q of qs){
 check(Array.isArray(q)&&q.length===7)
 const [lang,concept,given,expected,ok,hint,params]=q
 check(['si','en'].includes(lang)&&typeof concept==='string'&&/^[a-z-]{1,32}$/.test(concept))
 check(answer(given)&&answer(expected)&&typeof ok==='boolean'&&typeof hint==='boolean')
 check(params&&typeof params==='object'&&!Array.isArray(params))
 }
 check(qs.filter((q:any)=>q[5]).length===hints)
 safe.detail=JSON.stringify({v:1,questions:qs})
 }
 for(const field of ['coins','xp','investment','seconds','sale','icon'])if(int(extra[field],10000000))safe[field]=extra[field]
 if(area==='farm'){safe.land=clean(extra.land,50);safe.business=clean(extra.business)}
 read(await db.from('dp_attempts').upsert({student:p.id,event_id,area,game,score,practice,hints,extra:safe},{onConflict:'student,event_id',ignoreDuplicates:true}))
 return reply({})
 }
 if(b.action==='roster'){
 const rows:unknown[]=[]
 for(let start=0;;start+=250){
 const batch=read(await db.from('dp_roster').select('*').eq('teacher',p.id).order('code').range(start,start+249))
 rows.push(...batch);if(batch.length<250)break
 }
 return reply(rows)
 }
 if(['create','reset'].includes(b.action))check(typeof b.password==='string'&&b.password.length>=12&&b.password.length<=64)
 if(b.action==='create'){
 const code=clean(b.code).toUpperCase(),name=clean(b.name),class_name=clean(b.class_name)
 check(/^[A-Z0-9-]{4,24}$/.test(code)&&name&&class_name&&['si','en'].includes(b.medium))
 const account=await db.auth.admin.createUser({email:email(code),password:b.password,email_confirm:true})
 if(account.error)return reply({},409)
 const id=account.data.user.id
 const added=await db.from('dp_people').insert({id,teacher:p.id,code,name,class_name,medium:b.medium})
 if(added.error){await db.auth.admin.deleteUser(id);throw added.error}
 return reply({})
 }
 const target=read(await db.from('dp_people').select('id,code,enabled').eq('teacher',p.id).eq('id',b.id).maybeSingle())
 check(target)
 if(b.action==='encourage'){
 check(teacher&&target.enabled&&typeof b.note==='string'&&b.note.length<=300)
 const body=b.note.trim()
 if(body)read(await db.from('dp_encouragement').upsert({student:target.id,teacher:p.id,body},{onConflict:'student'}))
 else read(await db.from('dp_encouragement').delete().eq('student',target.id).eq('teacher',p.id))
 return reply({})
 }
 if(b.action==='edit'){
 const name=clean(b.name),class_name=clean(b.class_name)
 check(name&&class_name&&['si','en'].includes(b.medium))
 read(await db.from('dp_people').update({name,class_name,medium:b.medium}).eq('teacher',p.id).eq('id',target.id))
 return reply({})
 }
 if(b.action==='delete'){
 check(target.enabled===false&&typeof b.confirmation==='string'&&b.confirmation===target.code)
 read(await db.auth.admin.deleteUser(target.id))
 return reply({})
 }
 if(b.action==='reset')read(await db.auth.admin.updateUserById(target.id,{password:b.password}))
 else check(b.action==='access'&&typeof b.enabled==='boolean')
 read(await db.from('dp_people').update({valid_after:Math.ceil(Date.now()/1000),...(b.action==='access'?{enabled:b.enabled}:{})}).eq('id',target.id).eq('teacher',p.id))
 return reply({})
 }catch{return reply({},400)}
})