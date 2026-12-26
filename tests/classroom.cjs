const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const sources=['classroom','activities','place-games','entrepreneur','app'].map(k=>fs.readFileSync('Grade6_Source/js/'+k+'.js','utf8')).join('\n')
let logged=[],role='guest',reloads=0
const localStorage=storage(),sessionStorage=storage()
function storage(){return {getItem(k){return this[k]??null},setItem(k,v){this[k]=v},removeItem(k){delete this[k]}}}
function load(){
const elements={}
const get=k=>elements[k]??={innerHTML:'',dataset:{},addEventListener(){},setAttribute(){},showModal(){},close(){}}
const context=vm.createContext({localStorage,sessionStorage,document:{getElementById:get,querySelector:get,documentElement:get('html'),addEventListener(){}},location:{hash:'',reload(){reloads++}},history:{pushState(){}},window:{DP_CLASS:{url:role==='guest'?'':'https://test.supabase.co',key:'sb_publishable_test'},addEventListener(){},matchMedia:()=>({}),scrollTo(){}},setInterval(){},setTimeout(){},crypto:require('node:crypto').webcrypto,console,fetch:async(u,o)=>{
 const b=JSON.parse(o.body)
 const result=u.includes('/auth/')?{access_token:'test',expires_at:9999999999}:b.action==='me'?{name:'Test',teacher:role==='teacher',medium:'si'}:b.action==='results'?{items:logged,usage:[]}:b.action==='roster'?[]:{}
 if(b.action==='record')logged.push({...b,created_at:new Date().toISOString()})
 return {ok:true,json:()=>result}
}})
vm.runInContext(sources.replace('return {bar,record','return {login,flush,open,bar,record'),context)
return x=>vm.runInContext(x,context)
}
;(async()=>{
let x=load()
x('game.name="Guest";save()')
role='student';x=load()
await x('school.login({id:"TEST",password:"example"})')
x=load()
assert.equal(x('game.name'),'Test')
x('begin(0);game.round.answers=game.round.questions.map(q=>q.answer);submitMission()')
x('school.record("farm",0,80,false,1,{land:"Test",coins:100});school.record("farm",1,12.5,true);school.record("place",1,60)')
await x('school.flush()')
assert.equal(logged.length,4)
await x('school.login({id:"TEST",password:"example"})')
x=load()
assert.equal(x('completed()'),1)
assert.equal(x('pv.progress().done'),1)
assert.equal(x('farm.progress().done'),1)
for(const id of [0,1,2,3,4,5,6,7,18,22,23,24])x(`page=${id};render()`)
assert.equal(JSON.parse(localStorage.getItem('dp.g6.detective.v1')).name,'Guest')
role='teacher'
await x('school.login({id:"teacher@example.com",password:"test"})')
x=load();await x('school.open()')
assert.equal(x('school.me.teacher'),true)
assert.equal(x('completed()'),0)
console.log('Guest, student, teacher, sync and route checks passed')
})().catch(e=>{console.error(e);process.exitCode=1})