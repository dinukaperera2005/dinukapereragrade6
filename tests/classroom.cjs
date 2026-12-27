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
 const result=u.includes('/auth/')?{access_token:'test',expires_at:9999999999}:b.action==='me'?{id:role,name:'Test',teacher:role==='teacher',medium:'si',tracking:true}:b.action==='results'?{items:logged,usage:[]}:b.action==='roster'?[{id:'child',code:'TEST',medium:'si',name:'Test',class_name:'Math',enabled:true}]:{}
 if(b.action==='record')logged.push({...b,created_at:new Date().toISOString()})
 return {ok:true,json:()=>result}
}})
vm.runInContext(fs.readFileSync('Grade6_Source/js/classroom.js','utf8').replace('return {bar,record','return {classMean,bands,act,flush,open,bar,record'),context)
const x=code=>vm.runInContext(code,context)
x.launch=async()=>{if(await x('school.verify()'))x(sources.replace("return {progress:()=>","return {make,placeDetails,promptFor,explain,progress:()=>").replace("return {names:titles,","return {task,count,attemptQuestion,names:titles,"))}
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
assert.equal(logged[0].questions.length,5)
assert.ok(logged[0].questions.every(q=>q[4]&&q[0]==='si'))
for(const medium of ['si','en']){
 const all=x(`(()=>{
 si=${medium==='si'}
 for(const index of [1,4]){
  const q={n:9397444}
  if(!pv.promptFor(q,9,index).endsWith('<br>9 397 444')||pv.explain(q,9,index).includes('+'))throw Error('Word prompt must show digits')
 }
 const batches=[]
 for(let m=0;m<7;m++){
 const questions=generate(m)
 batches.push(missionDetails({m,questions,answers:questions.map(q=>q.answer)}))
 }
 for(let k=1;k<=11;k++){
 const qs=range(5).map(i=>{
 const q=pv.make(k,i)
 if(k===6)[q.input,q.extra]=q.right.split(' / ')
 else if(k===2){q.touched=true;q.cash=q.bills.map(b=>Math.floor(q.right/b)%1000)}
 else if([1,5,7].includes(k))q.input=q.right
 else {q.choice=q.right;q.verdict=q.claim===q.right}
 return q
 })
 if(k===10)qs.push(pv.make(k,5))
 batches.push(pv.placeDetails({qs},k))
 }
 for(let k=0;k<49;k++){
 batches.push(range(farm.count(k)).map(i=>{
 const q=farm.task(k,i)
 q.input=String(q.answer);q.choice=k===0?q.answer:q.op
 if(q.parts)q.entries=q.parts.map(String)
 return farm.attemptQuestion(q,k)
 }))
 }
 return JSON.parse(JSON.stringify(batches))
 })()`)
 assert.equal(all.length,67)
 for(const [j,batch] of all.entries()){
 assert.ok(batch.length>0&&JSON.stringify(batch).length<60000)
 if(j===16)assert.equal(batch.length,5)
 for(const row of batch){
 assert.ok(row[4]&&row[0]===medium&&row[1]&&row[2]!=null&&row[3]!=null,'Invalid activity '+j+' '+JSON.stringify(row))
 }
 }
 console.log(medium,all.flat().length,'questions, bytes each',Math.round(Buffer.byteLength(JSON.stringify(all))/all.flat().length))
}
const wrong=x('(()=>{const q=farm.task(2,0);q.lang="si";q.hint=true;q.choice=1;q.input="0";return farm.attemptQuestion(q,2)})()')
assert.deepEqual(Array.from(wrong.slice(4,6)),[false,true])
assert.equal(wrong[0],'si')
assert.equal(wrong[2][1],'0')
x('si=true')
await x('school.login({id:"TEST",password:"example"})')
x=load();await x.launch()
assert.equal(x('completed()'),1)
assert.equal(x('pv.progress().done'),1)
assert.equal(x('farm.progress().done'),1)
assert.equal(x('progressData().done'),2)
assert.equal(x('progressData().recent.length'),4)
assert.equal(x('progressData().best.length'),3)
assert.equal(x('progressData().stars'),6)
assert.equal(x('progressData().perfect'),1)
assert.equal(x('progressData().size'),61)
assert.match(x('resultBand(2,2,4,true)'),/2\/4/)
assert.match(x('resultBand(0,0,0,true)'),/—/)
for(const id of [0,1,2,3,4,5,6,7,18,22,23,24])x(`page=${id};render()`)
assert.equal(JSON.parse(localStorage.getItem('dp.g6.detective.v1')).name,'Guest')
assert.equal(x('challengeDay(new Date("2027-01-01T18:30:00Z"))-challengeDay(new Date("2027-01-01T18:29:59Z"))'),1)
assert.equal(x('new Set(Array.from({length:10},(_,i)=>dailyType(21000+i))).size'),10)
assert.ok(x('Array.from({length:366},(_,i)=>dailyType(21000+i)!==dailyType(20999+i)).every(Boolean)'))
assert.ok(x('Array.from({length:366},(_,i)=>dailyProblem(21000+i)).every(([,v])=>Number.isInteger(v)&&v>0)'))
assert.match(x('gamePick({index:1,icon:"",title:"",description:"",scores:[40,95,60],action:"go(1)"})'),/★★★/)
assert.doesNotMatch(x('gamePick({index:1,icon:"",title:"",description:"",scores:[5],timed:true,action:"go(1)"})'),/pickStars|5%/)
assert.equal(x('recentRound()'),undefined)
for(const locale of [true,false]){
 x('si='+locale)
 for(const [id,count] of [[1,3],[3,3],[4,3],[22,2],[23,3],[5,12],[6,7]]){
  x('go('+id+')')
  assert.equal(x('document.querySelector("main").innerHTML.match(/class="pickCard/g)?.length'),count)
 }
 x('go(24);farm.setMode("practice")')
 assert.equal(x('document.querySelector("main").innerHTML.match(/class="pickCard/g)?.length'),49)
}
x('si=true')
x('go(6);begin(1);game.round.index=2;save();go(0)')
assert.equal(x('recentRound().question'),3)
assert.match(x('questionRail(1,[true,false],"jump")'),/aria-current="step"/)
for(const i of [0,15,30]){
 const dots=x('questionRail('+i+',Array(31).fill(false),"farm.jump")')
 assert.equal(dots.match(/data-near="true"/g).length,5)
 assert.match(dots,/data-near="true"[^>]*aria-current="step"/)
 assert.match(dots,/aria-controls="roundNumbers"/)
}
assert.match(x('questionRail(1,[true,false],"jump")'),/max="2" value="1"/)
x('continueJourney()')
assert.equal(x('page'),6)
x('game.round.updated=1;go(16);pv.start();go(0)')
assert.equal(x('recentRound().page'),16)
x('const savedClock=Date.now;Date.now=()=>savedClock()+61000')
assert.equal(x('recentRound().page'),6)
x('Date.now=savedClock;go(7);pv.start();go(0);continueJourney()')
assert.equal(x('page'),7)
x('Date.now=()=>savedClock()+2000;go(24);farm.setMode("practice");farm.start(1);farm.jump(2);go(0);continueJourney()')
assert.equal(x('page'),24)
assert.equal(x('recentRound().question'),3)
assert.equal(logged.length,4)
role='teacher'
await x('school.login({id:"teacher@example.com",password:"test"})')
x=load();await x.launch();await x('school.open()')
assert.equal(x('school.me.teacher'),true)
assert.equal(x('school.classMean([{average:40},{average:null},{average:90}])'),'65%')
assert.equal(x('school.classMean([{average:null}])'),'—')
assert.equal(x('school.bands()[0][2]({average:null})'),false)
assert.equal(x('school.bands()[0][2]({average:0})'),true)
assert.equal(x('school.bands()[0][2]({average:50})'),false)
x('const firstLoad=school.loading("first"), secondLoad=school.loading("second");firstLoad()')
assert.equal(x('document.getElementById("dpWait").textContent'),'second')
x('secondLoad()')
assert.equal(x('document.getElementById("dpWait").hidden'),true)
assert.equal(x('location.hash'),'#teacher-dashboard')
await x('render()')
assert.match(x('document.getElementById("rosterRows").innerHTML'),/TEST/)
x('document.getElementById("status").value="active"')
await x('school.act("tab:analysis")')
assert.equal(x('document.getElementById("desk-analysis").hidden'),false)
await x('school.act("drill:none")')
assert.equal(x('document.getElementById("desk-students").hidden'),false)
assert.equal(x('document.getElementById("classCount").textContent'),1)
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