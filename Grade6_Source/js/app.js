// UI 10. Isometric scenery uses one scalable illustration per island half.
const dpIsland=(()=>{
 const list=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
 const group=(x,y,scale,body)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+body+'</g>'
 const path=(d,fill,extra='')=>'<path d="'+d+'" fill="'+fill+'" '+extra+'/>'
 const oval=(x,y,r,h,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+c+'"/>'
 const rock=(x,y,s)=>group(x,y,s,'<path fill="#748891" d="M-13 0l5-10 11-4 11 8 1 8-16 5Z"/><path fill="#b8c3bb" d="M-13 0l5-10 11-4 6 6-7 9Z"/>')
 const pine=(x,y,s)=>group(x,y,s,oval(5,0,15,6,'#30533342')+'<path stroke="#815136" stroke-width="5" d="M0 1v-15"/>'+list(3,i=>group(0,-i*10,1-i*.17,'<path fill="#13705c" d="M-16-11L0-41l16 30Q1 1-16-11"/><path fill="#4cb45a" d="M-16-11L0-41v35Z"/><path fill="#9bdb57" d="M-16-11L0-41l-7 29Z"/>')))
 const tree=(x,y,s)=>group(x,y,s,oval(6,0,19,7,'#43603244')+'<path stroke="#815136" stroke-width="5" d="M0 1v-24"/>'+oval(0,-24,19,18,'#197254')+oval(-4,-29,16,16,'#57af41')+oval(-9,-35,9,7,'#addc4a'))
 const villa=(roof,side)=>'<path fill="#ffefbd" d="M-38-16v-35l32-24 41 21v37L0 0Z"/><path fill="#d59966" d="M0 0v-39l35-15v37Z"/><path fill="'+side+'" d="M-48-49l24-34 49 19L2-29Z"/><path fill="'+roof+'" d="M-24-83l34-14 43 33-30 13Z"/><path fill="#93442b" d="M2-29l21-35 30 0-31 15Z"/><path fill="#fff2d2" d="M1-35l23-28 17 13Z"/><path fill="#28627a" d="M-29-16v-25l14 6v25M8-19v-13l9-4v13m6-3v-13l9-4v13"/><path fill="none" stroke="#ffdc93" stroke-width="3" d="M-48-49L2-29l21-35 30 0"/>'
 const art=[
 '<path fill="#3a7e9f" d="M-42-46h84v26a42 17 0 0 1-84 0Z"/>'+oval(0,-46,42,17,'#b3eafa')+'<path fill="#f6e7c5" d="M-38-46a38 40 0 0 1 76 0q-34 22-76 0"/><path fill="#447899" d="M-7-85l15 1 9 50-16 1Z"/><g transform="translate(9 -58) rotate(-32)"><rect width="51" height="19" rx="4" y="-10" fill="#19415b"/><rect width="16" height="25" x="35" y="-13" rx="4" fill="#ffba34"/>'+oval(51,0,6,12,'#5bdcec')+'</g><path fill="#173a55" d="M-9-3v-19q9-12 18 0v19"/>',
 villa('#385870','#dc5839')+'<path stroke="#ffc853" stroke-width="4" d="M-55-10l43 19m-50-14 43 19m-50-14 43 19"/>'+tree(45,-25,.74),
 '<path fill="#754332" d="M-66-20L6 12l64-28L-5-47Z"/><path fill="#ecad5f" d="M-66-25L6 7l64-28L-5-52Z"/><path stroke="#233447" stroke-width="3" d="M-63-16L7 15M-57-20l70 31"/><path fill="#ffc750" d="M-44-34v-27l77 26v32Z"/><path fill="#cf5831" d="M33-3v-33l19-10v28Z"/><path fill="#21556a" d="M-50-62l25-12 81 27-23 13Z"/>'+list(4,i=>group(-38+i*17,-52+i*6,1,'<path fill="#1e4559" d="M0 0l11 4v11L0 11Z"/>'+oval(5,26,6,7,'#253542'))),
 villa('#f79538','#e86436')+'<path stroke="#835c32" stroke-width="5" d="M-49-21v-69h78M-48-88l15-12 30 10"/><path stroke="#dd9926" stroke-width="3" d="M-42-19v-67l-9 11 9 11-9 11 9 11-9 11M-63-86h94M16-86v20"/>',
 '<path fill="#ffdf97" d="M-22-10v-70h44v70L0 0Z"/><path fill="#c48552" d="M0 0v-70l22-10v70Z"/><path fill="#234861" d="M-31-77L0-119l30 42L0-65Z"/><path fill="#2ba390" d="M-31-77L0-119v54Z"/>'+oval(-10,-53,10,12,'#fff')+'<path fill="none" stroke="#173d58" stroke-width="2.5" d="M-10-61v9l6 2"/><path fill="#5b4337" d="M-15-7v-23l10 4v23Z"/>',
 '<path fill="#864332" d="M-45-11v-47h6v47M40-11v-47h6v47"/><path fill="#dea248" d="M-51-25H50v21H-51Z"/>'+list(9,i=>oval(-42+i*10,-27,7,7,['#eb4927','#87ce42','#ffab21'][i%3]))+list(7,i=>group(i*16-56,-49,1,path('M0 0l15-30h16L16 0v4q-8 12-16 0Z',i%2?'#ffefba':'#e9473f'))),
 '<path fill="#b58046" d="M-47-10h94V0h-94Z"/>'+list(4,i=>group(i*24-36,-10,1,'<rect width="14" height="42" x="-7" y="-42" fill="#fff0c9"/><path stroke="#daae74" stroke-width="4" d="M6 0v-42M-10-2h20M-10-40h20"/>'))+'<path fill="#284566" d="M-53-50v-10L0-91l53 31v10Z"/><path fill="#efaf39" d="M-43-62L0-85l43 23Z"/>'+oval(0,-71,7,7,'#fff5b5'),
 '<path fill="#dc502c" d="M-10-46Q-37-37-34 0L0-22 34 0Q36-39 10-46"/><path fill="#e9f6ff" d="M-15-13Q-32-75 0-112Q32-75 15-13Z"/><path fill="#adc6d9" d="M0-112Q32-75 15-13H2Q20-84 0-112"/><path fill="#ed5933" d="M-16-83Q-10-102 0-112Q12-99 16-83Z"/>'+oval(0,-59,13,13,'#22405c')+oval(-2,-61,8,8,'#60d7dc')+'<path fill="#ffc84b" d="M-9-12L0 9l9-21Z"/>'
 ]
 function shore(side){
 const coast=side?'M30 155Q-3 87 97 70Q145 20 243 53Q370 10 413 89Q504 108 466 206Q515 274 452 311Q398 400 308 365Q203 409 138 359Q34 365 28 305Q-10 251 41 210Z':'M29 159Q4 93 100 80Q124 17 224 44Q335 12 412 70Q506 89 464 174Q514 253 459 297Q450 372 357 358Q254 415 171 362Q49 381 46 317Q-14 265 32 201Z'
 const layer=(dy,color,edge,width)=>path(coast,color,'transform="translate(0 '+dy+')" stroke="'+edge+'" stroke-width="'+width+'"')
 return '<svg class="islandLand" viewBox="0 0 500 425" aria-hidden="true">'+
 layer(23,'#2488a8','#60e3dc',28)+layer(16,'#d08e48','#e3ffff',10)+layer(9,'#f3ca73','#f8db94',9)+layer(-4,'#498a48','#ffeaac',8)+layer(-14,'url(#hill'+side+')','#8bbe4b',3)+
 '<defs><linearGradient id="hill'+side+'" x2=".36" y2="1"><stop stop-color="#d6ec80"/><stop offset="1" stop-color="#77c862"/></linearGradient></defs>'+
 list(70,i=>oval(66+(i*71)%365,84+(i*37)%234,2+i%6,1+i%3,i%2?'#568f382e':'#fcffb452'))+
 '<path d="M0 222Q70 228 110 176Q175 98 231 148T392 155Q449 196 368 258T199 283Q114 230 110 180M225 278Q306 212 500 222" fill="none" stroke="#cfac53" stroke-width="24"/><path d="M0 220Q70 226 110 174Q175 96 231 146T392 153Q449 194 368 256T199 281Q114 228 110 178M225 276Q306 210 500 220" fill="none" stroke="#ffe6a4" stroke-width="19"/>'+
 list(4,i=>group(i%2?360:140,i>1?294:121,1,oval(5,6,75,26,'#34703948')+oval(0,0,71,25,'#95a75c')+oval(0,-5,71,24,'#f9dd98')+oval(0,-8,65,22,'#ffeeb8')))+
 tree(48,148,.85)+tree(67,135,.58)+pine(212,100,1.15)+pine(236,93,.8)+pine(270,99,1.5)+rock(235,113,1.2)+tree(441,130,1)+pine(454,286,.8)+pine(65,281,1.05)+tree(231,325,.93)+tree(255,334,.7)+rock(280,335,1)+rock(98,367,1.2)+rock(120,375,.75)+pine(420,331,.74)+
 '<path d="M16 64q8-8 15 0 5-10 14-8M420 36q9-6 14 2 7-6 14-2" fill="none" stroke="#166481" stroke-width="3" stroke-linecap="round"/>'+
 group(side?12:488,220,1,'<path d="M-20 0H20" stroke="#693d25" stroke-width="25"/>'+list(5,i=>'<path stroke="#e7a45d" stroke-width="6" d="M'+(i*8-16)+'-15v26"/>'))+'</svg>'
 }
 function scene(slots,plant,built,buddy){
  const labels=t(['Lab','Farm','Station','Studio','Clock','Market','Museum','Spaceport'],['විද්‍යාගාරය','ගොවිපොළ','දුම්රියපොළ','නිර්මාණ ශාලාව','ඔරලෝසුව','වෙළෙඳපොළ','කෞතුකාගාරය','අභ්‍යවකාශය'])
  return '<div class="archipelago">'+list(2,j=>'<div class="islandHalf">'+shore(j)+slots.slice(j*4,j*4+4).map(({id,n,total,name,medal,quality},i)=>
   '<button type="button" class="sitePlot quality'+quality+' '+(n?'built':'')+'" style="left:'+(i%2?72:28)+'%;top:'+(i>1?69:28)+'%" onclick="go('+id+')" title="'+name+'" aria-label="'+name+' · '+n+'/'+total+'"><svg viewBox="-75 -125 150 147" aria-hidden="true">'+oval(12,-7,45,12,'#61472042')+art[j*4+i]+'</svg><span>'+medal+labels[j*4+i]+' <b>'+n+'/'+total+'</b></span></button>').join('')+
   island.world.art(j)+(j?'':'<span class="mapBuddy" aria-hidden="true">'+buddy+'</span>')+
   list(1+Math.floor(built/3),i=>'<span class="mapPlant" aria-hidden="true" style="left:'+[[84,17,55],[17,84,49]][j][i]+'%;top:'+ [46,45,88][i]+'%">'+plant+'</span>')+'</div>')+'</div>'
 }
 return scene
})()

// Count Up style easing, limited to display values.
function dpNumber(n,key='',format=String){
 const value=format(n)
 if(!Number.isFinite(n)||matchMedia('(prefers-reduced-motion: reduce)').matches)return value
 return '<span class="dpCounter" data-key="'+key+'" data-end="'+n+'" role="img" aria-label="'+value+'"><span aria-hidden="true" class="endNumber">'+value+'</span><span aria-hidden="true" class="rolling">'+value+'</span></span>'
}
;(()=>{
 const last=new Map()
 function roll(el){
  if(el.dataset.started)return
  el.dataset.started='1'
  const {key,end}=el.dataset,to=Number(end),from=last.get(key)??0
  if(key)last.set(key,to)
  if(from===to)return
  const out=el.lastElementChild,final=out.textContent,start=performance.now()
  function tick(now){
   if(!el.isConnected)return
   const p=Math.min(1,Math.max(0,(now-start)/650))
   const n=Math.round(from+(to-from)*(1-(1-p)**3))
   out.textContent=p===1?final:key==='cash'?String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' '):String(n)
   if(p<1)requestAnimationFrame(tick)
  }
  tick(start)
 }
 new MutationObserver(records=>{
  for(const record of records)for(const node of record.addedNodes){
   if(node.nodeType!==1)continue
   if(node.matches('.dpCounter'))roll(node)
   node.querySelectorAll('.dpCounter').forEach(roll)
  }
 }).observe(document.body,{childList:true,subtree:true})
})()
let si = school.me?.medium==='si', page = 0
const $ = selector => document.querySelector(selector)
const t = (en, sinhala) => si ? sinhala : en
const btn = (label, action, style='') =>
  `<button class="${style}" onclick="${action}">${label}</button>`
const routes=['home','activities','progress','term-1','module-01','place-value','number-detective','builder','bank','scanner','teacher','vault','battle','missing-digit','explorer','transformer','speed','think','about','timetable','term-2','term-3','module-02','module-03','operations','number-line','angles','time','estimation','factors','number-patterns','teacher-dashboard','island']
function go(n){
  if(page!==n) history.pushState(null,'','#'+routes[n])
  page=n;render();window.scrollTo(0,0)
}
function restorePage(){
  page=Math.max(0,routes.indexOf(location.hash.slice(1)))
  if(page===31&&!school.me?.teacher)page=0
  render()
}
window.addEventListener('hashchange',restorePage)
const syllabus=()=>({
 1:[t('Games','ක්‍රීඩා'),[3,20,21]],
 3:[t('First Term','පළමු වාරය'),[4,22,23]],
 20:[t('Second Term','දෙවන වාරය'),[]],
 21:[t('Third Term','තෙවන වාරය'),[]],
 4:[t('Module 01 · Numbers I','මොඩියුලය 01 · සංඛ්‍යා I'),[5,24,25]],
 22:[t('Module 02 · Geometry and Measurement','මොඩියුලය 02 · ජ්‍යාමිතිය සහ මිනුම්'),[26,27]],
 23:[t('Module 03 · Numbers II','මොඩියුලය 03 · සංඛ්‍යා II'),[28,29,30]],
 5:[t('01. Place Value','01. ස්ථානීය අගය')],
 24:[t('02. Numbers and Mathematical Operations','02. සංඛ්‍යා සහ ගණිත කර්ම')],
 25:[t('03. Number Line','03. සංඛ්‍යා රේඛාව')],
 26:[t('01. Angles','01. කෝණ')],
 27:[t('02. Time','02. කාලය')],
 28:[t('01. Estimation and Rounding','01. නිමානය හා වටයීම')],
 29:[t('02. Factors and Multiples','02. සාධක හා ගුණාකාර')],
 30:[t('03. Types of Numbers and Number Patterns','03. සංඛ්‍යා වර්ග හා සංඛ්‍යා රටා')]
})
function coursePath(){
 const tree=syllabus(),path=[page>=6&&page<=17?5:page]
 for(const id of [4,22,23,3,1])if(tree[id][1].includes(path[0]))path.unshift(id)
 return path
}
function topicArt(id,repeat){
 const colors=['#116f68','#7354bb','#ce5227','#245597']
 const tile=(x,y,value,j,w=48)=>`<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="-19" width="${w}" height="44" rx="11" fill="#173959" opacity=".22"/><rect x="${-w/2}" y="-23" width="${w}" height="44" rx="11" fill="${colors[j]}"/><text y="8" text-anchor="middle" fill="white" font-size="25">${value}</text></g>`
 const clock=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/45})"><circle r="45" fill="#7354bb"/><circle r="38" fill="#fffaf0"/>${repeat(12,j=>`<path d="M0-34v6" transform="rotate(${30*j})" stroke="#7354bb" stroke-width="3"/>`)}<path d="M-18-10L0 0V-24" fill="none" stroke="#17425e" stroke-width="5" stroke-linecap="round"/><circle r="4" fill="#f66e38"/></g>`
 switch(id){
 case 5:return repeat(3,j=>`<g transform="translate(${92+j*68} 0)"><path d="M0 20v51" stroke="currentColor" stroke-width="4"/>${repeat([3,5,2][j],b=>`<rect x="-18" y="${60-b*10}" width="36" height="9" rx="5" fill="${colors[j]}"/>`)}<text y="99" fill="currentColor" font-size="23" text-anchor="middle">${[300,50,2][j]}</text></g>`)+`<path d="M55 73h210" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`
 case 24:return repeat(4,j=>tile(69+j*60,j%2?72:46,['+','−','×','÷'][j],j))
 case 25:return `<path d="M37 60h246m-236-9-10 9 10 9m226-18 10 9-10 9" stroke="currentColor" stroke-width="4" stroke-linejoin="round" fill="none"/>${repeat(6,j=>`<path d="M${60+j*40} 51v18" stroke="currentColor" stroke-width="3"/><text x="${60+j*40}" y="94" font-size="20" fill="currentColor" text-anchor="middle">${j}</text>`)}<path d="M100 45Q140-16 180 45l-13-4m13 4 2-13" stroke="#ee7642" stroke-width="5" fill="none"/><circle cx="180" cy="60" r="7" fill="#ee7642"/>`
 case 26:return `<path d="M85 92H270M85 92L215 17" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><path d="M85 92h74a74 74 0 0 0-10-37Z" fill="#ffc451" stroke="#c97526" stroke-width="3"/><circle cx="85" cy="92" r="8" fill="#ed7443"/><text x="176" y="78" font-size="27" fill="currentColor">30°</text>`
 case 27:return clock(121,60,51)+tile(224,61,'10:00',0,94)
 case 28:return tile(92,60,198,0,74)+`<text x="160" y="74" text-anchor="middle" font-size="45" fill="currentColor">≈</text>`+tile(228,60,200,1,74)
 case 29:return `<path d="M96 52l64 37 64-37" fill="none" stroke="currentColor" stroke-width="4"/>`+tile(96,34,3,0)+tile(224,34,4,1)+tile(160,88,12,2)+`<text x="160" y="43" fill="currentColor" text-anchor="middle" font-size="30">×</text>`
 case 30:return repeat(4,j=>`<g transform="translate(${67+j*62} 0)">${repeat((j+1)**2,b=>`<circle cx="${(b%(j+1)-j/2)*12}" cy="${60-Math.floor(b/(j+1))*12}" r="5" fill="${colors[j]}"/>`)}<text y="94" fill="currentColor" font-size="22" text-anchor="middle">${(j+1)**2}</text></g>`)
 default:return ''
 }
}
function moduleIllustration(i,id){
 if([3,20,21].includes(id))return termArt(i).replace('class="termArt"','class="moduleScene termPostcard"')
 const repeat=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
 const drawings=[
 `<g transform="rotate(-8 145 60)">
 <rect x="83" y="17" width="124" height="91" rx="12" fill="#b95e2f"/>
 <rect x="83" y="12" width="124" height="91" rx="12" fill="#f5a347"/>
 <rect x="92" y="21" width="106" height="73" rx="6" fill="#fff7db"/>
 ${repeat(3,j=>`<g transform="translate(0 ${36+j*22})"><path d="M92 0H198" stroke="#926243" stroke-width="3"/>
 ${repeat(6,b=>`<rect x="${96+b*13+(b>=[2,4,3][j]?21:0)}" y="-9" width="11" height="18" rx="5" fill="${['#13998a','#f57456','#5864b9'][j]}"/>`)}</g>`)}</g>
 <g fill="currentColor" font-size="32"><text x="38" y="80">+</text><text x="226" y="55">÷</text><text x="277" y="91">×</text></g>`,
 `<g transform="rotate(-13 145 65)"><path d="M71 97V20l93 77Z M88 82V54l34 28Z" fill="#ffbe4f" fill-rule="evenodd" stroke="#d58126" stroke-width="3" stroke-linejoin="round"/>
 ${repeat(10,j=>`<path d="M${80+7*j} 96v-${j%2?5:9}" stroke="#92501b" stroke-width="2"/>`)}</g>
 <circle cx="199" cy="59" r="44" fill="#574797"/><circle cx="199" cy="55" r="44" fill="#8f78df"/><circle cx="199" cy="55" r="36" fill="#fffdf6"/>
 ${repeat(12,j=>`<path transform="rotate(${30*j} 199 55)" d="M199 24v5" stroke="#70669d" stroke-width="3" stroke-linecap="round"/>`)}
 <path d="M185 47l14 8 12-19" fill="none" stroke="#302c5b" stroke-width="5" stroke-linecap="round"/><circle cx="199" cy="55" r="4" fill="#ff784b"/>
 <path d="M266 75h33m-33 0 24-27m-8 27q0-8-5-12" stroke="currentColor" stroke-width="3" fill="none"/>`,
 `<path d="M25 84Q108 3 165 62T305 36" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="5 7"/>
 ${repeat(4,j=>`<g transform="translate(${65+j*60} ${[68,42,74,46][j]}) rotate(${[-10,6,-5,12][j]})"><rect x="-23" y="-18" width="46" height="46" rx="12" fill="#163654" opacity=".22"/><rect x="-23" y="-23" width="46" height="46" rx="12" fill="${['#087f78','#2363ad','#7955b6','#cb4f35'][j]}"/><text x="0" y="9" text-anchor="middle" fill="white" font-size="26">${[2,4,8,16][j]}</text></g>`)}`
 ]
 return `<svg class="moduleScene" viewBox="0 0 320 120" aria-hidden="true" font-family="Nunito, sans-serif" font-weight="900">
 <ellipse cx="160" cy="64" rx="121" ry="51" fill="currentColor" opacity=".09"/>
 <path fill="currentColor" opacity=".7" d="M39 17l3 9 9 3-9 3-3 9-3-9-9-3 9-3zm231 65 3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
 <g fill="currentColor" opacity=".45"><circle cx="11" cy="61" r="4"/><circle cx="309" cy="31" r="5"/><circle cx="63" cy="104" r="4"/></g>${page===3?drawings[i]:topicArt(id,repeat)}</svg>`
}
function coursePage(){
 const tree=syllabus(),[name,children]=tree[page||1]
 if(page===24)return farm.view()
 if(page===25)return railway.view()
 if(page>=26&&page<=30)return fieldTrips.view()
 if(!children?.length){
   const index=tree[coursePath().at(-2)][1].indexOf(page)
   return `<div class="panel moduleRow mod${index} soonPanel">
     <div class="soonArt">${moduleIllustration(index,page)}</div>
     <h2>${name}</h2><p><span aria-hidden="true">✦</span> ${t('Will be available soon!','ළඟදීම ලබා ගත හැකියි!')}</p>
   </div>`
 }
 const counts=availableGames()
 function totals(id){
  if(counts[id])return counts[id]
  return (tree[id]?.[1]||[]).reduce(([a,b],child)=>{
   const [d,n]=totals(child);return [a+d,b+n]
  },[0,0])
 }
 return `<h2 class="selectHeading">${name}</h2><div class="selectGrid">${children.map((id,i)=>{
 const [done,size]=totals(id),pct=size?Math.round(done*100/size):0
 const title=tree[id][0].replace(/^\d+\. /,'')
 return `<button class="pickCard coursePick tone${i}" onclick="go(${id})">
 <span class="cover">${moduleIllustration(i,id)}<b class="pickIndex">0${i+1}</b></span>
 <span class="pickBody"><b class="pickName">${title}</b>
 ${size?`<span class="courseCount">${done} / ${size} ${t('games','ක්‍රීඩා')} <b>${dpNumber(pct)}%</b></span><span class="track"><i style="width:${pct}%"></i></span>`:`<span class="state ${id>=22&&id!==25?'fresh':'soon'}">${id>=22&&id!==25?'🎮 '+fieldTrips.practice():t('Coming soon','ළඟදීම')}</span>`}
 <span class="pickFoot"><span>${tree[id][1]?.length?tree[id][1].length+' '+(page===1?t('modules','මොඩියුල'):t('topics','පාඩම්')):''}</span><b>${t('Open','විවෘත කරන්න')} →</b></span></span></button>`
 }).join('')}</div>`
}
function gamePick({index,icon,title,description,scores=[],resume=false,locked=false,action,timed=false,farmArt=false,level=1,summary='',blocked=false,cta=''}){
 const best=scores.length?Math.max(...scores):null
 const state=locked?'locked':resume?'running':best===null?'fresh':!timed&&best<50?'practice':'passed'
 const label={locked:t('Locked','අගුළු දමා ඇත'),running:t('In progress','කරගෙන යමින් පවතී'),fresh:t('New','අලුත්'),practice:t('Needs practice','තව පුහුණු වෙමු'),passed:t('Completed','අවසන් කළා')}[state]
 const play=cta||(resume?t('Resume','ඉදිරියට යමු'):best===null?t('Play','අරඹන්න'):t('Retry','නැවත උත්සාහ කරන්න'))
 const count=best===null||timed?0:starCount(best)
 const rating=best!==null&&!timed?`<span class="pickStars" aria-label="${count} / 3 ${t('stars','තරු')}">${'★'.repeat(count)}<i>${'☆'.repeat(3-count)}</i></span>`:''
 const score=best===null?'':t('Best ','වැඩිම ලකුණු ')+Number(best.toFixed(1))+(timed?t(' solved','ක් නිවැරදියි'):'%')
 const difficulty=t(['Easy','Medium','Challenge'],['පහසු','මධ්‍යම','අභියෝගාත්මක'])[level]
 return `<button class="pickCard gamePick tone${index%4} ${state}" ${locked||blocked?'disabled':`onclick="${action}"`}>
 <span class="cover ${farmArt?'valley':'paper'}" aria-hidden="true">
 <b class="pickIndex">${String(index+1).padStart(2,'0')}</b>
 <span class="pickIcon">${icon}</span><span class="state ${state}">${locked?'🔒 ':''}${label}</span></span>
 <span class="pickBody"><b class="pickName">${title}</b><span class="pickDesc">${description}</span>
 ${summary||score?`<span class="pickScore">${summary||score} ${rating}</span>`:''}
 <span class="pickFoot"><span class="difficulty"><i aria-hidden="true">${'●'.repeat(level+1)}${'○'.repeat(2-level)}</i> ${difficulty}</span>
 <b>${locked?t('Finish the previous game','පෙර ක්‍රීඩාව අවසන් කරන්න'):blocked?t('Finish the current game','දැනට කරන ක්‍රීඩාව අවසන් කරන්න'):play+' →'}</b></span></span></button>`
}
function trail(labels){
 const tree=syllabus(),path=coursePath()
 const items=[[0,labels[0]],...path.map(id=>[id,tree[id]?.[0]||({2:labels[2],18:t('About us','අප ගැන'),19:t('Class timetable','පන්ති කාලසටහන')})[id]])]
 if(page>=6&&page<=17)items.push([page,page===6?gameName():pv.names()[page-6][1]])
 const name=t('Page path','පිටු මාර්ගය'),[back,parentName]=items.at(-2)
 const narrow=items.length>2?`<div class="miniPath" role="navigation" aria-label="${name}"><button class="upOne" onclick="go(${back})" aria-label="${t('Back to ','ආපසු · ')}${parentName}">←</button><details><summary><b>${items.at(-1)[1]}</b> <span aria-hidden="true">⌄</span></summary><div>${items.slice(0,-1).map(([id,label])=>btn(label,'go('+id+')')).join('')}</div></details></div>`:''
 return narrow+`<div class="crumbs" role="navigation" aria-label="${name}">${items.map(([id,label],i)=>i===items.length-1?`<b aria-current="page">${label}</b>`:btn(label,'go('+id+')')).join('<span aria-hidden="true">›</span>')}</div>`
}
function topMenu(labels,mobile=false){
 const tree=syllabus(),path=coursePath()
 const link=(n,label)=>btn(label,'go('+n+')',page===n?'on':'')
 function item(n){
   const [label,children]=tree[n]
   if(!children?.length)return link(n,label)
   const level=n===1?0:n===3?1:2
   return `<details name="${mobile?'side':'top'}-${level}" ${level&&path.includes(n)?'open':''}><summary class="${path.includes(n)?'on':''}">${label}</summary><div>${link(n,t('View','බලන්න')+' · '+label+' →')}${children.map(item).join('')}</div></details>`
 }
 return link(0,labels[0])+item(1)+link(32,t('Island','දූපත'))+link(2,labels[2])+link(19,t('Timetable','කාලසටහන'))+link(18,t('About us','අප ගැන'))
}
function drawerOpen(){
 const panel=$('#sideMenu')
 if(!panel.open)panel.showModal()
}
function shell(labels){
 $('#jumpTop').setAttribute('aria-label',t('Back to top','ඉහළට යන්න'))
 const panel=$('#sideMenu'),title=t('Menu','මෙනුව')
 if(panel.open)panel.close()
 $('#menuToggle').setAttribute('aria-label',title)
 const language=btn('EN','si=false;render()',si?'':'on')+btn('සිංහල','si=true;render()',si?'on':'')
 const languageGroup=`<div class="switch" role="group" aria-label="${t('Language','භාෂාව')}">${language}</div>`
 $('header nav').innerHTML=topMenu(labels)
 $('header nav').setAttribute('aria-label',title)
 $('#language').innerHTML=languageGroup
 panel.setAttribute('aria-label',title)
 panel.innerHTML=`<div class="drawerHead"><b>${title}</b><button aria-label="${t('Close','වසන්න')}" onclick="this.closest('dialog').close()">✕</button></div><nav aria-label="${title}">${topMenu(labels,true)}</nav>${languageGroup}`
 panel.onclick=e=>{if(e.target===panel&&e.clientX>panel.getBoundingClientRect().right)panel.close()}
 const icons=contacts().map(([href,color,label,detail,icon])=>`<a href="${href}" ${href.startsWith('https')?'target="_blank" rel="noopener noreferrer"':''} aria-label="${label}" title="${label}" style="background:${color}"><svg width="22" height="22" viewBox="0 0 24 24" fill="white" aria-hidden="true">${icon}</svg></a>`).join('')
 $('footer').innerHTML=`<div><b>© ${new Date().getFullYear()} Dinuka Perera Mathematics</b><small lang="si">ගණිතයේ නියත A</small></div><div class="footLinks">${btn(t('About us','අප ගැන'),'go(18)')}${btn(t('Contact','අප අමතන්න'),"go(18);document.getElementById('contact').scrollIntoView()")}${icons}</div>`
}
function toggleQuestions(button){
 const dots=button.closest('.questionRail').querySelector('.questionDots')
 const expanded=dots.classList.toggle('expanded')
 button.setAttribute('aria-expanded',String(expanded))
 button.textContent=expanded?t('Show fewer','අඩුවෙන් පෙන්වන්න'):t('Show all','සියල්ල පෙන්වන්න')
}
function topVisibility(){
 const y=window.scrollY
 $('header').classList.toggle('raised',y>8)
 const up=$('#jumpTop')
 if(up)up.hidden=y<Math.max(600,window.innerHeight)||y+window.innerHeight>=document.documentElement.scrollHeight-110||!!$('main').querySelector?.('.playing')
}
window.addEventListener('scroll',topVisibility,{passive:true})
document.addEventListener('focusin',event=>{
 const input=event.target
 if(!input.matches('input,select,textarea')||!window.visualViewport)return
 setTimeout(()=>{
 if(input!==document.activeElement)return
 const rect=input.getBoundingClientRect(),v=window.visualViewport
 if(rect.bottom>v.offsetTop+v.height-12||rect.top<v.offsetTop+76)input.scrollIntoView({block:'center'})
 },340)
})
window.addEventListener('resize',()=>{if(window.innerWidth>1060&&$('#sideMenu').open)$('#sideMenu').close()})
const contacts=()=>[
 ['https://wa.me/94750305790','#08794b','WhatsApp','075 030 5790','<path fill="none" stroke="white" stroke-width="1.8" d="M4 17A9.5 9.5 0 1 1 7.3 20.3L2 22Z"/><path d="M8 6.8q-2 1-1 4 2 5 7 6 3 .7 3.4-2.6l-3.1-1.5-1.4 1.4Q10.5 13 9.6 11l1-1.4-1.2-2.8Z"/>'],
 ['https://www.facebook.com/share/1GA6qZYrjt/','#125ccd','Facebook',t('Visit our page','අපේ පිටුව බලන්න'),'<path d="M14 22V13h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8H18V2.3Q16.6 2 15 2c-3 0-5 1.9-5 5.1v2.4H7V13h3v9Z"/>'],
 ['tel:+94776122451','#174453',t('Call us','අප අමතන්න'),'077 612 2451','<path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2q.5-.5 1.2-.2 1.9.7 4.4.7v5.1Q4 22 3 3h5q0 2.5.8 4.5.2.6-.2 1.2Z"/>']
 ]
document.addEventListener('click',e=>{
 document.querySelectorAll('nav details[open]').forEach(d=>{if(!d.contains(e.target))d.open=false})
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
 const list=document.querySelectorAll('nav details[open]')
 const d=list[list.length-1]
 if(d){d.open=false;d.querySelector('summary').focus()}
 }
})
function aboutPage(){
 const times=t('Class timetable','පන්ති කාලසටහන')
 const profile=`<div class="profile"><strong>${t('ABOUT US','අප ගැන')}</strong>
 <h1 class="dpBrand">Dinuka Perera <span>Mathematics</span></h1>
 <b class="dpMotto" lang="si">ගණිතයේ නියත <em>A</em></b>
 <p>${t('Explore Grade 6 mathematics through games in English and Sinhala. Try each activity at your own pace and review your answers.','සිංහලෙන් හෝ ඉංග්‍රීසියෙන් ක්‍රීඩා කරමින් 6 ශ්‍රේණියේ ගණිතය ඉගෙන ගනිමු. ඔබේ වේගයට ක්‍රියාකාරකම් කරලා පිළිතුරු පරීක්ෂා කර බලන්න.')}</p>
 <div class="teacherBio">
 <div class="portraitStack"><div class="teacherPhoto"><img src="assets/dinuka-perera.webp" alt="${t('Dinuka Perera','දිනුක පෙරේරා')}"></div><div id="portraitControls"></div></div>
 <div class="teacherText"><h2>${t('About Teacher','ගුරුවරයා ගැන')}</h2>
 <div class="teacherName">${t('Dinuka Perera','දිනුක පෙරේරා')}</div>
 <p>${t('Dinuka Perera studied at Maliyadeva College, Kurunegala. He earned district rankings from the Grade 5 Scholarship Examination through to the Advanced Level, with nine A grades at Ordinary Level and three A grades at Advanced Level. He is now an engineering undergraduate at the University of Moratuwa.','ශිෂ්‍යත්ව විභාගයේ සිටම සාමාන්‍ය පෙළ A9 සහ උසස් පෙළ A3 සමඟ දිස්ත්‍රික් ශ්‍රේණි සහිතව කුරුණෑගල මලියදේව විද්‍යාලයෙන් උගත් මොරටුව විශ්වවිද්‍යාලයේ ඉංජිනේරු පීඨයේ විද්‍යාර්ථයෙකි.')}</p>
 </div></div>
 <h2 id="contact">${t('Contact us','අප අමතන්න')}</h2>
 <div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:18px">
 ${contacts().map(([url,color,label,detail,icon])=>`<a href="${url}" ${url.startsWith('https')?'target="_blank" rel="noopener noreferrer"':''} style="display:flex;align-items:center;gap:12px;padding:16px;border-radius:16px;background:${color};color:white;text-decoration:none;flex:1 1 200px"><svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="white">${icon}</svg><span><b>${label}</b><br>${detail}</span></a>`).join('')}
 </div></div>`
 const timetable=`<div id="times"><h2>2027 · ${times}</h2>
 <a href="assets/timetable-2027.webp" target="_blank" rel="noopener" style="display:block;max-width:900px;margin:18px auto;text-align:center">
 <img src="assets/timetable-2027.webp" width="1200" height="1200" style="display:block;width:100%;height:auto;border-radius:16px;margin-bottom:12px" alt="${t('Dinuka Perera Mathematics 2027 timetable for Grades 6–11 at ECSL Mawathagama','දිනුක පෙරේරා ගණිතය 2027 පන්ති කාලසටහන • 6–11 ශ්‍රේණි • ECSL මාවතගම')}">
 ${t('Open full-size timetable','කාලසටහන විශාල කර බලන්න')} ↗</a></div>`
 return page===18?profile:timetable
}
const themeButton = document.getElementById('theme')
const root = document.documentElement
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
let manualTheme = !!root.dataset.theme

function refreshTheme() {
  if (!manualTheme) root.dataset.theme = systemTheme.matches ? 'dark' : 'light'
  const dark = root.dataset.theme === 'dark'
  themeButton.setAttribute('aria-pressed', String(dark))
  themeButton.setAttribute('aria-label', t('Dark mode', 'අඳුරු තේමාව'))
  themeButton.title = dark ? t('Switch to light mode', 'දීප්තිමත් තේමාවට මාරු වන්න')
                           : t('Switch to dark mode', 'අඳුරු තේමාවට මාරු වන්න')
}

themeButton.onclick = () => {
  manualTheme = true
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem('dp.maths.theme', root.dataset.theme) } catch {}
  refreshTheme()
}
systemTheme.addEventListener?.('change', refreshTheme)

function termArt(i){
 const art=[
 `<circle cx="260" cy="42" r="25" fill="#ffd369"/><path fill="#74bca6" d="M0 113L92 46l62 54 49-42 97 55Z"/><path fill="#25897d" d="M103 118L204 14l93 104Z"/><path fill="ivory" d="M168 51l36-37 36 37-24-8-11 15-14-15Z"/><path fill="#96ce79" d="M0 87Q90 58 300 115V130H0Z"/><path fill="#156556" d="M0 106Q150 132 300 78V130H0Z"/><path d="M102 130Q239 103 202 78" stroke="#ffe694" fill="none" stroke-width="10"/><path fill="#105550" d="M245 110l15-52 15 52m-50 0 10-34 10 34"/>`,
 `<circle cx="156" cy="65" r="24" fill="#fff3c9"/><path fill="#9e91dc" d="M0 115L105 70l67 36 81-41 47 33v32H0Z"/><path fill="#6a67b8" d="M0 100q90-24 180 4t120-14v40H0Z"/><g class="balloon"><path d="M217 72l7 23h14l7-23" fill="none" stroke="#52395e" stroke-width="2"/><path fill="#f15b66" d="M220 80C142-2 320-2 242 80Z"/><path fill="#ffdc87" d="M228 80C192-2 270-2 234 80Z"/><rect x="222" y="91" width="18" height="12" rx="3" fill="#914634"/></g>`,
 `<circle cx="166" cy="54" r="29" fill="#fff6cb"/><path fill="#ef8b71" d="M0 100L115 65l80 46 105-40v59H0Z"/><path fill="#458aa0" d="M0 87q70 10 140 2t160 2v39H0Z"/><path fill="#294e67" d="M129 130l77-38 94-8v46Z"/><path fill="white" d="M219 95l8-58h22l8 58Z"/><path fill="#e24b45" d="M225 53h26l2 13h-30ZM218 36l20-17 20 17Z"/><path stroke="#313250" stroke-width="4" d="M225 39h26m-13 42v13"/><path stroke="white" stroke-width="3" d="M40 101h35m58 9h21m-71 9h29"/>`
 ]
 return `<svg class="termArt" preserveAspectRatio="xMidYMid slice" aria-hidden="true" viewBox="0 0 300 130"><path fill="${['#b9eee6','#dcd7ff','#ffceb2'][i]}" d="M0 0h300v130H0z"/><path fill="white" opacity=".8" d="M62 45a13 13 0 0 1 13-15 18 18 0 0 1 35 3 12 12 0 0 1 13 12Z"/>${art[i]}</svg>`
}
function connector(i){
 const traveller=window.matchMedia('(prefers-reduced-motion: reduce)').matches?'':`<g class="traveller" opacity="0"><animateMotion dur="7s" begin="${i?3.5:0}s" repeatCount="indefinite" path="ROAD" keyPoints="0;1;1" keyTimes="0;0.5;1" calcMode="linear"/><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.08;0.42;0.5;1" dur="7s" begin="${i?3.5:0}s" repeatCount="indefinite"/><g class="foxHead"><path fill="#fb8737" stroke="#943f25" stroke-width="1.5" d="M-15 -16L-5 -10Q0 -12 5 -10L15 -16V4Q0 22 -15 4Z"/><path fill="#fff4db" d="M-14 1Q-8 -3 0 5Q8 -3 14 1V4Q0 20 -14 4Z"/><g fill="#342638"><circle cx="-6" cy="-3" r="2"/><circle cx="6" cy="-3" r="2"/><circle cy="5" r="2"/></g></g></g>`
 const road=(type,box,d)=>`<svg class="termRoad ${type}" viewBox="${box}" preserveAspectRatio="none" aria-hidden="true">
 ${[32,26,3].map((size,j)=>`<path d="${d}" stroke-width="${size}" vector-effect="non-scaling-stroke" class="lane${j}"/>`).join('')}${traveller.replace('ROAD',d)}</svg>`
 return `<div class="bend bend${i}" aria-hidden="true">${road('wide','0 0 140 120','M0 0 C115 0 25 120 140 120')}${road('narrow','0 0 200 92','M0 0 C0 65 200 27 200 92')}<span>★</span></div>`
}
function recentRound(){
 const runs=[...pv.pendingRounds(),...farm.pendingRounds()]
 const r=game.round
 if(r&&!r.done)runs.push({name:gameName()+' · '+t('Mission ','මෙහෙයුම ')+(r.m+1),at:r.updated||0,question:r.index+1,page:6})
 return runs.sort((a,b)=>b.at-a.at)[0]
}
function continueJourney(){
 const run=recentRound()
 if(!run){refreshJourney();return}
 run.open?.()
 go(run.page)
}
function journeyAction(){
 const run=recentRound()
 if(!run)return ''
 return `<button class="jumpBack" onclick="continueJourney()"><span class="playMark" aria-hidden="true">▶</span><span><b>${t('Continue playing','නැවත ක්‍රීඩා කරමු')}</b><small>${esc(run.name)} · ${run.practice?t('Practice · ','පුහුණුව · '):''}${t('Question ','ප්‍රශ්නය ')}${run.question}</small></span></button>`
}
function termStats(){
 const [done,count]=Object.values(availableGames()).reduce(([d,c],[a,b])=>[d+a,c+b],[0,0])
 const pct=Math.round(100*done/count)
 return `<span class="termStats"><span><b>★ ${done}/${count}</b> ${t('games','ක්‍රීඩා')} <b>${dpNumber(pct)}%</b></span><progress aria-label="${t('First term progress','පළමු වාරයේ ප්‍රගතිය')}" max="${count}" value="${done}"></progress></span>`
}
function refreshJourney(){
 if(page!==0)return
 const action=$('#journeyAction'),stats=$('#firstStats')
 if(action)action.innerHTML=journeyAction()
 if(stats)stats.innerHTML=termStats()
}
function challengeDay(date=new Date()){
 const [year,month,day]=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Colombo',year:'numeric',month:'2-digit',day:'2-digit'}).format(date).split('-')
 return Math.floor(Date.UTC(+year,+month-1,+day)/86400000)
}
// A date seed keeps the class on the same problem across devices and retries.
function dailyRandom(seed){
 let state=seed
 return limit=>{
  state=(state+0x6d2b79f5)|0
  let x=Math.imul(state^(state>>>15),state|1)
  x^=x+Math.imul(x^(x>>>7),x|61)
  return Math.floor(((x^(x>>>14))>>>0)/4294967296*limit)
 }
}
function refreshDaily(){
 const slot=document.getElementById('dailySlot')
 if(slot&&slot.firstElementChild?.dataset.day!==String(challengeDay()))slot.innerHTML=dailyCard()
}
function scheduleDaily(){
 // Next midnight in Sri Lanka (UTC+05:30).
 setTimeout(()=>{refreshDaily();scheduleDaily()},86400000-(Date.now()+19800000)%86400000+100)
}
scheduleDaily()
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDaily()})
function dailyProblem(day){
 const pick=dailyRandom(day)
 const a=12+pick(77),b=3+pick(16),c=1234+pick(6400),d=154+pick(900)
 const digit=2+pick(8),n=a*1000+digit*100+pick(100)
 const weekday=(day+3)%7
 if(weekday===0)return [t('I am '+b+' more than '+a+'. What number am I?',a+'ට වඩා '+b+'ක් වැඩි සංඛ්‍යාව කුමක් ද?'),a+b,a+' + '+b]
 if(weekday===1)return [t('Continue the pattern. ','රටාව ඉදිරියට ගෙන යන්න. ')+[a,a+b,a+2*b,'?'].join(', '),a+3*b,(a+2*b)+' + '+b]
 if(weekday===2)return [t('Nila wrote ','නිලා ලියා ඇත්තේ ')+a+' × '+b+' = '+(a*b+1)+t('. Enter the correct product.',' ලෙසයි. නිවැරදි ගුණිතය ලියන්න.'),a*b,a+' × '+b]
 if(weekday===4)return [t('Which digit is in the hundreds place of '+fmt(n)+'?',fmt(n)+' හි සියස්ථානයේ ඇති ඉලක්කම කුමක් ද?'),digit,'('+fmt(n)+' − '+(n-digit*100)+') ÷ 100']
 if(weekday===5)return [t('Make a square of dots with '+digit+' dots in each row and '+digit+' rows. How many dots?', 'එක් පේළියක තිත් '+digit+' බැගින් පේළි '+digit+'ක සමචතුරස්‍රයක් සාදන්න. මුළු තිත් ගණන කීය ද?'),digit*digit,digit+' × '+digit]
 switch(weekday===6?6:[0,1,2,3,5,7,8][pick(7)]){
 case 5:return [t(`A shop sells ${b} notebooks for Rs. ${fmt(a*b)} altogether. Each notebook costs the same. How many rupees does one notebook cost?`,`එකම මිලට ඇති අභ්‍යාස පොත් ${b}ක මුළු මිල රු. ${fmt(a*b)}කි. එක් පොතක මිල රුපියල් කීයද?`),a,`${fmt(a*b)} ÷ ${b}`]
 case 6:return [t(`A farmer packs ${b} crates with ${a} oranges in each. After selling ${a} oranges, how many are left?`,`ගොවියෙක් පෙට්ටි ${b}කට දොඩම් ගෙඩි ${a} බැගින් ඇසිරුවා. ඉන් දොඩම් ගෙඩි ${a}ක් විකිණූ පසු ඉතිරි වූ දොඩම් ගෙඩි ගණන කීයද?`),a*b-a,`(${a} × ${b}) − ${a}`]
 case 7:return [t(`A school orders ${a} packets of 100 sheets of paper each. How many sheets will it receive?`,`පාසලකට කඩදාසි පැකට් ${a}ක් ඇණවුම් කළා. එක් පැකට්ටුවක කඩදාසි කොළ 100ක් තිබෙනවා. පාසලට ලැබෙන මුළු කඩදාසි කොළ ගණන කීයද?`),a*100,`${a} × 100`]
 case 8:return [t(`A library has ${fmt(c)} books. How many more books does it need to reach 10 000?`,`පුස්තකාලයක පොත් ${fmt(c)}ක් තිබෙනවා. පොත් ගණන 10 000ක් වීමට තවත් පොත් කීයක් අවශ්‍යද?`),10000-c,`10 000 − ${fmt(c)}`]
 case 9:return [t(`A video has ${a} million views. Write the number of views in digits.`,`වීඩියෝවක් නැරඹූ වාර ගණන මිලියන ${a}කි. එම සංඛ්‍යාව ඉලක්කම්වලින් ලියන්න.`),a*1000000,`${a} × 1 000 000`]
 case 0:return [t(`The school library has ${fmt(c)} books. It receives ${fmt(d)} more. How many books does it have now?`,`පාසල් පුස්තකාලයේ පොත් ${fmt(c)}ක් තිබුණා. තවත් පොත් ${fmt(d)}ක් ලැබුණා. දැන් පොත් කීයක් තිබෙනවාද?`),c+d,`${fmt(c)} + ${fmt(d)}`]
 case 1:return [t(`A farmer picked ${fmt(c)} mangoes and sold ${fmt(d)} of them. How many are left?`,`ගොවියෙක් අඹ ගෙඩි ${fmt(c)}ක් කඩා ඉන් ${fmt(d)}ක් විකුණුවා. අඹ ගෙඩි කීයක් ඉතිරි වුණාද?`),c-d,`${fmt(c)} − ${fmt(d)}`]
 case 2:return [t(`Each box holds ${a} pencils. How many pencils are in ${b} full boxes?`,`එක් පෙට්ටියක පැන්සල් ${a}ක් තිබෙනවා. එවැනි පෙට්ටි ${b}ක පැන්සල් කීයක් තිබෙනවාද?`),a*b,`${a} × ${b}`]
 case 3:return [t(`A teacher shares ${fmt(a*b)} stickers equally among ${b} students. How many stickers does each student get?`,`ගුරුවරයෙක් ස්ටිකර් ${fmt(a*b)}ක් සිසුන් ${b} දෙනකු අතර සමසේ බෙදා දුන්නා. එක් සිසුවකුට ලැබුණු ස්ටිකර් ගණන කීයද?`),a,`${fmt(a*b)} ÷ ${b}`]
 default:return [t(`In the number ${fmt(n)}, what value does the digit in the hundreds place represent?`,`${fmt(n)} යන සංඛ්‍යාවේ සියස්ථානයේ ඇති ඉලක්කමෙන් නිරූපණය වන අගය කීයද?`),digit*100,`${digit} × 100`]
 }
}
const dailyKey=()=>'dp.daily.v3.'+school.me.id
let solvedToday=null
function dailyCard(){
 const day=challengeDay(),[question,answer,work]=dailyProblem(day)
 let solved=solvedToday===day
 try{solved=solved||localStorage.getItem(dailyKey())===String(day)}catch{}
 return `<div data-day="${day}" class="dailyQuest ${solved?'solved':''}"><div class="dailySeal" aria-hidden="true">${solved?'★':'?'}</div>
 <div><b>${t('Daily challenge','අද දවසේ අභියෝගය')}</b><p>${question}</p>
 ${solved?`<div role="status" class="dailyWin">${t('Well done!','හරිම අගෙයි!')} ${work} = ${fmt(answer)} ✓</div>`:
 `<form onsubmit="checkDaily(event,${day})"><input name="answer" inputmode="numeric" required maxlength="10" pattern="[0-9 ]+" autocomplete="off" aria-label="${t('Your answer','ඔබේ පිළිතුර')}" placeholder="${t('Your answer','ඔබේ පිළිතුර')}"><button>${t('Check','පරීක්ෂා කරන්න')}</button></form><small role="status" id="dailyFeedback">${t('Just for fun · Try as often as you like.','විනෝදයට පමණයි · කැමති වාර ගණනක් උත්සාහ කරන්න.')}</small>`}</div></div>`
}
function checkDaily(event,day){
 event.preventDefault()
 if(day!==challengeDay()){$('#dailySlot').innerHTML=dailyCard();return}
 const input=event.target.elements.answer,answer=input.value.replaceAll(' ','')
 if(!answer||Number(answer)!==dailyProblem(day)[1]){
 $('#dailyFeedback').textContent=t('Try again. Read the question once more.','ප්‍රශ්නය නැවත කියවා තවත් වරක් උත්සාහ කරන්න.')
 input.select();return
 }
 window.dispatchEvent(new Event('trail-win'))
 island.world.dailyWin()
 solvedToday=day
 try{localStorage.setItem(dailyKey(),String(day))}catch{}
 $('#dailySlot').innerHTML=dailyCard()
}
function home(grade){
 const first=school.me?.name?.trim().split(/\s+/)[0]||''
 const hello=first?t('Hi, '+first+'!','ආයුබෝවන්, '+first+'!'):t('Welcome!','ආයුබෝවන්!')
 const tree=syllabus()
 const stages=tree[1][1].map((id,i)=>`<div class="stop rise" style="animation-delay:${i*.13}s"><button class="trailCard" onclick="go(${id})">
 ${termArt(i)}<span class="badge" aria-hidden="true">0${i+1}</span>
 <span class="termName"><span>${tree[id][0]}<small>${i?t('Coming soon','ළඟදීම'):t('3 modules','මොඩියුල 3ක්')}</small>${i?'':'<span id="firstStats">'+termStats()+'</span>'}</span><span class="openTerm" aria-hidden="true">→</span></span></button></div>${i<2?connector(i):''}`).join('')
 return `<div class="adventureHome"><div class="summit"><div class="rise intro">
 <strong>${grade}</strong><div class="hello">${esc(hello)} 👋</div><h1>${t('Maths','ගණිත')} <span id="trailTitle" data-text="${t('Adventure','චාරිකාව')}">${t('Adventure','චාරිකාව')}</span></h1>
 <p>${t('Welcome, young explorers, to your Grade 6 maths adventure!','6 ශ්‍රේණියේ රසවත් ගණිත චාරිකාවට පුංචි ඔයාලාව සාදරයෙන් පිළිගන්නවා!')}</p><div id="journeyAction">${journeyAction()}</div></div>
 <svg viewBox="0 0 600 420" aria-hidden="true">        <g class="rays" stroke="var(--orb)" stroke-width="7" stroke-linecap="round"><path d="M450 20v22M450 178v22M360 110h22M518 110h22M386 46l16 16M498 158l16 16M514 46l-16 16M402 158l-16 16"></path></g>
        <circle cx="450" cy="110" r="55" fill="var(--orb)"></circle>
          <g class="nightSky" fill="#ffffff"><circle class="star" cx="80" cy="50" r="3"></circle><circle class="star" cx="190" cy="90" r="2"></circle><circle class="star" cx="330" cy="40" r="3"></circle><circle class="star" cx="560" cy="60" r="2"></circle><circle cx="474" cy="94" r="46" fill="var(--sky)"></circle></g>
        <g class="cloud" fill="#ffffff" opacity=".9"><path d="M40 130h110a24 24 0 0 0-30-28a34 34 0 0 0-60 8a20 20 0 0 0-20 20z"></path></g>
        <g class="cloud" fill="#ffffff" opacity=".8" style="animation-duration: 9s"><path d="M430 190h90a18 18 0 0 0-24-22a28 28 0 0 0-48 6a16 16 0 0 0-18 16z"></path></g>
        <g class="bird" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"><path d="M210 90q10-12 18 0q10-12 18 0M250 122q8-9 14 0q8-9 14 0"></path></g>
        <path d="M0 360L130 190L240 320L420 170L600 340V420H0z" fill="var(--far)"></path>
        <path d="M110 370L300 110L500 370z" fill="var(--mid)"></path>
        <path d="M300 110l52 68l-24-8l-20 22l-22-24l-32 14z" fill="#fffdf4"></path>
        <path d="M300 112V48" stroke="var(--ink)" stroke-width="5"></path>
        <path class="flag" d="M302 48l58 14l-58 18z" fill="#ff6542"></path>
        <path d="M0 370Q150 280 320 350T600 320V420H0z" fill="var(--hill)"></path>
        <path d="M0 400Q180 340 340 390T600 370V420H0z" fill="var(--front)"></path>
        <path d="M180 420C300 390 420 380 340 340C290 315 300 300 310 285" fill="none" stroke="#ffe08f" stroke-width="22" stroke-linecap="round"></path>
        <path class="dash" d="M180 420C300 390 420 380 340 340C290 315 300 300 310 285" fill="none" stroke="#c77b12" stroke-width="4"></path>
        <g fill="#14584a"><path class="tree" d="M70 390l30-90l30 90z"></path><path class="tree" style="animation-delay: -1s" d="M505 385l34-110l34 110z"></path><path class="tree" style="animation-delay: -2s" d="M555 400l26-80l26 80z"></path></g>
        <g font-family="Nunito, sans-serif" font-weight="900" font-size="32" text-anchor="middle" fill="#ffffff">
          <g class="float"><rect x="150" y="220" width="56" height="56" rx="14" fill="#ff7a4d"></rect><text x="178" y="260">3</text></g>
          <g class="float" style="animation-delay: -1.2s"><rect x="420" y="196" width="56" height="56" rx="14" fill="#2b3f66"></rect><text x="448" y="236">7</text></g>
          <g class="float" style="animation-delay: -2.1s"><circle cx="100" cy="200" r="26" fill="#8a5cd6"></circle><text x="100" y="211">+</text></g>
          <g class="float" style="animation-delay: -.6s"><circle cx="540" cy="232" r="24" fill="#d9467a"></circle><text x="540" y="243">÷</text></g>
        </g><g transform="translate(428 341) scale(.82)">
<ellipse cy="78" rx="78" ry="10" fill="#103f38" opacity=".28"/>
<path fill="#ff8933" d="M22 61Q65 65 77 9Q105 83 22 74Z"/><path fill="#fff5dc" d="M63 40Q75 26 77 9Q87 32 81 47L73 40 70 48Z"/>
<rect x="-42" y="1" width="79" height="61" fill="#214568" rx="16"/>
<path stroke="#423039" stroke-width="19" stroke-linecap="round" d="M-15 52v17m30-17v17"/>
<path fill="#ff8a39" d="M-24 0Q-60 82 0 61Q60 82 24 0Z"/>
<ellipse cy="41" rx="19" ry="21" fill="#fff4db"/>
<g class="paw"><path stroke="#fa832c" fill="none" stroke-width="17" stroke-linecap="round" d="M-25 31Q-57 38-65 9"/><circle cx="-65" cy="9" r="12" fill="#533644"/></g>
<path d="M-36 8Q0 29 36 8L30 25 18 26 25 46 5 35-30 25Z" fill="#ffbf25"/>
<path fill="#fc832a" d="M-55-7L-53-78Q-31-75-21-56Q0-62 21-56Q34-76 53-78L55-7Q0 45-55-7Z"/>
<path fill="#ad4832" d="M-47-67L-45-37-29-51ZM47-67L45-37 29-51Z"/>
<path fill="#fff4db" d="M-55-7Q-34-28 0-6Q34-28 55-7Q0 45-55-7Z"/>
<g fill="#29243a"><ellipse cx="-23" cy="-23" rx="5" ry="8"/><ellipse cx="23" cy="-23" rx="5" ry="8"/><path d="M-9-8Q0-13 9-8Q0 8-9-8Z"/></g>
<path stroke="#3f2832" stroke-width="3" fill="none" d="M-10 1Q0 12 10 1"/>
</g></svg></div>
 <h2>${t('Your learning trail','ඔබේ ඉගෙනුම් මාවත')}</h2><div class="trailStops" id="termTrail">${stages}</div><button class="foldTerms" aria-expanded="false" aria-controls="termTrail" onclick="this.setAttribute('aria-expanded',document.getElementById('termTrail').classList.toggle('expanded'))">${t('Terms 2 and 3','දෙවන හා තෙවන වාර')} <b aria-hidden="true">⌄</b></button><div id="dailySlot">${dailyCard()}</div>${island.map()}</div>`
}
let lastView=-1
function animateView(){
 const changed=lastView!==page
 if(changed&&lastView!=null&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
 document.getElementById('dpRoute')?.animate?.([{transform:'scaleX(0)',opacity:1},{transform:'scaleX(1)',opacity:1,offset:.75},{transform:'scaleX(1)',opacity:0}],{duration:390,easing:'ease-out'})
 lastView=page
 if(!changed||page===0||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const main=$('main')
 main.animate?.([{opacity:.45,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:290,easing:'ease-out'})
 const items=main.querySelectorAll?.(':scope > article, .selectGrid > button, .farmWorld .zone, .leList article, :scope > .panel > h2')
 Array.from(items||[]).slice(0,12).forEach((item,i)=>item.animate?.(
  [{opacity:0,transform:'translateY(12px) scale(.985)'},{opacity:1,transform:'none'}],
  {duration:320,delay:Math.min(i,6)*48,easing:'cubic-bezier(.2,.7,.3,1)',fill:'backwards'}))
}
function playToolbar(){
 return `<div class="playToolbar"><button type="button" onclick="toggleSound()" aria-pressed="${soundOn}">${soundOn?t('🔊 Sound on','🔊 හඬ සක්‍රියයි'):t('🔇 Sound off','🔇 හඬ අක්‍රියයි')}</button><button class="focusToggle" type="button" onclick="togglePlayFocus()" aria-pressed="false">${t('⛶ Focus mode','⛶ අවධානය යොමු කරමු')}</button></div>`
}
function questionRail(index,flags,handler){
 const first=Math.max(0,Math.min(index-2,flags.length-5))
 const count=flags.filter(Boolean).length
 const answered=t('Answered','පිළිතුරු දුන් ගණන')
 return `<div class="questionRail">
 <div class="railLabels"><b>${t('Question','ප්‍රශ්නය')} ${index+1} / ${flags.length}</b><span>${answered} · <b class="answeredNow">${count}</b></span></div>
 <progress aria-label="${answered}" max="${flags.length}" value="${count}"></progress>
 <div class="questionDots" id="roundNumbers">${flags.map((yes,j)=>`<button type="button" onclick="${handler}(${j})" data-near="${j>=first&&j<first+5}" aria-label="${t('Question','ප්‍රශ්නය')} ${j+1}${yes?' ✓':''}" ${index===j?'aria-current="step"':''} class="${yes?'answered':''}">${j+1}</button>`).join('')}</div>${flags.length>5?`<button class="allNumbers" type="button" aria-controls="roundNumbers" aria-expanded="false" onclick="toggleQuestions(this)">${t('Show all','සියල්ල පෙන්වන්න')}</button>`:''}</div>`
}
function updateRail(index,flags){
 const rail=$('main').querySelector?.('.questionRail')
 if(!rail)return
 const count=flags.filter(Boolean).length
 rail.querySelector('progress').value=count
 rail.querySelector('.answeredNow').textContent=count
 const dot=rail.querySelectorAll('button')[index]
 dot.classList.toggle('answered',flags[index])
 dot.setAttribute('aria-label',t('Question','ප්‍රශ්නය')+' '+(index+1)+(flags[index]?' ✓':''))
}
let playFocused=false,ownsFullscreen=false,previousPrompt=''
function focusLabel(){
 const btn=$('main').querySelector?.('.focusToggle')
 if(btn){
 btn.textContent=playFocused?t('↙ Exit focus','↙ සාමාන්‍ය තිරයට'):t('⛶ Focus mode','⛶ අවධානය යොමු කරමු')
 btn.setAttribute('aria-pressed',String(playFocused))
 }
}
function leavePlayFocus(){
 playFocused=false
 root.classList?.remove('playFocused')
 if(ownsFullscreen&&document.fullscreenElement===root)document.exitFullscreen().catch(()=>{})
 ownsFullscreen=false
 focusLabel()
}
function togglePlayFocus(){
 if(playFocused){leavePlayFocus();return}
 playFocused=true
 root.classList.add('playFocused')
 focusLabel()
 window.scrollTo(0,0)
 if(document.fullscreenEnabled&&!document.fullscreenElement){
 ownsFullscreen=true
 root.requestFullscreen().then(()=>{if(!playFocused&&document.fullscreenElement===root)document.exitFullscreen().catch(()=>{})}).catch(()=>{ownsFullscreen=false})
 }
}
document.addEventListener('fullscreenchange',()=>{if(ownsFullscreen&&!document.fullscreenElement)leavePlayFocus()})
document.addEventListener('keydown',e=>{if(playFocused&&e.key==='Escape')leavePlayFocus()})
function syncPlay(){
 const panel=$('main').querySelector?.('.playing,.ft')
 if(!panel){
 if(previousPrompt)$('main').querySelector?.('.roundSummary')?.scrollIntoView({block:'start'})
 if(playFocused)leavePlayFocus()
 previousPrompt=''
 return
 }
 focusLabel()
 if(panel.classList.contains('ft'))return
 panel.querySelectorAll('.choices button').forEach(button=>button.setAttribute('aria-pressed',String(button.classList.contains('chosen'))))
 const prompt=panel.querySelector('.playPrompt')
 const key=page+'-'+panel.querySelector('.questionDots [aria-current]')?.textContent+'-'+prompt?.textContent
 if(key!==previousPrompt){
 const top=panel.getBoundingClientRect().top
 if(top<0||top>window.innerHeight*.55)panel.scrollIntoView({block:'start'})
 if(prompt&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)prompt.animate?.([{opacity:.6,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:185})
 previousPrompt=key
 }
}
function celebrateRound(){
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!document.createElement)return
 const box=document.createElement('div')
 box.className='roundBurst'
 box.setAttribute('aria-hidden','true')
 box.innerHTML=Array.from({length:18},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${i%5*.07}s;color:${['#ecaa27','#22b8a1','#ab85f7','#ff8262'][i%4]}">${i%2?'★':'✦'}</i>`).join('')
 document.body.appendChild(box)
 setTimeout(()=>box.remove(),1700)
}
function render() {
  refreshTheme()
  root.lang = si ? 'si' : 'en'
  const labels = [t('Home','මුල් පිටුව'), t('Games','ක්‍රීඩා'), t('My progress','මගේ ප්‍රගතිය')]
  const teacherRoute=school.me?.teacher && /^#(teacher-dashboard|student-results\/[a-f0-9-]{36})$/.test(location.hash)
  if(teacherRoute)page=31
  shell(labels)
  if(teacherRoute){
    if(playFocused)leavePlayFocus()
    lastView=31
    school.bar()
    window.dispatchEvent(new Event('trail-view'))
    return school.teacherPage(location.hash.split('/')[1])
  }
  const grade = t('GRADE 6 · MATHEMATICS','6 ශ්‍රේණිය · ගණිතය')
  let html = page===32?island.map():page===0 ? home(grade) : trail(labels)
  $('main').innerHTML = html + (page===0||page===32?'':page===18||page===19?aboutPage():page<2||page===3||page===4||page>=20?coursePage():catalog())
  school.bar()
  syncPlay()
  if(typeof window.scrollY==='number')topVisibility()
  animateView()
  window.dispatchEvent(new Event('trail-view'))
}
// Term 1 practice. Guide outcomes 9–10, 36, 30–31, 7–8, 5–6, 11–12.
// No student identifiers, persistent storage or changes to the assessed catalogue.
const fieldTrips=(()=>{
 const trips=[
 ['🚂','Number Line Express','සංඛ්‍යා රේඛා දුම්රිය','🏔️🌲🏡🌲','Find each stop and guide the train home.','නිවැරදි නැවතුම් සොයා දුම්රිය ගමනාන්තයට ගෙන යමු.'],
 ['🏗️','Little Architect','පුංචි ගෘහ නිර්මාණ ශිල්පියා','🏠🏡🏫🏘️','Read the angles and build a town.','කෝණ හඳුනාගෙන නගරයක් ගොඩනඟමු.'],
 ['🚌','Time Travellers','කාල සංචාරකයෝ','🌴🏞️🛕🏖️','Plan a day trip from Kurunegala to Kandy.','කුරුණෑගල සිට මහනුවරට දිනක චාරිකාවක් සැලසුම් කරමු.'],
 ['🛒','Smart Shopper','දක්ෂ පාරිභෝගිකයා','🍊🍇🥕🍍','Estimate the harvest and shop within your budget.','අස්වැන්න නිමානය කර අතේ ඇති මුදලට බඩු ගනිමු.'],
 ['⛵','Treasure Island','නිධන් දූපත','🌴🗿🗝️💎','Use factors and divisibility to open the chest.','සාධක හා භාජ්‍යතා රීති යොදා නිධන් පෙට්ටිය විවෘත කරමු.'],
 ['🚀','Space Explorers','අභ්‍යවකාශ ගවේෂකයෝ','🌍🌙🪐🌟','Decode the star patterns to bring the crew home.','තරු රටා හඳුනාගෙන ගගනගාමීන් ආපසු ගෙන්වා ගනිමු.']]
 const range=n=>Array.from({length:n},(_,i)=>i)
 
 const states={},paused={}
 function rescue(id,index){
 if(!states[id]?.rescue)paused[id]=states[id]
 states[id]={...fresh(),index,rescue:true}
 go(id)
 }
 function deckFor(id,s){
 const deck=missions(id,s.seed)
 if(s.bonus){
 const n=2+Math.abs(s.seed%8),z=n*10
 const extra=[
 [t('Signal puzzle. Which integer is between these stops?','මේ නැවතුම් අතර ඇති නිඛිලය කුමක් ද?'),[-n-1,'?',-n+1],-n],
 [t('How many quarter turns make a straight angle?','සරල කෝණයක් සෑදීමට වට කාල බැගින් කීයක් හැරිය යුතු ද?'),['↶','↶'],2],
 [t('The bus leaves at 09:45. How many minutes until 10:15?','බස් රථය 09:45ට පිටත් වේ. 10:15 වන තෙක් මිනිත්තු කීය ද?'),['09:45','→','10:15'],30],
 [t('Round each price to tens and add.','එක් එක් මිල ආසන්න 10ට වටයා එකතු කරන්න.'),[z+4,'+',z+4],2*z],
 [t('How many full bags of 6 coins can you fill?','කාසි 6 බැගින් පිරවිය හැකි මලු ගණන කීය ද?'),['🪙',6*n],n],
 [t('Find the next square number.','ඊළඟ සමචතුරස්‍ර සංඛ්‍යාව සොයන්න.'),[(n-1)**2,n*n,'?'],(n+1)**2]
 ][id-25]
 const [q,v,x]=extra
 deck.push({q,list:[x-1,x,x+1,x+2].sort((a,b)=>((a+100+s.seed)%4)-((b+100+s.seed)%4)),answer:[x],visual:'<div class="ftSeq">'+v.join(' ')+'</div>',why:[(-n-1)+' + 1 = '+x,'¼ + ¼ = ½','15 + 15 = 30',z+' + '+z+' = '+x,6*n+' ÷ 6 = '+x,(n+1)+' × '+(n+1)+' = '+x][id-25]})
 }
 return s.rescue?[deck[s.index]]:deck
 }
 function missions(id,seed){
 let k=seed
 const rand=n=>{k=(Math.imul(k,1664525)+1013904223)>>>0;return Math.floor(k/4294967296*n)}
 const pick=a=>a[rand(a.length)]
 const cards=[]
 const add=(q,options,answer,why,visual='',mode='',hint='')=>{
 const list=[...new Set(options)]
 if(!['rail','dial'].includes(mode))for(let i=list.length-1;i>0;i--){const j=rand(i+1);[list[i],list[j]]=[list[j],list[i]]}
 cards.push({q,list,answer:[answer].flat(),why,visual,mode,hint})}
 const seq=a=>'<div class="ftSeq">'+a.join('　')+'</div>'
 const svg=body=>'<svg class="ftArt" viewBox="0 0 240 164" aria-hidden="true">'+body+'</svg>'
 const line=(x,y,u,v,color='#124967',w=4)=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round"/>'
 const label=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="14" font-weight="bold" fill="#10354a">'+s+'</text>'
 if(id===25){
 const d=pick([5,10,20,50]),start=d*(1+rand(5)),track=range(7).map(i=>start+i*d),j=2+rand(3)
 add(t('Which number belongs at the missing stop?','හිස් නැවතුමේ තිබිය යුතු සංඛ්‍යාව කුමක් ද?'),[track[j],track[j]+1,track[j]-1,track[j]+2*d],track[j],track[j-1]+' + '+d+' = '+track[j],seq(track.map((x,i)=>i===j?'?':x)))
 const a=1+rand(3),b=1+rand(3),ints=[-3,-2,-1,0,1,2,3]
 add(t('Sea level is 0. Tap the stop '+a+' m below sea level.','මුහුදු මට්ටම 0 යි. ඊට මීටර් '+a+'ක් පහළ නැවතුම තෝරන්න.'),ints,-a,t('Below sea level is negative.','මුහුදු මට්ටමට පහළ පිහිටීම් ඍණ සංඛ්‍යාවලින් දක්වමු.'),'','rail')
 add(t('Stop at the integer exactly between '+(-b-1)+' and '+(-b+1)+'.',(-b-1)+' හා '+(-b+1)+' අතර ඇති නිඛිලය තෝරන්න.'),ints,-b,[-b-1,-b,-b+1].join(' → '),'','rail')
 const x=-2-rand(6),y=x+1
 add(t('Choose the correct sign.','සුදුසු සංකේතය තෝරන්න.'),['<','=','>'],'<',t('The number farther right is greater.','සංඛ්‍යා රේඛාවේ දකුණු පසින් ඇති සංඛ්‍යාව විශාලයි.'),seq([x,'?',y]))
 const nums=[x,-1,0,a,b+4],asc=rand(2)
 add(asc?t('Tap the carriages in ascending order.','ආරෝහණ පටිපාටියට මැදිරි තෝරන්න.'):t('Tap the carriages in descending order.','අවරෝහණ පටිපාටියට මැදිරි තෝරන්න.'),nums,asc?nums:[...nums].reverse(),t('Numbers increase from left to right.','වමේ සිට දකුණට සංඛ්‍යාවල අගය වැඩි වේ.'),'','order')
 }
 if(id===26){
 const types=[t('Acute','සුළු කෝණය'),t('Right','ඍජුකෝණය'),t('Obtuse','මහා කෝණය'),t('Straight','සරල කෝණය'),t('Reflex','පරාවර්ත කෝණය')]
 const names=pick(['ABC','PQR','XYZ']),[A,B,C]=names
 function angle(deg){
 const r=deg*Math.PI/180,c=Math.cos(r),s=Math.sin(r)
 return svg('<path d="M120 82h39 A39 39 0 '+(deg>180?1:0)+' 0 '+(120+39*c)+' '+(82-39*s)+' Z" fill="#ffd36b" stroke="#c3720b" stroke-width="2"/>'+line(120,82,181,82)+line(120,82,120+61*c,82-61*s)+label(198,87,A)+label(107,100,B)+label(120+73*c,87-73*s,C))}
 add(t('Which shows an angle changing?','කෝණයේ විශාලත්වය වෙනස් වන අවස්ථාව කුමක් ද?'),[t('A door opening','දොරක් විවෘත කිරීම'),t('A corner of a table','මේසයක මුල්ලක්')],t('A door opening','දොරක් විවෘත කිරීම'),t('The door turns about its hinges.','දොර සරනේරු වටා හැරෙන විට කෝණය වෙනස් වේ.'),'🚪')
 const art=angle(pick([45,60,120]))
 add(t('Name the marked angle.','පාට කර ඇති කෝණය නම් කරන්න.'),['∠'+names,'∠'+B+A+C,'∠'+A+C+B],'∠'+names,t('The vertex is the middle letter.','ශීර්ෂය දැක්වෙන අකුර මැදින් ලියමු.'),art)
 add(t('Which pair forms the arms of ∠','∠')+names+t('?',' කෝණයේ බාහු යුගලය කුමක් ද?'),[B+A+' · '+B+C,A+B+' · '+A+C,C+A+' · '+C+B],B+A+' · '+B+C,t('Both arms start at ','බාහු දෙකම ආරම්භ වන ශීර්ෂය ')+B,art)
 const turn=pick([0,2,3,4])
 add(t('Turn the crane arm to make this angle: ','දොඹකරයේ බාහුව හරවා මේ කෝණය සාදන්න. ')+types[turn],types,types[turn],t('Compare the shaded turn with a quarter turn and a half turn.','පාට කළ කොටස වට කාලක් හා වට භාගයක් සමඟ සසඳන්න.'),j=>angle([45,90,135,180,270][j]),'dial')
 const offset=rand(5)
 for(let i=0;i<5;i++){
 const n=(offset+i*3)%5
 add(t('Which angle is shaded on the plan?','සැලැස්මේ පාට කර ඇත්තේ කුමන වර්ගයේ කෝණයක් ද?'),types,types[n],[t('Smaller than a right angle.','ඍජුකෝණයකට වඩා කුඩායි.'),t('A quarter turn.','වටයකින් හතරෙන් එකයි.'),t('Between a right and a straight angle.','ඍජුකෝණයකට වඩා විශාලයි. සරල කෝණයකට වඩා කුඩායි.'),t('A half turn.','වටයකින් අඩක්.'),t('More than half a turn but less than a full turn.','වට භාගයකට වඩා වැඩියි. සම්පූර්ණ වටයකට වඩා අඩුයි.')][n],angle([pick([40,65]),90,pick([110,145]),180,pick([225,300])][n]))}
 }
 if(id===27){
 const pad=n=>String(n).padStart(2,'0'),time=m=>pad(Math.floor(m/60))+':'+pad(m%60)
 const h=6+rand(4),m=pick([15,25,35,45]),dep=h*60+m,duration=pick([85,95,105]),end=dep+duration
 const hand=(v,l,color,w)=>line(120,82,120+l*Math.sin(v*Math.PI*2),82-l*Math.cos(v*Math.PI*2),color,w)
 const clock=minutes=>svg('<circle cx="120" cy="82" r="77" fill="white" stroke="#11786a" stroke-width="6"/>'+range(60).map(i=>line(120+70*Math.sin(i*Math.PI/30),82-70*Math.cos(i*Math.PI/30),120+66*Math.sin(i*Math.PI/30),82-66*Math.cos(i*Math.PI/30),'#72989e',1)).join('')+range(12).map(i=>label(120+56*Math.sin(i*Math.PI/6),87-56*Math.cos(i*Math.PI/6),i||12)).join('')+hand(minutes/720,34,'#123f59',6)+hand(minutes/60,48,'#d94318',3))
 add(t('Read the morning departure clock.','උදෑසන බස් රථය පිටත් වන වේලාව තෝරන්න.'),[dep,dep+5,dep-5,dep+60].map(time),time(dep),t('Each gap between neighbouring numbers is five minutes.','යාබද අංක දෙකක් අතර කාලය මිනිත්තු 5 යි.'),clock(dep))
 add(t('How many minutes does the journey take?','ගමනට මිනිත්තු කීයක් ගත වේ ද?'),[duration,duration+10,duration-10,duration+60],duration,(60-m)+' + '+(duration-60+m)+' = '+duration,seq([time(dep),'→',time(end)]),'',t('Count to the next full hour first.','පළමුව ඊළඟ පැය දක්වා මිනිත්තු ගණන් කරන්න.'))
 const dialTimes=range(13).map(j=>h*60+j*5),target=pick([1,2,5,7,8,10,11])
 add(t('Set the station clock to ','දුම්රිය ස්ථානයේ ඔරලෝසුව ')+time(dialTimes[target])+t('. Each tap moves five minutes.',' ලෙස සකසන්න. එක් වරකට මිනිත්තු පහක් වෙනස් වේ.'),dialTimes.map(time),time(dialTimes[target]),t('The long hand shows minutes.','දිගු කටුවෙන් මිනිත්තු දැක්වේ.'),j=>clock(dialTimes[j]),'dial')
 const sec=15+rand(30)
 add(t('A signal lasts 2 minutes and '+sec+' seconds. How many seconds is that?','සංඥාව මිනිත්තු 2ක් හා තත්පර '+sec+'ක් පවතී. ඒ තත්පර කීය ද?'),[120,60,200,100].map(n=>n+sec),120+sec,'2 × 60 + '+sec+' = '+(120+sec),'🚦')
 const pm=1+rand(5),stamp=(pm+12)+':05:09'
 add(t('Choose the standard time.','සම්මත ආකාරයට ලියූ වේලාව තෝරන්න.'),[stamp,pad(pm)+':05:09',(pm+12)+':09:05'],stamp,pm+' + 12 = '+(pm+12),seq([t(pm+':05:09 p.m.','ප.ව. '+pm+':05:09')]))
 const day=13+rand(15),date='2027.03.'+day
 add(t('Stamp the ticket for '+day+' March 2027.','2027 මාර්තු '+day+' දිනට අදාළ ප්‍රවේශ පත්‍රය තෝරන්න.'),[date,day+'.03.2027','2027.'+day+'.03'],date,t('Year, month, day.','වර්ෂය, මාසය, දිනය.'),'🎟️')
 const times=[dep,end,720,(pm+12)*60+5,1080].map(time)
 add(t('Put the day’s tickets in time order.','දවසේ ප්‍රවේශ පත්‍ර වේලාව අනුව පිළිවෙළට තෝරන්න.'),times,times,t('Compare hours first, then minutes.','පළමුව පැය ද ඉන්පසු මිනිත්තු ද සසඳන්න.'),'','order')
 }
 if(id===28){
 const count=26+rand(9),points=range(40)
 for(let i=39;i>0;i--){let j=rand(i+1);[points[i],points[j]]=[points[j],points[i]]}
 add(t('Estimate the number of oranges. Which choice is closest?','දොඩම් ගෙඩි ගණන නිමානය කරන්න. වඩාත් ආසන්න අගය කුමක් ද?'),[10,20,30,50],30,t('There are '+count+' oranges. The closest choice is 30.','දොඩම් ගෙඩි '+count+'ක් තිබේ. දී ඇති අගයන් අතරින් වඩාත් ආසන්න අගය 30 යි.'),svg(points.slice(0,count).map(i=>'<circle cx="'+(20+i%8*28)+'" cy="'+(25+Math.floor(i/8)*28)+'" r="11" fill="#ff9c22" stroke="#dc660a"/>'+line(20+i%8*28,15+Math.floor(i/8)*28,25+i%8*28,11+Math.floor(i/8)*28,'#137149',4)).join('')))
 const prices=[125+10*rand(20),340+rand(110),150+rand(210)]
 for(const [i,unit] of [[0,10],[1,100]]){
 const price=prices[i],near=Math.round(price/unit)*unit,low=Math.floor(price/unit)*unit
 add(t('Round the price to the nearest '+unit+'.','මිල ආසන්න '+unit+'ට වටයන්න.'),[near-unit,near,near+unit],near,low+' ≤ '+price+' < '+(low+unit)+' · '+t('From ','')+(low+unit/2)+t(' onwards, round up.',' සිට ඉහළ අගයට වටයමු.'),seq([i?'🍇':'🍊',t('Rs. ','රු. ')+price]))}
 const rounded=prices.map(n=>100*Math.round(n/100)),sum=rounded.reduce((a,b)=>a+b),bill=seq(prices.map((p,i)=>['🍊','🍇','🍍'][i]+p))
 add(t('Estimate the total in rupees. Round each price to the nearest 100 first.','එක් එක් මිල ආසන්න 100ට වටයා මුළු මිල රුපියල්වලින් නිමානය කරන්න.'),[sum-100,sum,sum+100,sum+200],sum,rounded.join(' + ')+' = '+sum,bill,'',t('Round each price separately before adding.','එකතු කිරීමට පෙර මිල ගණන් වෙන වෙනම වටයන්න.'))
 const cash=sum+pick([-100,100])
 add(t('You have Rs. '+cash+'. Which is larger?','ඔබ ළඟ රු. '+cash+'ක් ඇත. වැඩි අගය කුමක් ද?'),[t('My money','මා ළඟ ඇති මුදල'),t('Estimated total','නිමාන කළ මුළු මිල')],cash>sum?t('My money','මා ළඟ ඇති මුදල'):t('Estimated total','නිමාන කළ මුළු මිල'),cash+(cash>sum?' > ':' < ')+sum,seq(['💵 '+cash,'🛒 ≈ '+sum]))
 }
 if(id===29){
 const n=pick([18,24,30,36,42,48,60,72]),f=range(n).map(i=>i+1).filter(i=>n%i===0)
 add(t('Collect every key that is a factor of '+n+'.',n+'හි සියලු සාධක තෝරන්න.'),[...f,n-1,n+1,11],f,f.filter(x=>x*x<=n).map(i=>i+' × '+n/i).join(' · '),'🔑 '+n,'multi',t('Find pairs whose product is '+n+'.','ගුණිතය '+n+' වන සංඛ්‍යා යුගල සොයන්න.'))
 const d=3+rand(7),path=range(5).map(i=>(i+1)*d)
 add(t('Cross the bridge. Tap the first five positive multiples of '+d+' in order.',d+'හි පළමු ධන ගුණාකාර පහ පිළිවෙළට තෝරා පාලමෙන් එතෙර වන්න.'),[...path,d+1,3*d-1],path,t('Add '+d+' at each step.','එක් පියවරක දී '+d+' බැගින් එකතු කරන්න.'),'🌊 🪨 🌊','order')
 const rules={2:t('The last digit must be even.','අවසන් ඉලක්කම ඉරට්ටේ විය යුතුයි.'),3:t('The digit sum must be divisible by 3.','ඉලක්කම්වල එකතුව 3න් බෙදිය යුතුයි.'),4:t('Check whether the last two digits form a multiple of 4.','අවසන් ඉලක්කම් දෙකෙන් සෑදෙන සංඛ්‍යාව 4න් බෙදේ දැයි බලන්න.'),5:t('Look for 0 or 5 at the end.','අවසන් ඉලක්කම 0 හෝ 5 විය යුතුයි.'),6:t('It must be divisible by both 2 and 3.','2න් හා 3න් යන දෙකෙන්ම බෙදිය යුතුයි.'),9:t('The digit sum must be divisible by 9.','ඉලක්කම්වල එකතුව 9න් බෙදිය යුතුයි.'),10:t('The last digit must be 0.','අවසන් ඉලක්කම 0 විය යුතුයි.')}
 for(const v of [2,5,10,3,4,6,9]){
 const a=(20+rand(70))*v,nums=[a,a+1,a+v,a+2*v-1]
 add(t('Choose every chest whose coins can be shared equally among '+v+' sailors with none left over.','නාවිකයන් '+v+' දෙනකු අතර ඉතිරි නැතිව කාසි සම සේ බෙදිය හැකි සියලු පෙට්ටි තෝරන්න.'),nums,[a,a+v],rules[v],'🪙 ÷ '+v,'multi',v===6||v===9||v===4?rules[v]:'')}
 }
 if(id===30){
 const start=1+rand(9),signal=range(8).map(i=>start+i)
 for(const odd of [0,1])add(odd?t('Light up every odd number.','සියලු ඔත්තේ සංඛ්‍යා තෝරන්න.'):t('Light up every even number.','සියලු ඉරට්ටේ සංඛ්‍යා තෝරන්න.'),signal,signal.filter(n=>n%2===odd),odd?t('Dividing by 2 leaves 1.','2න් බෙදූ විට ශේෂය 1 යි.'):t('Dividing by 2 leaves no remainder.','2න් බෙදූ විට ශේෂය 0 යි.'),'🛰️','multi')
 const prime=n=>n>1&&!range(n-2).some(i=>n%(i+2)===0),stars=[1,2,3,4,9,11,15,17,21,23,25,29].filter((n,i)=>i<5||rand(2))
 for(const p of [true,false])add(p?t('Collect all the prime numbers.','සියලු ප්‍රථමක සංඛ්‍යා තෝරන්න.'):t('Collect all the composite numbers.','සියලු සංයුත සංඛ්‍යා තෝරන්න.'),stars,stars.filter(n=>n>1&&prime(n)===p),t('Primes have exactly two factors. Composite numbers have more. 1 is neither.','ප්‍රථමක සංඛ්‍යාවකට සාධක දෙකක් පමණක් ඇත. සංයුත සංඛ්‍යාවකට දෙකකට වඩා ඇත. 1 මේ දෙවර්ගයටම අයත් නැත.'),'🌠','multi')
 for(const tri of [false,true]){
 const n=3+rand(3),total=m=>tri?m*(m+1)/2:m*m,z=total(n+1)
 const dots=svg(range(n).map(i=>range(tri?i+1:n).map(j=>'<circle cx="'+(120+24*j-12*(tri?i:n-1))+'" cy="'+(82+24*i-12*(n-1))+'" r="8" fill="#ed9b19" stroke="#aa5508"/>').join('')).join(''))
 add(tri?t('Add one more row to this triangle. How many stars in all?','මේ ත්‍රිකෝණයට ඊළඟ පේළිය එක් කළ විට මුළු තරු ගණන කීය ද?'):t('Build the next square with one more row and one more column. How many stars in all?','තවත් පේළියක් හා තීරුවක් එක් කර ඊළඟ සමචතුරස්‍රය සාදන්න. මුළු තරු ගණන කීය ද?'),[z,z-1,z+1,total(n)],(z),tri?total(n)+' + '+(n+1)+' = '+z:(n+1)+' × '+(n+1)+' = '+z,dots+seq([...range(n).map(i=>total(i+1)),'?']),'',tri?t('Add a row of '+(n+1)+' stars.','තරු '+(n+1)+'ක පේළියක් එක් කරන්න.'):t('Each side grows by one.','එක් එක් පැත්තට තරුවක් බැගින් වැඩි වේ.'))}
 }
 return cards
 }
 const style=`<style>
.ft{max-width:850px;margin:16px auto;text-align:center;isolation:isolate}
.ft .ftSky{border-radius:24px;background:linear-gradient(165deg,var(--sky),#e6faf6);color:#10344d;overflow:hidden;position:relative;padding:18px 12px 0}
.ftSky h2{color:inherit;margin:4px auto;font-size:clamp(23px,4vw,34px)}
.ftSky small{font-weight:bold;letter-spacing:.06em}
.ftRoad{height:74px;position:relative;border-bottom:8px double #397578;margin:0 4% 12px}
.ftRoad:before{position:absolute;content:"";inset:50% -20% -100%;border-radius:50%;background:#98d5b7}
.ftRoad span{position:absolute;bottom:5px;font-size:clamp(24px,5vw,42px);transform:translateX(-50%);filter:grayscale(1);opacity:.42}
.ftRoad .built{filter:none;opacity:1}
.ftRoad b{position:absolute;bottom:0;left:5%;font-size:38px;transform:translateX(-50%);transition:left .5s;filter:drop-shadow(0 4px 2px #20334b44)}
.ftBody{padding:clamp(12px,3vw,26px);margin-top:12px;border:1px solid #799e9e55;border-radius:22px;background:#7abdb90b}
.ft h3{font-size:clamp(18px,3vw,24px);line-height:1.55;margin:6px 0 16px}
.ft .ftArt{display:block;width:min(100%,300px);margin:auto;background:#fff9e8;border-radius:18px}
.ftVisual{font-size:32px}.ftSeq{font:bold clamp(17px,3vw,25px)/1.8 system-ui;overflow-wrap:anywhere}
.ftGrid{display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin:16px auto}
.ftGrid button{flex:1 1 92px;max-width:320px;min-height:54px;background:#e7f6f2;color:#10475a;border:2px solid #98c6be;box-shadow:0 3px #80b5ad;font-size:18px;line-height:1.45;padding:8px}
.ftGrid button[aria-pressed=true]{background:#ffdc83;color:#412d08;border-color:#cb8a16;box-shadow:0 3px #cb8a16}
.ft button:disabled{opacity:.66;cursor:default}.ftGrid .ftRight:disabled{opacity:1;border-color:#12805c;background:#c7f6d7;color:#063f32;box-shadow:0 3px #12805c}
.ftRail{position:relative;flex-wrap:nowrap;gap:0;padding:50px 0 6px;background:linear-gradient(transparent 41%,#628490 41% 44%,transparent 44%)}
.ftRail button{min-width:0;padding:0;flex:1;font-size:16px}
.ftRail span{position:absolute;top:0;transform:translateX(-50%);transition:left .3s}
.ftLoot{font-size:24px;overflow-wrap:anywhere}.ftLoot span{display:inline-block}.ftActions{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:12px auto}
.ftActions button{min-height:46px;background:#11675f;color:white;border-radius:14px;padding:10px 20px}.ft details{margin:12px}.ft summary{cursor:pointer}
.ftReview{background:#d9f6ec;color:#123e40;border-radius:15px;padding:14px;line-height:1.7}.ftReview.again{background:#fff1cc;color:#533609}
.ft progress{accent-color:#157b70;display:block;width:90%;height:10px;margin:auto}
.ft :focus-visible{outline:3px solid #da8620;outline-offset:3px}
@media(prefers-reduced-motion:no-preference){.ftRoad b{animation:ftBob 2s ease-in-out infinite}.ftReview,.ftLoot span:last-child,.ftArt{animation:ftIn .3s ease-out}}
@keyframes ftBob{50%{transform:translate(-50%,-7px)}}@keyframes ftIn{from{opacity:.3;transform:translateY(7px)}}
@media(prefers-reduced-motion:reduce){.ft *{transition:none!important}}
</style>`
 const safe=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const fresh=()=>({tries:0,streak:0,seed:Math.floor(Math.random()*4294967296),index:-1,chosen:[],stars:0,locked:false})
 const practice=()=>t('Practice','පුහුණුව')
 function view(){
 const id=page, [icon,en,sl,land,goal,aim]=trips[id-25],s=states[id]??=fresh(),deck=deckFor(id,s),total=deck.length,i=s.rescue?0:s.index,q=deck[i]
 const pct=Math.max(0,(i+Number(s.locked))/total),done=i===total
 const action=(title,op,disabled=false)=>`<button onclick="fieldTrips.act('${op}')" ${disabled?'disabled':''}>${title}</button>`
 const head=`<div class="ftSky" style="--sky:${['#bee7ff','#ffdb9d','#98ece0','#ffe89c','#9edff6','#c9bdff'][id-25]}"><small>${practice()} · ${i<0?total+' '+t('missions','මෙහෙයුම්'):Math.min(i+1,total)+' / '+total+'　⭐ '+dpNumber(s.stars,'trip'+id)}</small><h2>${t(en,sl)}</h2><button type="button" class="focusToggle" onclick="togglePlayFocus()">${t('⛶ Focus mode','⛶ අවධානය යොමු කරමු')}</button><div class="ftRoad" aria-hidden="true">${[...land].filter(x=>x!=='️').map((x,j)=>`<span class="${pct>=(j+1)/4?'built':''}" style="left:${18+j*21}%">${x}</span>`).join('')}<b style="left:${5+pct*90}%">${icon}</b></div><progress max="1" value="${pct}"></progress></div>`
 let body=''
 if(s.summary){
 body='<h3 tabindex="-1">'+t('Review your answers','ඔබේ පිළිතුරු නැවත බලන්න')+'</h3><div class="ftGrid">'+deck.map((v,n)=>action((n+1)+'. '+s.responses[n].map(x=>safe(v.list[x])).join(' · '),'edit'+n)).join('')+'</div><div class="ftActions">'+action(t('Submit all answers','සියලු පිළිතුරු යවන්න'),'submit')+'</div>'
 }else if(!q){
 body=`<h3>${done?'🏆 '+t('Journey complete!','ගමන අවසන්!')+' '+s.stars+' / '+total+' ⭐':t(goal,aim)}</h3><p>${t('Play at your own pace. Round stars reset on reload. Island rewards stay on this device. Practice does not affect your report.','ඔබට පහසු වේගයෙන් ක්‍රීඩා කරන්න. පිටුව නැවත පූරණය කළ විට වටයේ තරු මැකේ. දූපතේ ත්‍යාග මේ උපාංගයේ රැඳේ. ඒවා ප්‍රගති වාර්තාවට එක් නොවේ.')}</p><div class="ftActions">${action(done?t('Play again','නැවත ක්‍රීඩා කරමු'):t('Start','අරඹමු')+' →','start')}${done?btn(t('Back to module','මොඩියුලයට යමු'),'go('+coursePath().at(-2)+')'):''}</div>`
 if(done&&s.results&&!s.bonus&&s.results.slice(-3).every(Boolean))body+=action(t('Bonus mission','අමතර මෙහෙයුම'),'extra')
 if(done&&s.results)body+=deck.map((v,j)=>'<div class="ftReview '+(s.results[j]?'':'again')+'"><b>'+(s.results[j]?'✓ ':'○ ')+(j+1)+'. '+v.q+'</b><br>'+t('Your answer','ඔබේ පිළිතුර')+' · '+s.responses[j].map(x=>safe(v.list[x])).join(' · ')+'<br>'+t('Correct answer','නිවැරදි පිළිතුර')+' · '+v.answer.map(safe).join(' · ')+'<br>'+v.why+'</div>').join('')
 }else{
 const dial=q.mode==='dial',pos=s.chosen[0]??(id===26?1:0)
 const chosen=s.chosen.map(j=>q.list[j]),order=q.mode==='order',rail=q.mode==='rail'
 const omit=s.tries&&!s.locked&&!order&&!rail&&!dial&&!q.hint&&q.mode!=='multi'&&q.list.length>=3?q.list.findIndex(v=>!q.answer.includes(v)):-1
 const show=values=>values.map(safe).join(order?' → ':' · ')
 body=`${s.rescue?'<small>🧩 '+t('Rescue mission','නැවත පුහුණුව')+'</small>':s.bonus&&i===total-1?'<small>🌟 '+t('Bonus mission','අමතර අභියෝගය')+'</small>':''}
 <h3 tabindex="-1">${q.q}</h3><div class="ftVisual">${dial?q.visual(pos):q.visual}</div>
 ${s.tries===1&&!s.locked?`<div tabindex="-1" role="status" class="ftReview again">${island.buddy()} ${t('Try once more.','තව වරක් උත්සාහ කරමු.')} ${q.hint||(order?t('Check the order from the first item.','මුල සිට පිළිවෙළ පරීක්ෂා කරන්න.'):q.mode==='multi'?id===29&&i===0?t('Look for pairs with the required product.','අවශ්‍ය ගුණිතය ලැබෙන සංඛ්‍යා යුගල සොයන්න.'):q.why:dial?t('Move one step at a time.','වරකට එක් පියවරක් බැගින් වෙනස් කරන්න.'):omit>=0?t('One choice has been ruled out.','එක් වැරදි පිළිතුරක් ඉවත් කර තිබේ.'):rail?t('Trace the stops from zero.','බින්දුවේ සිට නැවතුම් ගණන් කරන්න.'):t('Compare the two choices.','පිළිතුරු දෙක සසඳන්න.'))}</div>`:''}
 ${q.hint&&!s.locked&&!s.tries?`<details><summary>💡 ${t('Hint','ඉඟියක්')}</summary>${q.hint}</details>`:''}
 ${dial?`<div class="ftGrid">${s.locked?'':action(id===26?t('↻ Smaller','↻ කුඩා කරමු'):'− 5',String(pos-1),pos===0)+action(id===26?t('↺ Larger','↺ විශාල කරමු'):'+ 5',String(pos+1),pos===q.list.length-1)}</div>`:`<div class="ftGrid ${rail?'ftRail':''}">${rail?`<span aria-hidden="true" style="font-size:29px;left:${((s.chosen[0]??3)+.5)*100/7}%">🚂</span>`:''}
 ${q.list.map((v,j)=>`<button aria-pressed="${s.chosen.includes(j)}" class="${s.locked&&q.answer.includes(v)?'ftRight':''}" onclick="fieldTrips.act(${j})" ${s.locked||j===omit?'disabled':''}>${safe(v)}</button>`).join('')}</div>`}
 ${order&&!s.locked?`<strong aria-live="polite">${show(chosen)||'…'}</strong>`:''}
 ${s.locked?`<div role="status" tabindex="-1" class="ftReview ${s.correct?'':'again'}"><strong>${island.buddy()} ${s.correct?(s.tries>1?t('⭐ You found and fixed it!','⭐ ඔබ වරද හඳුනාගෙන නිවැරදි කළා!'):t('⭐ Correct!','⭐ නිවැරදියි!')):t('Let’s check together','අපි එකට බලමු')}</strong><br>${!s.correct?t('You chose ','ඔබ තේරුවේ ')+show(chosen)+'<br>':''}${t('Answer','පිළිතුර')} · <b>${show(q.answer)}</b><br>${q.why}</div>`:''}
 ${!s.locked&&chosen.length&&(order||q.mode==='multi')?`<div class="ftLoot" aria-hidden="true">${chosen.map((v,n)=>'<span>'+({25:'🚃',27:'🎫',29:i===0?'🗝️':i===1?'🪨':'🪙',30:'🌟'}[id]||'⭐')+'</span>').join('')}</div>`:''}
 <div class="ftActions">${s.rescue?action(t('Return to island','දූපතට යමු'),'island'):''}${s.locked?s.rescue?'':action((i+1===total&&!s.bonus&&s.streak>=3?t('Bonus','අමතර අභියෝගය'):i+1===total?t('See results','ප්‍රතිඵල බලමු'):t('Next','ඊළඟට'))+' →','next'):(order||q.mode==='multi'?action(t('Clear','මකන්න'),'clear',!chosen.length):'')+action(s.rescue||s.bonus?t('Submit','යවන්න'):s.editing||i===total-1?t('Review answers','පිළිතුරු නැවත බලන්න'):t('Next →','ඊළඟ →'),'check',!chosen.length||order&&chosen.length!==q.answer.length)}</div>`
 }
 return style+'<div class="ft">'+head+'<div class="ftBody">'+body+'</div></div>'
 }
 function act(op){
 const s=states[page]
 if(!s)return
 if(typeof op==='string'&&/^\d+$/.test(op))op=Number(op)
 const deck=deckFor(page,s),q=deck[s.rescue?0:s.index],old=$('.ft details')?.open
 if(op==='island'){
 if(s.rescue){states[page]=paused[page];delete paused[page]}
 go(32);return
 }
 if(op==='start'){if(s.index!==-1&&q)return;Object.assign(s,fresh(),{index:0,responses:[],summary:false,editing:false,results:null,bonus:false})}
 else if(op==='extra'&&s.results&&!s.bonus){s.bonus=true;s.chosen=[]}
 else if(s.summary&&/^edit[0-9]+$/.test(op)){
 s.index=Number(op.slice(4));s.chosen=s.responses[s.index].slice();s.summary=false;s.editing=true
 }
 else if(s.summary&&op==='submit'){
 s.summary=false;s.stars=0
 s.results=deck.map((item,n)=>{
 const values=s.responses[n].map(j=>item.list[j])
 const ok=values.length===item.answer.length&&values.every((v,i)=>item.mode==='order'?v===item.answer[i]:item.answer.includes(v))
 if(ok)s.stars++
 island.mark(page,n,ok,false)
 return ok
 })
 s.index=deck.length
 if(s.stars)window.dispatchEvent(new Event('trail-win'))
 }
 else if(!q)return
 else if(op==='next'&&s.locked){
 if(s.rescue)return
 if(s.index===deck.length-1&&!s.bonus&&s.streak>=3)s.bonus=true
 s.index++;s.locked=false;s.chosen=[];s.tries=0
 }
 else if(s.locked)return
 else if(op==='clear')s.chosen=[]
 else if(op==='check'&&s.chosen.length){
 if(q.mode==='order'&&s.chosen.length!==q.answer.length)return
 if(s.bonus){s.responses.push(s.chosen.slice());const ok=q.answer.includes(q.list[s.chosen[0]]);s.results.push(ok);if(ok)s.stars++;s.index++}
 else if(!s.rescue){
 s.responses[s.index]=s.chosen.slice()
 if(s.editing||s.index===deck.length-1){s.summary=true;s.editing=false}
 else{s.index++;s.chosen=[]}
 }else{
 const values=s.chosen.map(j=>q.list[j])
 s.correct=values.length===q.answer.length&&values.every((v,i)=>q.mode==='order'?v===q.answer[i]:q.answer.includes(v))
 s.tries++
 s.locked=true
 if(!s.bonus||s.index<deck.length-1)island.mark(page,s.index,s.correct,true)
 if(s.correct){window.dispatchEvent(new Event("trail-win"));s.stars++;s.streak=s.tries===1?s.streak+1:0}
 else{s.streak=0;if(!s.locked)s.chosen=[]}
 }
 }else if(Number.isInteger(op)&&q.list[op]!==undefined){
 if(['multi','order'].includes(q.mode)){
 if(s.chosen.includes(op))s.chosen=s.chosen.filter(x=>x!==op)
 else if(q.mode!=='order'||s.chosen.length<q.answer.length)s.chosen.push(op)
 }else s.chosen=[op]
 }else return
 const focusIndex=[...document.querySelectorAll('.ftGrid button')].indexOf(document.activeElement)
 const box=$('.ftBody'),holder=document.createElement('div');holder.innerHTML=view()
 const road=$('.ftRoad b'),newHead=holder.querySelector('.ftSky')
 road.style.left=newHead.querySelector('b').style.left
 for(const tag of ['small','progress'])$('.ftSky '+tag).replaceWith(newHead.querySelector(tag))
 document.querySelectorAll('.ftRoad span').forEach((node,j)=>node.className=newHead.querySelectorAll('span')[j].className)
 box.replaceWith(holder.querySelector('.ftBody'))
 if(old&&$('.ft details'))$('.ft details').open=true
 if(Number.isInteger(op)){
 const buttons=document.querySelectorAll('.ftGrid button'),target=buttons[q.mode==='dial'?focusIndex:op]
 if(target&&!target.disabled)target.focus({preventScroll:true})
 else $('.ftGrid button:not(:disabled)')?.focus({preventScroll:true})
 }
 else {const target=$('.ftReview')||$('.ft h3')||$('.ftActions button');target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'})}
 }
 function status(id){
 const s=states[id]?.rescue?paused[id]:states[id]
 return practice()+(s?.index>=0?' · ⭐ '+s.stars+'/'+deckFor(id,s).length:'')
 }
 return {view,act,practice,status,rescue}
})()

// Local practice only. No names, answers, messages or assessed scores in storage.
// UI 11 — reward state is separate from academic results.
function createWorld(data,save,paint){
 const ids=[5,24,25,26,27,28,29,30],sizes=[18,49,5,9,7,5,9,6]
 const pets=['🐘','🦜','🐢','🐼','🦊','🤖','–','🐇','🦚','🦄','🐉']
 const crops=['🌴','🌸','🌵'],tiers=['🌱','🥉','🥈','🥇','💎','👑']
 const rank=n=>[40,60,75,90,100].filter(v=>n>=v).length
 const grade=()=>t(['Seed','Bronze','Silver','Gold','Diamond','Legendary'],['පැළය','ලෝකඩ','රිදී','රන්','දියමන්ති','පුරාවෘත්ත'])
 const safe=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
 const buttons=(label,call,pressed)=>'<button type="button" onclick="island.world.'+call+'" '+(pressed==null?'':'aria-pressed="'+pressed+'"')+'>'+label+'</button>'
 let zoom=1,chosen=null,panel=0,notice=0
 function day(){
 if(data.daily?.date!==challengeDay())data.daily={date:challengeDay(),right:0,plays:0,better:0}
 return data.daily
 }
 function catalogue(){
 const sets=ids.map(()=>[]),add=(i,key,title,history,timed=false)=>{
 const scores=history||[],done=!!scores.length,top=done?Math.max(...scores):0
 sets[i].push({key,title,done,score:timed?null:top,top,timed,improved:scores.some(v=>v>scores[0])})
 }
 game.history.slice(0,7).forEach((h,i)=>add(0,'detective'+i,titles()[i],h))
 const names=pv.names(),ph=pv.histories()
 for(let i=1;i<names.length;i++)add(0,'place'+i,names[i][1],ph[i],i===10)
 const fh=farm.histories()
 farm.names().forEach((title,i)=>add(1,'farm'+i,title,fh[i]))
 const railHistory=railway.histories();railway.names().forEach((name,i)=>add(2,"rail"+i,name,railHistory[i]))
 ids.slice(2).forEach((id,i)=>{if(id===25)return;for(let j=0;j<sizes[i+2];j++){
 const key=id+'.'+j,done=!!data.won[key]
 sets[i+2].push({key,title:t('Mission ','මෙහෙයුම ')+(j+1),done,score:null,top:0,clean:data.clean?.[key]})
 }})
 return sets
 }
 function model(){
 const sets=catalogue(),all=sets.flat(),done=all.filter(x=>x.done),n=done.length
 const scored=done.filter(x=>x.score!==null),perfect=scored.filter(x=>x.score===100).length
 const mastered=x=>x.done&&(x.score===null?x.timed?x.top>0:x.clean:x.score>=90)
 const groups=[[0,1,2],[3,4],[5,6,7]].map(ii=>ii.flatMap(i=>sets[i]))
 const d=day(),goals=[d.right>=3,d.plays>0,!!d.better]
 const earned=Math.max(data.right||0,done.reduce((sum,x)=>sum+(x.score===null?Number(x.timed?x.top>0:true):Number(x.score>0)),0))
 const best=Math.max(0,...scored.map(x=>x.score)),high=scored.filter(x=>x.score>=90).length
 const petOK=[true,true,true,true,true,true,true,n>=3,perfect>0,groups.some(g=>g.every(mastered)),all.every(mastered)]
 const find=k=>done.some(x=>x.key===k)
 const combos=[
 ['🌱',earned>=1,t('1 correct answer','නිවැරදි පිළිතුරු 1ක්')],
 ['🌷',earned>=3,t('3 correct answers','නිවැරදි පිළිතුරු 3ක්')],
 ['🦋',earned>=5,t('5 correct answers','නිවැරදි පිළිතුරු 5ක්')],
 ['🐇',n>=3,t('3 different activities','වෙනස් ක්‍රියාකාරකම් 3ක්')],
 ['🌳',n>=2,t('2 activities','ක්‍රියාකාරකම් 2ක්')],
 ['🏡',n>=5,t('5 activities','ක්‍රියාකාරකම් 5ක්')],
 ['🏪',find('farm7')&&find('farm11'),t('Addition Factory + Change Counter','එකතු කිරීමේ වැඩපොළ හා ඉතිරි මුදල් දෙමු')],
 ['🚂',sets[2].every(x=>x.done)||Object.keys(data.won).filter(k=>k.startsWith('25.')).length===5,t('Finish Number Line','සංඛ්‍යා රේඛාව අවසන් කරන්න')],
 ['⛲',sets[3].some(x=>x.done)&&sets[4].some(x=>x.done),t('One each in Angles and Time','කෝණ හා කාලය යන පාඩම් දෙකෙන් එක බැගින්')],
 ['🎡',sets.slice(5).every(g=>g.some(x=>x.done)),t('Try all three Numbers II topics','සංඛ්‍යා II පාඩම් තුනෙන් එක බැගින්')],
 ['🦌',best>=75,t('Score 75%','75%ක් ලබාගන්න')],['🦩',high>=3,t('90% in 3 games','ක්‍රීඩා 3කින් 90% බැගින්')],
 ['🌈',!!data.rainbow,t('Finish all daily goals','දවසේ ඉලක්ක තුනම සපුරන්න')],
 ...groups.map((g,i)=>[['🏰','🗼','🚀'][i],g.every(x=>x.done),t('Complete module ','මොඩියුලය අවසන් කරන්න · ')+(i+1)])]
 const quality=done.reduce((sum,x)=>sum+(x.score!==null?x.score/100:x.timed?Number(x.top>0):x.clean?1:.5),0)
 const growth=done.filter(x=>x.improved||mastered(x)||data.fixed?.[x.key]).length
 const pct=Math.floor((40*n+50*quality+10*growth)/all.length+1e-8)
 const level=[5,15,30,45,65,85,100].filter(x=>pct>=x).length
 const extras=['🌼','🌻','🍄','🌺','🌹','🪷']
 const items=[...new Set([...extras.slice(0,scored.length?1+Math.max(...scored.map(x=>rank(x.score))):0),...combos.filter(x=>x[1]).map(x=>x[0]),...done.map(x=>extras[x.score===null?x.clean?3:0:rank(x.score)]),...pets.filter((x,i)=>i!==6&&petOK[i])])]
 return {sets,all,n,done,perfect,petOK,goals,combos,items,pct,level,extras,scored}
 }
 function announce(msg){
 let box=document.getElementById('worldReward')
 if(!box){box=document.createElement('aside');box.id='worldReward';box.setAttribute('role','status');document.body.append(box)}
 box.innerHTML='<strong>'+msg+'</strong> '+buttons(t('My island →','මගේ දූපත →'),'visit()')+' '+buttons('×','dismiss()')
 clearTimeout(notice);notice=setTimeout(dismiss,6500)
 }
 function dismiss(){document.getElementById('worldReward')?.remove()}
 function visit(){dismiss();panel=0;island.choose(0);go(32)}
 function award(key,correct,finished,better,score,first){
 const d=day(),before=data.right||0
 data.right=before+correct;d.right+=correct
 if(finished)d.plays++
 if(better)d.better=1
 const prize=!d.claimed&&d.plays&&d.right>=3&&d.better
 if(prize){d.claimed=true;data.rainbow=true}
 save()
 const m=model(),gifts=[1,3,5].map((v,i)=>before<v&&data.right>=v?['🌱','🌷','🦋'][i]:'')
 if(first||better)gifts.push(score==null?(data.clean?.[key]?'🌺':'🌼'):tiers[rank(score)]+m.extras[rank(score)])
 if(first)gifts.push(({2:'🌳',3:'🐇',5:'🏡'})[m.n]||'')
 if(score===100&&m.perfect===1&&(first||better))gifts.push('🦚')
 if(prize)gifts.push('🌈')
 if(gifts.join(''))announce(t('Island rewards ','දූපතට ලැබුණු තෑගි ')+gifts.join(''))
 }
 function result(area,i,score,practice,questions){
 const key=area+i,row=catalogue().flat().find(x=>x.key===key)
 if(!row)return
 const right=questions?.filter(q=>q[4]===true).length??0
 const h=area==='rail'?railway.histories()[i]:area==='farm'?farm.histories()[i]:area==='place'?pv.histories()[i]:game.history[i]
 const prev=(h||[]).slice(0,-1)
 if(!practice&&!row.timed&&score===100)day().better=1
 const better=!practice&&(prev.length?score>Math.max(...prev):false)
 award(key,right,!practice,better||(!practice&&!row.timed&&score===100&&!prev.includes(100)),row.timed||practice?null:score,!practice&&!prev.length)
 }
 function practice(key,retry,first){
 if(retry)day().better=1
 const upgrade=!retry&&!data.clean?.[key]
 if(!retry)(data.clean??={})[key]=true
 else (data.fixed??={})[key]=true
 award(key,1,true,upgrade,null,first)
 }
 function buddy(){return data.buddy===6?'':pets[data.buddy]||'🐘'}
 const petNames=()=>t(['Elephant','Parrot','Turtle','Panda','Fox','Robot','Hide','Rabbit','Peacock','Unicorn','Dragon'],['අලියා','ගිරවා','කැස්බෑවා','පැන්ඩා','නරියා','රොබෝ','සඟවන්න','හාවා','මොනරා','යුනිකෝන්','මකරා'])
 function art(j){
 const spots=[[24,47],[39,47],[63,47],[76,47],[36,86],[64,86]]
 const scenery=['🌾','🌻','🌲','🏡','⛲','🏰','💎','🌈'].slice(0,growth+1).map((icon,i)=>'<i class="wStage" style="left:'+([8,85,10,81,49,47,91,4][i])+'%;top:'+([61,61,23,19,10,65,53,39][i])+'%">'+icon+'</i>').join('')
 return scenery+spots.map(([x,y],i)=>{
 const k=i+j*6,item=data.layout?.[k]
 if(chosen===null&&(!item||!allowed.includes(item)))return ''
 return '<button class="wSpot '+(chosen===null?'filled':'')+'" type="button" style="left:'+x+'%;top:'+y+'%" onclick="island.world.place('+k+')" aria-label="'+t('Decoration spot ','සැරසිලි තැබිය හැකි තැන ')+(k+1)+'">'+(item&&allowed.includes(item)?item:chosen!==null?'＋':'·')+'</button>'
 }).join('')+'<i class="wCloud">☁️</i><i class="wBoat">⛵</i><i class="wFly">'+(j?'🕊️':'🦋')+'</i>'+(j?'':'<i class="wTrain">'+railway.badge()+'🚂'+'🚃'.repeat(Math.floor(railway.progress()[0]/10))+'</i>')+'<i class="wFalls"></i>'
 }
 let allowed=[],growth=0
 function show(){
 const m=model(),d=day(),names=syllabus(),levels=t(['Tropical island','Flower village','Forest village','Town','Maths city','Royal kingdom','Crystal island','Legendary paradise'],['නිවර්තන දූපත','මල් ගම්මානය','වන ගම්මානය','නගරය','ගණිත නගරය','රාජධානිය','පළිඟු දූපත','අසිරිමත් දූපත'])
 allowed=m.items;growth=m.level
 const slots=m.sets.map((g,i)=>{
 const done=g.filter(x=>x.done),scores=done.filter(x=>x.score!==null)
 const value=scores.length?Math.max(...scores.map(x=>x.score)):null
 return {id:ids[i],name:names[ids[i]][0].slice(4),n:done.length,total:g.length,medal:value==null?'':tiers[rank(value)],quality:value==null?0:rank(value)}
 })
 const built=slots.filter(x=>x.n).length
 const bar='<div class="wRow">'+[t('Garden','උයන'),t('Friends','මිතුරන්'),t('Rewards','තෑගි'),t('Today','අද')].map((x,i)=>buttons(['🌷','🐘','🎁','🎯'][i]+' '+x,'select('+i+')',panel===i)).join('')+'</div>'
 const next=m.combos.find(x=>!x[1]&&(x[0]!=='🐇'||m.n>=2))
 const badge=t('Island level','දූපතේ මට්ටම')+' '+(m.level+1)+' · '+levels[m.level]
 let html='<div class="wHeader"><div><small>'+badge+'</small><h2>'+buddy()+' '+safe(buddy()&&data.nickname||t('My island','මගේ දූපත'))+'</h2></div><div><b>'+m.n+' / '+m.all.length+' '+t('activities','ක්‍රියාකාරකම්')+'</b><br><progress value="'+m.pct+'" max="100"></progress> '+m.pct+'%</div></div>'
 html+='<div class="wRow">'+buttons('−','scale(-1)')+buttons(Math.round(zoom*100)+'%','scale(0)')+buttons('＋','scale(1)')+buttons('⛶ '+t('Expand','විශාල කරන්න'),'expand()')+buttons(data.night?'☀️':'🌙','toggle(0)')+buttons(data.paused?'▶':'Ⅱ','toggle(1)')+'</div>'
 html+='<p>'+t('Tap a building to play. Drag to explore when zoomed in. Each label shows completed activities, total activities and your best medal.','ක්‍රීඩා කිරීමට ගොඩනැඟිල්ලක් තෝරන්න. සිතියම විශාල කර ඇදගෙන යන්න. එක් එක් තැන අවසන් කළ ගණන, මුළු ක්‍රියාකාරකම් ගණන හා හොඳම පදක්කම පෙනෙනවා.')+'</p>'
 html+='<div class="wView '+(data.night?'night ':'')+(data.paused?'paused':'')+'" data-level="'+m.level+'"><div style="width:'+zoom*100+'%">'+dpIsland(slots,crops[data.plant]||crops[0],built,buddy())+'</div></div>'
 if(m.n){
 html+='<section class="wBed"><b>'+t('My flower garden','මගේ මල් වත්ත')+' · '+m.n+'</b><div>'+m.done.map(x=>'<span title="'+safe(x.title)+'">'+m.extras[x.score===null?x.clean?3:0:rank(x.score)]+'</span>').join('')+'</div></section>'
 }
 if(next)html+='<p class="wNext">'+t('Next gift','මීළඟ තෑග්ග')+' · '+next[0]+' '+next[2]+'</p>'
 html+=bar+'<div class="wTray">'
 if(panel===0){
 html+='<h3>'+t('Plant a garden','උයනක් වවමු')+'</h3><p>'+t('Choose a plant to grow on both shores. Get another on each side at 3 and 6 active buildings.','දූපත් දෙකේම සිටුවන්න පැළයක් තෝරන්න. ගොඩනැඟිලි 3ක් හා 6ක් වර්ණවත් වන විට දූපත් දෙකටම අලුත් පැළ ලැබෙනවා.')+'</p>'+crops.map((x,i)=>buttons(x+' '+t(['Palm','Blossom','Cactus'],['පොල්','මල්','පතොක්'])[i],'plant('+i+')',data.plant===i)).join('')
 html+='<h3>'+t('Decorate','සරසමු')+'</h3><p>'+t('Pick a gift, then tap a + on the map. Select the same gift to move it. Choose the eraser to clear a spot.','තෑග්ගක් තෝරා සිතියමේ + ලකුණක් ඔබන්න. තෑග්ග වෙනත් තැනකට ගෙන යන්න නැවත එය තෝරන්න. ඉවත් කිරීමට මකනය තෝරන්න.')+'</p>'+allowed.map((x,i)=>buttons(x,'pick('+i+')',chosen===x)).join('')+buttons('⌫ '+t('Erase','මකනය'),'pick(-1)',chosen==='') 
 }else if(panel===1){
 html+='<h3>'+t('Choose a friend','මිතුරා තෝරන්න')+'</h3><p>'+t('Your friend appears on the island and beside practice feedback. Choices never change your marks.','මිතුරා දූපතේත් පුහුණු පිළිතුරු ගැන ලැබෙන පණිවිඩ ළඟත් පෙනෙනවා. මේ තේරීමෙන් ලකුණු වෙනස් වෙන්නේ නැහැ.')+'</p>'
 html+=pets.map((x,i)=>m.petOK[i]?buttons(x+' '+petNames()[i],'friend('+i+')',data.buddy===i):'<div>🔒 '+x+' '+petNames()[i]+' · '+t(['3 activities','One 100% score','Master one module','Master all modules'],['ක්‍රියාකාරකම් 3ක්','එක් වරක් 100%','එක් මොඩියුලයක ප්‍රවීණත්වය','සියලු මොඩියුලවල ප්‍රවීණත්වය'])[i-7]+'</div>').join('')
 html+='<p>'+t('Mastery means 90% or more in every scored game, one timed solve and first-try success on each practice mission. You can replay.','ප්‍රවීණත්වයට ලකුණු දෙන සෑම ක්‍රීඩාවකින්ම 90%ක්වත්, කාලය මනින ක්‍රීඩාවේ නිවැරදි පිළිතුරක් හා සෑම පුහුණු මෙහෙයුමකම පළමු උත්සාහයේදී නිවැරදි පිළිතුර අවශ්‍යයි. නැවත ක්‍රීඩා කළ හැකියි.')+'</p><input id="petName" maxlength="18" placeholder="'+t('Friend’s name','මිතුරාගේ නම')+'" value="'+safe(data.nickname||'')+'">'+buttons(t('Save name','නම සුරකින්න'),'namePet()')
 }else if(panel===2){
 html+='<p>'+t('Each completed game earns a flower. A higher best score upgrades it. Your island grows through completion (40%), best results (50%) and improvement or mastery (10%). Practice wins count for half quality until solved on the first try.','සෑම ක්‍රීඩාවකටම මලක් ලැබෙනවා. හොඳම ලකුණු වැඩි වන විට මල වෙනස් වෙනවා. දූපතේ ප්‍රගතියට අවසන් කළ ක්‍රියාකාරකම් 40%ක්, හොඳම ප්‍රතිඵල 50%ක් හා දියුණුව හෝ ප්‍රවීණත්වය 10%ක් බලපානවා. පුහුණුවේ පළමු උත්සාහයෙන් විසඳන තෙක් ප්‍රතිඵල කොටසෙන් අඩක් ලැබෙනවා.')+'</p>'
 html+=tiers.map((x,i)=>'<span class="wTag">'+x+m.extras[i]+' '+[0,40,60,75,90,100][i]+'% · '+grade()[i]+'</span>').join('')
 html+='<div class="wGrid">'+m.combos.map(([x,on,label])=>'<div>'+(on?'✅':'🔒')+' '+x+' '+label+'</div>').join('')+'</div>'
 html+=slots.map((s,i)=>'<details><summary>'+s.name+' · '+s.n+'/'+s.total+'</summary>'+m.sets[i].map(x=>'<div class="wLine">'+(x.done?x.score===null?x.clean?'🌺':'🌼':m.extras[rank(x.score)]:'○')+' '+safe(x.title)+' <b>'+(x.done?x.score===null?x.timed?x.top+' ✓':x.clean?'⭐':'✓':x.score+'%':'')+'</b></div>').join('')+buttons(t('Play →','ක්‍රීඩා කරමු →'),'play('+s.id+')')+'</details>').join('')
 }else{
 html+='<h3>🌈 '+t('Earn a rainbow today','අද දේදුන්නක් දිනාගමු')+'</h3>'+[t('3 correct answers','නිවැරදි පිළිතුරු 3ක්')+' · '+Math.min(3,d.right)+'/3',t('Finish one scored game or mission','ලකුණු ලැබෙන ක්‍රීඩාවක් හෝ මෙහෙයුමක් අවසන් කරන්න'),t('Beat a best score, score 100%, fix a mistake or solve a new mission first try','හොඳම ලකුණ වැඩි කරන්න, 100%ක් ගන්න, වරදක් නිවැරදි කරන්න හෝ නව මෙහෙයුමක් පළමු වරින් විසඳන්න')].map((x,i)=>'<p>'+(m.goals[i]?'✅':'○')+' '+x+'</p>').join('')+buttons(t('Play →','ක්‍රීඩා කරමු →'),'play(3)')
 }
 return html+'</div>'
 }
 function update(){
 const old=$('.wView'),pos=[old?.scrollLeft||0,old?.scrollTop||0],big=$('#isle')?.classList.contains('wBig'),y=$('#isle')?.scrollTop
 save();paint()
 const v=$('.wView')
 if(big){$('#isle').classList.add('wBig');$('#isle').scrollTop=y}
 if(v){v.scrollLeft=pos[0];v.scrollTop=pos[1]}
 }
 function place(i){
 if(chosen===null){chosen=data.layout?.[i];panel=0;update();return}
 data.layout??={}
 if(chosen)for(const k in data.layout)if(data.layout[k]===chosen)delete data.layout[k]
 data.layout[i]=chosen;chosen=null;update()
 }
 function expand(){document.body.classList.toggle('worldFull',!!$('#isle')?.classList.toggle('wBig'))}
 let drag
 document.addEventListener('pointerdown',e=>{
 const v=e.target.closest?.('.wView')
 if(v&&e.pointerType==='mouse'&&e.button===0&&!e.target.closest('button'))drag={v,x:e.clientX,y:e.clientY,l:v.scrollLeft,t:v.scrollTop}
 })
 document.addEventListener('pointermove',e=>{if(drag&&e.buttons){drag.v.scrollLeft=drag.l+drag.x-e.clientX;drag.v.scrollTop=drag.t+drag.y-e.clientY}else drag=null})
 document.addEventListener('pointerup',()=>drag=null)
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#isle.wBig'))expand()})
 return {dailyWin:()=>award('daily',1,false,false,null,false),show,art,buddy,practice,result,dismiss,visit,expand,place,play:go,
 scale(i){zoom=i?Math.min(2.5,Math.max(1,zoom+i*.5)):1;update()},
 select(i){panel=i;chosen=null;update()},
 pick(i){chosen=i<0?'':allowed[i];update();$('.wView').scrollIntoView({block:'nearest'})},
 plant(i){data.plant=i;update()},friend(i){if(model().petOK[i]){data.buddy=i;data.nickname='';update()}},
 namePet(){data.nickname=$('#petName').value.trim().slice(0,18);update()},
 toggle(i){const k=i?'paused':'night';data[k]=!data[k];update()}}
}

const island=(()=>{
 const key='dp.g6.island.1.'+school.me?.id
 const data={buddy:0,plant:0,won:{},review:{},fixes:0,teaching:false}
 let saved=true,tab=0,task=null
 let version=null,timer,writing=false,dirty=false
 function restoreIsland(d){
 if(!d||typeof d!=='object')return
 if(Number.isSafeInteger(d.edited))data.edited=d.edited
 const int=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max
 for(const [k,max] of Object.entries({plant:2,buddy:10,right:10000000,fixes:10000000}))if(int(d[k],max))data[k]=d[k]
 for(const k of ['night','paused','rainbow','teaching'])data[k]=d[k]===true
 data.nickname=typeof d.nickname==='string'?d.nickname.slice(0,18):''
 data.layout={}
 for(let i=0;i<12;i++)if(typeof d.layout?.[i]==='string')data.layout[i]=d.layout[i].slice(0,10)
 if(d.daily?.date===challengeDay()&&['right','plays','better'].every(k=>int(d.daily[k],1000000)))data.daily=d.daily
 for(const k of ['won','clean','fixed'])for(const [id,on] of Object.entries(d[k]||{}))if(valid(id)&&on===true)(data[k]??={})[id]=true
 for(const [id,v] of Object.entries(d.review||{}))if(valid(id)&&Number.isInteger(v?.day)&&int(v.stage,3))data.review[id]=v
 }
 function persist(){try{localStorage.setItem(key,JSON.stringify(data));saved=true}catch{saved=false}}
 try{restoreIsland(JSON.parse(localStorage.getItem(key)))}catch{saved=false}
 let previous=JSON.stringify(data)
 function status(){
 return !saved?t('Storage unavailable. Keep this tab open.','සුරැකිය නොහැක. මේ පිටුව විවෘතව තබන්න.'):version===null||dirty||writing?t('Island changes saved on this device.','දූපතේ වෙනස්කම් මේ උපාංගයේ සුරැකේ.'):t('Island synced to your account.','දූපත ඔබේ ගිණුමේ සුරැකුණා.')
 }
 function label(){const el=$('#worldStatus');if(el)el.textContent=status()}
 async function push(){
 if(version===null||writing||!dirty)return
 writing=true;dirty=false
 try{version=(await school.syncIsland(data,version)).version}
 catch{version=null;dirty=true}
 finally{writing=false;label();if(dirty&&version!==null)queue()}
 }
 function queue(){clearTimeout(timer);timer=setTimeout(push,1500)}
 function save(){
 const now=JSON.stringify(data)
 if(now===previous)return
 data.edited=Date.now();previous=JSON.stringify(data);persist();dirty=true;queue();label()
 }
 async function connect(){
 if(!school.student||!school.syncIsland)return
 try{
 const remote=await school.syncIsland(null,0)
 version=remote.version
 if(remote.state&&!dirty&&(remote.state.edited||0)>=(data.edited||0)){
 const old=JSON.stringify(data)
 restoreIsland(remote.state);persist();previous=JSON.stringify(data)
 dirty=Object.keys(data.won).some(k=>!remote.state.won?.[k])
 if(old!==previous&&$('#isle'))paint()
 }else {if(remote.state){for(const k of ['won','fixed','clean'])for(const [id,on] of Object.entries(remote.state[k]||{}))if(on===true&&valid(id))(data[k]??={})[id]=true;persist()} dirty=true}
 if(dirty)queue()
 label()
 }catch{version=null;label()}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)push()})
 function valid(k){
 const [id,i]=k.split('.').map(Number)
 return k===id+'.'+i&&Number.isInteger(i)&&i>=0&&i<[5,9,7,5,9,6][id-25]
 }
 const world=createWorld(data,save,paint)
 function buddy(){return world.buddy()}
 function mark(id,i,right,retry){
 const k=id+'.'+i,r=data.review[k],day=challengeDay()
 if(!right)data.review[k]={day:day+1,stage:0}
 else{
 const first=!data.won[k];data.won[k]=true;world.practice(k,retry,first)
 if(retry)data.fixes++
 if(r&&day>=r.day){
 const stage=r.stage+1
 if(stage===4)delete data.review[k]
 else data.review[k]={stage,day:day+[1,3,7,14][stage]}
 }
 }
 save()
 }
 const css=`<style>
 #isle{scroll-margin-top:100px;border:1px solid #779a992f;border-radius:24px;margin:22px 0;overflow:hidden;background:#8cb9a40e;text-align:left}
 #isle .imenu,#isle .ipicks{display:flex;flex-wrap:wrap;gap:7px;align-items:center}
 #isle .imenu{padding:14px;background:#46988c12}
 #isle button{position:relative;width:auto;padding:8px 13px;min-height:44px;line-height:1.5;background:#e3f3ee;color:#104d4c;border-radius:14px;font-size:16px;border:1px solid #89bab1;white-space:normal}
 #isle button[aria-pressed=true],#isle button.igo{background:#125f58;color:white}
 #isle button:focus-visible{outline:3px solid #e89920;outline-offset:2px}
 #isle .ibody{padding:clamp(12px,3vw,24px)}
 #isle h2,#isle h3,#isle p{margin:6px 0 12px;line-height:1.55;text-align:left}
 #isle .iline{border-bottom:1px solid #91afa755;padding:10px 0;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
 #isle .inote{background:#fff0cb;color:#56370b;border-radius:12px;padding:14px;overflow-wrap:anywhere}
 #isle .ipicks button{font-size:22px;min-width:45px}
 #isle summary{cursor:pointer;padding:10px 0}
 #isle .iforest{padding:16px;border-radius:20px;background:linear-gradient(#c2edff 65%,#b2dd95 65%);font-size:clamp(22px,4vw,38px);text-align:center}
 </style>`
 function button(label,action,extra=''){return `<button type="button" onclick="${action}" ${extra}>${label}</button>`}
 function map(){
 const names=syllabus(),counts=availableGames(),icons=['🔬','🌱','🚉','🏡','🕰️','🏪','🏛️','🚀']
 const ids=[5,24,25,26,27,28,29,30],wins=Object.keys(data.won)
 const slots=ids.map((id,i)=>{
 const [n,total]=counts[id]||[wins.filter(k=>k.startsWith(id+'.')).length,[5,9,7,5,9,6][i-2]]
 return {id,n,total,icon:icons[i],name:names[id][0].slice(4)}
 })
 const built=slots.filter(s=>s.n).length,due=Object.entries(data.review).filter(([k,r])=>!k.startsWith("25.")&&r.day<=challengeDay()).length
 const tabs=[t('🏝️ My island','🏝️ මගේ දූපත'),t('🧩 Rescue','🧩 නැවත පුහුණුව')+(due?' · '+due:''),t('🎓 Little Teacher','🎓 පුංචි ගුරුතුමා'),t('🏅 Badges','🏅 පදක්කම්')]
 const menu=tabs.map((x,j)=>button(x,'island.choose('+j+')','aria-pressed="'+(tab===j)+'"')).join('')
 const c=school.me?.community
 const forest=Number.isFinite(c?.trees)&&c.trees>=0?`<h3>${t('Our class forest','අපේ පන්තියේ වනය')} · ${c.trees} 🌱</h3><div class="iforest">${'🌳'.repeat(Math.min(8,Math.floor(c.trees/5)))||'🌱'}${c.trees>=20?'🌷':''}${c.trees>=50?'🌲':''}${c.trees>=100?'🦋':''}${c.trees>=200?'🏞️':''}</div><p>${t('Each distinct report activity completed by a classmate adds a seedling.','පන්තියේ එක් එක් සිසුවා වාර්තාවට අදාළ ක්‍රියාකාරකමක් මුල් වරට අවසන් කළ විට පැළයක් එකතු වේ.')} 20 🌷 · 50 🌲 · 100 🦋 · 200 🏞️</p>`:''
 let body=''
 if(tab===0)body=world.show()+forest
 if(tab===1){
 const entries=Object.entries(data.review).filter(([k])=>!k.startsWith("25.")).sort((a,b)=>a[1].day-b[1].day)
 body='<h3>'+t('Mistake Rescue Centre','වරදුණු තැන් හදාගමු')+'</h3><p>'+t('Try a similar mission now or come back when it is due. Reviews are spaced 1, 3, 7 and 14 days apart.','දැන්ම හෝ නියමිත දින නැවත පුහුණු වන්න. පුහුණු වාර අතර පරතරය දින 1, 3, 7 හා 14 යි.')+'</p>'
 body+=entries.map(([k,r])=>{
 const [id,i]=k.split('.').map(Number),left=r.day-challengeDay()
 return '<div class="iline"><b>'+names[id][0].slice(4)+' · '+(i+1)+'</b><span>'+r.stage+'/4 · '+(left<=0?t('Ready','අද පුහුණු වෙමු'):t('Days left ','තව දින ')+left)+'</span>'+button(t('Try','උත්සාහ කරමු'),'fieldTrips.rescue('+id+','+i+')')+'</div>'
 }).join('')||t('No reviews yet. Missed practice missions will appear here.','දැනට නැවත පුහුණු වීමට ගැටලු නැත.')
 }
 if(tab===2)body=teach()
 if(tab===3)body=[['🌱',built>0,t('First building','පළමු ගොඩනැඟිල්ල')],['💪',data.fixes>0,t('Correct a mistake on retry','නැවත උත්සාහ කර වරදක් නිවැරදි කරන්න')],['🎓',data.teaching,t('Explain a rounding error','වටයීමේ වරදක් පැහැදිලි කරන්න')],['⭐',wins.length>=10,t('Solve 10 different missions','වෙනස් මෙහෙයුම් 10ක් විසඳන්න')],['🌏',built===8||built===7&&!counts[25][0]&&wins.some(k=>k.startsWith('25.')),t('Build all eight landmarks','ස්ථාන අටම ගොඩනඟන්න')],['🏆',wins.filter(k=>!k.startsWith('25.')).length===36,t('Solve all 36 practice missions','පුහුණු මෙහෙයුම් 36ම විසඳන්න')]].map(([icon,on,label])=>'<div class="iline">'+icon+' '+label+'<b>'+(on?'✓ '+t('Earned','ලැබුණා'):'○')+'</b></div>').join('')
 return css+'<div id="isle"><div class="imenu">'+menu+'</div><div class="ibody" aria-live="polite">'+(c?.note?'<p class="inote">💌 <b>'+t('From your teacher','ගුරුවරයාගෙන්')+'</b><br>'+esc(c.note)+'</p>':'')+body+'<small id="worldStatus">'+status()+'</small></div></div>'
 }
 function teach(){
 if(!task){
 const h=1+Math.floor(Math.random()*8),up=Math.random()<.5
 task={n:h*100+(up?60:30)+Math.floor(Math.random()*5)+(up?0:5),right:(h+Number(up))*100,guess:(h+Number(!up))*100,step:0,slot:Math.floor(Math.random()*3)}
 }
 const {n,guess,right,slot,step}=task
 const labels=[t('Use the units digit','එකස්ථානයේ ඉලක්කම බලමු'),t('Always round up','හැම විටම ඉහළ අගයට වටයමු')]
 labels.splice(slot,0,t('Use the tens digit','දහයස්ථානයේ ඉලක්කම බලමු'))
 return '<h3>'+t('Help Kavindu round to the nearest 100','ආසන්න 100ට වටයන්න කවිඳුට උදවු කරමු')+'</h3><p>👦 '+t('I used the units digit.','මම බැලුවේ එකස්ථානයේ ඉලක්කම.')+' '+n+' ≈ '+guess+'</p>'+
 (step===2?'<p>⭐ '+t('The tens digit is ','දහයස්ථානයේ ඉලක්කම ')+String(n)[1]+'. '+n+' ≈ '+right+'</p>'+button(t('Another example','තවත් උදාහරණයක්'),'island.explain(3)'):t('What advice would you give?','ඔබ දෙන උපදෙස කුමක් ද?')+'<div class="imenu">'+labels.map((x,j)=>button(x,'island.explain('+j+')')).join('')+'</div>'+(step?t('Which digit is just to the right of hundreds?','සියස්ථානයට දකුණු පසින් ඊළඟට ඇත්තේ කුමන ස්ථානය ද?'):''))+'<br>'
 }
 function paint(){const el=$('#isle');if(el)el.outerHTML=map()}
 function choose(j){tab=j;paint();$('#isle .imenu button[aria-pressed=true]')?.focus({preventScroll:true})}
 function explain(j){if(j===3)task=null;else if(j===task.slot){task.step=2;data.teaching=true;save()}else task.step=1;paint()}
 return {map,mark,buddy,choose,world,connect,explain}
})()

restorePage()
island.connect()
railway.sync(true)
// Optional enhancement. Keep ordinary navigation usable even if the bundle fails.
const trailScript=document.createElement('script')
trailScript.src='js/trail-ui.js?v=3'
document.head.appendChild(trailScript)