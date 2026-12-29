// One saved player per browser. Questions store numbers, never translated UI.
const key = 'dp.g6.detective.v1'
const rand = (a,b) => a+Math.floor(Math.random()*(b-a+1))
const range = n => Array.from({length:n},(_,i)=>i)
function shuffle(a){
  for(let i=a.length-1;i>0;i--){
    const j=rand(0,i)
    ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const units = ['','one','two','three','four','five','six','seven','eight','nine']
const su = ['','එක','දෙක','තුන','හතර','පහ','හය','හත','අට','නවය']
const sh = ['','එක්සිය','දෙසිය','තුන්සිය','හාරසිය','පන්සිය','හයසිය','හත්සිය','අටසිය','නවසිය']
const total=7
// Read each three-digit group before its scale, as in the Grade 6 module.
const enTens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety']
const enTeens=['ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen']
const siTeens=['දහය','එකොළහ','දොළහ','දහතුන','දහහතර','පහළොව','දහසය','දහහත','දහඅට','දහනවය']
const siWhole=['','','විස්ස','තිහ','හතළිහ','පනහ','හැට','හැත්තෑව','අසූව','අනූව']
const siTens=['','','විසි','තිස්','හතළිස්','පනස්','හැට','හැත්තෑ','අසූ','අනූ']
// A group that introduces a scale has a different ending from a standalone number.
const scaleTeens=['දස','එකොළොස්','දොළොස්','දහතුන්','දහහතර','පහළොස්','දහසය','දහහත්','දහඅට','දහනව']
const beforeScale=['','එක්','දෙ','තුන්','හතර','පන්','හය','හත්','අට','නව']
function groupName(g,scale){
  const h=Math.floor(g/100),r=g%100,d=Math.floor(r/10),u=g%10
  const en=r<10?units[u]:r<20?enTeens[u]:[enTens[d],units[u]].filter(Boolean).join('-')
  const one=scale?beforeScale[u]:su[u]
  const tail=r<10?one:r<20?(scale?scaleTeens:siTeens)[u]:u?siTens[d]+' '+one:scale?siTens[d]:siWhole[d]
  const hundred=h===1&&!r?'සිය':sh[h]
  const prefix=hundred+(h&&!r&&!scale?'ය':'')
  return t([h?units[h]+' hundred':'',en].filter(Boolean).join(' '),
    [prefix,tail].filter(Boolean).join(' '))
}
function bigWords(n){
  if(!n)return t('zero','බිංදුව')
  return [1e9,1e6,1000,1].map((k,i)=>{
    const g=Math.floor(n/k)%1000
    if(!g)return ''
    // End an exact multiple with the full scale name. Skip empty groups.
    const scales=n%k===0?['බිලියනය','මිලියනය','දහස','']:['බිලියන','මිලියන','දහස්','']
    const scale=t(['billion','million','thousand',''][i],scales[i])
    return [groupName(g,scale),scale].filter(Boolean).join(' ')
  }).filter(Boolean).join(' ')
}
function reading(m,i){
  const group=()=>rand(100,999)
  const top=i<2?rand(1,9):group()
  const million=m===5?top:i===1?0:group()
  const thousand=i===2?0:group()
  const end=i===0?rand(1,9):group()
  const n=(m===6?top*1e9:0)+million*1e6+thousand*1000+end
  const shift=x=>x%10===9?-1:1
  const options=[n,n+shift(end),n+shift(thousand)*1000,n+shift(top)*(m===6?1e9:1e6)]
  return {n,answer:n,options:shuffle(options)}
}
let soundOn=true, audioContext
try {soundOn=localStorage.getItem('dp.passSound')!=='off'} catch {}
function toggleSound(){
  soundOn=!soundOn
  try {localStorage.setItem('dp.passSound',soundOn?'on':'off')}catch{}
  render()
}
function successSound(){
  celebrateRound()
  if(!soundOn)return
  try {
    audioContext ||= new (window.AudioContext||window.webkitAudioContext)()
    const ctx=audioContext
    ctx.resume().catch(()=>{})
    // Short rising bubble sound, triggered by the submit gesture.
    for(const delay of [0,.13]){
      const start=ctx.currentTime+delay, osc=ctx.createOscillator(), gain=ctx.createGain()
      osc.frequency.setValueAtTime(delay?580:380,start)
      osc.frequency.exponentialRampToValueAtTime(delay?1230:850,start+.085)
      gain.gain.setValueAtTime(0,start)
      gain.gain.linearRampToValueAtTime(.085,start+.009)
      gain.gain.exponentialRampToValueAtTime(.0001,start+.26)
      osc.connect(gain).connect(ctx.destination)
      osc.start(start);osc.stop(start+.28)
    }
  }catch{}
}
const words=bigWords
const titles = () => [
  t('Hidden numbers','සැඟවුණු සංඛ්‍යා'),t('Groups & number names','ඉලක්කම් කාණ්ඩ හා සංඛ්‍යා නාම'),
  t('Decode the clues','ඉඟි කියවමු'),t('Digit values','ඉලක්කමකින් නිරූපිත අගය'),
  t('Greatest & smallest','විශාලතම හා කුඩාම සංඛ්‍යා'), t('Reading millions','මිලියන සහිත සංඛ්‍යා කියවමු'), t('Reading billions','බිලියන සහිත සංඛ්‍යා කියවමු')]
function generate(m){
  if(m>=5)return range(5).map(i=>reading(m,i))
  const used=new Set()
  return range(5).map(i=>{
    let n
    do {
      n= m===1 && i%2===0 ? rand(10**(6+i),10**(7+i)-1)
        : m===1||m===2 ? rand(1,9)*1000+(i%2?rand(1,9)*100:0)+rand(1,9)
        : rand(10**(7+i),10**(8+i)-1)
    }while(used.has(n))
    used.add(n)
    if(m===0){
      const len=[4,5,6,8,10][i], stride=i%2?12:1
      const start=rand(0,11)*(stride===1?12:1)+rand(0,12-len)*stride
      const cells=range(144).map(()=>rand(0,6)?rand(0,9):null)
      const path=range(len).map(k=>start+k*stride)
      cells[start]=rand(1,9)
      for(const j of path) if(cells[j]===null)cells[j]=rand(0,9)
      return {cells,path,answer:path.map(j=>cells[j]).join('')}
    }
    if(m===1 && i%2===0){
      const s=String(n), correct=fmt(n)
      return {n,answer:correct,options:shuffle([correct,...[1,2,4].map(k=>fmt(s.slice(0,-k))+' '+s.slice(-k))])}
    }
    if(m===1||m===2){
      const options=[n]
      while(options.length<4){
        const x=rand(1,9)*1000+rand(0,9)*100+rand(1,9)
        if(!options.includes(x))options.push(x)
      }
      return {n,answer:n,options:shuffle(options)}
    }
    if(m===3){
      const power=[3,5,6,9,11][i], base=10**power
      const digit=rand(1,9)
      n+=(digit-Math.floor(n/base)%10)*base
      const answer=digit*base
      return {n,power,digit,answer,options:shuffle([answer,digit,digit*base/10,digit*base*10])}
    }
    const set=new Set()
    while(set.size<4)set.add(n-rand(0,999))
    const options=[...set], greatest=i%2===0
    return {greatest,options,answer:greatest?Math.max(...options):Math.min(...options)}
  })
}
function fresh(){
  return {name:'',history:range(total).map(()=>[]),round:null,date:''}
}
let game=fresh(), storageError=false
try { game=JSON.parse(school.read(key))||fresh() } catch {storageError=true}
while(game.history.length<total)game.history.push([])
const completed = () => game.history.filter(h=>h.length>0).length
function save(){
  if(game.round&&!game.round.done&&page===6)game.round.updated=Date.now()
  try {school.write(key,JSON.stringify(game)); storageError=false}
  catch {storageError=true}
}
function update(){save();render()}
function begin(m){
  if((m!==completed()&&!(school.student&&m<completed())&&m!==game.round?.m)||m>=total||game.round&&!game.round.done)return
 if(howToPlay.open('grid',m,()=>begin(m)))return
  const previous=game.round
  let questions=generate(m)
  if(previous?.m===m){
    const seen=new Set(previous.questions.map(q=>q.answer))
    for(let i=0;i<5;i++){
      while(seen.has(questions[i].answer))questions[i]=generate(m)[i]
      seen.add(questions[i].answer)
    }
  }
  game.round={m,questions,answers:Array(5).fill(null),index:0,start:null,done:false}
  update()
}
function answer(value){
  const r=game.round
  if(r.done)return
  r.questions[r.index].lang=si?"si":"en"
  r.answers[r.index]=value
  r.start=null
  update()
}
function pickCell(j){
  const r=game.round, q=r.questions[r.index], a=r.start
  if(r.done||q.cells[j]===null)return
  if(a===null||j<=a){
    r.start=j;r.answers[r.index]=null;update();return
  }
  const step=Math.floor(a/12)===Math.floor(j/12)?1:(j-a)%12===0?12:0
  if(step){
    const path=range((j-a)/step+1).map(k=>a+step*k)
    if(path.every(k=>q.cells[k]!==null)){
      q.selection=path
      answer(path.map(k=>q.cells[k]).join(''));return
    }
  }
  r.start=j;update()
}
function missionDetails(r){
 return r.questions.map((q,i)=>{
    const {answer,lang,cells,...params}=q
    if(cells)params.grid=cells.map(n=>n??'_').join('')
    const concept=['grid',typeof answer==='string'?'grouping':'reading','numerals','digit-value','comparison','millions','billions'][r.m]
    return [lang??(si?'si':'en'),concept,r.answers[i],answer,r.answers[i]===answer,false,params]
  })
}
function submitMission(){
  const r=game.round
  if(r.done||r.answers.includes(null))return
  r.done=true
  r.score=r.questions.reduce((s,q,i)=>s+20*(r.answers[i]===q.answer),0)
  game.history[r.m].push(r.score)
  school.record('detective',r.m,r.score,false,0,{},missionDetails(r))
  successSound()
  if(completed()===total)game.date=new Date().toLocaleDateString('en-GB')
  update()
}
function results(){
  const all=game.history.flat(),avg=a=>a.reduce((x,y)=>x+y,0)/a.length
  const first=avg(game.history.map(h=>h[0])),overall=avg(all)
  const mark=Math.round(.5*first+.3*overall+20)
  return {first,overall,mark,count:all.length,stars:1+[65,75,85,95].filter(x=>mark>=x).length}
}
const pathLabels=()=>[t('First Term','පළමු වාරය'),t('Module 01','මොඩියුලය 01'),t('01. Place Value','01. ස්ථානීය අගය')]
const gameName=()=>t('Number Detective','සංඛ්‍යා රහස් පරීක්ෂක')
function jump(i){game.round.index=i;game.round.start=null;update()}
function register(event){
  event.preventDefault()
  const name=document.getElementById('student').value.trim()
  if(name){game.name=name;update()}
}
function restart(){
  if(school.student){game.round=null;update();return}
  if(confirm(t('Start again and clear this report? Download it first.','නැවත ආරම්භ කළ විට වාර්තාව මැකේ. එය බාගත කර අවසන්ද?'))){
    game=fresh();update()
  }
}
function questionText(q,m){
  if(m>=5)return fmt(q.n)
  if(!m)return t('Find ','සොයන්න — ')+fmt(q.answer)
  if(m===1)return q.options.includes(q.n)?t('Choose the number written in words. ','මේ සංඛ්‍යාව වචනවලින් ලියා ඇති පිළිතුර තෝරන්න. ')+fmt(q.n):
    t('Group the digits in threes from the right — ','දකුණේ සිට ඉලක්කම් තුන බැගින් වෙන් කරන්න — ')+q.n
  if(m===2)return t('Choose the matching number in digits.','වචනවලින් දී ඇති සංඛ්‍යාව ඉලක්කම්වලින් නිවැරදිව දැක්වෙන පිළිතුර තෝරන්න.')+'<br>'+words(q.n)
  if(m===3){
    const s=fmt(q.n),i=s.length-1-q.power-Math.floor(q.power/3)
    return t('What value does the highlighted digit represent?','පාට කළ ඉලක්කමෙන් නිරූපිත අගය කීයද?')+
      '<br><span class="number">'+s.slice(0,i)+'<mark>'+s[i]+'</mark>'+s.slice(i+1)+'</span>'
  }
  return q.greatest?t('Select the greatest number.','විශාලතම සංඛ්‍යාව තෝරන්න.'):t('Select the smallest number.','කුඩාම සංඛ්‍යාව තෝරන්න.')
}
function showValue(v,m){
  return m>=5?bigWords(v):m===1&&typeof v==='number'?words(v):typeof v==='string'&&v.includes(' ')?v:fmt(v)
}
function grid(q,selected,start){
  return '<div class="puzzle">'+q.cells.map((v,j)=>v===null?'<i></i>':
    btn(v,'pickCell('+j+')',j===start||selected!==null&&q.selection?.includes(j)?'chosen':'')).join('')+'</div>'
}
function play(r){
  const {index:i,m,answers:a}=r,q=r.questions[i]
  const controls=m===0?'<p>'+t('Tap the first digit, then the last. Use one straight row to the right or one column down. Do not skip squares.','එකම පේළියක දකුණට හෝ එකම තීරුවක පහළට සොයන්න. කොටු මඟ නොහැර පළමු ඉලක්කමත් ඉන්පසු අවසාන ඉලක්කමත් ඔබන්න.')+'</p>'+
    grid(q,a[i],r.start)+'<b>'+t('Selection','තේරීම')+' · '+(a[i]===null?'…':fmt(a[i]))+'</b>':
    '<div class="choices">'+q.options.map((v,k)=>btn(showValue(v,m),'answer(game.round.questions['+i+'].options['+k+'])',v===a[i]?'chosen':'')).join('')+'</div>'
  return '<div class="panel case playing">'+playToolbar('grid',m)+'<strong>'+titles()[m]+' · '+t('Attempt ','උත්සාහය ')+(game.history[m].length+1)+'</strong>'+
    questionRail(i,a.map(v=>v!==null),'jump')+
    (m>=5?'<p>'+t('Choose the correct number name.','මේ සංඛ්‍යාව වචනවලින් නිවැරදිව ලියා ඇති පිළිතුර තෝරන්න.')+'</p>':'')+'<h3 class="playPrompt">'+questionText(q,m)+'</h3>'+controls+'<div class="playActions">'+
    (i?btn('← '+t('Back','ආපසු'),'jump('+(i-1)+')'):'')+
    (i<4?btn(t('Next','ඊළඟ')+' →','jump('+(i+1)+')','go'):'')+
    (!a.includes(null)?btn(t('Submit all 5','පිළිතුරු 5ම යවන්න'),'submitMission()','go'):
     i===4?btn(t('Go to unanswered','පිළිතුරු නොදුන් ප්‍රශ්නයට'),'jump('+a.indexOf(null)+')','go'):'')+
    '</div><p>'+t('You can change any answer before submitting.','යැවීමට පෙර ඕනෑම පිළිතුරක් වෙනස් කළ හැකියි.')+'</p></div>'
}
function explanation(q,m){
  if(m>=5)return [1e9,1e6,1e3,1].map(k=>Math.floor(q.n/k)%1000*k).filter(Boolean).map(fmt).join(' + ')
  if(!m)return t('Row, column','පේළිය, තීරුව')+' · '+[q.path[0],q.path.at(-1)].map(j=>'('+(Math.floor(j/12)+1)+', '+(j%12+1)+')').join(' → ')
  if(m===3)return q.digit+' × '+fmt(10**q.power)+' = '+fmt(q.answer)
  if(m===4)return [...q.options].sort((a,b)=>a-b).map(fmt).join(' < ')
  if(typeof q.answer==='string')return t('Start at the right and separate each group of three.','දකුණේ සිට තුන බැගින් කාණ්ඩ වෙන් කරන්න.')
  return fmt(q.n)+' = '+[Math.floor(q.n/1000)*1000,Math.floor(q.n/100)%10*100,q.n%10].filter(Boolean).map(fmt).join(' + ')
}
function review(r){
  return '<div class="panel"><h2>'+titles()[r.m]+'</h2>'+resultBand(r.score,r.questions.filter((q,i)=>q.answer===r.answers[i]).length,r.questions.length)+'<p>'+
    (r.score===100?t('Mission complete!','මෙහෙයුම සාර්ථකයි!'):t('Review your answers. Retrying is optional.','පිළිතුරු පරීක්ෂා කර බලන්න. කැමති නම් නැවත උත්සාහ කරන්න.'))+'</p>'+
    r.questions.map((q,i)=>'<div class="clue '+(q.answer===r.answers[i]?'reviewRight':'reviewWrong')+'"><b>'+(q.answer===r.answers[i]?'✓ ':'✗ ')+(i+1)+'. '+questionText(q,r.m)+'</b><p>'+
      t('Your answer','ඔබේ පිළිතුර')+' · '+showValue(r.answers[i],r.m)+'</p><strong>'+
      t('Correct answer','නිවැරදි පිළිතුර')+' · '+showValue(q.answer,r.m)+'</strong><p>'+explanation(q,r.m)+'</p></div>').join('')+
    (completed()<total?btn(t('Next mission →','ඊළඟ මෙහෙයුම →'),'begin('+completed()+')','go'):'')+
    btn(t('Retry with new numbers','අලුත් සංඛ්‍යා සමඟ නැවත උත්සාහ කරන්න'),'begin('+r.m+')')+'</div>'
}
function missionList(){
 if(game.round?.done){game.round=null;save();if(page===6)render()}
}
function dashboard(){
  return '<div class="panel"><h2>🔎 '+gameName()+'</h2><p>'+t('Submit all five answers to see your score and continue. You can also retry with new numbers.','පිළිතුරු පහම යැවූ පසු ලකුණු බලලා ඊළඟ මෙහෙයුමට යන්න. කැමති නම් අලුත් සංඛ්‍යා සමඟ නැවත උත්සාහ කරන්න.')+'</p>'+
    (game.name?'':'<form onsubmit="register(event)"><label>'+t('Your full name','ඔබේ සම්පූර්ණ නම')+' <input id="student" maxlength="150" pattern=".*\\S.*" required></label> <button class="go">'+t('Join the case','අරඹමු')+'</button></form>')+
    '<div class="selectGrid missionPicks">'+titles().map((title,i)=>gamePick({
      index:i,icon:['🔍','🧩','🗝️','🔢','⚖️','🌍','🪐'][i],title,description:t('5 questions','ප්‍රශ්න 5ක්'),
      scores:game.history[i],locked:i>completed(),blocked:!game.name||(!school.student&&i<completed()&&game.round?.m!==i),
      action:'begin('+i+')',level:[0,0,1,1,1,2,2][i]
    })).join('')+'</div>'+(game.name&&completed()===total?report():'')+'</div>'
}
function availableGames(){
 const practice=pv.progress(),academy=farm.progress()
 return {25:railway.progress(),5:[practice.done+Number(completed()===total),practice.size+1],24:[academy.done,academy.size]}
}
function starCount(score){return score>=90?3:score>=75?2:score>=50?1:0}
function scoreLabel(score,timed=false){
 return timed?score+t(' solved','ක් නිවැරදියි'):Number(score.toFixed(1))+'%'
}
function progressData(){
 const tree=syllabus(),topics=availableGames(),best=[]
 function add(area,names,histories){
  histories.forEach((scores,i)=>{
   if(!scores.length)return
   const timed=area==='place'&&i===10,score=Math.max(...scores)
   best.push({unit:({detective:5,place:5,farm:24,rail:25})[area],name:names[i],score,timed,tries:scores.length,stars:timed?0:starCount(score)})
  })
 }
 const labels={rail:railway.names(),detective:titles(),place:pv.names().map(r=>r[1]),farm:farm.names()}
 add('detective',labels.detective,game.history)
 add('place',labels.place,pv.histories())
 add('farm',labels.farm,farm.histories())
 add('rail',railway.names(),railway.histories())
 const modules=tree[3][1].map(id=>{
  const ids=tree[id][1]
  const [done,size]=ids.reduce(([d,s],n)=>[d+(topics[n]?.[0]||0),s+(topics[n]?.[1]||0)],[0,0])
  return {name:tree[id][0],done,size,ids}
 })
 const done=modules.reduce((a,m)=>a+m.done,0),size=modules.reduce((a,m)=>a+m.size,0)
 const stars=best.reduce((a,r)=>a+r.stars,0),perfect=best.filter(r=>!r.timed&&r.score===100).length
 const awards=[
 ['🌱',t('First steps','පළමු පියවර'),best.length>0,t('Finish one activity','එක් ක්‍රියාකාරකමක් අවසන් කරන්න')],
 ['🎯',t('Perfect score','සම්පූර්ණ ලකුණු'),perfect>0,t('Score 100% once','වරක් 100% ලබාගන්න')],
 ['⭐',t('Star collector','තරු එකතුව'),stars>=10,t('Earn 10 stars','තරු 10ක් දිනාගන්න')],
 ['🏆',t('Trail champion','මාවතේ ශූරයා'),done===size&&size>0,t('Finish all available games','දැනට ඇති සියලු ක්‍රීඩා අවසන් කරන්න')]]
 awards.push(...island.world.badges().slice(1))
 const recent=school.recent().map(x=>({...x,name:labels[x.area]?.[x.game],result:scoreLabel(x.score,x.area==='place'&&x.game===10),date:new Date(x.created_at).toLocaleString('en-GB',{timeZone:'Asia/Colombo',dateStyle:'short',timeStyle:'short'})}))
 return {tree,topics,best,modules,done,size,stars,perfect,awards,recent,pct:Math.round(100*done/size)}
}
function progressPage(){
 const {tree,topics,best,modules,done,size,stars,perfect,awards,recent,pct}=progressData()
 const soon=t('Coming soon','ළඟදීම'),practiceLabel=t('Practice','පුහුණුව')
 function scores(id){
 const rows=best.filter(r=>r.unit===id)
 return rows.length?`<details class="studyBlock"><summary>${t('Personal bests','හොඳම ප්‍රතිඵල')} · ${rows.length}</summary>
 <p>${t('Best scores earn stars at 50%, 75% and 90%. Timed games count correct answers only.','හොඳම ලකුණු අනුව 50%, 75% හා 90% සීමාවලදී තරු ලැබේ. කාලය සීමිත ක්‍රීඩාවේ ගණන් ගන්නේ නිවැරදි පිළිතුරු පමණයි.')}</p>
 ${rows.map(r=>`<div class="studyLine"><span>${esc(r.name)}<small>${t('Attempts','උත්සාහ')} · ${r.tries}</small></span><b>${'★'.repeat(r.stars)} ${scoreLabel(r.score,r.timed)}</b></div>`).join('')}</details>`:''
 }
 const list=modules.map(m=>`<div class="studyBlock"><div class="studyLine"><h3>${m.name}</h3><b>${m.size?Math.round(100*m.done/m.size)+'%':practiceLabel}</b></div>
 ${m.size?`<progress value="${m.done}" max="${m.size}" aria-label="${m.name}"></progress>`:''}
 ${m.ids.map(id=>`<div class="studyLine topicLine">${btn(tree[id][0]+' →','go('+id+')')}<b>${topics[id]?topics[id].join(' / ')+' · '+Math.round(100*topics[id][0]/topics[id][1])+'%':fieldTrips.status(id)}</b></div>${scores(id)}`).join('')}</div>`).join('')
 return `<div class="studentReport">
 <div class="studyHero"><div class="studyRing" style="--pct:${pct}%"><b>${pct}%</b></div><div><small>${esc(school.me?.name||game.name)}</small><h1>${t('My progress','මගේ ප්‍රගතිය')}</h1><p>${done} / ${size} ${t('available games completed','ක්‍රීඩා අවසන් කර ඇත')}</p></div>
 ${btn('↓ '+t('Download PDF','PDF බාගන්න'),'progressPDF()')}</div>
 <div class="resultSwitch" role="group" aria-label="${t('Results','ප්‍රතිඵල')}">
 <button aria-pressed="true" aria-controls="overallResults" onclick="showResults(this)">${t('Overall results','සමස්ත ප්‍රතිඵල')}</button>
 <button aria-pressed="false" aria-controls="unitResults" onclick="showResults(this)">${t('Unit-wise results','ඒකක අනුව ප්‍රතිඵල')}</button></div>
 <div class="resultsPanel" id="overallResults">
 <div class="studyStats">${[['⭐',stars,t('Stars','තරු')],['🎯',perfect,t('Perfect scores','සම්පූර්ණ ලකුණු')],['🏅',awards.filter(x=>x[2]).length+' / '+awards.length,t('Badges','පදක්කම්')]].map(([icon,value,label])=>`<div>${icon} <b>${value}</b><small>${label}</small></div>`).join('')}</div>
 <p>${t('Each game counts once. Finish all seven detective missions to complete that game. Practice does not change completion.','එක් ක්‍රීඩාවක් ගණන් ගන්නේ එක් වරයි. රහස් පරීක්ෂක ක්‍රීඩාව අවසන් කිරීමට මෙහෙයුම් හතම අවසන් කරන්න. පුහුණුවෙන් ප්‍රගති ප්‍රතිශතය වෙනස් නොවේ.')}</p>
 <div class="studyColumns"><div><h2>${t('Recent activity','මෑත ක්‍රියාකාරකම්')}</h2><div class="studyBlock">${recent.map(r=>`<div class="studyLine"><span>${esc(r.name)}<small>${r.practice?t('Practice · ','පුහුණුව · '):''}${r.date}</small></span><b>${r.result}</b></div>`).join('')||t('Finish a game to see your results here.','ක්‍රීඩාවක් අවසන් කළ විට ප්‍රතිඵල මෙහි දිස් වේ.')}</div>
 </div><div><h2>${t('My badges','මගේ පදක්කම්')}</h2><div class="studyBlock">${awards.map(([icon,name,won,hint])=>`<div class="studyLine"><span>${won?icon:'🔒'} ${name}<small>${hint}</small></span>${won?'✓':''}</div>`).join('')}</div></div></div>
 </div><div class="resultsPanel" id="unitResults" hidden>
 <p>${t('Each unit shows games completed out of the total. Open Personal bests to see your marks and attempts.','එක් එක් ඒකකයේ මුළු ක්‍රීඩා ගණනින් ඔබ අවසන් කළ ගණන මෙහි දැක්වෙනවා. ලකුණු සහ උත්සාහ ගණන බලන්න “හොඳම ප්‍රතිඵල” ඔබන්න.')}</p>
 <div><h2>${tree[3][0]}</h2>${list}
 ${[20,21].map(id=>`<div class="studyLine studyBlock"><b>${tree[id][0]}</b><span>${soon}</span></div>`).join('')}</div>
 </div></div>`
}
function showResults(button){
 for(const item of button.parentElement.children){
 item.setAttribute('aria-pressed',String(item===button))
 document.getElementById(item.getAttribute('aria-controls')).hidden=item!==button
 }
}
function resultBand(score,correct,count,timed=false){
 const rate=count?Math.round(timed?100*correct/count:score):0
 return `<div class="studyHero roundSummary"><div class="studyRing" style="--pct:${rate}%"><b>${count?(timed?correct+'/'+count:scoreLabel(score)):'—'}</b></div>
 <div><b>${!count?t('No answers submitted','පිළිතුරු ලබා දී නැහැ'):correct===count?t('Excellent work!','හරිම අගෙයි!'):t('Review your answers','පිළිතුරු පරීක්ෂා කරමු')}</b>
 <p>${t('Correct','නිවැරදි')} ${correct} / ${count} · ${t('To review','නැවත බලන්න')} ${count-correct}</p></div>
 ${count>correct?`<button aria-pressed="false" onclick="filterReview(this)">${t('Show mistakes','වැරදුණු පිළිතුරු බලන්න')}</button>`:''}</div>`
}
function filterReview(button){
 const hide=button.getAttribute('aria-pressed')!=='true'
 button.setAttribute('aria-pressed',String(hide))
 button.textContent=hide?t('Show all answers','සියලු පිළිතුරු බලන්න'):t('Show mistakes','වැරදුණු පිළිතුරු බලන්න')
 button.closest('.panel').querySelectorAll('.reviewRight').forEach(row=>row.hidden=hide)
}
function catalog(){
  if(page===2)return progressPage()
  if(page===5)return pv.menu()
  const r=game.round
  return (storageError?'<p>'+t('Progress cannot be saved on this device.','මෙම උපාංගයේ ප්‍රගතිය සුරැකිය නොහැක.')+'</p>':'')+
    (page>6?pv.view():!r?dashboard():'<div class="row"><strong>🔎 '+esc(game.name)+'</strong>'+t('Mission ','මෙහෙයුම ')+(r.m+1)+'/7</div>'+
    (!r.done?play(r):(completed()===total?report():'')+review(r)+(completed()===total?'':btn(t('All missions','සියලු මෙහෙයුම්'),'missionList()'))))
}
function cardData(){
  const s=results(),weak=game.history.findIndex(h=>h[0]===Math.min(...game.history.map(a=>a[0])))
  return {
    heading:t('Mathematics progress report','ගණිතය • ප්‍රගති වාර්තාව'),
    subject:t('Grade 6   /   First Term   /   Module 01   /   Place Value','6 ශ්‍රේණිය   /   පළමු වාරය   /   මොඩියුලය 01   /   ස්ථානීය අගය'),
    label:t('Final score','අවසන් ලකුණු'),mark:s.mark+' / 100',stars:'★'.repeat(s.stars)+'☆'.repeat(5-s.stars),
    message:t('Well done! You completed all seven missions.','බොහොම හොඳයි! ඔයා මෙහෙයුම් හතම සාර්ථකව අවසන් කළා.'),
    stats:[[t('Total attempts','මුළු උත්සාහ ගණන'),s.count],[t('Retries','නැවත උත්සාහ කළ වාර ගණන'),s.count-total],
      [t('First attempt average','පළමු උත්සාහවල සාමාන්‍යය'),+s.first.toFixed(2)+'%'],
      [t('Overall average','සියලු උත්සාහවල සාමාන්‍යය'),+s.overall.toFixed(2)+'%']],
    headers:[t('Mission','මෙහෙයුම'),t('Scores in order','ලකුණු ලැබුණු පිළිවෙළ'),t('Retries','නැවත උත්සාහ')],
    advice:s.first===100?t('Every answer was correct on your first try!','ඔයා පළමු උත්සාහයේදීම හැම ප්‍රශ්නයකටම නිවැරදිව පිළිතුරු දුන්නා!'):
      t('For extra practice, revisit ','තව ටිකක් පුහුණු වෙන්න මේ මෙහෙයුම නැවත කර බලන්න — ')+titles()[weak],
    rule:t('Score = 50% of the first attempt average + 30% of the overall average + 20 points for completion.',
      'අවසන් ලකුණට පළමු උත්සාහවල සාමාන්‍යයෙන් 50%ක් සහ සියලු උත්සාහවල සාමාන්‍යයෙන් 30%ක් එකතු කරනවා. මෙහෙයුම් හතම සම්පූර්ණ කළ නිසා තවත් ලකුණු 20ක් ලැබෙනවා.')
  }
}
function editName(){
  const n=window.prompt(t('Full name for your report','වාර්තාවේ සඳහන් කළ යුතු සම්පූර්ණ නම'),game.name)
  if(n?.trim()&&n.trim().length<=150){game.name=n.trim();update()}
}
function report(){
  const d=cardData()
  return `<div class="record">
    <div class="award"><div><b>Dinuka Perera Mathematics</b>
      <h2>${d.heading}</h2><div>${d.subject}</div><h3>${esc(game.name)}</h3>${game.date}</div>
      <div class="medal">${d.label}<div>${d.mark}</div><span>${d.stars}</span></div></div>
    <h3>${d.message}</h3>
    <div class="metrics">${d.stats.map(([a,b])=>'<div><b>'+b+'</b>'+a+'</div>').join('')}</div>
    <table><thead><tr>${d.headers.map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody>
    ${game.history.map((h,i)=>'<tr><td>'+titles()[i]+'</td><td>'+h.map(x=>'<span class="'+(x===100?'win':'try')+'">'+x+'%</span>').join(' ')+'</td><td>'+(h.length-1)+'</td></tr>').join('')}
    </tbody></table>
    <p><b>${d.advice}</b></p><p>${d.rule}</p>
    ${btn(t('Download PDF','වාර්තාව බාගත කරන්න'),'downloadCard()','go')}
    ${btn(t('Edit full name','සම්පූර්ණ නම වෙනස් කරන්න'),'editName()')}
    ${(school.student?btn(t('Missions','මෙහෙයුම්'),'restart()'):btn(t('Play again','නැවත කරමු'),'restart()'))}</div>`
}
async function downloadCard(){
 const finish=school.loading(t('Preparing PDF…','PDF ගොනුව සකසමින්…'))
 try{
 await new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)))
 return await buildPDF()
 }finally{finish()}
}
async function buildPDF(){
  await document.fonts.ready
  const d=cardData(),images=[],rows=[]
  game.history.forEach((h,i)=>{
    for(let j=0;j<h.length;j+=6)rows.push([titles()[i],h.slice(j,j+6).map(x=>x+'%').join(' → '),j?'':String(h.length-1)])
  })
  for(let offset=0;offset<rows.length;offset+=9){
    const canvas=document.createElement('canvas')
    canvas.width=1240;canvas.height=1754
    const c=canvas.getContext('2d'),navy='#102f44',teal='#0b6a62',gold='#ffce60',white='#ffffff'
    function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
    function label(s,x,y,w,size=28,color=navy,align='left'){
      c.textAlign=align;c.fillStyle=color
      c.font='bold '+size+'px "DPM Sinhala", Nunito, "Abhaya Libre", sans-serif'
      c.fillText(String(s),x,y,w)
    }
    box(0,0,1240,1754,white)
    box(0,0,1240,390,navy);box(0,390,1240,12,gold)
    label('Dinuka Perera Mathematics   •   ගණිතයේ නියත A',60,70,1100,34,gold)
    label(d.heading,60,148,765,49,white)
    label(d.subject,60,209,755,27,white)
    const split=game.name.length>36?game.name.lastIndexOf(' ',Math.ceil(game.name.length/2)+8):-1
    label(split>0?game.name.slice(0,split):game.name,60,289,750,42,white)
    if(split>0)label(game.name.slice(split+1),60,345,750,42,white)
    box(850,103,330,235,teal)
    label(d.label,1015,161,300,29,white,'center')
    label(d.mark,1015,237,305,56,white,'center')
    label(d.stars,1015,301,290,46,gold,'center')
    label(d.message,60,474,1120,36,teal)
    d.stats.forEach(([name,v],i)=>{
      const x=60+i*284
      box(x,520,268,139,'#e5f4ef')
      label(v,x+134,581,242,43,teal,'center')
      label(name,x+134,630,245,24,navy,'center')
    })
    function row(items,y,bg,fg){
      box(60,y,1120,70,bg)
      label(items[0],80,y+45,375,26,fg)
      label(items[1],475,y+45,504,25,fg)
      label(items[2],1081,y+45,174,25,fg,'center')
    }
    row(d.headers,710,navy,white)
    rows.slice(offset,offset+9).forEach((r,i)=>row(r,780+i*70,i%2?white:'#eef5f6',navy))
    label(d.advice,60,1470,1120,31,teal)
    const parts=d.rule.split('. ')
    parts.forEach((s,i)=>label(s+(i<parts.length-1?'.':''),60,1537+i*45,1120,25))
    box(60,1640,1120,4,teal)
    label(gameName()+'   •   '+game.date,60,1700,900,28)
    label((images.length+1)+' / '+Math.ceil(rows.length/9),1170,1700,180,26,navy,'right')
    images.push(atob(canvas.toDataURL('image/jpeg',.94).split(',')[1]))
  }
  saveGradePDF(images,'Number-Detective.pdf')
}
function saveGradePDF(images,filename){
  const objects=['<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>']
  images.forEach((img,i)=>{
    const n=3+i*3, draw='q 595 0 0 842 0 0 cm /Card Do Q'
    objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Card '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >>',
      '<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.length+' >>\nstream\n'+img+'\nendstream',
      '<< /Length '+draw.length+' >>\nstream\n'+draw+'\nendstream')
  })
  let pdf='%PDF-1.4\n', index='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n'
  objects.forEach((obj,i)=>{
    index+=String(pdf.length).padStart(10,'0')+' 00000 n \n'
    pdf+=(i+1)+' 0 obj\n'+obj+'\nendobj\n'
  })
  pdf+=index+'trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF'
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([Uint8Array.from(pdf,x=>x.charCodeAt(0))],{type:'application/pdf'}))
  link.download=filename
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}

async function progressPDF(){
 const finish=school.loading(t('Preparing PDF…','PDF ගොනුව සකසමින්…'))
 try{
 await document.fonts.ready
 const {tree,topics,modules,best,stars,pct,done,size,perfect,recent}=progressData()
 const pages=[],navy='#16334a',teal='#116c60',gold='#ffca63'
 let c
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function line(value,x,y,font=32,color=navy,width=1070){
 c.fillStyle=color;c.font=`700 ${font}px "DPM Sinhala", Nunito, "Abhaya Libre", sans-serif`;c.fillText(String(value),x,y,width)
 }
 function sheet(label){
 const canvas=document.createElement('canvas')
 canvas.width=1240;canvas.height=1754;c=canvas.getContext('2d')
 rect(0,0,1240,1754,'white');rect(0,0,1240,244,navy);rect(0,244,1240,9,gold)
 line('DINUKA PERERA   /   MATHEMATICS      •      06',74,69,26,gold)
 line(label,74,143,52,'white')
 line(school.me?.name||game.name,74,206,32,'white',760)
 line(new Date().toLocaleDateString('en-GB',{timeZone:'Asia/Colombo'}),924,206,28,'white')
 rect(74,1634,1092,2,'#bfd9d0')
 line('ගණිතයේ නියත A',74,1698,31,teal)
 line(String(pages.length+1),1120,1698,28)
 }
 const savePage=()=>pages.push(atob(c.canvas.toDataURL('image/jpeg',.92).split(',')[1]))
 sheet(t('My progress','මගේ ප්‍රගතිය'))
 rect(74,300,1092,130,'#e5f5ef')
 line(`${pct}%   ·   ${done}/${size} ${t('games','ක්‍රීඩා')}`,100,379,42,teal,500)
 line(`${stars} ${t('stars','තරු')}   ·   ${perfect} ${t('perfect scores','සම්පූර්ණ ලකුණු')}`,635,379,30,navy,500)
 let y=494
 for(const m of modules){
 line(m.name,74,y,34,teal,820)
 line(m.size?Math.round(100*m.done/m.size)+'%':t('Practice','පුහුණුව'),990,y,31)
 y+=54
 for(const id of m.ids){
 line(tree[id][0],94,y,28,navy,820)
 line(topics[id]?.join(' / ')||t('Practice','පුහුණුව'),990,y,28)
 y+=47
 }
 y+=24
 }
 line(t('Recent activity','මෑත ක්‍රියාකාරකම්'),74,y,36,teal)
 y+=64
 for(const r of recent){
 line(r.date,75,y,24,navy,230)
 line((r.practice?t('Practice · ','පුහුණුව · '):'')+r.name,330,y,28,navy,610)
 line(r.result,966,y,27,teal,192)
 y+=60
 }
 if(!recent.length)line(t('No recent results','මෑත ප්‍රතිඵල නැත'),74,y)
 savePage()
 for(let i=0;i<best.length;i+=17){
 sheet(t('Personal bests','හොඳම ප්‍රතිඵල'))
 line(t('Activity','ක්‍රියාකාරකම'),78,333,30,teal)
 line(t('Attempts','උත්සාහ'),805,333,28,teal)
 line(t('Best','හොඳම ප්‍රතිඵලය'),973,333,28,teal)
 best.slice(i,i+17).forEach((r,j)=>{
 const y=400+j*72
 if(!(j%2))rect(72,y-46,1096,66,'#edf6f4')
 line(r.name,92,y,30,navy,675);line(r.tries,842,y,28);line(scoreLabel(r.score,r.timed),973,y,28,teal,180)
 })
 savePage()
 }
 saveGradePDF(pages,'Grade-6-progress.pdf')
 }finally{finish()}
}