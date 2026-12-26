const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync('Grade6_Source/index.html','utf8')
assert(!/<script[^>]+(?:app|activities|place-games|entrepreneur)\.js/.test(html))
const gate=fs.readFileSync('Grade6_Source/js/sign-in.js','utf8')
async function run(mode){
 let unlocked=false,loaded=[],nodes={}
 const get=id=>nodes[id]??={dataset:{},hidden:true}
 const document={getElementById:get,documentElement:{dataset:{},classList:{remove(){unlocked=true}}},querySelectorAll:()=>[],createElement:()=>({}),head:{appendChild(script){loaded.push(script.src);script.onload()}},querySelector:()=>({childElementCount:1}),addEventListener(){}}
 vm.runInNewContext(gate,{document,window:{addEventListener(){}},matchMedia:()=>({}),location:{hash:'#operations'},navigator:{language:'si'},setInterval(){},school:{enabled:true,verify:async()=>{if(mode==='offline')throw Error('timeout');if(mode==='disabled')throw Error('403');return mode==='valid'}}})
 await new Promise(r=>setImmediate(r))
 assert.equal(unlocked,mode==='valid');assert.equal(loaded.length,mode==='valid'?4:0)
 if(mode==='guest'||mode==='disabled')assert.equal(get('entryForm').hidden,false)
 if(mode==='offline')assert.equal(get('gateRetry').hidden,false)
}
Promise.all(['valid','offline','guest','disabled'].map(run)).then(()=>console.log('Entry checks passed'))