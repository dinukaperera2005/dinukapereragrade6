const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const src=require('node:module').stripTypeScriptTypes(fs.readFileSync('supabase/functions/classroom/index.ts','utf8').replace(/^import .*\n/,''))
let serve,person,record,owned=false,deleted,active=true
const mock={auth:{admin:{deleteUser:id=>{deleted=id;return {data:{}}}},getUser:async()=>({data:{user:{id:'student'}}})},from(){
 const q={select:()=>q,eq:()=>q,maybeSingle:async()=>({data:q.owner?(owned?{id:'child',code:'TEST',enabled:active}:null):person}),upsert:r=>{record=r;return {data:null}}}
 q.eq=key=>{if(key==='teacher')q.owner=true;return q}
 return q
}}
vm.runInNewContext(src,{Deno:{env:{get:()=>''},serve:f=>serve=f},Response,atob,createClient:()=>mock})
const call=async(body,auth=true)=>(await serve(new Request('https://example.org',{method:'POST',headers:auth?{authorization:'Bearer test.'+btoa('{"iat":123}')+'.test'}:{},body:JSON.stringify(body)}))).status
;(async()=>{
 person={id:'student',enabled:true,teacher:'owner',valid_after:0}
 assert.equal(await call({action:'me'},false),401)
 assert.equal(await call({action:'roster'}),400)
 assert.equal(await call({action:'create'}),400)
 const event={event_id:require('node:crypto').randomUUID(),area:'farm',action:'record',game:1,practice:false,score:12.5,hints:0,student:'other'}
 assert.equal(await call(event),200);assert.equal(record.student,'student')
 assert.equal(await call({...event,score:101}),400)
 person.enabled=false;assert.equal(await call(event),403)
 person={id:'teacher',teacher:null,enabled:true}
 assert.equal(await call({action:'results',id:'unrelated'}),400)
 const remove={action:'delete',id:'child',confirmation:'TEST'}
 assert.equal(await call(remove),400)
 owned=true
 assert.equal(await call(remove),400)
 active=false
 assert.equal(await call({...remove,confirmation:'OTHER'}),400)
 assert.equal(deleted,undefined)
 assert.equal(await call(remove),200)
 assert.equal(deleted,'child')
 console.log('Authorization and validation checks passed')
})().catch(e=>{console.error(e);process.exitCode=1})