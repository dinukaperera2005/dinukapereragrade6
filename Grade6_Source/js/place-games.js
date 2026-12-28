const pv=(()=>{
const names=()=>[
 ['🔎',gameName(),t('Follow seven number missions.','මෙහෙයුම් හතකින් සංඛ්‍යා හඳුනාගන්න.')],
 ['🏗️',t('Number Builder','සංඛ්‍යා ගොඩනඟමු'),t('Arrange cards under two rules.','කොන්දේසි දෙකට ගැළපෙන ලෙස ඉලක්කම් සකසන්න.')],
 ['🏦',t('Millionaire Bank','මිලියන බැංකුව'),t('Deposit the exact amount.','අවශ්‍ය මුදල හරියටම තැන්පත් කරන්න.')],
 ['🔬',t('Place Value Scanner','ස්ථානීය අගය විමසමු'),t('Move the yellow digit one place.','කහ පාට ඉලක්කම එක් ස්ථානයක් ගෙන යන්න.')],
 ['📝',t('Find the Mistake · Be the Teacher','ගුරුවරයා වී වැරැද්ද සොයමු'),t('Mark and correct a pupil’s answer.','පිළිතුර පරීක්ෂා කර වැරදි නිවැරදි කරන්න.')],
 ['🔐',t('Crack the Vault','රහස් සේප්පුව'),t('Use clues to unlock a six-digit code.','ඉඟිවලින් රහස් අංකය සොයන්න.')],
 ['🏆',t('Biggest Number Battle','සංඛ්‍යා සටන'),t('Build both extremes with the same cards.','එකම ඉලක්කම්වලින් ලොකුම හා කුඩාම සංඛ්‍යා සාදන්න.')],
 ['🧩',t('Missing Digit Mystery','සැඟවුණු ඉලක්කම'),t('Restore a lost digit using the digit sum.','ඉලක්කම්වල එකතුවෙන් අඩු ඉලක්කම සොයන්න.')],
 ['🌍',t('Real World Explorer','අප අවට සංඛ්‍යා'),t('Use figures from everyday situations.','එදිනෙදා සිදුවීම් ඇසුරෙන් ගණන් හදමු.')],
 ['🔄',t('Number Transformer','සංඛ්‍යා පරිවර්තනය'),t('Match digits, words and expanded forms.','ඉලක්කම්, වචන හා විහිදුවා ලියූ ආකාර ගළපන්න.')],
 ['⚡',t('60 Second Challenge','තත්පර 60ක අභියෝගය'),t('How many can you solve in a minute?','විනාඩියකදී කීයක් විසඳන්න පුළුවන්ද?')],
 ['💭',t('Think Before You Answer','පිළිතුරු දීමට පෙර සිතමු'),t('Test a rule with an example.','උදාහරණයකින් අදහසක් පරීක්ෂා කරමු.')]
]
const key='dp.place.practice.1'
let state={},clock,error=false
try{state=JSON.parse(school.read(key))||{}}catch{error=true}
const id=()=>page-6
const current=()=>state[id()]
const places=()=>si?['එකස්','දස','සිය','දහස්','දස දහස්','සිය දහස්','මිලියන','දස මිලියන','සිය මිලියන','බිලියන','දස බිලියන','සිය බිලියන']:['ones','tens','hundreds','thousands','ten thousands','hundred thousands','millions','ten millions','hundred millions','billions','ten billions','hundred billions']
const place=p=>places()[p]
const sum=a=>a.reduce((x,y)=>x+y,0)
const digit=(n,p)=>Math.floor(n/10**p)%10
const expand=n=>range(String(n).length).reverse().map(p=>digit(n,p)*10**p).filter(Boolean).map(fmt).join(' + ')
function saveRun(){
 try{school.write(key,JSON.stringify(state))}catch{error=true}
}
function refresh(){if(current())current().updated=Date.now();saveRun();render()}
function status(i){
 const r=state[i]
 if(!i)return completed()+' / 7'
 if(!r)return t('New','අලුත්')
 const score=r.scores?.length?t('Best: ','වැඩිම ලකුණු ')+Math.max(...r.scores)+(i===10?'':'%'):''
 return [r.done?'':t('In progress','කරගෙන යමින් පවතී'),score].filter(Boolean).join(' · ')
}
function menu(progress=false){
 return (error?t("Storage unavailable","ප්‍රගතිය සුරැකිය නොහැක"):"")+`<div class="pvTitle"><h2>${progress?t('Practice results','පුහුණු ප්‍රතිඵල'):pathLabels()[2]}</h2><p>${school.student?t('Choose a game. Completed results sync to your account.','ක්‍රීඩාවක් තෝරන්න. අවසන් කළ ක්‍රීඩාවල ප්‍රතිඵල ගිණුමේ සුරැකේ.'):t('Choose a game. Your progress stays on this device.','ක්‍රීඩාවක් තෝරන්න. ඔබේ ප්‍රගතිය මේ උපාංගයේ සුරැකේ.')}</p></div>
 <div class="selectGrid">${names().map(([icon,title,description],i)=>{
 if(progress&&!i)return ''
 const r=state[i],missions=completed()
 const resume=i?!!r?.qs&&!r.done:!!game.round&&!game.round.done
 const scores=i?r?.scores||[]:missions===total?[Math.round(game.history.reduce((sum,h)=>sum+Math.max(...h),0)/total)]:[]
 return gamePick({index:i,icon,title,description,scores,resume:resume||(!i&&missions>0&&missions<total),timed:i===10,
 summary:!i?missions+' / '+total+' '+t('missions','මෙහෙයුම්'):'',level:[0,1,0,1,1,2,1,0,1,1,2,2][i],
 cta:!i?t('Missions','මෙහෙයුම්'):r?.done&&r.qs?t('Review','පිළිතුරු බලන්න'):'',
 action:!i&&game.round?.done?'missionList();go(6)':'go('+(6+i)+')'})
 }).join('')}</div>`
}
function extreme(cards,small){
 const digits=[...cards].sort((a,b)=>a-b)
 if(!small)return digits.reverse().join('')
 if(digits[0]===0)[digits[0],digits[1]]=[digits[1],digits[0]]
 return digits.join('')
}
function make(k,i){
 const n=rand(123456,987654),p=rand(0,5),q={n,p,choice:null,input:'',extra:''}
 const options=(right,others)=>{
   q.right=right
   q.opts=shuffle([...new Set([right,...others])])
 }
 if(k===1||k===6){
   q.cards=shuffle([0,...shuffle(range(9).map(x=>x+1)).slice(0,5+i%4)])
   if(k===1){
     q.fixed=rand(1,q.cards.length-2)
     const a=q.cards[0],b=q.cards[1],arr=extreme(q.cards.slice(2),false).split('')
     arr.splice(q.fixed,0,a);arr.push(b)
     q.right=arr.join('')
   }else q.right=extreme(q.cards,false)+' / '+extreme(q.cards,true)
 }else if(k===2){
   q.bills=[1e9,1e6,1000,1];q.cash=[0,0,0,0]
   q.right=sum(q.bills.map((b,j)=>b*(j===0&&i<2?0:rand(1,9))))
 }else if(k===3){
   q.n=rand(1234567,9876543);q.p=rand(1,5)
   if(!digit(q.n,q.p))q.n+=10**q.p
   q.scan=q.p;q.move=i%2?-1:1
   const v=digit(q.n,q.p)*10**q.p
   options(q.move>0?v*10:v/10,[v,q.move>0?v/10:v*10,0])
 }else if(k===4||k===10){
   if(!digit(n,p))q.n+=10**p
   const v=digit(q.n,p)*10**p
   options(v,[v*10,p?v/10:v*100,0])
   q.claim=rand(0,1)?v:v*10
 }else if(k===5){
   const a=rand(1,4),b=rand(1,7),c=rand(1,9)
   q.right=[a,2*a,b,0,b+2,c].join('')
   q.order=shuffle(range(6))
 }else if(k===7){
   q.right=String(digit(n,p))
 }else if(k===8){
   const unit=[1000,1e6,1000,1e9,1e6][i]
   q.amount=rand(12,89);q.unit=unit
   const v=q.amount*unit
   options(v,[v/10,v*10,v+unit])
 }else if(k===9){
   q.n=rand(1,9)*1e6+rand(1,999)*1000+rand(1,999)
   options(q.n,[q.n+1,q.n+1000,q.n+1e6])
 }else{
   const v=10**rand(3,7)
   q.n=v
   if(i===0)options(1,[0,10,v])
   if(i===1)options(v*10,[v+10,v,v*100])
   if(i===2)options(v/10,[v*10,v,0])
   if(i===3){q.n=rand(11,99)*101;options(q.n,[q.n*10,q.n+10,q.n+1])}
   if(i===4){q.n=rand(11,98);options(q.n*100,[q.n*10,q.n+100,q.n*1000])}
 }
 return q
}
function marked(n,p,hide=false){
 return [...String(n)].map((v,i)=>String(n).length-1-i===p?'<mark>'+(hide?'?':v)+'</mark>':v).join('')
}
function form(n,i){
 return [fmt,expand,bigWords][i%3](n)
}
function story(q,i){
 const amount=bigWords(q.amount*q.unit)
 const count=amount+'කි'
 return [
 t(`A sports stadium has ${amount} seats. Which number shows how many seats there are?`,`ක්‍රීඩාංගණයක ඇති ආසන ගණන ${count}. එම ආසන ගණන ඉලක්කම්වලින් ලියා ඇති පිළිතුර තෝරන්න.`),
 t(`A YouTube video has been viewed ${amount} times. Which number shows the view count?`,`YouTube වීඩියෝවක නැරඹුම් වාර ගණන ${count}. එම සංඛ්‍යාව ඉලක්කම්වලින් ලියා ඇති පිළිතුර තෝරන්න.`),
 t(`A publisher printed ${amount} storybooks for school libraries. Which number shows how many books were printed?`,`ප්‍රකාශන ආයතනයක් පාසල් පුස්තකාල සඳහා මුද්‍රණය කළ කතා පොත් ගණන ${count}. එම පොත් ගණන ඉලක්කම්වලින් ලියා ඇති පිළිතුර තෝරන්න.`),
 t(`The government set aside ${amount} rupees to build a bridge. Which number shows the amount in rupees?`,`නව පාලමක් ඉදිකිරීමට රජය වෙන් කළ මුදල රුපියල් ${count}. එම මුදල රුපියල්වලින් දැක්වෙන සංඛ්‍යාව තෝරන්න.`),
 t(`A reservoir holds ${amount} litres of water. Which number shows how many litres of water it holds?`,`ජලාශයක ඇති ජල ප්‍රමාණය ලීටර් ${count}. එම ලීටර් ගණන ඉලක්කම්වලින් ලියා ඇති පිළිතුර තෝරන්න.`)
 ][i]
}
function promptFor(q,k,i,playing=false){
 const {n,p}=q
 switch(k){
 case 1:return t(`Use every card once. Build the greatest number with ${q.cards[0]} in the ${place(q.cards.length-1-q.fixed)} place and ${q.cards[1]} in the ones place.`,`සෑම කාඩ්පතක්ම එක් වරක් භාවිත කරන්න. ${q.cards.length-1-q.fixed===1?"දහයස්ථානයේ":q.cards.length-1-q.fixed===3?"දහස්ථානයේ":place(q.cards.length-1-q.fixed)+" ස්ථානයේ"} ${q.cards[0]} ද, එකස් ස්ථානයේ ${q.cards[1]} ද ඇති විශාලතම සංඛ්‍යාව සාදන්න.`)
 case 2:return t('Use + to add a token and − to remove one. Make this total: ','+ ඔබා ටෝකනයක් එකතු කරන්න. − ඔබා එකක් ඉවත් කරන්න. මේ මුදල සාදන්න — ')+t('Rs. ','රු. ')+fmt(q.right)
 case 3:return t('What value will the yellow '+digit(n,p)+' represent one place '+(q.move>0?'to the left':'to the right')+'?', 'කහ පාට '+digit(n,p)+' ඉලක්කම එක් ස්ථානයක් '+(q.move>0?'වමට':'දකුණට')+' ගෙන ගිය විට එයින් නිරූපණය වන අගය කීය ද?')+(playing?'':'<br>'+marked(n,p))
 case 4:return marked(n,p)+'<br>'+t('A pupil says the highlighted digit represents ','සිසුවෙක් පාට කළ ඉලක්කමේ අගය ලෙස ලියා ඇත්තේ ')+fmt(q.claim)+t('. Is that correct?',' යි. එය නිවැරදිද?')
 case 5:{
 const a=q.right
 const clues=[t('First digit','පළමු ඉලක්කම')+' = '+a[0],t('Second = twice the first','දෙවැන්න = පළමුවැන්න × 2'),t('Third digit','තුන්වන ඉලක්කම')+' = '+a[2],t('Fourth = zero','සිව්වැන්න බිංදුවයි'),t('Fifth = third + 2','පස්වැන්න = තුන්වැන්න + 2'),t('Last digit','අවසාන ඉලක්කම')+' = '+a[5]]
 return t('Use all six clues to enter one six-digit number, from left to right.','ඉඟි හයම යොදාගෙන ඉලක්කම් හයක සංඛ්‍යාව සොයන්න. වමේ සිට දකුණට ඉලක්කම් ඇතුළත් කරන්න.')+'<div class="pvClues">'+q.order.map(j=>'<span>'+clues[j]+'</span>').join('')+'</div>'
 }
 case 6:return t('Make the greatest and smallest numbers. Use each card once per number.','විශාලතම හා කුඩාම සංඛ්‍යා සාදන්න. එක් සංඛ්‍යාවකට සෑම ඉලක්කමක්ම වරක් පමණක් යොදන්න.')
 case 7:return t('Which digit replaces ? so that the digits add up to the total shown?','දී ඇති එකතුව ලැබීමට ප්‍රශ්නාර්ථ ලකුණ වෙනුවට යෙදිය යුතු ඉලක්කම කුමක් ද?')+'<br>'+marked(n,p,true)+'<br>'+t('Sum of all digits','සියලු ඉලක්කම්වල එකතුව')+' = '+sum([...String(n)].map(Number))
 case 8:return story(q,i)
 case 9:return [t('Expand','විහිදුවා ලියන්න'),t('Choose the correct number in words.','මෙම සංඛ්‍යාව වචනවලින් නිවැරදිව ලියා ඇති පිළිතුර තෝරන්න.'),t('Write in digits','ඉලක්කම්වලින් ලියන්න')][i%3]+'<br>'+(i%3===2?bigWords(n):fmt(n))
 case 10:return marked(n,p)+'<br>'+t('Value of the highlighted digit?','පාට කළ ඉලක්කමෙන් නිරූපිත අගය කීයද?')
 case 11:return [t('What is the gap between the smallest ','ඉලක්කම් ')+String(n).length+t('-digit number and the largest ','කින් යුත් කුඩාම සංඛ්‍යාව හා ඉලක්කම් ')+(String(n).length-1)+t('-digit number?','කින් යුත් විශාලතම සංඛ්‍යාව අතර වෙනස කීයද?'),t('Append one zero to the right of ','දකුණු කෙළවරට බිංදුවක් එක් කරන්න — ')+fmt(n),t('What value would the digit 1 represent one place to the right? ','1 ඉලක්කම එක් ස්ථානයක් දකුණට ගෙන ගිය විට එයින් නිරූපණය වන අගය කීය ද? ')+fmt(n),t('What is the value of this number after adding a zero before its first digit? ','පළමු ඉලක්කමට වම් පැත්තෙන් බින්දුවක් ලියූ විට සංඛ්‍යාවේ අගය කීය ද? ')+fmt(n),t('Append two zeros to the right of ','දකුණු කෙළවරට බිංදු දෙකක් එක් කරන්න — ')+fmt(n)][i]
 }
}
function selected(q,k){
 if(k===1)return !q.input.includes(" ")&&q.input.length===q.cards.length?q.input:null
 if(k===6)return !q.input.includes(" ")&&q.input.length===q.cards.length&&!q.extra.includes(" ")&&q.extra.length===q.cards.length?q.input+' / '+q.extra:null
 if(k===2&&!q.touched)return null
 if(k===2)return sum(q.cash.map((v,i)=>v*q.bills[i]))
 if(k===5||k===7)return q.input.length===(k===5?6:1)?q.input:null
 if(k===4&&q.verdict===undefined)return null
 return q.choice
}
function correct(q,k){
 return selected(q,k)===q.right&&(k!==4||q.verdict===(q.claim===q.right))
}
const action=(label,code,on=false)=>btn(label,'pv.act('+code+')',on?'chosen':'')
function controls(q,k,i){
 if(k===1||k===6){
   const line=(field,label)=>`<p>${label}</p><div class="pvSlots">${range(q.cards.length).map(j=>`<button ondragover="event.preventDefault()" ondrop="event.preventDefault();pv.drop('${field}',${j})" onclick="pv.slot('${field}',${j})">${q[field][j]?.trim()||'·'}</button>`).join('')}</div>`
   const field=k===6&&q.field==='extra'?'extra':'input'
   return line('input',k===6?t('Greatest','විශාලතම'):t('Your number','ඔබේ සංඛ්‍යාව'))+(k===6?line('extra',t('Smallest','කුඩාම')):'')+
     `<p>${t('Drag or tap a card. Tap a filled slot to remove it.','කාඩ්පත ඇදගෙන යන්න හෝ තට්ටු කරන්න. ඉවත් කිරීමට පිරවූ කොටුවට තට්ටු කරන්න.')}</p>`+
     (k===6?action(t('Greatest','විශාලතම'),"'input'",field==='input')+action(t('Smallest','කුඩාම'),"'extra'",field==='extra'):'')+
     '<div class="pvSlots">'+q.cards.map(v=>`<button draggable="true" ondragstart="pv.drag(${v})" onclick="pv.act(${v})" ${q[field].includes(v)?'disabled':''}>${v}</button>`).join('')+'</div>'
 }
 if(k===2)return q.bills.map((b,j)=>`<div class="pvBill"><b>${fmt(b)}</b>${action('−',-j-1)}<b>${q.cash[j]}</b>${action('+',j+1)}</div>`).join('')+'<p>'+t('Total so far','දැනට එකතුව')+' · '+fmt(selected(q,k)??0)+'</p>'
 if(k===5||k===7)return `<div class="pvCode">${q.input.padEnd(k===5?6:1,'_')}</div><div class="pvKeys">${range(10).map(j=>action(j,j)).join('')}${action('⌫',-1)}</div>`
 let before=''
 if(k===3){
 const left=q.move>0,moved=q.scan===q.p+q.move&&q.picked==null
 const pos=moved?q.p+q.move:q.p,v=digit(q.n,q.p)
 const label=left?t('← Move one place left','← එකක් වමට'):t('Move one place right →','එකක් දකුණට →')
 const rule=left?t('One place left multiplies the value by 10.','එක් ස්ථානයක් වමට යන විට අගය 10න් ගුණ වේ.'):t('One place right divides the value by 10.','එක් ස්ථානයක් දකුණට යන විට අගය 10න් බෙදේ.')
 before='<div class="digitMove"><div class="digitTrack">'+[...String(q.n)].map((d,x)=>'<span class="'+(6-x===pos?'lit':moved&&6-x===q.p?'origin':'')+'">'+(6-x===pos?v:moved?'·':d)+'</span>').join('')+'</div>'+
 '<p role="status">'+(moved?t('Only the yellow digit is shown. Choose its new value below.','දැන් පෙන්වන්නේ කහ පාට ඉලක්කම පමණයි. එහි නව අගය පහතින් තෝරන්න.'):t('Press the arrow to see where the yellow digit goes.','කහ පාට ඉලක්කම යන තැන බලන්න ඊතලය ඔබන්න.'))+'</p>'+
 btn(moved?t('↶ Show original number','↶ මුල් සංඛ්‍යාව බලන්න'):label,'pv.act('+(moved?-2:-1)+')','go')+
 '<p>'+rule+'</p></div>'
 }
 if(k===4)before=action(t('Correct','නිවැරදියි'),'true',q.verdict===true)+action(t('Incorrect','වැරදියි'),'false',q.verdict===false)+'<p>'+t('Select the actual value.','නිවැරදි අගය තෝරන්න.')+'</p>'
 return before+'<div class="choices">'+q.opts.map((v,j)=>action(k===9?form(v,i+1):fmt(v),j,q.choice===v)).join('')+'</div>'
}
let dragged=null
function start(){
 const k=id(),old=current()
 if(howToPlay.open('pv',k,()=>start()))return
 state[k]={index:0,qs:range(k===10?1:5).map(i=>make(k,i)),scores:old?.scores||[],end:k===10?Date.now()+60000:0}
 refresh()
}
function placeDetails(r,k){
 return r.qs.filter(q=>selected(q,k)!==null).map(q=>{
 const {right,choice,input,extra,field,touched,lang,verdict,...params}=q
 const concept=['','digit-order','composition','shift','digit-value','clues','extremes','digit-position','units','forms','digit-value','powers'][k]
 const given=selected(q,k)
 return [lang??(si?'si':'en'),concept,k===4?[verdict,given]:given,k===4?[q.claim===right,right]:right,correct(q,k),false,k===10?{n:q.n,p:q.p,opts:q.opts}:params]
 })
}
function finish(k){
 const r=state[k]
 if(!r||r.done)return
 if(k!==10&&r.qs.some(q=>selected(q,k)===null))return
 r.done=true
 const solved=r.qs.filter(q=>correct(q,k)).length
 if(k!==10||r.qs.some(q=>q.choice!==null)){const mark=k===10?solved:solved*20;r.scores.push(mark);school.record('place',k,mark,false,0,{},placeDetails(r,k))}
 saveRun()
 if(k===id()){successSound();render()}else if(page===0)refreshJourney()
}
function expired(){
 const r=state[10]
 if(r&&!r.done&&Date.now()>=r.end){finish(10);return true}
 return false
}
function act(v){
 const k=id(),r=current()
 if(!r||r.done||k===10&&expired())return
 const q=r.qs[r.index]
 q.lang=si?"si":"en"
 if(k===1||k===6){
   if(typeof v==='string')q.field=v
   else{
     const f=q.field||'input'
     if(q[f].includes(v))return
     q[f]=q[f].includes(' ')?q[f].replace(' ',v):q[f]+v
     if(k===6&&!q.input.includes(" ")&&q.input.length===q.cards.length&&!q.input.includes(' ')&&!q.extra)q.field='extra'
   }
 }else if(k===2){
   const j=Math.abs(v)-1
   q.touched=true;q.cash[j]=Math.max(0,Math.min(9,q.cash[j]+Math.sign(v)))
 }else if(k===5||k===7){
   q.input=v<0?q.input.slice(0,-1):k===7?String(v):(q.input+v).slice(0,6)
 }else if(k===3&&v<0){
   delete q.picked
   q.scan=q.p+(v===-1?q.move:0)
 }else if(k===4&&typeof v==='boolean')q.verdict=v
 else{
   q.choice=q.opts[v]
   if(k===10){r.index++;r.qs.push(make(k,r.index))}
 }
 refresh()
}
function slot(field,j,drop=false){
 const r=current(),q=r.qs[r.index]
 q.lang=si?"si":"en"
 q.field=field
 let a=q[field].padEnd(q.cards.length,' ').split('')
 if(drop&&dragged!==null){
   const old=a.indexOf(String(dragged))
   if(old>=0)a[old]=a[j]
   a[j]=String(dragged);dragged=null
 }else if(!drop)a[j]=' '
 q[field]=a.join('').trimEnd()
 refresh()
}
function jump(j){
 current().index=j
 refresh()
}
function explain(q,k,i){
 const n=q.n
 if(k===1||k===6)return t('Put the largest available digits first for the greatest number. For the smallest, start with the smallest nonzero digit.','විශාලතම සංඛ්‍යාවට ඉතිරි විශාල ඉලක්කම් මුලට යොදන්න. කුඩාම සංඛ්‍යාව බිංදුවෙන් ආරම්භ කරන්න බැහැ.')
 if(k===2)return expand(q.right)
 if(k===3)return fmt(digit(n,q.p)*10**q.p)+(q.move>0?' × 10':' ÷ 10')+' = '+fmt(q.right)
 if(k===4||k===10)return (k===4?(q.claim===q.right?t('Correct','නිවැරදියි'):t('Incorrect','වැරදියි'))+' · ':'')+digit(n,q.p)+' × '+fmt(10**q.p)+' = '+fmt(q.right)
 if(k===5)return q.right[0]+' × 2 = '+q.right[1]+' · '+q.right[2]+' + 2 = '+q.right[4]
 if(k===7)return sum([...String(n)].map(Number))+' − '+(sum([...String(n)].map(Number))-Number(q.right))+' = '+q.right
 if(k===8)return bigWords(q.right)
 if(k===9)return fmt(n)+' = '+(i%3===0?expand(n):bigWords(n))
 return [fmt(n)+' − '+fmt(n-1),fmt(n)+' × 10',fmt(n)+' ÷ 10','0'+n+' = '+n,n+' × 100'][i]
}
function review(r,k){
 const score=r.scores.at(-1),done=r.qs.filter(q=>selected(q,k)!==null)
 return `${k===5&&score===100?'<div class="unlock">🔓</div>':''}${resultBand(score,done.filter(q=>correct(q,k)).length,done.length,k===10)}
 <p>${t('Attempts','උත්සාහ')} ${r.scores.length} · ${status(k)}</p>
 ${btn(t('Play again','නැවත කරමු'),'pv.start()','go')}${btn(pathLabels()[2],'go(5)')}
 <p>${t('Scores','ලකුණු')} · ${r.scores.join(' → ')}</p>`+
 done.map((q,i)=>{
 const display=v=>k===9?form(v,i+1):typeof v==='number'?fmt(v):v
 const verdict=k===4?(q.verdict?t('Correct','නිවැරදියි'):t('Incorrect','වැරදියි'))+' · ':''
 return `<div class="clue ${correct(q,k)?'reviewRight':'reviewWrong'}"><b>${correct(q,k)?'✅':'❌'} ${i+1}. ${promptFor(q,k,i)}</b>
 <p>${t('Your answer','ඔබේ පිළිතුර')} · ${verdict}${display(selected(q,k))}</p>
 <strong>${t('Correct answer','නිවැරදි පිළිතුර')} · ${display(q.right)}</strong><p>${explain(q,k,i)}</p></div>`
 }).join('')
}
function view(){
 const k=id(), r=current(),[icon,title,desc]=names()[k]
 const head=`<div class="panel case pv"><h2>${icon} ${title}</h2>`
 if(!r?.qs)return head+'<p>'+desc+'</p><p>'+(k===10?t('The timer keeps running if you leave. Each answer advances automatically.','පිටුවෙන් ඉවත් වුවත් කාලය ගත වේ. පිළිතුර තේරූ විට ඊළඟ ප්‍රශ්නය ලැබේ.'):t('Answer five questions, then submit to see your results.','ප්‍රශ්න පහටම පිළිතුරු දී ලකුණු බලන්න.'))+'</p>'+btn(t('Start','අරඹමු'),'pv.start()','go')+'</div>'
 if(r.done)return head+review(r,k)+'</div>'
 const i=r.index,q=r.qs[i],missing=r.qs.findIndex(x=>selected(x,k)===null)
 const steps=k===10?`<div class="pvClock">⏱ <b id="pvTime">${Math.max(0,Math.ceil((r.end-Date.now())/1000))}</b> ${t('sec','තත්පර')} · ${t('Answered','පිළිතුරු දුන් ගණන')} ${i}</div>`:
 questionRail(i,r.qs.map(x=>selected(x,k)!==null),'pv.jump')
 const next=i<4?i+1:missing
 return head.replace('case pv','case pv playing')+playToolbar('pv',k)+steps+'<h3 class="playPrompt">'+promptFor(q,k,i,true)+'</h3>'+controls(q,k,i)+
 (k===10?'':`<div class="playActions">${i?btn('← '+t('Back','ආපසු'),'pv.jump('+(i-1)+')'):''}
 ${next>=0&&next!==i?btn(t('Next →','ඊළඟ →'),'pv.jump('+next+')','go'):''}
 ${missing<0?btn(t('Submit all five','පිළිතුරු පහම යවන්න'),'pv.finish('+k+')','go'):i===4&&missing===i?'<p>'+t('Complete your answer to submit.','යැවීමට පිළිතුර සම්පූර්ණ කරන්න.')+'</p>':''}</div>`)+'</div>'
}
function tick(){
 const r=state[10]
 if(!r||r.done||expired())return
 const el=document.getElementById('pvTime')
 if(el){const left=Math.max(0,Math.ceil((r.end-Date.now())/1000));el.textContent=left;el.parentElement?.classList.toggle('urgent',left<=10)}
}
setInterval(tick,250)
function pendingRounds(){
 return Object.entries(state).filter(([k,r])=>r.qs&&!r.done&&(+k!==10||r.end>Date.now())).map(([k,r])=>({
  name:names()[k][1],at:r.updated||0,question:r.index+1,page:6+Number(k)
 }))
}
return {progress:()=>({size:names().length-1,done:range(names().length-1).filter(i=>state[i+1]?.scores?.length).length}),histories:()=>names().map((_,i)=>state[i]?.scores||[]),pendingRounds,names,view,menu,act,slot,drop:(f,j)=>slot(f,j,true),drag:v=>dragged=v,start,finish,jump}
})()
