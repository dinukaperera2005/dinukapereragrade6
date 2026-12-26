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
const st = ['','එක්දහස්','දෙදහස්','තුන්දහස්','හාරදහස්','පන්දහස්','හයදහස්','හත්දහස්','අටදහස්','නවදහස්']
const sh = ['','එක්සිය','දෙසිය','තුන්සිය','හාරසිය','පන්සිය','හයසිය','හත්සිය','අටසිය','නවසිය']
function words(n){
  const a=Math.floor(n/1000), b=Math.floor(n/100)%10, c=n%10
  return t(units[a]+' thousand '+(b?units[b]+' hundred ':'')+'and '+units[c],
    [st[a],sh[b],su[c]].filter(Boolean).join(' '))
}
const titles = () => [
  t('Hidden numbers','සැඟවුණු සංඛ්‍යා'),t('Groups & number names','ඉලක්කම් කාණ්ඩ හා සංඛ්‍යා නාම'),
  t('Decode the clues','ඉඟි කියවමු'),t('Digit values','ඉලක්කමකින් නිරූපිත අගය'),
  t('Greatest & smallest','විශාලතම හා කුඩාම සංඛ්‍යා')]
function generate(m){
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
  return {name:'',history:range(5).map(()=>[]),round:null,date:''}
}
let game=fresh(), storageError=false
try { game=JSON.parse(localStorage.getItem(key))||fresh() } catch {storageError=true}
const passed = () => game.history.filter(h=>h.includes(100)).length
function save(){
  try {localStorage.setItem(key,JSON.stringify(game)); storageError=false}
  catch {storageError=true}
}
function update(){save();render()}
function begin(m){
  if(m!==passed()||m>=5||game.round&&!game.round.done)return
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
function submitMission(){
  const r=game.round
  if(r.done||r.answers.includes(null))return
  r.done=true
  r.score=r.questions.reduce((s,q,i)=>s+20*(r.answers[i]===q.answer),0)
  game.history[r.m].push(r.score)
  if(passed()===5)game.date=new Date().toLocaleDateString('en-GB')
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
  if(confirm(t('Start again and clear this report? Download it first.','නැවත ආරම්භ කළ විට වාර්තාව මැකේ. එය බාගත කර අවසන්ද?'))){
    game=fresh();update()
  }
}
function questionText(q,m){
  if(!m)return t('Find ','සොයන්න — ')+fmt(q.answer)
  if(m===1)return q.options.includes(q.n)?t('Choose the name of ','වචනයෙන් ලියූ විට — ')+fmt(q.n):
    t('Group the digits in threes from the right — ','දකුණේ සිට ඉලක්කම් තුන බැගින් වෙන් කරන්න — ')+q.n
  if(m===2)return words(q.n)
  if(m===3){
    const s=fmt(q.n),i=s.length-1-q.power-Math.floor(q.power/3)
    return t('What value does the highlighted digit represent?','පාට කළ ඉලක්කමෙන් නිරූපිත අගය කීයද?')+
      '<br><span class="number">'+s.slice(0,i)+'<mark>'+s[i]+'</mark>'+s.slice(i+1)+'</span>'
  }
  return q.greatest?t('Select the greatest number.','විශාලතම සංඛ්‍යාව තෝරන්න.'):t('Select the smallest number.','කුඩාම සංඛ්‍යාව තෝරන්න.')
}
function showValue(v,m){
  return m===1&&typeof v==='number'?words(v):typeof v==='string'&&v.includes(' ')?v:fmt(v)
}
function grid(q,selected,start){
  return '<div class="puzzle">'+q.cells.map((v,j)=>v===null?'<i></i>':
    btn(v,'pickCell('+j+')',j===start||selected!==null&&q.selection?.includes(j)?'chosen':'')).join('')+'</div>'
}
function play(r){
  const {index:i,m,answers:a}=r,q=r.questions[i]
  const controls=m===0?'<p>'+t('Tap the first and last digits. Go right or down without crossing a dark square.','පළමු හා අවසාන ඉලක්කම් තෝරන්න. අඳුරු කොටු මඟහැර දකුණට හෝ පහළට යන්න.')+'</p>'+
    grid(q,a[i],r.start)+'<b>'+t('Selection','තේරීම')+' · '+(a[i]===null?'…':fmt(a[i]))+'</b>':
    '<div class="choices">'+q.options.map((v,k)=>btn(showValue(v,m),'answer(game.round.questions['+i+'].options['+k+'])',v===a[i]?'chosen':'')).join('')+'</div>'
  return '<div class="panel case"><strong>'+titles()[m]+' · '+t('Attempt ','උත්සාහය ')+(game.history[m].length+1)+'</strong>'+
    '<div class="steps">'+range(5).map(j=>btn((j+1)+(a[j]===null?'':' •'),'jump('+j+')',i===j?'chosen':'')).join('')+'</div>'+
    '<h3>'+questionText(q,m)+'</h3>'+controls+'<div>'+
    (i?btn('← '+t('Back','ආපසු'),'jump('+(i-1)+')'):'')+
    (i<4?btn(t('Next','ඊළඟ')+' →','jump('+(i+1)+')','go'):'')+
    (!a.includes(null)?btn(t('Submit all 5','පිළිතුරු 5ම යවන්න'),'submitMission()','go'):
     i===4?btn(t('Go to unanswered','පිළිතුරු නොදුන් ප්‍රශ්නයට'),'jump('+a.indexOf(null)+')','go'):'')+
    '</div><p>'+t('You can change any answer before submitting.','යැවීමට පෙර ඕනෑම පිළිතුරක් වෙනස් කළ හැකියි.')+'</p></div>'
}
function explanation(q,m){
  if(!m)return t('Row, column','පේළිය, තීරුව')+' · '+[q.path[0],q.path.at(-1)].map(j=>'('+(Math.floor(j/12)+1)+', '+(j%12+1)+')').join(' → ')
  if(m===3)return q.digit+' × '+fmt(10**q.power)+' = '+fmt(q.answer)
  if(m===4)return [...q.options].sort((a,b)=>a-b).map(fmt).join(' < ')
  if(typeof q.answer==='string')return t('Start at the right and separate each group of three.','දකුණේ සිට තුන බැගින් කාණ්ඩ වෙන් කරන්න.')
  return fmt(q.n)+' = '+[Math.floor(q.n/1000)*1000,Math.floor(q.n/100)%10*100,q.n%10].filter(Boolean).map(fmt).join(' + ')
}
function review(r){
  return '<div class="panel"><h2>'+titles()[r.m]+' · '+r.score+'%</h2><p>'+
    (r.score===100?t('Mission complete!','මෙහෙයුම සාර්ථකයි!'):t('Review the clues. Score 100% to unlock the next mission.','පිළිතුරු බලන්න. ඊළඟ මෙහෙයුමට යාමට 100% අවශ්‍යයි.'))+'</p>'+
    r.questions.map((q,i)=>'<div class="clue"><b>'+(q.answer===r.answers[i]?'✓ ':'✗ ')+(i+1)+'. '+questionText(q,r.m)+'</b><p>'+
      t('Your answer','ඔබේ පිළිතුර')+' · '+showValue(r.answers[i],r.m)+'</p><strong>'+
      t('Correct answer','නිවැරදි පිළිතුර')+' · '+showValue(q.answer,r.m)+'</strong><p>'+explanation(q,r.m)+'</p></div>').join('')+
    (passed()<5?btn(r.score===100?t('Next mission →','ඊළඟ මෙහෙයුම →'):t('Retry with new numbers','අලුත් සංඛ්‍යා සමඟ නැවත උත්සාහ කරන්න'),'begin('+passed()+')','go'):'')+'</div>'
}
function dashboard(){
  return '<div class="panel"><h2>🔎 '+gameName()+'</h2><p>'+t('Five missions. Score 5/5 to unlock each next mission. Answers appear only after submission.','මෙහෙයුම් පහකි. ඊළඟ මෙහෙයුම සඳහා පිළිතුරු පහම නිවැරදි විය යුතුය. නිවැරදි පිළිතුරු පෙන්වන්නේ යැවූ පසුවයි.')+'</p>'+
    (game.name?'':'<form onsubmit="register(event)"><label>'+t('Your first name or nickname','ඔබේ නම හෝ කෙටි නම')+' <input id="student" maxlength="40" pattern=".*\\S.*" required></label> <button class="go">'+t('Join the case','අරඹමු')+'</button></form>')+
    titles().map((s,i)=>'<div class="clue">'+(i<passed()?'✓ ':i>passed()?'🔒 ':'🔍 ')+(i+1)+'. '+s+'</div>').join('')+
    (game.name?btn(t('Start mission','මෙහෙයුම අරඹන්න'),'begin(0)','go'):'')+'</div>'
}
function catalog(){
  const path=pathLabels(),depth=page===2?3:page===0?0:page===1?0:page-2
  const crumbs='<div class="crumbs">'+path.slice(0,depth).map((s,i)=>btn(s,'go('+(i+3)+')')).join(' › ')+'</div>'
  if(page===2)return '<h2>'+t('My progress','මගේ ප්‍රගතිය')+'</h2>'+crumbs+
    '<div class="panel"><h3>'+gameName()+' · '+passed()+'/5</h3><progress max="5" value="'+passed()+'"></progress>'+
    btn(t('Open','විවෘත කරන්න'),'go(5)','go')+'</div>'+(passed()===5?report():'')
  if(depth<3)return crumbs+'<article><div class="tile"><b>01</b></div><div><strong>'+t('GRADE 6','6 ශ්‍රේණිය')+'</strong><h3>'+path[depth]+'</h3></div>'+btn(t('Open','විවෘත කරන්න')+' →','go('+(depth+3)+')')+'</article>'
  const r=game.round
  return crumbs+(storageError?'<p>'+t('Progress cannot be saved on this device.','මෙම උපාංගයේ ප්‍රගතිය සුරැකිය නොහැක.')+'</p>':'')+
    (!r?dashboard():'<div class="row"><strong>🔎 '+esc(game.name)+'</strong>'+t('Mission ','මෙහෙයුම ')+(r.m+1)+'/5</div>'+
    (!r.done?play(r):(passed()===5?report():'')+review(r)))
}
function reportLines(){
  const s=results()
  const lines=[
    'Dinuka Perera   •   Mathematics   |   ගණිතයේ නියත A',
    t('Grade 6  /  First Term  /  Module 01  /  Place Value','6 ශ්‍රේණිය  /  පළමු වාරය  /  මොඩියුලය 01  /  ස්ථානීය අගය'),
    gameName()+'   ·   '+game.date, game.name,
    s.mark+' / 100     '+'★'.repeat(s.stars)+'☆'.repeat(5-s.stars),
    t('Attempts','උත්සාහ')+' '+s.count+'     '+t('Retries','නැවත උත්සාහ')+' '+(s.count-5),
    t('First attempts','පළමු උත්සාහ')+' '+s.first+'%   ·   '+t('All attempts','සියලු උත්සාහ')+' '+s.overall.toFixed(2)+'%',
    t('Mastery 100%   ·   5 of 5 missions complete','ප්‍රවීණතාව 100%   ·   මෙහෙයුම් 5ම සම්පූර්ණයි'),
    t('Mark = 50% first average + 30% overall average + 20% mastery','ලකුණ = පළමු සාමාන්‍යයෙන් 50% + මුළු සාමාන්‍යයෙන් 30% + ප්‍රවීණතාවෙන් 20%'),
    t('Scores in attempt order','උත්සාහ කළ පිළිවෙළට ලකුණු')]
  game.history.forEach((h,i)=>{
    lines.push((i+1)+'. '+titles()[i]+'   ·   '+t('Retries','නැවත උත්සාහ')+' '+(h.length-1))
    for(let j=0;j<h.length;j+=9)lines.push('   '+h.slice(j,j+9).map(x=>x+'%').join('  →  '))
  })
  const weak=game.history.findIndex(h=>h[0]===Math.min(...game.history.map(a=>a[0])))
  lines.push(s.first===100?t('Perfect on every first attempt!','පළමු උත්සාහ සියල්ලම නිවැරදියි!'):
    t('Practise next — ','තව පුහුණු වෙමු — ')+titles()[weak])
  return lines
}
function report(){
  return '<div class="panel certificate">'+reportLines().map((s,i)=>i===4?'<h2>'+esc(s)+'</h2>':'<p>'+esc(s)+'</p>').join('')+
    btn(t('Download PDF','PDF බාගත කරන්න'),'downloadCard()','go')+
    btn(t('Play again','නැවත කරමු'),'restart()')+'</div>'
}
// Rasterize with browser text shaping so Sinhala ligatures survive PDF export.
async function downloadCard(){
  const lines=reportLines()
  await document.fonts.ready
  const images=[]
  for(let offset=0;offset<lines.length;offset+=24){
    const canvas=document.createElement('canvas')
    canvas.width=1240;canvas.height=1754
    const c=canvas.getContext('2d')
    c.fillStyle='#f7f7ee';c.fillRect(0,0,1240,1754)
    c.fillStyle='#123c44';c.fillRect(0,0,1240,142)
    c.fillStyle='#fff';c.font='bold 42px Arial';c.fillText('DP   /   NUMBER DETECTIVE',70,90)
    lines.slice(offset,offset+24).forEach((s,i)=>{
      const hero=i+offset===4
      c.fillStyle=hero?'#986000':'#123c44'
      c.font='bold '+(hero?50:32)+'px Nunito, "Abhaya Libre", sans-serif'
      c.fillText(s,70,222+i*60,1100)
    })
    c.fillText('Dinuka Perera Mathematics    •    '+(images.length+1),70,1700)
    images.push(atob(canvas.toDataURL('image/jpeg',.94).split(',')[1]))
  }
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
  link.download='Number-Detective.pdf'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
