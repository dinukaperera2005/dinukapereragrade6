const farm=(()=>{
const key='dp.entrepreneur.1',icons=['👩🏽‍🌾','👨🏽‍🌾','🧑🏽‍🌾','🌻','🚜','🐝','🐮','🐣','🐰','🦊','🐼','🦉','🐘','🥭','🌽','🍉','🌴','🚀','🏆','💎'],ops=['+','−','×','÷']
let data={people:[],active:-1},error=false,mode='adventure',demo=null,screen='home',draft={}
try{data=JSON.parse(localStorage.getItem(key))||data}catch{error=true}
const player=()=>data.people[data.active]
const round=()=>mode==='adventure'?player()?.round:demo
const titles=()=>["🌾 "+t('Where is Mathematics?','ගොවිපොළේ ගණිතය සොයමු'),"🧠 "+t('Maths Warm-Up','මතකය අවදි කරමු'),"🔎 "+t('Operation Detective','ගණිත කර්මය සොයමු'),"🧩 "+t('Missing Number','සැඟවුණු සංඛ්‍යාව'),"⚡ "+t('Speed Calculator','වේගයෙන් ගණන් හදමු')]
const labels=()=>[t('Addition','එකතු කිරීම'),t('Subtraction','අඩු කිරීම'),t('Multiplication','ගුණ කිරීම'),t('Division','බෙදීම')]
const spots=()=>[['🌱',t('Seedlings','පැළ')],['🥭',t('Harvest','අස්වැන්න')],['💧',t('Water tank','ජල ටැංකිය')],['📦',t('Packing shed','ඇසුරුම් මඩුව')],['🛒',t('Market','වෙළෙඳසල')]]
function save(){
 try{localStorage.setItem(key,JSON.stringify(data));error=false}catch{error=true}
}
function draw(){save();render()}
function button(label,code,style=''){return btn(label,'farm.'+code,style)}
function profile(e){
 e.preventDefault()
 const a=new FormData(e.target),name=a.get('name').trim(),land=a.get('land').trim()
 if(!name||!land)return
 data.active=data.people.push({name,land,business:(a.get('business')||'').trim(),icon:+a.get('icon'),cash:10000,coins:0,xp:0,history:range(5).map(()=>[]),round:null})-1
 Object.keys(draft).forEach(k=>delete draft[k]);switchTo(data.active)
}
function switchTo(n){data.active=n;mode='adventure';demo=null;screen='home';draw()}
function home(){screen='home';draw()}
function setMode(m){if(!['adventure','practice'].includes(m))return;mode=m;demo=null;home()}
function create(){screen='profile';render()}
function task(k,i){
 const op=i%4
 let a=rand(1000,8999),b=rand(100,999)
 if(k===4||k===3){a=rand(30,90);b=rand(2,19)}
 if(k===0){a=rand(20,50)}
 if(k===2){a=rand(50,99);b=rand(11,35)}
 if(op===2){a=rand(2,k===1?450:12);b=rand(2,9)}
 if(op===3){b=rand(2,k===1?12:9);a=b*rand(2,k===1?90:12)}
 const value=[a+b,a-b,a*b,a/b][op]
 const hole=i%3
 const farmOrder=k===0?shuffle(range(4)):null
 return {a,b,op,value,hole,variant:i,farmOrder,answer:k===0?farmOrder.indexOf(0):k===3?[a,b,value][hole]:value,input:'',choice:null,hint:false}
}
function start(k){
 const p=player()
 if(mode==='adventure'&&(!p||k>0&&!p.history[k-1].length||p.round&&!p.round.done))return
 const r={k,i:0,qs:shuffle(range([5,20,8,8,12][k]).map(i=>task(k,i))),started:Date.now(),done:false}
 if(mode==='adventure')p.round=r
 else demo=r
 screen='play';draw()
}
function resume(){screen='play';render()}
const current=()=>round().qs[round().i]
function jump(i){round().i=i;draw()}
function choose(v){current().choice=v;draw()}
function type(v){current().input=v.replace(/[^0-9]/g,'').slice(0,9);save()}
function hint(){current().hint=true;draw()}
function ready(q,k){return k===0?q.choice!==null:q.input!==''&&(k!==2||q.choice!==null)}
function correct(q,k){return ready(q,k)&&(k===0?q.choice===q.answer:+q.input===q.answer&&(k!==2||q.choice===q.op))}
function finish(){
 const r=round(),k=r.k
 if(r.done)return
 const missing=r.qs.findIndex(q=>!ready(q,k))
 if(missing>=0){r.notice=true;return jump(missing)}
 r.done=true;r.seconds=Math.max(1,Math.round((Date.now()-r.started)/1000))
 const right=r.qs.filter(q=>correct(q,k)).length
 r.mark=100*right/r.qs.length
 if(mode==='adventure'){
  const p=player(),h=p.history[k],best=Math.max(0,...h.map(x=>x.mark))
  const bonus=x=>x===100?100:x>=80?50:0
  r.coins=(h.length?r.mark>best?25:0:100)+bonus(r.mark)-bonus(Math.min(best,r.mark))
  r.xp=(h.length?0:100)+Math.round(Math.max(0,r.mark-best)*r.qs.length/5)+(r.mark===100&&best<100?100:0)
  if(k===4&&!h.length){r.coins+=500;r.xp+=300}
  p.coins+=r.coins;p.xp+=r.xp
  h.push({mark:r.mark,seconds:r.seconds,skills:range(4).map(j=>r.qs.filter(q=>q.op===j&&correct(q,k)).length)})
 }
 draw();successSound()
}
function field(q){
 const {a,b,op,variant}=q
 return [
 t(`A farmer picked ${a} mangoes in the morning and ${b} more in the afternoon. How many mangoes did the farmer pick altogether?`,`ගොවියෙක් උදේ අඹ ගෙඩි ${a}ක් ද සවස තවත් අඹ ගෙඩි ${b}ක් ද කැඩුවා. ඔහු එදින අඹ ගෙඩි කීයක් කැඩුවාද?`),
 t(`There were ${a} pumpkins in the store. The farmer sold ${b}. How many are left?`,`ගබඩාවේ වට්ටක්කා ගෙඩි ${a}ක් තිබුණා. ඉන් ගෙඩි ${b}ක් විකුණුවා. දැන් ඉතිරි ගෙඩි ගණන කීයද?`),
 t(`Each of ${b} trays holds ${a} seedlings. How many seedlings are there in all?`,`එක් තවාන් තැටියක පැළ ${a} බැගින් තැටි ${b}ක් තියෙනවා. මුළු පැළ ගණන කීයද?`),
 t(`Share ${a} oranges equally among ${b} children. How many oranges does each child get?`,`දොඩම් ගෙඩි ${a}ක් ළමයින් ${b} දෙනකු අතර සමානව බෙදුවා. එක් ළමයකුට ගෙඩි කීයක් ලැබුණාද?`),
 t(`Two gardens supplied ${a} and ${b} kilograms of carrots. How many kilograms came from both gardens?`,`එක් ගෙවත්තකින් කැරට් කිලෝග්‍රෑම් ${a}ක් ද තවත් ගෙවත්තකින් කිලෝග්‍රෑම් ${b}ක් ද ලැබුණා. මුළු අස්වැන්න කිලෝග්‍රෑම් කීයද?`),
 t(`One tree gave ${a} coconuts and another gave ${b}. How many more did the first tree give?`,`පළමු ගසෙන් පොල් ගෙඩි ${a}ක් ද දෙවැනි ගසෙන් ගෙඩි ${b}ක් ද කැඩුවා. පළමු ගසෙන් වැඩිපුර කැඩූ පොල් ගෙඩි ගණන කීයද?`),
 t(`A farmer uses ${a} litres of water each day. How many litres are needed for ${b} days?`,`ගොවියෙක් දිනකට වතුර ලීටර් ${a}ක් භාවිත කරනවා. දින ${b}කට වතුර ලීටර් කීයක් අවශ්‍යද?`),
 t(`Pack ${a} tomatoes in bags of ${b}. How many full bags can you make?`,`තක්කාලි ගෙඩි ${a}ක් මල්ලකට ගෙඩි ${b} බැගින් අසුරනවා. මලු කීයක් පිරවිය හැකිද?`)
 ][variant]
}
function farmQuiz(q){
 const n=q.a%8+3,b=q.b%6+3,total=n*b,price=total*10,paid=1000
 const rows=[
 [t(`🌱 A farmer wants to plant tomato seedlings ${n*5} cm apart. Which tool should she use to mark the gaps?`,`🌱 ගෙවිලියක් තක්කාලි පැළ දෙකක් අතර පරතරය සෙන්ටිමීටර් ${n*5}ක් වන ලෙස පැළ සිටුවන්න සූදානම් වෙනවා. ඒ දුර මනින්න සුදුසු උපකරණය කුමක්ද?`),
 [t('Measuring tape','මිනුම් පටිය'),t('Weighing scale','තරාදිය'),t('Measuring jug','මිනුම් භාජනය'),t('Clock','ඔරලෝසුව')],
 t('The gap is a length. A measuring tape has centimetre marks.','පැළ අතර පරතරය දිගක්. මිනුම් පටියේ ඇති සෙන්ටිමීටර් සලකුණු යොදාගෙන ඒ දුර මනින්න පුළුවන්.')],
 [t(`🥭 Each of ${b} baskets holds ${n} kg of mangoes. What is the total mass of the mangoes?`,`🥭 කූඩ ${b}ක අඹ අසුරා තිබෙනවා. එක් කූඩයක අඹ කිලෝග්‍රෑම් ${n}ක් තිබෙනවා. කූඩ සියල්ලේම ඇති අඹවල මුළු ස්කන්ධය කොපමණද?`),
 [total,n+b,total-1,total+n].map(x=>x+' kg'),
 t('Multiply the mass in one basket by the number of baskets.','එක් කූඩයක ඇති අඹවල ස්කන්ධය කූඩ ගණනින් ගුණ කරන්න.')+` ${n} × ${b} = ${total} kg`],
 [t(`💧 A tank holds ${total*10} litres of water. After watering the garden, ${n*10} litres remain. How many litres were used?`,`💧 ටැංකියක වතුර ලීටර් ${total*10}ක් තිබුණා. ගෙවත්තට වතුර දැමූ පසු ඉතිරි වුණේ ලීටර් ${n*10}ක්. ගෙවත්තට වතුර ලීටර් කීයක් දැම්මාද?`),
 [total-n,total+n,n,total].map(x=>t(x*10+' litres','ලීටර් '+x*10)),
 t('Subtract what is left from the starting volume.','මුලින් තිබුණු ජල පරිමාවෙන් ඉතිරි වූ ජල පරිමාව අඩු කරන්න.')+` ${total*10} − ${n*10} = ${(total-n)*10} L`],
 [t(`📦 A farmer packs ${total} tomatoes, ${b} in each bag. How many bags does he fill?`,`📦 ගොවියෙක් තක්කාලි ගෙඩි ${total}ක් මල්ලකට ගෙඩි ${b} බැගින් අසුරනවා. ඔහු මලු කීයක් පුරවනවාද?`),
 [n,n+1,n-1,total].map(x=>t(x+' bags','මලු '+x)),
 t('Divide the total by the number in each bag.','මුළු ගෙඩි ගණන එක් මල්ලක ඇති ගෙඩි ගණනින් බෙදන්න.')+` ${total} ÷ ${b} = ${n}`],
 [t(`🛒 Carrots cost Rs. ${n*10} per kilogram. A customer buys ${b} kg and pays with a Rs. 1,000 note. How much change should the customer receive?`,`🛒 කැරට් කිලෝග්‍රෑම් එකක මිල රුපියල් ${n*10}යි. කැරට් කිලෝග්‍රෑම් ${b}ක් මිලදී ගත් අයෙක් රුපියල් 1 000ක නෝට්ටුවක් දුන්නා. ඔහුට ආපසු ලැබිය යුතු මුදල කීයද?`),
 [paid-price,paid-n*10,paid-price+10,paid-price-10].map(x=>t('Rs. ','රු. ')+x),
 t('First find the cost, then subtract it from the payment.','මුලින් කැරට්වල මුළු මිල සොයන්න. එය දුන් මුදලින් අඩු කරන්න.')+` ${n*10} × ${b} = ${price}. 1 000 − ${price} = ${paid-price}.`]
 ]
 return rows[q.variant]
}
function difficult(q,k){
 return k===0?q.farmOrder&&q.variant===4:k===2?q.variant===5||q.variant===7:k===3?q.hole!==2&&(q.op===1||q.op===3):false
}
function placeTask(q){
 if(q.farmOrder){const [prompt,options,why]=farmQuiz(q);return [prompt,why,q.farmOrder.map(j=>options[j])]}
 const a=q.answer===0?20+q.a%31:q.a%9+2,b=q.b%7+2
 return [
 [t(`Where would you measure a gap of ${a} centimetres between new plants?`,`අලුතින් සිටුවන පැළ අතර සෙන්ටිමීටර් ${a}ක පරතරයක් මනින්නේ කොතැනදීද?`),t('Measure the distance between planting holes.','පැළ සිටුවන වළවල් අතර දුර මනින්න.')],
 [t(`Where would you weigh ${a} baskets of freshly picked fruit?`,`දැන් නෙළාගත් පලතුරු කූඩ ${a}ක බර මනින්නේ කොතැනදීද?`),t('Weigh the fruit to record the harvest.','අස්වැන්න සටහන් කරන්න පලතුරු කිරා බලනවා.')],
 [t(`Where would you check if there are ${a*100} litres left for watering?`,`පැළවලට දමන්න ජලය ලීටර් ${a*100}ක් ඉතිරිව තිබේදැයි බලන්නේ කොතැනදීද?`),t('Water volume is measured in litres.','ජල පරිමාව ලීටර්වලින් මනිනවා.')],
 [t(`Where would you put ${a*b} fruits into boxes of ${b} before transport?`,`ප්‍රවාහනයට පෙර ගෙඩි ${a*b}ක් පෙට්ටියකට ${b} බැගින් අසුරන්නේ කොතැනදීද?`),`${a*b} ÷ ${b} = ${a}`],
 [t(`Where would you work out the change for a customer who paid with a ${a*100} rupee note?`,`රුපියල් ${a*100}ක නෝට්ටුවක් දුන් පාරිභෝගිකයකුට ඉතිරි මුදල ගණනය කර දෙන්නේ කොතැනදීද?`),t('Subtract the bill from the money received.','ලැබුණු මුදලින් බිලේ වටිනාකම අඩු කරන්න.')]
 ][q.answer]
}
function equation(q,hide){
 const a=[q.a,q.b,q.value].map(fmt)
 if(hide)a[q.hole]='□'
 return `${a[0]} ${ops[q.op]} ${a[1]} = ${a[2]}`
}
function question(q,k){
 return k===0?placeTask(q)[0]:k===2?field(q):k===3?equation(q,true):`${fmt(q.a)} ${ops[q.op]} ${fmt(q.b)} = □`
}
function help(q,k){
 if(!k)return t('Find the cost of all the carrots first.','මුලින් කැරට් සියල්ලටම ගෙවිය යුතු මුදල සොයන්න.')
 if(k===3&&q.hole!==2)return t('Use the completed side to work backwards. Check by putting your number in the box.','ලැබී ඇති පිළිතුරෙන් ආපස්සට සිතන්න. හිස් කොටුවට ඔබේ අගය යොදා බලන්න.')
 return [t('Combine the two amounts. Start with the ones.','ප්‍රමාණ දෙක එකතු කරන්න. එකස්ථානයෙන් පටන් ගන්න.'),t('Find the difference between the two amounts.','ප්‍රමාණ දෙක අතර වෙනස සොයන්න.'),t('How many equal groups are there?','සමාන කාණ්ඩ කීයක් තියෙනවාද?'),t('Use the multiplication table to check how many equal groups fit.','සමාන කාණ්ඩ ගණන සොයන්න ගුණන වගුව භාවිත කරන්න.')][q.op]
}
function workout(q,k){
 if(!k)return placeTask(q)[1]
 if(k===3&&q.hole!==2){
 const [a,b,c]=[q.a,q.b,q.value].map(fmt)
 return [c+' − '+(q.hole?a:b),q.hole?a+' − '+c:c+' + '+b,c+' ÷ '+(q.hole?a:b),q.hole?a+' ÷ '+c:c+' × '+b][q.op]+' = '+fmt(q.answer)+' · '+equation(q,false)
 }
 const check=[`${q.value} − ${q.b} = ${q.a}`,`${q.value} + ${q.b} = ${q.a}`,`${q.value} ÷ ${q.b} = ${q.a}`,`${q.value} × ${q.b} = ${q.a}`]
 return labels()[q.op]+' · '+equation(q,false)+' · '+t('Check','පරීක්ෂාව')+' '+check[q.op]
}
function play(r){
 const {k,i,qs}=r,q=current()
 if(r.done)return review(r)
 const choices=k===0?(placeTask(q)[2]||spots().map(x=>x.join(' '))):k===2?labels().map((x,j)=>ops[j]+' '+x):[]
 return `<div class="panel case"><strong>${titles()[k]} · ${i+1} / ${qs.length}</strong>
 <progress value="${qs.filter(x=>ready(x,k)).length}" max="${qs.length}"></progress>
 ${k===4?'<p>'+t('Your time includes breaks. Aim for accuracy first.','ගතවන කාලයට විවේක කාලයත් ඇතුළත්. මුලින්ම නිවැරදිව පිළිතුරු දෙන්න.')+'</p>':''}
 <h3>${question(q,k)}</h3>
 ${k===2?'<p>'+t('Choose the operation and enter your answer.','ගණිත කර්මය තෝරා පිළිතුර ලියන්න.')+'</p>':''}
 <div class="choices">${choices.map((s,j)=>button(s,'choose('+j+')',q.choice===j?'chosen':'')).join('')}</div>
 ${k?`<label>${t('Answer','පිළිතුර')} <input inputmode="numeric" maxlength="9" value="${esc(q.input)}" oninput="farm.type(this.value);this.value=this.value.replace(/[^0-9]/g,'')"></label>`:''}
 ${difficult(q,k)?`<div>${button('💡 '+t('Hint','ඉඟියක්'),'hint()')}${q.hint?'<p>'+help(q,k)+'</p>':''}</div>`:''}
 ${r.notice&&!ready(q,k)?'<p role="alert">'+t('Complete this question before submitting.','යැවීමට පෙර මේ ප්‍රශ්නයට පිළිතුරු දෙන්න.')+'</p>':''}
 ${i?button('← '+t('Back','ආපසු'),'jump('+(i-1)+')'):''}
 ${i<qs.length-1?button(t('Next →','ඊළඟ →'),'jump('+(i+1)+')','go'):button(t('Submit all answers','සියලු පිළිතුරු යවන්න'),'finish()','go')}
 <div class="leSteps">${qs.map((z,j)=>button(String(j+1)+(ready(z,k)?' •':''),'jump('+j+')',i===j?'chosen':'')).join('')}</div></div>`
}
function review(r){
 const k=r.k
 return `<div class="panel case"><strong>${titles()[k]}</strong><h2>${r.mark}%</h2>
 ${k===4?'<p>'+r.seconds+t(' seconds',' තත්පර')+'</p>':''}
 ${r.coins!==undefined?'<p>🪙 +'+r.coins+' · ⭐ +'+r.xp+' XP</p>':''}
 ${k===1?labels().map((s,j)=>'<p>'+s+' · '+r.qs.filter(q=>q.op===j&&correct(q,k)).length+'/5</p>').join(''):''}
 ${k<4?button(t('Next game →','ඊළඟ ක්‍රීඩාව →'),'start('+(k+1)+')','go'):button(t('My farm','මගේ ගොවිපොළ'),'home()','go')}
 ${button(t('Try again','නැවත උත්සාහ කරන්න'),'start('+k+')')}
 ${r.qs.map((q,j)=>`<div class="clue"><b>${correct(q,k)?'✓':'✗'} ${j+1}. ${question(q,k)}</b><p>${t('Your answer','ඔබේ පිළිතුර')} · ${!k?(placeTask(q)[2]?.[q.choice]??spots()[q.choice][1]):(k===2?ops[q.choice]+' · ':'')+esc(q.input)}</p><strong>${t('Answer','පිළිතුර')} · ${!k?(placeTask(q)[2]?.[q.answer]??spots()[q.answer][1]):fmt(q.answer)}</strong><p>${workout(q,k)}</p></div>`).join('')}</div>`
}
function form(){
 return `<form class="panel" onsubmit="farm.profile(event)"><h2>${t('Start your farm','ඔබේ ගොවිපොළ අරඹමු')}</h2>
 <p>${t('Saved in this browser only.','මෙම බ්‍රවුසරයේ පමණක් සුරැකේ.')}</p>
 <label>${t('Player name','ඔබේ නම')} <input required maxlength="60" name="name" value="${esc(draft.name||'')}" oninput="farm.draft.name=this.value"></label>
 <label>${t('Farm name','ගොවිපොළේ නම')} <input required maxlength="50" name="land" value="${esc(draft.land||'')}" oninput="farm.draft.land=this.value"></label>
 <label>${t('Business name','ව්‍යාපාරයේ නම')} <input required maxlength="60" name="business" value="${esc(draft.business||'')}" oninput="farm.draft.business=this.value"></label>
 <label>Icon <select name="icon" onchange="farm.draft.icon=this.value">${icons.map((x,i)=>`<option value="${i}" ${+draft.icon===i?'selected':''}>${x}</option>`).join('')}</select></label>
 <button class="go">${t('Start adventure','ගමන අරඹමු')}</button></form>`
}
function introduction(){
 const purpose=t('Your goal in Adventure','ඔයාගේ ව්‍යාපාරික ගමනේ අරමුණ')
 const why=t('Do you need to practice before the journey?','ව්‍යාපාරික ගමන පටන් ගන්න කලින් ඔයාට පුහුණු වෙන්න ඕනෑද?')
 return `<div class="clue">
 ${mode==='adventure'?`<h3>🌱 ${purpose}</h3>
 <p>${t('Imagine running your own farm. How many bags will you need for the harvest? How much change should you give a customer? Use addition, subtraction, multiplication and division to make these decisions.','ඔයාටම ගොවිපොළක් තියෙනවා කියලා හිතන්න. අස්වැන්න අසුරන්න මලු කීයක් ඕනෑද? බඩු ගන්න ආ කෙනෙකුට ඉතිරි මුදල් කීයක් දෙන්න ඕනෑද? එකතු කිරීම, අඩු කිරීම, ගුණ කිරීම සහ බෙදීම යොදාගෙන මේ වගේ ප්‍රශ්න විසඳමු.')}</p>
 <p>${t('Finish each game to unlock the next one. You can move on even if you make mistakes.','එක් ක්‍රීඩාවක් අවසන් කළාම ඊළඟ ක්‍රීඩාව විවෘත වෙනවා. පිළිතුරු කිහිපයක් වැරදුණත් ඔයාට ඉදිරියට යන්න පුළුවන්.')}</p>`:''}
 <h3>🎯 ${why}</h3>
 <p>${t('Need more time with division? Choose Practice to try any game as often as you like. Check the answers after you submit, then return to Adventure where you left off. Practice won’t change your Adventure scores, coins or experience points.','බෙදීම තව ටිකක් පුහුණු වෙන්න ඕනෑද? “පුහුණුව” තෝරලා කැමති ක්‍රීඩාවක් ඕනෑ තරම් වාර ගණනක් කරන්න. පිළිතුරු යැව්වාට පස්සේ වැරදුණු තැන් බලලා, ව්‍යාපාරික ගමන නවත්තපු තැනින් ආයෙත් පටන් ගන්න. පුහුණුව නිසා ඔයාගේ ව්‍යාපාරික ගමනේ ලකුණු, කාසි හෝ අත්දැකීම් ලකුණු වෙනස් වෙන්නේ නැහැ.')}</p></div>`
}
function hub(p){
 const h=p?.history||[],done=h.filter(x=>x.length).length,active=round()&&!round().done
 return `<div class="leMap"><div><strong>${t('TRAINING ACADEMY','පුහුණු පාසල')}</strong>
 <h2>${p?icons[p.icon]+' '+esc(p.land):t('Little Entrepreneur','පුංචි ව්‍යවසායකයා')}</h2>
 ${p?`<p>${esc(p.name)} · ${esc(p.business||p.land)} · ${done}/5</p><b>${t('Business money · Rs. ','ව්‍යාපාරයේ මුදල් · රු. ')}${fmt(p.cash)}　🪙 ${p.coins}　⭐ ${p.xp} XP</b>`:''}
 </div><div class="leScene" aria-hidden="true"><svg viewBox="0 0 350 166" width="100%"><circle cx="281" cy="39" r="30" fill="#ffcb63"/><path fill="#75b693" d="M0 103Q100 0 198 72Q290 33 350 77V166H0Z"/><path fill="#b6d969" d="M0 114Q90 60 350 99V166H0Z"/><path fill="#f9e1a6" d="M108 90Q216 119 107 166H64Q205 116 108 90"/>
 <path fill="#fff2c6" d="M42 56H142V105H42Z"/><path fill="#b84328" d="M99 56H142V105H99Z"/><path fill="#f27545" d="M27 61L60 24H120L153 61Z"/><path fill="#ffeec5" d="M30 61L70 24L106 61Z"/><path fill="#184b50" d="M59 105V68H82V105M110 70H132V87H110Z"/>
 ${range(5).map(j=>`<g transform="translate(${192+29*j},${123+6*(j%2)})"><ellipse rx="13" ry="6" fill="#94502f"/><path fill="#167355" d="M0 0Q-20-10-11-17Q0-17 0 0Q0-19 12-18Q17-7 0 0"/>${j<done?'<circle cy="-20" r="9" fill="#ff922d"/><circle cy="-20" r="4" fill="#fff09a"/>':''}</g>`).join('')}</svg></div></div>
 ${introduction()}
 ${p?`<p>${done===5?t('Starter kit earned! Your garden is ready. Garden missions are coming soon.','ආරම්භක උපකරණ කට්ටලය ලැබුණා! ගෙවත්ත සූදානම්. වගා ක්‍රියාකාරකම් ළඟදීම.'):t('Finish five games at any score to earn the garden starter kit.','ඕනෑම ලකුණක් ලබා ක්‍රීඩා පහම අවසන් කළ විට ගෙවත්තට අවශ්‍ය උපකරණ කට්ටලය ලැබෙනවා.')}</p>`:''}
 ${mode==='adventure'&&!p?form():`<p>${mode==='adventure'?t('Coins and experience are earned for progress. Mistakes never cost business money.','ඉදිරියට යද්දී කාසි සහ අත්දැකීම් ලකුණු ලැබෙනවා. වැරදුණාට ව්‍යාපාරයේ මුදල් අඩු වෙන්නේ නැහැ.'):''}</p>
 ${active?button(t('Continue · ','ඉදිරියට · ')+titles()[round().k],'resume()','go'):''}
 ${titles().map((s,j)=>{
 const lock=mode==='adventure'&&j&&!h[j-1].length
 return `<article><div><strong>0${j+1} · ${[5,20,8,8,12][j]} ${t('questions','ප්‍රශ්න')}</strong><h3>${s}</h3>
 ${mode==='adventure'&&h[j].length?'<p>'+h[j].map(a=>a.mark+'%').join(' → ')+'</p>':''}</div>
 ${lock?'🔒':active&&mode==='adventure'?round().k===j?button(t('Resume','ඉදිරියට'),'resume()'):'':button(t('Play','අරඹන්න'),'start('+j+')')}</article>`
 }).join('')}`}
 ${p?button(t('New player','අලුත් ක්‍රීඩකයෙක්'),'create()'):''}`
}
function view(){
 const p=player()
 return `<div class="le"><h2>🌱 ${t('Little Entrepreneur','පුංචි ව්‍යවසායකයා')}</h2>
 ${error?'<p>'+t('Saving unavailable','සුරැකීමට නොහැකියි')+'</p>':''}
 ${screen==='home'?`<div class="leSteps">${['adventure','practice'].map((m,i)=>button([t('Adventure','ව්‍යාපාරික ගමන'),t('Practice','පුහුණුව')][i],"setMode('"+m+"')",mode===m?'chosen':'')).join('')}</div>
 ${p?`<label>${t('Player','ක්‍රීඩකයා')} <select onchange="farm.switchTo(+this.value)">${data.people.map((x,j)=>`<option value="${j}" ${j===data.active?'selected':''}>${esc(x.name)} · ${esc(x.land)}</option>`).join('')}</select></label>`:''}${hub(p)}`:
 button('← '+t('Farm dashboard','ගොවිපොළට'),'home()')+(screen==='profile'?form():play(round()))}</div>`
}
return {progress:()=>({size:titles().length,done:player()?.history.filter(h=>h.length).length||0}),view,start,jump,choose,type,hint,finish,profile,switchTo,setMode,home,create,resume,draft}
})()