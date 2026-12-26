const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const sources=['activities','place-games','entrepreneur','app'].map(k=>fs.readFileSync('Grade6_Source/js/'+k+'.js','utf8')).join('\n')
let logged=[],role='guest',reloads=0
const localStorage=storage(),sessionStorage=storage()
function storage(){return {getItem(k){return this[k]??null},setItem(k,v){this[k]=v},removeItem(k){delete this[k]}}}
function load(){
const elements={}
const get=k=>elements[k]??={innerHTML:'',dataset:{},addEventListener(){},setAttribute(){},showModal(){},close(){}}
const context=vm.createContext({confirm:()=>true,localStorage,sessionStorage,document:{getElementById:get,querySelector:get,documentElement:get('html'),addEventListener(){}},location:{hash:'',reload(){reloads++}},history:{pushState(){}},window:{DP_CLASS:{url:'https://test.supabase.co',key:'sb_publishable_test'},addEventListener(){},matchMedia:()=>({}),scrollTo(){}},AbortSignal,setInterval(){},setTimeout(){},crypto:require('node:crypto').webcrypto,console,fetch:async(u,o)=>{
 const b=JSON.parse(o.body)
 if(role==='disabled')return {ok:false,status:403}
 const result=u.includes('/auth/')?{access_token:'test',expires_at:9999999999}:b.action==='me'?{id:role,name:'Test',teacher:role==='teacher',medium:'si'}:b.action==='results'?{items:logged,usage:[]}:b.action==='roster'?[{id:'child',code:'TEST',medium:'si',name:'Test',class_name:'Math',enabled:true}]:{}
 if(b.action==='record')logged.push({...b,created_at:new Date().toISOString()})
 return {ok:true,json:()=>result}
}})
vm.runInContext(fs.readFileSync('Grade6_Source/js/classroom.js','utf8').replace('return {bar,record','return {act,flush,open,bar,record'),context)
const x=code=>vm.runInContext(code,context)
x.launch=async()=>{if(await x('school.verify()'))x(sources)}
return x
}
;(async()=>{
let x=load()
localStorage.setItem('dp.g6.detective.v1',JSON.stringify({name:'Guest'}))
await x.launch()
assert.equal(x('typeof go'),'undefined')
role='student';x=load()
await x('school.login({id:"TEST",password:"example"})')
x=load();await x.launch()
assert.equal(x('game.name'),'Test')
x('begin(0);game.round.answers=game.round.questions.map(q=>q.answer);submitMission()')
x('school.record("farm",0,80,false,1,{land:"Test",coins:100});school.record("farm",1,12.5,true);school.record("place",1,60)')
await x('school.flush()')
assert.equal(logged.length,4)
await x('school.login({id:"TEST",password:"example"})')
x=load();await x.launch()
assert.equal(x('completed()'),1)
assert.equal(x('pv.progress().done'),1)
assert.equal(x('farm.progress().done'),1)
for(const id of [0,1,2,3,4,5,6,7,18,22,23,24])x(`page=${id};render()`)
assert.equal(JSON.parse(localStorage.getItem('dp.g6.detective.v1')).name,'Guest')
role='teacher'
await x('school.login({id:"teacher@example.com",password:"test"})')
x=load();await x.launch();await x('school.open()')
assert.equal(x('school.me.teacher'),true)
x('const firstLoad=school.loading("first"), secondLoad=school.loading("second");firstLoad()')
assert.equal(x('document.getElementById("dpWait").textContent'),'second')
x('secondLoad()')
assert.equal(x('document.getElementById("dpWait").hidden'),true)
assert.equal(x('location.hash'),'#teacher-dashboard')
await x('render()')
assert.match(x('document.getElementById("rosterRows").innerHTML'),/TEST/)
x('document.getElementById("status").value="active"')
await x('school.act("remove:child")')
assert.doesNotMatch(x('document.getElementById("rosterRows").innerHTML'),/TEST/)
x('document.getElementById("status").value="archived"')
await x('school.act("restore:child")')
assert.doesNotMatch(x('document.getElementById("rosterRows").innerHTML'),/TEST/)
await x('school.teacherPage("child")')
assert.match(x('document.getElementById("activityRows").innerHTML'),/details/)
x('si=false')
await x('school.teacherPage("child")')
assert.match(x('document.getElementById("activityRows").innerHTML'),/Latest/)
assert.equal(x('completed()'),0)
role='disabled';x=load();await assert.rejects(x.launch(),/403/);assert.equal(x('typeof go'),'undefined')
console.log('Locked, student, teacher, sync and route checks passed')
})().catch(e=>{console.error(e);process.exitCode=1})