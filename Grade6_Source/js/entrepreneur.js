const farm=(()=>{
const key='dp.entrepreneur.1',icons=['👩🏽‍🌾','👨🏽‍🌾','🧑🏽‍🌾','🌻','🚜','🐝','🐮','🐣','🐰','🦊','🐼','🦉','🐘','🥭','🌽','🍉','🌴','🚀','🏆','💎'],ops=['+','−','×','÷']
let data={people:[],active:-1},error=false,mode='adventure',demo=null,screen='home',draft={}
try{data=JSON.parse(school.read(key))||data}catch{error=true}
const factoryTitles=()=>[
 '🏝️ '+t('Multiplication Island','ගුණන වගු දූපත'),'🥭 '+t('Fruit Packing Factory','පලතුරු අසුරමු'),'⚙️ '+t('Multiplication Machine','ගුණ කිරීමේ යන්ත්‍රය'),'🚀 '+t('Multiply by 10, 100 or 1 000','10න්, 100න් හෝ 1 000න් ගුණ කරමු'),'🏭 '+t('Production Line','නිෂ්පාදන පෙළ'),
 '🍱 '+t('Share It Fairly','සමානව බෙදමු'),'📦 '+t('Box Organiser','පෙට්ටි පුරවමු'),'➗ '+t('Division Factory','බෙදීමේ වැඩපොළ'),'🚛 '+t('Delivery Master','බෙදාහැරීමේ කළමනාකරු'),'💧 '+t('Divide by 10, 100 or 1 000','10න්, 100න් හෝ 1 000න් බෙදමු')]
function factory(k,i){
 let b=rand(2,9),a=rand(2,9)
 if(k===17&&i===0)a=rand(0,9)
 if(k===18){a=rand(12,38);b=rand(11,19)}
 if(k===19){a=rand(101,989);b=rand(12,49);if(b%10===0)b++}
 if(k===20||k===26){a=rand(11,4999);b=[10,100,1000,100,1000][i]}
 if(k===21){a=rand(120,960);b=rand(3,26)}
 if(k===22){a=rand(2,8);b=rand(2,5)}
 if(k===23){a=rand(8,64);b=rand(11,32)}
 if(k===24){a=rand(12,430);b=rand(11,49)}
 if(k===25){a=rand(3,26);b=rand(12,48)}
 const rem=k===25?rand(1,b-1):0
 const whole=a*b+rem
 const parts=k===25?[a,rem]:[]
 return {a,b,whole,rem,variant:i,op:k<22?2:3,answer:k===25?a+1:k<22?a*b:a,parts,entries:parts.map(()=>''),input:'',hint:false,groups:range(k===22?b:0).map(()=>0)}
}
function factoryPrompt(q,k){
 const {a,b,whole:w,variant:i}=q
 const fruit=[t('mangoes','අඹ'),t('oranges','දොඩම්'),t('guavas','පේර'),t('apples','ඇපල්'),t('lemons','ලෙමන්')][i]
 switch(k){
 case 17:return t('Find the product in the highlighted cell.','පාට කළ කොටුවට අදාළ ගුණිතය සොයන්න.')
 case 18:return t(`Pack ${a} ${fruit} in each of ${b} boxes. How many fruits are needed altogether?`,`එක් පෙට්ටියකට ${fruit} ගෙඩි ${a} බැගින් පෙට්ටි ${b}ක් පුරවන්න ඕනෑ. මුළු ගෙඩි ගණන කීයද?`)
 case 19:return `<div class="vertical">${a}<div>× ${b}</div></div>`+t('Enter the product.','ගුණිතය ලියන්න.')
 case 20:return t(`Each seed packet costs Rs. ${fmt(a)}. What is the cost of ${fmt(b)} packets in rupees?`,`බීජ පැකට් එකක මිල රුපියල් ${fmt(a)}යි. පැකට් ${fmt(b)}ක මිල රුපියල් කීයද?`)
 case 21:{
 const item=[t('milk bottles','කිරි බෝතල්'),t('tea packets','තේ පැකට්'),t('jam jars','ජෑම් බෝතල්'),t('rice bags','සහල් මලු'),t('cans of fish','මාළු ටින්')][i]
 return t(`A factory produces ${a} ${item} each day. How many does it produce in ${b} working days?`,`කර්මාන්තශාලාවක දිනකට ${item} ${a}ක් නිපදවනවා. වැඩ කරන දින ${b}කදී නිපදවන මුළු ගණන කීයද?`)}
 case 22:return t(`Share ${w} ${fruit} equally among ${b} children. How many does each child get?`,`${fruit} ගෙඩි ${w}ක් ළමයින් ${b} දෙනකු අතර සමානව බෙදන්න. එක් අයකුට ගෙඩි කීයක් ලැබේද?`)
 case 23:return t(`The farm has ${fmt(w)} ${fruit}. Pack ${b} in each box. How many boxes can you fill?`,`ගොවිපොළේ ${fruit} ගෙඩි ${fmt(w)}ක් තියෙනවා. පෙට්ටියකට ගෙඩි ${b} බැගින් ඇසිරූ විට පෙට්ටි කීයක් පිරවිය හැකිද?`)
 case 24:return `${fmt(w)} ÷ ${b} = □`
 case 25:return t(`A crate holds up to ${b} kg of vegetables. You must send all ${fmt(w)} kg in one trip. How many crates will you need?`,`එක් පෙට්ටියකට එළවළු කිලෝග්‍රෑම් ${b}ක් දක්වා අසුරන්න පුළුවන්. කිලෝග්‍රෑම් ${fmt(w)}ම එකවර යවන්න ඕනෑ. අවශ්‍ය පෙට්ටි ගණන සොයන්න.`)
 case 26:return t(`A tank contains ${fmt(w)} litres of water. Each plot needs ${fmt(b)} litres. How many plots can be watered?`,`ටැංකියක ජලය ලීටර් ${fmt(w)}ක් තියෙනවා. එක් වගා බිමකට ලීටර් ${fmt(b)}ක් අවශ්‍ය නම් වගා බිම් කීයකට ජලය සැපයිය හැකිද?`)
 }
}
function share(j,d){
 const q=current()
 if(q.groups[j]+d>=0&&q.groups.reduce((x,y)=>x+y,0)+d<=q.whole)q.groups[j]+=d
 draw()
}
function partial(j,v){current().entries[j]=v.replace(/\D/g,'').slice(0,9);type(current().input)}
function note(j,v){current().scratch[j]=v.replace(/[^0-9]/g,'');save()}
function factoryControls(q,k){
 if(k===24){
 q.scratch ||= {}
 return '<p>'+t('Optional working space. Record the remainder after bringing down each digit.','කැමති නම් එක් එක් ඉලක්කම පහළට ගත් පසු ලැබෙන ඉතිරිය සටහන් කරන්න.')+'</p><div class="leSteps">'+[...String(q.whole)].map((v,j)=>'<label>'+v+'<br><input style="width:62px" inputmode="numeric" maxlength="2" oninput="farm.note('+j+',this.value)" value="'+esc(q.scratch[j]||'')+'"></label>').join('')+'</div>'
 }
 if(k===17){
 const xs=[q.a, (q.a+1)%10,(q.a+2)%10].sort((a,b)=>a-b),ys=[q.b-1,q.b,q.b+1]
 return `<table class="timesGrid"><tr><th>×</th>${ys.map(y=>`<th>${y}</th>`).join('')}</tr>${xs.map(x=>`<tr><th>${x}</th>${ys.map(y=>'<td>'+(x===q.a&&y===q.b?'<mark> ? </mark>':x*y)+'</td>').join('')}</tr>`).join('')}</table>`
 }
 if(k===22)return `<p>${t('Optional sharing board · left','බෙදා බලමු · ඉතිරි ගෙඩි')} ${q.whole-q.groups.reduce((a,b)=>a+b,0)}</p><div class="leSteps">${q.groups.map((x,j)=>`<div>🧺 ${j+1}<br>${button('−','share('+j+',-1)')} ${x} ${button('+','share('+j+',1)')}</div>`).join('')}</div>`
 if(k!==25)return ''
 const labels=[t('Full crates','සම්පූර්ණයෙන් පිරවූ පෙට්ටි ගණන'),t('Kilograms left over','ඉතිරි කිලෝග්‍රෑම් ගණන')]
 return q.parts.map((v,j)=>`<label>${labels[j]} <input inputmode="numeric" maxlength="9" value="${esc(q.entries[j])}" oninput="this.value=this.value.replace(/[^0-9]/g,'');farm.partial(${j},this.value)"></label>`).join('')+(k===25?t('Minimum crates in total','අවශ්‍ය අවම පෙට්ටි ගණන'):'')
}
function factoryWork(q,k){
 const {a,b,whole:w}=q
 if(k===25)return `${fmt(w)} = ${b} × ${a} + ${q.rem}. `+t(`The last ${q.rem} kg need one more crate.`,`ඉතිරි කිලෝග්‍රෑම් ${q.rem} සඳහා තවත් පෙට්ටියක් අවශ්‍යයි.`)
 if(k===24){
 let rem=0,started=false
 return [...String(w)].map(d=>{
 const x=rem*10+Number(d);rem=x%b
 if(!started&&x<b)return '';started=true;return `${x} ÷ ${b} → ${Math.floor(x/b)} (${t('remainder','ඉතිරිය')} ${rem})`
 }).filter(Boolean).join(' · ')+` · ${b} × ${a} = ${fmt(w)}`
 }
 return (k>=22?`${fmt(w)} ÷ ${fmt(b)} = ${fmt(a)} · `:'')+`${fmt(a)} × ${fmt(b)} = ${fmt(w)}`
}
const shops=()=>['🥕 '+t('Garden Fresh','අපේ ගෙවත්ත'),'🌻 '+t('Sunrise Market','හිරු වෙළෙඳසල'),'🌿 '+t('Green Basket','හරිත පැස')]
const stalls=()=>['🥕 '+t('Carrots','කැරට්'),'🥬 '+t('Leeks','ලීක්ස්'),'🫛 '+t('Beans','බෝංචි'),'🥦 '+t('Broccoli','බ්‍රොකොලි'),'🍅 '+t('Tomatoes','තක්කාලි')]
const retailTitles=()=>['🧾 '+t('Read the Invoice','බිල කියවමු'),'⚖️ '+t('Price Calculator','මිල සොයමු'),'🎨 '+t('Design a Price Poster','මිල දැක්වෙන පෝස්ටරයක් හදමු'),'🛒 '+t('Supermarket Cashier','මුදල් අයකැමි'),'🏷️ '+t('Best Deal','වාසිදායක මිල තෝරමු'),'🐄 '+t('Dairy Farm','කිරි ගොවිපොළ'),'🐔 '+t('Poultry Farm','කුකුළු ගොවිපොළ'),'🐝 '+t('Honey Farm','මී මැසි පාලනය'),'🍓 '+t('Strawberry Harvest','ස්ට්‍රෝබෙරි අස්වැන්න'),'🦐 '+t('Prawn Farm','ඉස්සන් වගාව')]
function retail(k,i){
 const a=rand(12,49),b=rand(3,9),c=rand(2,6),p=rand(40,150)*4,d=rand(1,9)*10,u=rand(1,6),w=rand(12,25)*100
 const q={i,input:'',choice:null}
 function ask(en,sn,answer,work,unit='',hint=null){return {...q,prompt:[en,sn],answer,work,unit,hintText:hint}}
 const rs='Rs.',kg='kg',per=['First find the price of 1 kg.','මුලින් කිලෝග්‍රෑම් 1ක මිල සොයන්න.']
 if(k===27){
 q.bill=[[a,a*p],[b,b*240],[c,c*320]]
 return [
 ask('How many kilograms of carrots are on this bill?','බිලේ සඳහන් කැරට් ප්‍රමාණය කිලෝග්‍රෑම් කීයද?',a,`🥕 ${a} kg`,kg),
 ask('How much did the shop pay for all the leeks?','ලීක්ස් සඳහා වැය වූ මුළු මුදල රුපියල් කීයද?',b*240,`🥬 ${b*240}`,rs),
 ask('What is the combined mass of the carrots and beans in kilograms?','කැරට් හා බෝංචිවල මුළු ස්කන්ධය කිලෝග්‍රෑම් කීයද?',a+c,`${a} + ${c}`,kg),
 ask('How many more kilograms of carrots than leeks did the shop buy?','ලීක්ස්වලට වඩා කැරට් කිලෝග්‍රෑම් කීයක් වැඩිපුර මිල දී ගත්තාද?',a-b,`${a} − ${b}`,kg),
 ask('How much must the shop pay for all three vegetables?','එළවළු වර්ග තුනම මිල දී ගැනීමට රුපියල් කීයක් ගෙවිය යුතුද?',a*p+b*240+c*320,`${a*p} + ${b*240} + ${c*320}`,rs)][i]
 }
 if(k===28||k===29){
 const g=k===29?250:[1000,500,250,500,250][i],n=1000/g
 q.item=true
 return ask(`${a} kg cost Rs. ${fmt(a*p)}. What is the price of ${g===1000?'1 kg':g+' g'}?`,`කිලෝග්‍රෑම් ${a}ක මිල රු. ${fmt(a*p)}කි. ${g===1000?'කිලෝග්‍රෑම් 1ක':'ග්‍රෑම් '+g+'ක'} මිල රුපියල් කීයද?`,p/n,`${a*p} ÷ ${a}`+(n>1?` = ${p} → ${p} ÷ ${n}`:''),rs,n===4?[per[0]+' Four 250 g packs make 1 kg.',per[1]+' ග්‍රෑම් 250 පැකට් හතරක ස්කන්ධය කිලෝග්‍රෑම් 1කි.']:null)
 }
 if(k===30){
 const total=b*p+c*d,pay=Math.ceil((total+1)/500)*500
 q.notes=true
 return ask(`A customer buys ${b} kg of carrots at Rs. ${p} per kg and ${c} bags at Rs. ${d} each. They pay Rs. ${pay}. Tap the notes and coins to give the exact change.`,`පාරිභෝගිකයෙක් කිලෝග්‍රෑම් එකක් රු. ${p} බැගින් කැරට් කිලෝග්‍රෑම් ${b}ක් හා එකක් රු. ${d} බැගින් බෑග් ${c}ක් මිල දී ගනියි. ඔහු රු. ${pay}ක් ගෙවයි. ඉතිරි මුදල දීමට නෝට්ටු හා කාසි තෝරන්න.`,pay-total,`${b} × ${p} + ${c} × ${d} = ${total} → ${pay} − ${total}`,rs,['Add both costs before finding the change.','ඉතිරි මුදල සෙවීමට පෙර වියදම් දෙක එකතු කරන්න.'])
 }
 if(k===31){
 const x=p+(u%2?d:0),y=2*p-x+d
 q.offers=[x,y]
 return ask(`Shop A sells ${b} kg of beans for Rs. ${x*b}. Shop B sells ${b+1} kg for Rs. ${y*(b+1)}. Which shop charges less for 1 kg?`,`A වෙළෙඳසලේ බෝංචි කිලෝග්‍රෑම් ${b}ක මිල රු. ${x*b}කි. B වෙළෙඳසලේ කිලෝග්‍රෑම් ${b+1}ක මිල රු. ${y*(b+1)}කි. කිලෝග්‍රෑම් 1ක මිල අඩු කුමන වෙළෙඳසලේද?`,Math.min(x,y),`A · ${x*b} ÷ ${b} = ${x} | B · ${y*(b+1)} ÷ ${b+1} = ${y} → ${x<y?'A':'B'}`,rs,per)
 }
 const each=i%2===0
 if(k===32)return each?ask(`${a} cows give ${a*b} litres of milk in a day. Each gives the same amount. How many litres does one cow give?`,`කිරි ගවයන් ${a} දෙනකුගෙන් දිනකට කිරි ලීටර් ${a*b}ක් ලැබේ. එක් එක් ගවයාගෙන් සමාන කිරි ප්‍රමාණයක් ලැබේ නම් එක් ගවයකුගෙන් ලැබෙන කිරි ලීටර් ගණන කීයද?`,b,`${a*b} ÷ ${a}`,'L'):
 ask(`The dairy sells ${a} litres of milk each day. How many litres does it sell in ${b} days?`,`ගොවිපොළෙන් දිනකට කිරි ලීටර් ${a}ක් අලෙවි කරයි. දින ${b}කදී අලෙවි කරන කිරි ලීටර් ගණන කීයද?`,a*b,`${a} × ${b}`,'L')
 if(k===33)return each?ask(`There are ${a*30} hens. The farmer moves ${b*10} to another farm. How many remain?`,`කිකිළියන් ${a*30} දෙනකුගෙන් ${b*10} දෙනකු වෙනත් ගොවිපොළකට ගෙන ගියේය. ඉතිරි කිකිළියන් ගණන කීයද?`,a*30-b*10,`${a*30} − ${b*10}`):
 ask(`You collect ${a*b} eggs in the morning and ${a*c} in the evening. How many trays of ${a} eggs can you fill?`,`උදේ බිත්තර ${a*b}ක් හා සවස බිත්තර ${a*c}ක් එකතු කළා. තැටියකට බිත්තර ${a} බැගින් තැටි කීයක් පිරවිය හැකිද?`,b+c,`${a*b} + ${a*c} = ${a*(b+c)} → ${a*(b+c)} ÷ ${a}`,'',['Count all the eggs first.','පළමුව මුළු බිත්තර ගණන සොයන්න.'])
 if(k===34)return each?ask(`${a} bee colonies produce ${a*b} bottles of honey altogether. Each produces the same amount. How many bottles come from one colony?`,`මී මැසි ජනපද ${a}කින් මී පැණි බෝතල් ${a*b}ක් ලැබේ. සෑම ජනපදයකින්ම සමාන ප්‍රමාණයක් ලැබේ නම් එක් ජනපදයකින් ලැබෙන බෝතල් ගණන කීයද?`,b,`${a*b} ÷ ${a}`):
 ask(`You sell ${a} bottles of honey for Rs. ${p} each. How much money do you receive?`,`මී පැණි බෝතල් ${a}ක් එකක් රු. ${p} බැගින් විකුණුවා. ලැබුණු මුළු මුදල රුපියල් කීයද?`,a*p,`${a} × ${p}`,rs)
 if(k===35){
 const days=i<2?1:c
 return ask(`${b} workers pick strawberries for ${days} ${days===1?'day':'days'}. Each earns Rs. ${w} per day. What is their total pay?`,`කම්කරුවන් ${b} දෙනෙක් දින ${days}ක් ස්ට්‍රෝබෙරි අස්වැන්න නෙළති. එක් අයකුගේ දිනක වැටුප රු. ${w}කි. සියලු දෙනාට ගෙවිය යුතු මුළු මුදල රුපියල් කීයද?`,b*w*days,`${b} × ${w}`+(days>1?` = ${b*w} → ${b*w} × ${days}`:''),rs,days>1?['Find the pay for all workers for one day first.','සියලු දෙනාගේ දිනක වැටුප් එකතුව මුලින් සොයන්න.']:null)
 }
 if(i<2)return ask(`A prawn farm packs ${a*b} kg of prawns into boxes of ${b} kg each. How many boxes are needed?`,`ඉස්සන් කිලෝග්‍රෑම් ${a*b}ක් පෙට්ටියකට කිලෝග්‍රෑම් ${b} බැගින් අසුරයි. අවශ්‍ය පෙට්ටි ගණන කීයද?`,a,`${a*b} ÷ ${b}`)
 return ask(`You sell ${a} kg of prawns for Rs. ${w} per kg. Your total expenses are Rs. ${fmt(a*p)}. What is your profit?`,`ඉස්සන් කිලෝග්‍රෑම් ${a}ක් කිලෝග්‍රෑම් එකක් රු. ${w} බැගින් විකුණුවා. මුළු වියදම රු. ${fmt(a*p)}කි. ලාභය රුපියල් කීයද?`,a*w-a*p,`${a} × ${w} = ${a*w} → ${a*w} − ${a*p}`,rs,['Subtract expenses from the money received.','ලැබුණු මුදලින් වියදම අඩු කරන්න.'])
}
function unitName(q){return q.unit==='million'?t('million rupees','රුපියල් මිලියන'):q.unit==='Rs.'?t('Rs.','රු.'):q.unit}
function retailPrompt(q){
 return (q.bill?`<span class="receipt">${t('Item · Mass (kg) · Cost (Rs.)','එළවළුව · ස්කන්ධය (kg) · මිල (රු.)')} ${q.bill.map(([m,v],j)=>`<span>${stalls()[j]} · ${m} · ${fmt(v)}</span>`).join('')}</span>`:q.item?stalls()[q.i]+' · ':'')+t(...q.prompt)
}
function tender(n){current().lang=si?'si':'en';const q=current();q.input=n?String(Math.min(9999,+q.input+n)):'';draw()}
function design(key,v){round()[key]=+v;draw()}
function sign(r){
 return `<div class="stall" style="--ink:${['#12604f','#79345b','#24498c'][r.tint||0]}"><h2>${shops()[r.shop||0]}</h2><strong>250 g · ${t('Prices in rupees','මිල රුපියල්වලින්')}</strong>${r.qs.map(q=>`<p>${stalls()[q.i]} <b>${r.done?q.answer:q.input||'…'}</b></p>`).join('')}<small>Dinuka Perera Mathematics</small></div>`
}
function poster(){
 const html=`<!doctype html><meta charset="utf-8"><title>Fresh Market</title><style>body{font:24px system-ui;margin:8vh auto;max-width:480px;padding:16px}.stall{background:var(--ink);color:white;padding:28px;border-radius:24px}.stall p{background:white;color:var(--ink);padding:12px;border-radius:12px}.stall b{float:right}</style>${sign(round())}`
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));link.download='Fresh-Market.html';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000)
}
function retailUI(q,k){
 if(k===29)return `<div>${shops().map((s,i)=>button(s,`design('shop',${i})`,(round().shop||0)===i?'chosen':'')).join('')}</div>`+['🟢','🟣','🔵'].map((s,i)=>button(s,`design('tint',${i})`)).join('')+sign(round())
 if(q.notes)return `<h2>${t('Change','ඉතිරි මුදල')} · ${q.input||'—'}</h2>`+[100,50,20,10,5,2,1,0].map(n=>button(n?'+'+n:t('Clear','මකන්න'),`tender(${n})`)).join('')
 if(q.offers)return ['A','B'].map((s,j)=>button(t('Shop '+s,s+' වෙළෙඳසල'),`pickShop(${j})`,q.choice===j?'chosen':'')).join('')
 return ''
}
function pickShop(j){current().input=String(current().offers[j]);choose(j)}
const ventureNames=()=>[
 '🥫 '+t('Food Processing Factory','ආහාර සැකසුම් කර්මාන්තශාලාව'),
 '👷 '+t('Salary Manager','වැටුප් ගණනය කරමු'),
 '🚢 '+t('Imports and Local Production','ආනයනය හා දේශීය නිෂ්පාදනය'),
 '🏗️ '+t('Factory Investment','කර්මාන්තශාලාවට ආයෝජනය කරමු'),
 '📋 '+t('Investment Planner','වගා වියදම් සැලසුම් කරමු'),
 '🌱 '+t('Growing Ginger','ඉඟුරු වගා කරමු'),
 '⚖️ '+t('Ginger Trading','ඉඟුරු අලෙවි කරමු'),
 '💰 '+t('Profit Calculator','ලාභය සොයමු')]
function venture(k,i){
 const q={i,input:'',choice:null,rows:[]}
 const row=(en,sn,n,unit='')=>{q.rows.push([en,sn,n,unit]);return n}
 const cash=(en,sn,n)=>row(en,sn,n,'Rs.')
 const step=(a,op,b)=>{
 const result=[a+b,a-b,a*b,a/b][op]
 ;(q.steps??=[]).push([a,op,b,result]);q.op=op
 return result
 }
 const ask=(en,sn,answer,unit='Rs.',hintText=null)=>{
 if(i===0||i===3){
 const gap=answer>=10000?1000:answer>=100?10:1
 q.tickets=shuffle([answer,answer-gap,answer+gap,answer+2*gap])
 }
 return {...q,prompt:[en,sn],answer,unit,hintText}
 }
 const totalHint=['Find the total cost first.','මුලින් මුළු වියදම සොයන්න.']
 const dayHint=['First calculate the amount for one day.','පළමුව එක් දිනකට අදාළ ප්‍රමාණය සොයන්න.']
 const a=rand(12,45),b=rand(3,9),c=rand(11,24),d=rand(2,6),price=rand(3,8)*100
 if(k===37){
 const n=row('Tins filled each day','දිනකට පුරවන ටින් ගණන',a*100)
 if(i===0)return ask('How many tins can the factory fill in 10 days?','දින 10කදී කර්මාන්තශාලාවේ ටින් කීයක් පිරවිය හැකිද?',step(n,2,10),'')
 if(i===1||i===3){
 const size=row('Tins in each box','පෙට්ටියක ටින් ගණන',i===1?10:20)
 const boxes=step(n,3,size)
 if(i===1)return ask('How many boxes can you pack in one day?','දිනකදී පෙට්ටි කීයක් පිරවිය හැකිද?',boxes,'')
 row('Working days','වැඩ කරන දින ගණන',b)
 return ask('How many full boxes can you send out over these days?','මේ දින ගණන තුළ ටින් පිරවූ පෙට්ටි කීයක් යැවිය හැකිද?',step(boxes,2,b),'',dayHint)
 }
 const days=row('Working days','වැඩ කරන දින ගණන',b),made=step(n,2,days)
 if(i===2)return ask('How many tins will be ready when all these working days are over?','මේ වැඩ කරන දින සියල්ල තුළ පුරවන මුළු ටින් ගණන කීයද?',made,'')
 const sent=row('Tins already delivered','දැනටමත් බෙදා හැර ඇති ටින් ගණන',n*d%made+50)
 return ask('How many of the tins filled during these days are still at the factory?','මේ දිනවල පිරවූ ටින්වලින් තවමත් කර්මාන්තශාලාවේ ඇති ටින් ගණන කීයද?',step(made,1,sent),'',['Find how many tins were filled before subtracting deliveries.','පළමුව පිරවූ මුළු ටින් ගණන සොයන්න.'])
 }
 if(k===38){
 const workers=row('Workers','සේවකයන් ගණන',a),w=rand(15,25)*100
 if(i===1){
 cash('Total pay for one day','දිනක මුළු වැටුප',a*w)
 return ask('All workers earn the same amount. How much does one worker earn in a day?','සැමට සමාන වැටුප් ලැබේ නම් එක් සේවකයකුගේ දිනක වැටුප කීයද?',step(a*w,3,a))
 }
 cash('Daily wage per worker','එක් සේවකයකුගේ දිනක වැටුප',w)
 const day=step(w,2,workers)
 if(!i)return ask('How much must you pay all the workers for one day?','එක් දිනකට සියලු සේවකයන්ට ගෙවිය යුතු මුළු වැටුප කීයද?',day)
 const pay=step(day,2,row('Days worked by each person','එක් අයකු වැඩ කළ දින ගණන',b))
 if(i===4)return ask('How much remains in the wage fund after everyone is paid?','සැමට වැටුප් ගෙවූ පසු වැටුප් සඳහා වෙන් කළ මුදලින් කීයක් ඉතිරි වේද?',step(cash('Wage fund','වැටුප් සඳහා වෙන් කළ මුදල',pay+c*1000),1,pay),'Rs.',dayHint)
 return ask('How much must you pay the whole team for all these days?','මේ දින සියල්ල සඳහා සේවකයන්ට ගෙවිය යුතු මුළු වැටුප කීයද?',pay,'Rs.',dayHint)
 }
 if(k===39){
 const each=rand(20,89),m='million'
 if(i===0||i===3){
 row('Monthly import cost before local production','දේශීය නිෂ්පාදනයට පෙර මාසික ආනයන වියදම',each*10,m)
 row('Monthly import cost now','දැන් මාසික ආනයන වියදම',each*7,m)
 const saved=step(each*10,1,each*7)
 if(!i)return ask('By how many million rupees did the monthly import cost fall?','මාසික ආනයන වියදම රුපියල් මිලියන කීයකින් අඩු වීද?',saved,m)
 return ask('If the monthly saving stays the same, how many million rupees will be saved in a year?','සෑම මසකම මෙලෙස ඉතිරි වුවහොත් වසරකට ඉතිරි වන මුදල රුපියල් මිලියන කීයද?',step(saved,2,12),m,['Find the monthly saving. A year has 12 months.','මාසයක ඉතිරිය සොයන්න. වසරකට මාස 12කි.'])
 }
 row('Monthly import cost before any factories open','කර්මාන්තශාලා ඇරඹීමට පෙර මාසික ආනයන වියදම',each*b,m)
 row('Monthly saving per factory','එක් කර්මාන්තශාලාවකින් මසකට ඉතිරි වන මුදල',each,m)
 if(i===2)return ask('Two factories open. How many million rupees must still be spent each month on imports?','කර්මාන්තශාලා දෙකක් ඇරඹූ පසු ආනයනය සඳහා තවදුරටත් මසකට රුපියල් මිලියන කීයක් වැය වේද?',step(each*b,1,step(each,2,2)),m)
 const all=step(each*b,3,each)
 if(i===1)return ask('How many such factories could replace all imports of canned fish?','ටින් මාළු ආනයනය සම්පූර්ණයෙන් නතර කිරීමට මෙවැනි කර්මාන්තශාලා කීයක් අවශ්‍යද?',all,'')
 row('Factories already open','දැනට ඇති කර්මාන්තශාලා ගණන',2)
 return ask('How many more factories are needed to replace all imports of canned fish?','ටින් මාළු ආනයනය සම්පූර්ණයෙන් නතර කිරීමට තවත් කර්මාන්තශාලා කීයක් අවශ්‍යද?',step(all,1,2),'',['Find the total number needed, then count only the new ones.','අවශ්‍ය මුළු ගණන සොයා දැනට ඇති ගණන අඩු කරන්න.'])
 }
 if(k===40){
 const building=cash('Building','ගොඩනැගිල්ල',a*1000000),machines=cash('Machinery','යන්ත්‍ර සූත්‍ර',c*1000000)
 let cost=step(building,0,machines)
 if(!i)return ask('What is the total cost of the building and machinery?','ගොඩනැගිල්ල හා යන්ත්‍ර සූත්‍ර සඳහා මුළු වියදම කීයද?',cost)
 if(i>=2)cost=step(cost,0,cash('Installation','යන්ත්‍ර සවි කිරීම',b*100000))
 if(i===3)return ask('The owners pay equal shares. How much does each owner pay?','හිමිකරුවෝ මුළු වියදම සමානව බෙදා ගනිති. එක් අයකු ගෙවිය යුතු මුදල කීයද?',step(cost,3,row('Owners','හිමිකරුවන් ගණන',2)),'Rs.',totalHint)
 if(i===2)return ask('How much of the budget will remain after all payments?','සියලු ගෙවීම් කළ පසු වෙන් කළ මුදලින් කීයක් ඉතිරි වේද?',step(cash('Budget','වෙන් කළ මුදල',cost+d*100000),1,cost),'Rs.',totalHint)
 return ask('The bank loan covers part of the cost. How much must the owner provide?','වියදමෙන් කොටසක් බැංකු ණයෙන් ගෙවයි. හිමිකරු යෙදවිය යුතු මුදල කීයද?',step(cost,1,cash('Bank loan','බැංකු ණය මුදල',b*1000000)),'Rs.',i===4?totalHint:null)
 }
 if(k===41){
 const land=cash('Preparing the land','බිම සකස් කිරීම',a*1000),seed=cash('Seed ginger','බීජ ඉඟුරු',c*5000)
 let cost=step(land,0,seed)
 if(!i)return ask('How much do these two tasks cost altogether?','මේ කාර්යයන් දෙකටම වැය වන මුළු මුදල කීයද?',cost)
 const fert=cash('Fertiliser','පොහොර',b*5000)
 if(i===2)return ask('Organic fertiliser reduces the fertiliser bill by Rs. 10 000. What is the new fertiliser cost?','කාබනික පොහොර යෙදීමෙන් පොහොර වියදම රු. 10 000කින් අඩු වේ. දැන් පොහොර සඳහා වැය වන මුදල කීයද?',step(fert,1,10000))
 cost=step(cost,0,fert)
 if(i>=3)cost=step(cost,0,cash('Harvesting','අස්වැන්න නෙළීම',d*5000))
 if(i===4)return ask('How much more money do you need to cover all the costs?','සියලු වියදම් පියවා ගැනීමට තවත් කොපමණ මුදලක් අවශ්‍යද?',step(cost,1,cash('Money in hand','අත ඇති මුදල',cost-d*1000)),'Rs.',totalHint)
 return ask('How much should you set aside for all the items listed?','මෙහි දැක්වෙන සියලු කාර්යයන් සඳහා වෙන් කළ යුතු මුදල කීයද?',cost)
 }
 if(k===42){
 const seed=row('Seed ginger planted','සිටවූ බීජ ඉඟුරු',a,'kg')
 if(i===1)return ask('What was the price of 1 kg of seed ginger?','බීජ ඉඟුරු කිලෝග්‍රෑම් 1ක මිල කීයද?',step(cash('Total seed cost','බීජ ඉඟුරුවල මුළු මිල',seed*price),3,seed))
 if(i===3)return ask('How much support money will the grower receive?','වගාකරුට ලැබෙන මුළු ආධාර මුදල කීයද?',step(cash('Grant per kg planted','සිටවූ බීජ ඉඟුරු කිලෝග්‍රෑම් 1කට ලැබෙන ආධාරය',100),2,seed))
 const yieldKg=row('Harvest per 1 kg planted','බීජ ඉඟුරු කිලෝග්‍රෑම් 1කින් ලැබෙන අස්වැන්න',rand(5,10),'kg')
 const crop=step(seed,2,yieldKg)
 if(!i)return ask('How many kilograms of ginger will you harvest?','ලැබෙන ඉඟුරු අස්වැන්න කිලෝග්‍රෑම් කීයද?',crop,'kg')
 return ask('How many kilograms of ginger are left to sell?','විකිණීමට ඉතිරි වන ඉඟුරු ප්‍රමාණය කිලෝග්‍රෑම් කීයද?',step(crop,1,row('Kept for planting next time','මීළඟ වගාවට තබාගත් ප්‍රමාණය',c,'kg')),'kg',['Find the whole harvest before setting aside seed ginger.','බීජ ඉඟුරු වෙන් කිරීමට පෙර මුළු අස්වැන්න සොයන්න.'])
 }
 if(k===43){
 if(i===1)return ask('What was the selling price of 1 kg of ginger?','ඉඟුරු කිලෝග්‍රෑම් 1ක විකුණුම් මිල කීයද?',step(cash('Sales income','විකුණුම් ආදායම',a*price),3,row('Ginger sold','අලෙවි කළ ඉඟුරු',a,'kg')))
 const mass=row('Ginger for sale','අලෙවියට ඇති ඉඟුරු',i===3?a*10:a*2,'kg')
 if(i===3)return ask('How many full bags can you send to market?','වෙළෙඳපොළට යැවීමට මලු කීයක් පිරවිය හැකිද?',step(mass,3,row('Ginger per bag','මල්ලක ඉඟුරු ප්‍රමාණය',10,'kg')),'')
 const rate=cash('Price per kg','කිලෝග්‍රෑම් 1ක මිල',price)
 if(i===2)return ask('How much did you earn from the ginger you sold?','අලෙවි කළ ඉඟුරුවලින් ලැබුණු ආදායම කීයද?',step(rate,2,step(mass,1,row('Unsold ginger','අලෙවි නොවූ ඉඟුරු',b,'kg'))),'Rs.',['Find the mass sold first.','පළමුව අලෙවි කළ ඉඟුරුවල ස්කන්ධය සොයන්න.'])
 const income=step(rate,2,mass)
 if(i===4)return ask('One buyer takes all the ginger. How much more must the buyer pay?','එක් අයකු ඉඟුරු තොගයම මිල දී ගනියි. ඔහු තව කොපමණ මුදලක් ගෙවිය යුතුද?',step(income,1,cash('Advance paid','ගෙවූ අත්තිකාරම',b*500)),'Rs.',['Find the full price before deducting the advance.','අත්තිකාරම අඩු කිරීමට පෙර මුළු මිල සොයන්න.'])
 return ask('How much will you receive if you sell all the ginger?','ඉඟුරු තොගයම විකිණුවහොත් ලැබෙන මුදල කීයද?',income)
 }
 const income=i===4?step(cash('Selling price per kg','කිලෝග්‍රෑම් 1ක විකුණුම් මිල',rand(15,20)*100),2,row('Ginger sold','අලෙවි කළ ඉඟුරු',a*2,'kg')):cash('Sales income','විකුණුම් ආදායම',a*10000)
 const cost=cash('Cultivation cost','වගා වියදම',a*1500)
 if(i===1)return ask('The grower spends the profit equally on two new plots. How much does each plot get?','වගාකරු ලාභය නව වගා බිම් දෙකකට සමානව යොදවයි. එක් බිමකට යොදවන මුදල කීයද?',step(step(income,1,cost),3,2),'Rs.',['Subtract the cost before sharing the profit.','ලාභය බෙදීමට පෙර ආදායමෙන් වියදම අඩු කරන්න.'])
 const expenses=i>=2&&i!==3?step(cost,0,cash('Transport cost','ප්‍රවාහන වියදම',b*1000)):cost
 if(i===3)return ask('How much profit remains after paying for transport as well as cultivation?','වගා වියදම හා ප්‍රවාහන වියදම ගෙවූ පසු ලැබෙන ලාභය කීයද?',step(step(income,1,cost),1,cash('Transport cost','ප්‍රවාහන වියදම',b*1000)))
 return ask('After paying all the costs shown, what profit did you make?','මෙහි දැක්වෙන සියලු වියදම් ගෙවූ පසු ඔබට ලැබුණු ලාභය කීයද?',step(income,1,expenses),'Rs.',i>=2?['Profit is sales income minus total expenses.','මුළු ආදායමෙන් මුළු වියදම අඩු කළ විට ලාභය ලැබේ.']:null)
}
function ledger(q){
 if(!q.rows.length)return t(...q.prompt)
 return `<span class="leLedger">${q.rows.map(([en,sn,v,u])=>`<span><small>${t(en,sn)}</small><b>${u==='Rs.'?t('Rs. ','රු. '):u==='million'?t('Rs. ','රු. මිලියන '):''}${fmt(v)}${u==='kg'?' kg':u==='million'?t(' million',''):''}</b></span>`).join('')}</span>`+t(...q.prompt)
}
function voucher(j){const q=current();q.input=String(q.tickets[j]);choose(j)}
function ticketUI(q){
 return q.tickets?`<div class="leTickets">${q.tickets.map((x,j)=>button((q.unit==='Rs.'?unitName(q)+' ':q.unit==='million'&&si?'රු. මිලියන ':'')+fmt(x)+(q.unit==='kg'?' kg':q.unit==='million'?t(' million rupees',''):'') ,`voucher(${j})`,q.choice===j?'chosen':'')).join('')}</div>`:''
}
const finaleNames=()=>['🔍 '+t('Find the Mistake','වරද සොයමු'),'🔐 '+t('Escape the Business Vault','සේප්පුවේ රහස් අංකය සොයමු'),'🛟 '+t('Save the Company','ව්‍යාපාරය රැකගනිමු'),'🏆 '+t('Final Championship','අවසන් ශූරතා තරගය')]
function finale(k,i){
 const a=rand(12,18),b=rand(3,6),c=rand(11,18),p=rand(15,40)*10
 const make=(prompt,steps,unit='',hintText=null,rows=[])=>{
 const answer=steps.at(-1)[3]
 return {i,prompt,rows,steps,unit,hintText,answer,op:steps.at(-1)[1],input:'',choice:null}
 }
 const calc=(x,j,y)=>[x,j,y,[x+y,x-y,x*y,x/y][j]]
 const rs='Rs.'
 if(k===48&&i>=10&&i<20){
 const g=[28,32,33,34,35,36,37,38,39,42][i-10]
 return {...retailOrFactory(g,[4,0,1,2,3,1,3,2,2,4][i-10]),points:3}
 }
 function retailOrFactory(g,j){return g<37?retail(g,j):venture(g,j)}
 if(k===48&&i>=20&&i<30){
 const q=venture([37,38,39,40,41,42,43,44,40,44][i-20],[4,4,4,3,4,2,4,4,4,1][i-20])
 delete q.tickets
 return {...q,points:4}
 }
 if(k===48&&i===30){
 const mass=a*b,left=mass-c,sales=left*p,expenses=a*50+b*100
 return {...make([`Your farm harvests ${a} crates of ginger weighing ${b} kg each. Keep ${c} kg for planting. Sell the rest at Rs. ${p} per kg. Cultivation costs Rs. ${a*50} and transport costs Rs. ${b*100}. What is your profit in rupees?`,`ඔබේ ඉඟුරු අස්වැන්න පෙට්ටි ${a}කි. එක් පෙට්ටියක ඉඟුරු කිලෝග්‍රෑම් ${b}ක් ඇත. මීළඟ වගාවට කිලෝග්‍රෑම් ${c}ක් තබාගෙන ඉතිරිය කිලෝග්‍රෑම් එකක් රු. ${p} බැගින් විකුණයි. වගා වියදම රු. ${a*50}කි. ප්‍රවාහන වියදම රු. ${b*100}කි. ලැබෙන ලාභය කීයද?`],[calc(a,2,b),calc(mass,1,c),calc(p,2,left),calc(a*50,0,b*100),calc(sales,1,expenses)],rs,['Find the mass sold, then the income. Subtract both costs.','අලෙවි කළ ස්කන්ධය සොයා ආදායම ගණනය කරන්න. එයින් වියදම් දෙකම අඩු කරන්න.']),points:10}
 }
 if(k===47){
 const cost=a*p,income=cost-b*100
 const cash=(en,sn,v)=>[en,sn,v,rs]
 const stock=['Boxes ordered','ඇණවුම් කළ පෙට්ටි ගණන',a,'']
 const rate=cash('Cost per box','පෙට්ටියක මිල',p)
 const hint=['Find the full order cost first.','ඇණවුමේ මුළු වටිනාකම මුලින් සොයන්න.']
 return [
 make(['How much more money do you need to pay the supplier?','සැපයුම්කරුට ගෙවීමට තවත් කොපමණ මුදලක් අවශ්‍යද?'],[calc(cost,1,income)],rs,null,[cash('Supplier bill','සැපයුම්කරුගේ බිල',cost),cash('Cash available','අත ඇති මුදල',income)]),
 make(['How many more boxes must you pack to complete the order?','ඇණවුම සම්පූර්ණ කිරීමට තවත් පෙට්ටි කීයක් පිරවිය යුතුද?'],[calc(a,1,b)],'',null,[stock,['Boxes ready','සූදානම් කළ පෙට්ටි ගණන',b,'']]),
 make(['How much will remain after paying for all the boxes?','පෙට්ටි සියල්ලටම ගෙවූ පසු ඉතිරි වන මුදල කීයද?'],[calc(p,2,a),calc(cost+b*50,1,cost)],rs,hint,[stock,rate,cash('Budget','වෙන් කළ මුදල',cost+b*50)]),
 make(['How many boxes must you sell to cover the repair bill?','අලුත්වැඩියා වියදම පියවා ගැනීමට පෙට්ටි කීයක් විකිණිය යුතුද?'],[calc(a*c,3,c)],'',null,[cash('Repair bill','අලුත්වැඩියා වියදම',a*c),cash('Profit per box','පෙට්ටියකින් ලැබෙන ලාභය',c)]),
 make(['How much more must you collect to pay for the boxes and delivery?','පෙට්ටිවල මිල හා ප්‍රවාහන වියදම ගෙවීමට තවත් කොපමණ මුදලක් සොයාගත යුතුද?'],[calc(p,2,a),calc(cost,0,c*10),calc(cost+c*10,1,income)],rs,hint,[stock,rate,cash('Delivery','ප්‍රවාහන වියදම',c*10),cash('Cash available','අත ඇති මුදල',income)])
 ][i]
 }
 const x=rand(12000,90000),y=rand(1001,9999)
 if(k===46){
 const digit=rand(1,9)
 const line=[calc(digit+b,1,b),calc(digit*c,3,c),calc(digit*100,3,100),calc(digit*1000,3,1000),calc(digit+a,1,a)][i]
 return make([`Find digit ${i+1} of the vault code.`,`සේප්පුවේ රහස් අංකයේ ${i+1} වැනි ඉලක්කම සොයන්න.`],[line],'',null,[[fmt(line[0])+' '+ops[line[1]]+' '+fmt(line[2])+' = ?',fmt(line[0])+' '+ops[line[1]]+' '+fmt(line[2])+' = ?','', '']])
 }
 const line=[calc(x,0,y),calc(x,1,y),calc(a,2,c),calc(a*c,3,c),calc(a,2,100),calc(a*1000,3,1000),calc(x,2,b),calc(b*x,3,b),calc(x,2,1000),calc(x*10,3,10)][i]
 const label=fmt(line[0])+' '+ops[line[1]]+' '+fmt(line[2])
 if(k===45){
 const wrong=label+' = '+fmt(line[3]+[100,10,b,1,100][i])
 return make([`The clerk recorded ${wrong}. Replace the incorrect result with the correct answer.`,`ලිපිකරු ${wrong} ලෙස වැරදියට සටහන් කර ඇත. නිවැරදි පිළිතුර ලියන්න.`],[line])
 }
 return {...make(['Calculate '+label+'.',label+' හි අගය සොයන්න.'],[line]),points:2}
}
function summary(p){
 const rows=p.history.slice(0,48),avg=f=>rows.reduce((n,h)=>n+f(h),0)/48
 const best=h=>Math.max(...h.map(x=>x.mark))
 const first=avg(h=>h[0].mark),high=avg(best),exam=best(p.history[48])
 const score=Math.round(first*.3+high*.2+10+exam*.4)
 return {first,high,exam,score,stars:'★'.repeat(1+[50,65,80,90].filter(x=>score>=x).length),retries:p.history.reduce((n,h)=>n+h.length-1,0)}
}
function reportHTML(p){
 const names=titles(),history=p.history.slice(0,names.length)
 const rows=history.map((h,i)=>({i,h,first:h[0]?.mark,best:h.length?Math.max(...h.map(x=>x.mark)):null}))
 const done=rows.filter(x=>x.h.length),n=done.length,full=n===names.length
 const result=full?summary(p):null,percent=Math.round(100*n/names.length)
 const scored=full?done.slice(0,48):done
 const tries=done.reduce((sum,x)=>sum+x.h.length,0)
 const avg=(list,key)=>list.length?Number((list.reduce((s,x)=>s+x[key],0)/list.length).toFixed(1))+'%':'—'
 const date=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
 const low=done.filter(x=>x.best<80).sort((a,b)=>a.best-b.best)[0]
 const next=rows.find(x=>!x.h.length)
 const metric=(value,label)=>`<div><b>${value}</b>${label}</div>`
 const groups=chapters().map((title,j)=>{
 const section=rows.slice(starts[j],starts[j+1]),played=section.filter(x=>x.h.length)
 const bar=100*played.length/section.length
 return `<details ${played.length&&played.length<section.length?'open':''}><summary><span class="no">${String(j+1).padStart(2,'0')}</span><span>${title}<i><em style="width:${bar}%"></em></i></span><small>${played.length} / ${section.length}</small><strong>${avg(played,'best')}</strong></summary>
 <table><thead><tr>${[t('Game','ක්‍රීඩාව'),t('First','පළමු'),t('Best','හොඳම'),t('Retries','නැවත')].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${section.map(({i,h,first,best})=>`<tr><td>${i+1}. ${names[i]}${h.length>1?`<small>${h.map(x=>x.mark+'%').join(' → ')}</small>`:''}</td><td>${h.length?first+'%':'—'}</td><td>${h.length?best+'%':'—'}</td><td>${h.length?h.length-1:'—'}</td></tr>`).join('')}</tbody></table></details>`
 }).join('')
 return `<!doctype html><html lang="${si?'si':'en'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t('Little Entrepreneur · Progress report','පුංචි ව්‍යවසායකයා · ප්‍රගති වාර්තාව')}</title>
 <style>
 *{box-sizing:border-box}body{margin:0;background:#eef4ef;color:#133e39;font:16px/1.55 system-ui,sans-serif}@font-face{font-family:"DPM Sinhala";src:local("Malithi Web"),local("MalithiWeb");font-weight:100 900;unicode-range:U+0D80-0DFF}body:lang(si){font-family:"DPM Sinhala","Abhaya Libre","Nirmala UI","Iskoola Pota",sans-serif;line-height:1.7}
 main{width:min(940px,94%);margin:28px auto}header,footer,.tools{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}header,footer{padding:12px 2px;font-size:.85rem}header b{letter-spacing:1.5px}header b:before{content:'✦';background:#ffc95d;color:#103f37;padding:6px 9px;border-radius:50%;margin-right:10px}
 article{background:#103f38;color:white;border-radius:28px;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:38px 5% 92px}article svg{position:absolute;bottom:-1px;left:0;width:100%;height:96px}article section{min-width:0;overflow-wrap:anywhere}article small{color:#b7ecce;font-weight:600}h1{font-size:clamp(1.75rem,4vw,2.8rem);line-height:1.3;margin:.25em 0}h2{font-size:1.35rem;margin:0}p{margin:6px 0}aside{flex:none;text-align:center;color:#ffdb81;font-weight:700;letter-spacing:2px}.ring{border-radius:50%;width:152px;aspect-ratio:1;padding:10px;background:conic-gradient(#ffce65 var(--arc),#ffffff26 0);margin:0 auto 6px}.ring div{height:100%;border-radius:50%;background:#103f38;display:grid;place-content:center;color:white;letter-spacing:0;font-size:.82rem}.ring b{font-size:2.25rem;line-height:1.25}
 .stats,.tips{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:16px 0}.stats div,.tips div,details,.rule{background:white;border:1px solid #d5e4dd;border-radius:17px;padding:18px}.stats div{font-size:.88rem;color:#44645f}.stats b{display:block;font-size:1.65rem;color:#126a57;font-variant-numeric:tabular-nums}.tips{grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr))}.tips div{background:#fff2d1;border-color:#f0ddad}.tips b{display:block;font-size:.85rem;margin-bottom:5px}.rule{font-size:.91rem}.tools{margin:30px 0 5px}button{background:#126a57;color:white;font:inherit;font-weight:600;font-size:.87rem;padding:9px 16px;border:0;border-radius:22px;cursor:pointer}button:hover{background:#103f38}small,footer{color:#4c6c64}details{margin:9px 0;padding:0;overflow:hidden}summary{display:grid;grid-template-columns:40px 1fr 58px 70px;align-items:center;gap:14px;padding:18px;font-weight:700;cursor:pointer;list-style:none}summary::-webkit-details-marker{display:none}summary:hover{background:#f7faf5}.no{background:#e4f3eb;padding:7px;border-radius:12px;text-align:center}summary strong{text-align:right;color:#106951}summary small{text-align:center}summary span:nth-child(2):after{content:' ＋';color:#168066}details[open] summary span:nth-child(2):after{content:' −'}i{display:block;float:right;width:30%;height:7px;background:#e4eee7;margin:10px 0 0 8px;border-radius:10px}em{display:block;height:100%;background:#229970;border-radius:10px}
 table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:.92rem}td,th{border-top:1px solid #e1ece6;padding:11px 5px;text-align:center;overflow-wrap:anywhere}th{background:#f1f6f2}td:first-child,th:first-child{width:55%;text-align:left;padding-left:20px}td small{display:block}td:nth-child(3){font-weight:bold;color:#11644d}
 @media(max-width:620px){article{flex-direction:column;text-align:center;padding:25px 15px 94px}.stats{grid-template-columns:1fr 1fr}.stats div{padding:12px}summary{grid-template-columns:32px 1fr 43px 52px;gap:6px;font-size:.88rem;padding:13px 8px}i{display:none}table{font-size:.8rem}td:first-child,th:first-child{width:47%;padding-left:8px}}
 @page{size:A4;margin:13mm}@media print{body{background:white;font-size:12px;print-color-adjust:exact;-webkit-print-color-adjust:exact}main{width:100%;margin:0}button{display:none}article,.stats,.tips,details,.rule{break-inside:avoid}article{flex-direction:row;text-align:left;padding:20px 28px 80px}.stats{grid-template-columns:repeat(4,1fr)}summary{padding:8px}td,th{padding:6px;font-size:12px}summary span:nth-child(2):after{display:none}.tools{break-after:avoid}}
 </style></head><body><main>
 <header><b>DINUKA PERERA · MATHEMATICS</b><span>${date}　<button onclick="window.print()">${t('Print / Save PDF','මුද්‍රණය / PDF ලෙස සුරකින්න')}</button></span></header>
 <article><section><small>${t('GRADE 6   /   LITTLE ENTREPRENEUR','6 ශ්‍රේණිය   /   පුංචි ව්‍යවසායකයා')}</small><h1>${esc(p.name)}</h1>${t('Progress report','ප්‍රගති වාර්තාව')} · ${esc(p.business||p.land||'')}<p>${t('Games completed','අවසන් කළ ක්‍රීඩා')}　<b>${n} / ${names.length}</b></p></section>
 <aside><div class="ring" style="--arc:${result?.score??percent}%"><div><b>${result?.score??percent}%</b>${full?t('Final mark','අවසන් ලකුණ'):t('Completed','අවසන් කළ ප්‍රමාණය')}</div></div>${result?result.stars+'☆'.repeat(5-result.stars.length):''}</aside>
 <svg viewBox="0 0 900 96" preserveAspectRatio="none" aria-hidden="true"><circle cx="685" cy="57" r="39" fill="#ffce65"/><path fill="#38866d" d="M0 38Q120 -16 345 53T720 54Q810 8 900 23V96H0Z"/><path fill="#80bd76" d="M0 74Q200 11 380 61T690 71L900 34V96H0Z"/><path fill="#ffe4a3" d="M115 40h56v44h-56z"/><path fill="#e07c51" d="M104 44l39-33 39 33z"/><path fill="#154c41" d="M135 60h15v23h-15z"/><path fill="#1d6951" d="M0 87Q225 53 440 86T900 60V96H0Z"/></svg></article>
 <div class="stats">${metric(avg(scored,'first'),t('First attempt average','පළමු උත්සාහවල සාමාන්‍යය'))}${metric(avg(scored,'best'),t('Best score average','හොඳම ලකුණුවල සාමාන්‍යය'))}${metric(tries,t('Total attempts','මුළු උත්සාහ ගණන'))}${metric(tries-n,t('Retries','නැවත උත්සාහ කළ වාර'))}</div>
 ${result?`<div class="rule"><b>${t('How your mark was calculated','අවසන් ලකුණ ගණනය කළ ආකාරය')}</b><p>${scoreRule()}</p>${t('Championship','අවසන් තරගය')} ${result.exam}%</div>`:''}
 <div class="tips">${next?metric(t('Next game','මීළඟ ක්‍රීඩාව'),names[next.i]):''}${low?metric(t('Try again for more practice','තවත් පුහුණු වීමට නැවත උත්සාහ කරන්න'),names[low.i]+' · '+low.best+'%'):full?metric(t('Wonderful work!','හරිම අගෙයි!'),t('You earned at least 80% in every game.','ඔබ සෑම ක්‍රීඩාවකින්ම අවම වශයෙන් ලකුණු 80%ක් ලබා ගත්තා.')):''}</div>
 <div class="tools"><h2>${t('Chapter progress','පරිච්ඡේද අනුව ප්‍රගතිය')}</h2><button id="toggle">${t('Show all games','සියලු ක්‍රීඩා පෙන්වන්න')}</button></div>
 <small>${t('Completed games / total · Average of best scores for completed games','අවසන් කළ ක්‍රීඩා / මුළු ක්‍රීඩා · අවසන් කළ ක්‍රීඩාවල හොඳම ලකුණුවල සාමාන්‍යය')}</small>
 ${groups}<footer>Dinuka Perera Mathematics <span>${t('Adventure results only · Practice is separate','ව්‍යාපාරික ගමනේ ලකුණු පමණි · පුහුණු ලකුණු ඇතුළත් නැත')}</span></footer></main>
 <script>const sections=Array.from(document.querySelectorAll('details')),toggle=document.getElementById('toggle');let previous=[]
 function update(){toggle.textContent=sections.every(s=>s.open)?'${t('Collapse all','සියල්ල හකුළන්න')}':'${t('Show all games','සියලු ක්‍රීඩා පෙන්වන්න')}'}
 sections.forEach(s=>s.ontoggle=update);toggle.onclick=()=>{const open=!sections.every(s=>s.open);sections.forEach(s=>s.open=open)}
 window.onbeforeprint=()=>{previous=sections.map(s=>s.open);sections.forEach(s=>s.open=true)}
 window.onafterprint=()=>sections.forEach((s,i)=>s.open=previous[i])</script></body></html>`
}
function htmlReport(){
 const html=reportHTML(player())
 const dialog=document.createElement('dialog')
 dialog.style.cssText='width:min(1040px,96vw);max-width:96vw;padding:8px;border:none;border-radius:20px;background:#eef4ef'
 dialog.innerHTML=`<div style="display:flex;gap:10px;justify-content:end;padding:5px">${button(t('Download PDF','PDF වාර්තාව බාගන්න'),'download(false)','go')}<button onclick="this.closest('dialog').close()">${t('Close','වසන්න')} ×</button></div><iframe title="${t('Progress report','ප්‍රගති වාර්තාව')}" style="width:100%;height:77vh;border:0"></iframe>`
 dialog.onclose=()=>dialog.remove()
 document.body.appendChild(dialog)
 dialog.querySelector('iframe').srcdoc=html
 dialog.showModal()
}
function reportActions(){
 return button(t('View progress report','ප්‍රගති වාර්තාව බලන්න'),'htmlReport()','go')+button(t('Download PDF','PDF වාර්තාව බාගන්න'),'download(false)')
}
function award(p){
 if(!p||mode!=='adventure'||!p.history[48]?.length)return ''
 const v=summary(p)
 return `<section class="leMedal"><small>DINUKA PERERA · ${t('GRADE 6 MATHEMATICS','6 ශ්‍රේණිය ගණිතය')}</small><h2>${esc(p.name)}</h2><strong>${v.score} / 100</strong><div>${v.stars}</div><p>${t('49 games completed · Retries','ක්‍රීඩා 49ම අවසන් · නැවත කළ උත්සාහ ගණන')} ${v.retries}</p>
 <p>${scoreRule()}</p>${reportActions()}${button(t('Certificate PDF','සහතිකය බාගන්න'),'download(true)')}</section>`
}
function scoreRule(){return t('Games 1–48 contribute 30% for first attempts and 20% for best scores. Completion adds 10%. Your best championship score contributes 40%.','පළමු ක්‍රීඩා 48 සඳහා පළමු උත්සාහවල සාමාන්‍යයෙන් 30%ක් හා හොඳම ලකුණුවල සාමාන්‍යයෙන් 20%ක් ලැබේ. සියලු ක්‍රීඩා අවසන් කිරීමට ලකුණු 10ක් ද අවසන් තරගයේ හොඳම ලකුණෙන් 40%ක් ද ලැබේ.')}
async function download(cert){
 const finish=school.loading(t('Preparing PDF…','PDF ගොනුව සකසමින්…'))
 try{
 await new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)))
 return await buildPDF(cert)
 }finally{finish()}
}
async function buildPDF(cert){
 const p=player()
 if(!p)return
 const played=p.history.filter(h=>h.length),complete=played.length===titles().length
 if(cert&&!complete)return
 await document.fonts.ready
 const average=(rows,best)=>rows.length?(rows.reduce((sum,h)=>sum+(best?Math.max(...h.map(x=>x.mark)):h[0].mark),0)/rows.length).toFixed(1):'—'
 const attempts=played.reduce((sum,h)=>sum+h.length,0)
 const v=complete?summary(p):{retries:attempts-played.length},names=titles(),images=[]
 const navy='#102f44',green='#116855',gold='#ffcf69',white='#ffffff'
 const pageCount=cert?1:5
 for(let j=0;j<pageCount;j++){
 const canvas=document.createElement('canvas');canvas.width=1240;canvas.height=1754
 const c=canvas.getContext('2d')
 const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const line=(str,y,size,color=navy,x=620,width=1060,align='center')=>{
 c.fillStyle=color;c.textAlign=align;c.font=`bold ${size}px "DPM Sinhala", "Abhaya Libre", "Nirmala UI", sans-serif`;c.fillText(String(str),x,y,width)
 }
 box(0,0,1240,1754,navy);box(26,26,1188,1702,gold);box(33,33,1174,1688,white)
 line('DINUKA PERERA  /  MATHEMATICS',118,34,green)
 line(t('Little Entrepreneur','පුංචි ව්‍යවසායකයා'),206,68)
 if(cert){
 line(t('Certificate of Completion','සම්පූර්ණ කිරීමේ සහතිකය'),375,57,green)
 line(t('Presented to','මෙම සහතිකය පිරිනමනු ලබන්නේ'),535,34)
 line(p.name,675,76,green)
 box(170,733,900,5,gold)
 line(t('For completing all 49 games in Grade 6 Mathematics','6 ශ්‍රේණියේ ගණිත ක්‍රීඩා 49ම සම්පූර්ණ කිරීම වෙනුවෙන්'),855,38)
 line(t('Numbers and Mathematical Operations','සංඛ්‍යා සහ ගණිත කර්ම'),930,48)
 box(238,1024,764,282,navy)
 line(v.stars,1133,70,gold);line(v.score+' / 100',1245,83,white)
 line(t('Final mark','අවසන් ලකුණ'),1385,38,green)
 line(p.history[48][0].date||'',1530,36)
 line('Dinuka Perera Mathematics',1630,40,green)
 }else if(!j){
 box(65,265,1110,305,green)
 line(t('PROGRESS REPORT','ප්‍රගති වාර්තාව'),345,30,gold,113,645,'left')
 line(p.name,423,52,white,113,660,'left')
 line(p.business||p.land||'',493,33,white,113,645,'left')
 const value=complete?v.score:Math.round(100*played.length/names.length)
 for(const [fraction,color] of [[1,'#387e71'],[value/100,gold]]){
 c.beginPath();c.strokeStyle=color;c.lineWidth=15;c.arc(975,410,112,-Math.PI/2,Math.PI*2*fraction-Math.PI/2);c.stroke()
 }
 line(value+'%',414,55,white,975,184)
 line(complete?t('Final mark','අවසන් ලකුණ'):t('Completed','ප්‍රගතිය'),463,25,gold,975,175)
 line(`${played.length} / ${names.length} `+t('games completed','ක්‍රීඩා අවසන්')+'    ·    '+t('Attempts','උත්සාහ')+' '+attempts+'    ·    '+t('Retries','නැවත උත්සාහ')+' '+v.retries,640,34)
 line(t('Chapter','පරිච්ඡේදය'),725,30,green,90,500,'left')
 line(t('Completed','අවසන් කළ ගණන'),725,26,green,797,240)
 line(t('Best average','හොඳම ලකුණුවල සාමාන්‍යය'),725,26,green,1043,239)
 chapters().forEach((title,i)=>{
 const group=p.history.slice(starts[i],starts[i+1]),finished=group.filter(h=>h.length),y=746+60*i
 box(65,y,1110,59,i%2?white:'#edf6ef')
 line((i+1)+'. '+title,y+40,29,navy,90,535,'left')
 box(650,y+25,122,10,'#d3e3de');box(650,y+25,122*finished.length/group.length,10,green)
 line(finished.length+' / '+group.length,y+40,26,navy,840,100)
 line(finished.length?average(finished,true)+'%':'—',y+40,29,green,1043,160)
 })
 box(65,1502,1110,135,'#fff2d1')
 line(complete?v.stars:t('Next game','මීළඟ ක්‍රීඩාව'),1557,36,green)
 line(complete?t('All 49 games completed','ක්‍රීඩා 49ම අවසන්'):names[p.history.findIndex(h=>!h.length)],1610,32)
 line(new Date().toLocaleDateString('en-GB')+'     ·     1 / 5',1682,26)
 }else{
 line(p.name,282,45)
 box(65,319,1110,126,navy)
 line(complete?v.stars+'     '+v.score+' / 100':played.length+' / 49 '+t('games completed','ක්‍රීඩා අවසන්'),402,58,gold)
 if(!complete)line(t('First attempt average','පළමු උත්සාහවල සාමාන්‍යය')+' '+average(played,false)+(played.length?'%':'')+'    ·    '+t('Best average','හොඳම ලකුණුවල සාමාන්‍යය')+' '+average(played,true)+(played.length?'%':''),508,29)
 else line(t('First average','පළමු සාමාන්‍යය')+' '+v.first.toFixed(1)+'%    ·    '+t('Best average','හොඳම ලකුණුවල සාමාන්‍යය')+' '+v.high.toFixed(1)+'%    ·    '+t('Championship','අවසන් තරගය')+' '+v.exam+'%',508,29)
 line(t('Completed','අවසන් කළ ගණන')+' '+played.length+'   ·   '+t('Total attempts','මුළු උත්සාහ ගණන')+' '+attempts+'   ·   '+t('Retries','නැවත උත්සාහ')+' '+v.retries,564,30,green)
 const row=(r,y,color)=>r.forEach((val,l)=>line(val,y,27,color,[94,735,860,985,1110][l],l?116:565,l?'center':'left'))
 box(65,606,1110,64,green)
 row([t('Game','ක්‍රීඩාව'),t('First','පළමු'),t('Best','හොඳම'),t('Tries','උත්සාහ'),t('Retries','නැවත')],649,white)
 p.history.slice((j-1)*13,j*13).forEach((h,l)=>{
 const n=(j-1)*13+l
 box(65,676+l*63,1110,62,l%2?white:'#e7f4ef')
 row([(n+1)+'. '+names[n].split(' ').slice(1).join(' '),h.length?h[0].mark+'%':'—',h.length?Math.max(...h.map(x=>x.mark))+'%':'—',h.length,Math.max(0,h.length-1)],718+l*63,navy)
 })
 scoreRule().split('. ').forEach((part,i)=>line(part,1540+i*43,26,green))
 line(`${j+1} / ${pageCount}`,1682,27)
 }
 images.push(atob(canvas.toDataURL('image/jpeg',.93).split(',')[1]))
 }
 saveGradePDF(images,cert?'Little-Entrepreneur-Certificate.pdf':'Little-Entrepreneur-Report.pdf')
}
const starts=[0,5,9,13,17,22,27,32,37,41,45,48,49]
function visit(j){document.getElementById('chapter'+j)?.scrollIntoView({block:'start'})}
function market(j){
 const p=player()
 if(!p||p.sale||!p.history[16].length||mode!=='adventure'||![0,1].includes(j))return
 p.sale=j?5600:6200;p.cash+=p.sale;draw()
}
function business(p){
 if(!p||mode!=='adventure'||!p.history[16].length)return ''
 return `<div class="market"><h3>🧺 ${t('Sell your harvest','අස්වැන්න විකුණමු')}</h3>`+
 (p.sale?`<p>${t('Sales after delivery costs','ප්‍රවාහන වියදම් අඩු කළ පසු ලැබුණු මුදල')} · ${fmt(p.sale)}</p><p>${t('Compare the offers','මිල ගණන් සසඳමු')} · 7 000 − 800 = 6 200 &gt; 5 600</p>`:
 `<p>${t('Choose one buyer for this harvest. The market pays Rs. 7,000 but delivery costs Rs. 800. A local shop pays Rs. 5,600 and collects the crop. Which brings in more money? Your choice changes your balance once.','අස්වැන්නට එක් ගැනුම්කරුවකු තෝරන්න. පොළේදී රු. 7 000ක් ලැබෙනවා. ප්‍රවාහනයට රු. 800ක් වැය වෙනවා. ගමේ වෙළෙන්දා රු. 5 600ක් ගෙවා අස්වැන්න රැගෙන යනවා. අතට වැඩි මුදලක් ලැබෙන්නේ කුමන ගනුදෙනුවෙන්ද? මේ තේරීම එක් වරක් පමණක් කළ හැකියි.')}</p>`+
 button(t('Sell at market','පොළේ විකුණන්න'),'market(0)','go')+button(t('Sell locally','ගමේ විකුණන්න'),'market(1)'))+'</div>'
}
function mapView(p){
 const h=p?.history||[]
 return `<div class="farmWorld"><svg viewBox="0 0 900 330" preserveAspectRatio="none" aria-hidden="true"><rect width="900" height="330" fill="#a2ce88"/><path fill="#73b391" d="M0 0H360L0 330M900 0H570L900 330"/><path stroke="#6bb7d5" stroke-width="42" fill="none" d="M240 -20Q500 110 410 190T550 360"/><path stroke="#ffe3a2" stroke-width="28" stroke-linecap="round" fill="none" d="M150 85H745Q855 165 745 245H150"/></svg>
 ${chapters().map((label,j)=>{
 const list=h.slice(starts[j],starts[j+1]),n=list.filter(x=>x.length).length
 return button(['🏫','🌱','🏠','🚜','🏭','🚚','🛒','🐝','🏗️','🫚','🔐','🏆'][j]+'<br>'+label+'<br><small>'+(mode==='practice'?t('Practice','පුහුණුව'):j&&!h[starts[j]-1]?.length?'🔒':n+' / '+list.length)+'</small>','visit('+j+')','zone z'+j)
 }).join('')}</div>`
}
function reports(p){
 if(!p)return ''
 return `<details class="leReports"><summary>📊 ${t('Chapter reports','පරිච්ඡේද අනුව ප්‍රගතිය')} · ${esc(p.name)}</summary>`+
 chapters().map((s,j)=>{
 const rows=p.history.slice(starts[j],starts[j+1]),played=rows.filter(h=>h.length)
 const best=h=>Math.max(...h.map(x=>x.mark))
 const avg=fn=>Math.round(played.reduce((sum,h)=>sum+fn(h),0)/played.length)
 return `<details><summary>${s} · ${played.length}/${rows.length}</summary><progress max="${rows.length}" value="${played.length}"></progress>`+
 (played.length?`<p>${t('First attempt average','පළමු උත්සාහවල සාමාන්‍යය')} ${avg(h=>h[0].mark)}% · ${t('Best score average','හොඳම ලකුණුවල සාමාන්‍යය')} ${avg(best)}%</p>
 <p>${t('Attempts','උත්සාහ ගණන')} ${played.flat().length} · ${t('Retries','නැවත උත්සාහ')} ${played.flat().length-played.length}</p>`+
 rows.map((h,i)=>h.length?`<p>${titles()[starts[j]+i]} · ${h.map(x=>x.mark+'%').join(' → ')} ${best(h)<80?t(' · Practise again',' · නැවත පුහුණු වෙමු'):''}</p>`:'').join(''):t('Not started yet','තවම ආරම්භ කර නැහැ'))+'</details>'
 }).join('')+'</details>'
}
const chapters=()=>[t('Training Academy','පුහුණු පාසල'),t('My First Garden','මගේ පළමු ගෙවත්ත'),t('Manage Your Money','මුදල් කළමනාකරණය'),t('Harvest Season','අස්වැන්න නෙළමු'),t('Packing Factory','ඇසුරුම් කර්මාන්තශාලාව'),t('Distribution Centre','බෙදාහැරීමේ මධ්‍යස්ථානය'),t('Fresh Market','එළවළු වෙළෙඳපොළ'),t('Farm Enterprises','ගොවිපොළේ ව්‍යාපාර'),t('Industrial Zone','කර්මාන්ත කලාපය'),t('Ginger Empire','ඉඟුරු රාජධානිය'),t('Business Challenges','ව්‍යාපාරික අභියෝග'),t('Final Championship','අවසන් ශූරතා තරගය')]
const chapter=k=>starts.findIndex(n=>n>k)-1
const count=k=>k===48?31:[5,20,8,8,12][k]||5
const more=()=>[
 '🛍️ '+t('Seed Shopping','බීජ මිල දී ගනිමු'),'🌱 '+t('Garden Designer','ගෙවත්ත සැලසුම් කරමු'),'➕ '+t('Addition Factory','එකතු කිරීමේ වැඩපොළ'),'🧾 '+t('Investment Calculator','වගා වියදම සොයමු'),
 '🏠 '+t('Family Budget','ගෙදර අයවැය'),'🧱 '+t('Regrouping Lab','නැවත කාණ්ඩ කරමු'),'💵 '+t('Change Counter','ඉතිරි මුදල් දෙමු'),'🏦 '+t('Savings Challenge','මුදල් ඉතිරි කරමු'),
 '🚜 '+t('Harvest Collector','අස්වැන්න එකතු කරමු'),'📦 '+t('Warehouse Manager','ගබඩාව භාර ගනිමු'),'🔍 '+t('Missing Harvest','සටහන් නොකළ අස්වැන්න'),'📊 '+t('Monthly Harvest Report','මාසික අස්වනු වාර්තාව')]
const crops=()=>[t('🍅 Tomatoes','🍅 තක්කාලි'),t('🥕 Carrots','🥕 කැරට්'),t('🌶️ Chillies','🌶️ මිරිස්')]
function grow(k,i){
 const big=()=>rand(11000,98999),low=()=>rand(1000,8500)
 const q={variant:i,input:'',choice:null,a:big(),b:low(),c:low(),cash:[0,0,0,0,0,0,0,0,0],op:1}
 if(k===5)Object.assign(q,{a:rand(200,600),b:rand(200,700),c:rand(100,400)})
 if(k===6)Object.assign(q,{a:rand(12,42),b:rand(10,30),c:rand(1,9)})
 if(k===7)Object.assign(q,{a:big()*10**i,b:big()})
 if(k===8)Object.assign(q,{a:rand(1100,2200),b:rand(700,1400),c:rand(500,1200)})
 if(k===9||k===12)q.a=rand(35000,99000)
 if(k===10){q.a=rand(2,9)*10000+(i%2?0:rand(1,7)*100);q.b=rand(1201,8999)}
 if(k===11){q.a=[100,500,1000,2000,5000][i];q.b=rand(11,q.a-1)}
 if(k===13){q.b=big();q.c=big()}
 if(k===14)q.c=rand(500,9000)
 if(k===16)q.b=big()
 const {a,b,c}=q
 const add=[5,7,8,13].includes(k)||k===16&&i%2===0
 q.op=add?0:1
 q.answer=add?a+b+(k===7?0:c):k===6?c:k===11||k===10?a-b:k===14?a+b-c:k===15?b:k===16?Math.abs(a-b):a-b-c
 return q
}
const notes=[1000,500,100,50,20,10,5,2,1]
function money(j,delta){current().lang=si?'si':'en';
 const q=current()
 q.cash[j]=Math.max(0,q.cash[j]+delta)
 q.input=String(q.cash.reduce((s,n,i)=>s+n*notes[i],0))
 draw()
}
function story(q,k){
 const [a,b,c]=[q.a,q.b,q.c].map(fmt),i=q.variant
 const rows=(names,values,unit)=>'<div class="ledger">'+names.map((name,j)=>`<div><span>${name}</span><b>${values[j]} ${unit}</b></div>`).join('')+'</div>'
 const rs=t('Rs.','රු.'),from=t('Opening stock','ආරම්භක තොගය')
 const cost=names=>rows(names,[a,b,c],rs)
 const column=sign=>`<div class="vertical"><div>${q.a}</div><div>${sign} ${q.b}</div></div>`
 switch(k){
 case 5:return cost([crops(),[t("🥒 Cucumber","🥒 පිපිඤ්ඤා"),t("🫘 Beans","🫘 බෝංචි"),t("🎃 Pumpkin","🎃 වට්ටක්කා")]][i%2])+t('Buy one packet of each kind of seed. How many rupees will you pay altogether?','එක් බීජ වර්ගයකින් පැකට් එක බැගින් මිල දී ගන්නවා. පැකට් තුනටම ගෙවිය යුතු මුදල රුපියල් කීයද?')
 case 6:return rows([crops()[0],crops()[1],[crops()[2],t("🍆 Brinjals","🍆 වම්බටු"),t("🫑 Peppers","🫑 මාළු මිරිස්")][q.crop||0]],[a,b,'?'],t('plants','පැළ'))+t(`Your garden plan needs ${q.a+q.b+q.c} plants in all. How many plants of the third crop should you add?`,`සැලැස්ම අනුව ගෙවත්තේ පැළ ${q.a+q.b+q.c}ක් තිබිය යුතුයි. තුන්වැනි බෝගයෙන් පැළ කීයක් සිටුවිය යුතුද?`)
 case 7:return t('Add the two numbers. Enter the sum one digit at a time, starting on the right.','සංඛ්‍යා දෙක එකතු කරන්න. දකුණු කෙළවරේ සිට එකතුවේ ඉලක්කම් එක බැගින් තෝරන්න.')+column('+')
 case 8:return cost([t('Seeds','බීජ'),t('Tools','උපකරණ'),t('Fertiliser','පොහොර')])+t('What is the total cost of starting this garden in rupees?','මේ වගාව ආරම්භ කිරීමට වැය වන මුළු මුදල රුපියල් කීයද?')
 case 9:return cost([t('Income','ආදායම'),t('Food','ආහාර'),t('Travel','ගමන් වියදම්')])+t('How many rupees remain from this month’s income after paying for food and travel?','ආහාර හා ගමන් වියදම් ගෙවූ පසු මේ මාසයේ ආදායමෙන් රුපියල් කීයක් ඉතිරි වේද?')
 case 10:return t('Regroup where needed. Enter the difference from right to left.','අවශ්‍ය තැන්වල නැවත කාණ්ඩ කරන්න. වෙනසෙහි ඉලක්කම් දකුණේ සිට වමට තෝරන්න.')+column('−')
 case 11:return t(`The bill is Rs. ${b}. A customer pays Rs. ${a}. Tap notes and coins to give the exact change.`,`බිල රුපියල් ${b}යි. පාරිභෝගිකයා රුපියල් ${a}ක් දුන්නා. ආපසු දිය යුතු මුදලට ගැළපෙන නෝට්ටු හා කාසි තෝරන්න.`)
 case 12:return cost([t('Money available','අතේ ඇති මුදල'),t('Savings goal','ඉතිරි කළ යුතු මුදල'),t('Already spent','දැනට වැය කළ මුදල')])+t('What is the most you can still spend in rupees and keep your savings goal?','සැලසුම් කළ මුදල ඉතිරි කරගන්න නම් තව වියදම් කළ හැකි උපරිම මුදල රුපියල් කීයද?')
 case 13:return rows([t('Farm A','ගොවිපොළ A'),t('Farm B','ගොවිපොළ B'),t('Farm C','ගොවිපොළ C')],[a,b,c],'kg')+t('How many kilograms of paddy did the three farms harvest in total?','ගොවිපොළ තුනෙන්ම ලැබුණු වී අස්වැන්න කිලෝග්‍රෑම් කීයද?')
 case 14:return rows([from,t('Received','ලැබුණු තොගය'),t('Sent out','නිකුත් කළ තොගය')],[a,b,c],'kg')+t('How many kilograms of onions remain in the warehouse?','ගබඩාවේ දැන් ඉතිරිව ඇති ලූනු ප්‍රමාණය කිලෝග්‍රෑම් කීයද?')
 case 15:return rows([t('Monday','සඳුදා'),t('Tuesday','අඟහරුවාදා'),t('Wednesday','බදාදා')],[a,'?',c],'kg')+t(`The three-day potato harvest was ${fmt(q.a+q.b+q.c)} kg. How many kilograms were harvested on Tuesday?`,`දින තුනේම අර්තාපල් අස්වැන්න කිලෝග්‍රෑම් ${fmt(q.a+q.b+q.c)}යි. අඟහරුවාදා ලැබුණු අස්වැන්න කිලෝග්‍රෑම් කීයද?`)
 case 16:return rows([t('April','අප්‍රේල්'),t('June','ජූනි'),t('August','අගෝස්තු')],[a,b,c],t('coconuts','ගෙඩි'))+(i%2?t('Find the difference between the coconut counts for April and June.','අප්‍රේල් හා ජූනි මාසවල කැඩූ පොල් ගෙඩි ගණන් අතර වෙනස කීයද?'):t('How many coconuts were picked in all three months?','මාස තුනේම කැඩූ මුළු පොල් ගෙඩි ගණන කීයද?'))
 }
}
function columns(q,k){
 let carry=0
 const rows=range(String(q.a).length).map(j=>{
   const unit=10**j,a=Math.floor(q.a/unit)%10,b=Math.floor(q.b/unit)%10
   const x=k===7?a+b+carry:a-b-carry
   const next=Number(k===7?x>=10:x<0)
   const line=k===7?[a,'+',b,'+',carry,'=',x]:[a,'+',next*10,'−',carry,'−',b,'=',x+10*next]
   carry=next
   return '<li style="animation-delay:'+j*.45+'s">'+(next?'<span class="leCarry" style="animation-delay:'+j*.45+'s">'+(k===7?'1 ←':'→ 10')+'</span> ':'')+fmt(unit)+' → '+line.join(' ')+(next?(k===7?t(' · Carry 1 →',' · 1ක් ඉදිරියට ගෙන යන්න →'):t(' · Regroup 1 as 10',' · 1ක් 10ක් ලෙස නැවත කාණ්ඩ කරන්න')):'')+'</li>'
 })
 return '<details><summary>'+t('Check each column from the right','දකුණේ සිට එක් එක් ස්ථානය පරීක්ෂා කරමු')+'</summary><ol>'+rows.join('')+'</ol></details>'
}
function working(q,k){
 const {a,b,c,answer}=q
 const parts=k===6||k===15?[a+b+c,'−',a,'−',k===6?b:c]:k===14?[a,'+',b,'−',c]:k===16&&q.variant%2?[Math.max(a,b),'−',Math.min(a,b)]:[7,10,11].includes(k)?[a,ops[q.op],b]:[a,ops[q.op],b,ops[q.op],c]
 return parts.map(fmt).join(' ')+' = '+fmt(answer)+([5,8,9,11,12].includes(k)?t(' rupees',' රුපියල්'):[13,14,15].includes(k)?' kg':'')
}
function crop(j){current().crop=j;draw()}
function plant(d){current().lang=si?'si':'en';current().input=String(Math.max(0,Math.min(99,+current().input+d)));draw()}
function pad(v){current().lang=si?'si':'en';
 const q=current()
 q.input=v<0?q.input.slice(1):(String(v)+q.input).slice(-9)
 draw()
}
function extras(q,k){
 if(q.rows)return ticketUI(q)
 if(k>=27)return retailUI(q,k)
 if(k>=17)return factoryControls(q,k)
 if(k===6)return `<p>${t('Choose your third crop, then add plants.','තුන්වැනි බෝගය තෝරා පැළ එකතු කරන්න.')}</p><div class="leSteps">${['🌶️','🍆','🫑'].map((x,i)=>button(x,'crop('+i+')',(q.crop||0)===i?'chosen':'')).join('')}</div><div class="leSteps seedlings">${button('−','plant(-1)')}<b>${['🌶️','🍆','🫑'][q.crop||0].repeat(Math.min(+q.input,12))||'🌿'}</b>${button('+','plant(1)')}</div>`
 if(k===7||k===10)return `<div class="vertical">${q.input||'□'}</div><div class="leSteps">${range(10).map(v=>button(v,'pad('+v+')')).join('')+button('⌫','pad(-1)')}</div>`
 if(k===11)return `<p>${t('Change','ඉතිරි මුදල')} · ${fmt(+q.input)}</p><div class="leSteps">${notes.map((v,j)=>button('+'+v+' × '+q.cash[j],'money('+j+',1)')).join('')}</div>`+button(t('Clear','මකන්න'),'clearCash()')
 return ''
}
function clearCash(){current().cash.fill(0);current().input='';draw()}
// Preserve final answers in rounds saved with the older partial-product fields.
for(const owner of [data,...data.people]){
 for(const r of [owner.round,...Object.values(owner.practices||{})]){
 if(r?.k===18||r?.k===19)for(const q of r.qs){q.parts=[];q.entries=[]}
 }
}
for(const p of data.people)while(p.history.length<starts[starts.length-1])p.history.push([])
const player=()=>data.people[data.active]
const practices=()=>((player()||data).practices??={})
const round=()=>mode==='adventure'?player()?.round:demo
const titles=()=>["🌾 "+t('Where is Mathematics?','ගොවිපොළේ ගණිතය සොයමු'),"🧠 "+t('Maths Warm-Up','මතකය අවදි කරමු'),"🔎 "+t('Operation Detective','ගණිත කර්මය සොයමු'),"🧩 "+t('Missing Number','සැඟවුණු සංඛ්‍යාව'),"⚡ "+t('Speed Calculator','වේගයෙන් ගණන් හදමු'),...more(),...factoryTitles(),...retailTitles(),...ventureNames(),...finaleNames()]
const labels=()=>[t('Addition','එකතු කිරීම'),t('Subtraction','අඩු කිරීම'),t('Multiplication','ගුණ කිරීම'),t('Division','බෙදීම')]
const spots=()=>[['🌱',t('Seedlings','පැළ')],['🥭',t('Harvest','අස්වැන්න')],['💧',t('Water tank','ජල ටැංකිය')],['📦',t('Packing shed','ඇසුරුම් මඩුව')],['🛒',t('Market','වෙළෙඳසල')]]
function save(){
 if(screen==="play"&&round()&&!round().done)round().updated=Date.now()
 try{school.write(key,JSON.stringify(data));error=false}catch{error=true}
}
function draw(){save();render()}
function button(label,code,style=''){return btn(label,'farm.'+code,style)}
function profile(e){
 e.preventDefault()
 const a=new FormData(e.target),name=a.get('name').trim(),land=a.get('land').trim()
 if(!name||!land||school.student&&player())return
 data.active=data.people.push({name,land,business:(a.get('business')||'').trim(),icon:+a.get('icon'),cash:10000,coins:0,xp:0,history:range(titles().length).map(()=>[]),round:null})-1
 Object.keys(draft).forEach(k=>delete draft[k]);switchTo(data.active)
}
function switchTo(n){data.active=n;mode='adventure';demo=null;screen='home';draw()}
function home(){screen='home';draw()}
function setMode(m){if(!['adventure','practice'].includes(m))return;mode=m;home()}
function create(){screen='profile';render()}
function task(k,i){
 if(k>=45)return finale(k,i)
 if(k>=37)return venture(k,i)
 if(k>=27)return retail(k,i)
 if(k>=17)return factory(k,i)
 if(k>=5)return grow(k,i)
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
 if(howToPlay.open('farm',k,()=>start(k)))return
 const r={k,i:0,qs:(k>=5?Array.from:shuffle)(range(count(k)).map(i=>task(k,i))),started:Date.now(),done:false}
 if(mode==='adventure')p.round=r
 else demo=practices()[k]=r
 screen='play';draw()
}
function resume(k){if(mode==='practice'&&k!==undefined)demo=practices()[k];screen='play';draw()}
const current=()=>round().qs[round().i]
function jump(i){round().i=i;draw()}
function choose(v){current().lang=si?'si':'en';current().choice=v;draw()}
function type(v){current().lang=si?'si':'en';if(round().k===46){v=v.replace(/\D/g,'').slice(0,1);const digit=document.querySelector('.leLock b.active');if(digit)digit.textContent=v||'–'}if(round().k===29){const tag=document.querySelectorAll('.stall p b')[round().i];if(tag)tag.textContent=v.replace(/\D/g,'').slice(0,9)||'…'}current().input=v.replace(/[^0-9]/g,'').slice(0,9);save();updateRail(round().i,round().qs.map(q=>ready(q,round().k)));const msg=document.querySelector('.le [role=alert]');if(msg&&ready(current(),round().k))msg.remove?.()}
function hint(){current().hint=true;draw()}
function ready(q,k){if(q.entries?.includes(""))return false;return k===0?q.choice!==null:q.input!==''&&(k!==2||q.choice!==null)}
function correct(q,k){return (!q.parts||q.parts.every((v,i)=>+q.entries[i]===v))&&ready(q,k)&&(k===0?q.choice===q.answer:+q.input===q.answer&&(k!==2||q.choice===q.op))}
function attemptQuestion(q,k){
 const lang=q.lang??(si?'si':'en'),ix=lang==='si'?1:0
 const params={}
 for(const key of ['a','b','c','op','variant','hole','farmOrder','i','item','bill','unit','tickets','offers','points','whole','rem','crop','groups'])
   if(q[key]!=null&&(!Array.isArray(q[key])||q[key].length))params[key]=q[key]
 if(q.prompt)params.text=q.prompt[ix]
 if(q.rows?.length)params.rows=q.rows.map(row=>[row[ix],...row.slice(2)])
 if(q.steps)params.operations=q.steps.map(step=>step[1])
 else if(q.work)params.operations=Array.from(q.work.matchAll(/[+−×÷]/g),m=>'+−×÷'.indexOf(m[0]))
 if(q.offers||q.tickets)params.choice=q.choice
 const concept=k===0?'farm-context':k===20?'multiply-powers':k===26?'divide-powers':k===25?'remainder':k>=27?'business':k===14?'mixed':['add','subtract','multiply','divide'][q.op]||'mixed'
 const given=k===0?q.choice:k===2?[q.choice,q.input]:q.parts?.length?[...q.entries,q.input]:q.input
 const expected=k===2?[q.op,q.answer]:q.parts?.length?[...q.parts,q.answer]:q.answer
 return [lang,concept,given,expected,correct(q,k),!!q.hint,params]
}
function finish(){
 const r=round(),k=r.k
 if(r.done)return
 const missing=r.qs.findIndex(q=>!ready(q,k))
 if(missing>=0){r.notice=true;return jump(missing)}
 r.done=true;r.seconds=Math.max(1,Math.round((Date.now()-r.started)/1000))
 const right=r.qs.filter(q=>correct(q,k)).length
 r.mark=k===48?r.qs.reduce((sum,q)=>sum+(correct(q,k)?q.points:0),0):100*right/r.qs.length
 if(mode==='adventure'){
  const p=player(),h=p.history[k],best=Math.max(0,...h.map(x=>x.mark))
  const bonus=x=>x===100?100:x>=80?50:0
  r.coins=(h.length?r.mark>best?25:0:100)+bonus(r.mark)-bonus(Math.min(best,r.mark))
  r.xp=(h.length?0:100)+Math.round(Math.max(0,r.mark-best)*r.qs.length/5)+(r.mark===100&&best<100?100:0)
  if(k===8&&!h.length){p.investment=r.qs[4].answer;p.cash-=p.investment}
  if(starts.includes(k+1)&&!h.length){r.coins+=500;r.xp+=300}
  p.coins+=r.coins;p.xp+=r.xp
  h.push({date:new Date().toLocaleDateString("en-GB"),mark:r.mark,seconds:r.seconds,skills:range(4).map(j=>r.qs.filter(q=>q.op===j&&correct(q,k)).length)})
 }
 const owner=player()
 school.record('farm',k,r.mark,mode==='practice',r.qs.filter(q=>q.hint).length,{coins:r.coins,xp:r.xp,seconds:r.seconds,investment:owner?.investment,sale:owner?.sale,icon:owner?.icon,land:owner?.land,business:owner?.business},r.qs.map(q=>attemptQuestion(q,k)))
 draw();successSound()
}
function field(q){
 const {a,b,op,variant}=q
 return [
 t(`A farmer picked ${a} mangoes in the morning and ${b} mangoes in the afternoon. How many mangoes did the farmer pick altogether?`,`ගොවියෙක් උදේ අඹ ගෙඩි ${a}ක් ද සවස තවත් අඹ ගෙඩි ${b}ක් ද කැඩුවා. ඔහු එදින අඹ ගෙඩි කීයක් කැඩුවාද?`),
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
 [t(`🛒 Carrots cost Rs. ${n*10} per kilogram. A customer buys ${b} kg and pays with a Rs. 1,000 note. How much change should the customer receive?`,`🛒 කැරට් කිලෝග්‍රෑම් එකක මිල රුපියල් ${n*10}යි. කැරට් කිලෝග්‍රෑම් ${b}ක් මිල දී ගත් අයෙක් රුපියල් 1 000ක නෝට්ටුවක් දුන්නා. ඔහුට ආපසු ලැබිය යුතු මුදල කීයද?`),
 [paid-price,paid-n*10,paid-price+10,paid-price-10].map(x=>t('Rs. ','රු. ')+x),
 t('First find the cost, then subtract it from the payment.','මුලින් කැරට්වල මුළු මිල සොයන්න. එය දුන් මුදලින් අඩු කරන්න.')+` ${n*10} × ${b} = ${price}. 1 000 − ${price} = ${paid-price}.`]
 ]
 return rows[q.variant]
}
function difficult(q,k){
 if(k>=27)return !!q.hintText
 if(k>=17)return [19,24,25].includes(k)
 if(k>=5)return [10,12,14,15].includes(k)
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
 if(q.rows)return ledger(q)
 if(k>=27)return retailPrompt(q)
 if(k>=17)return factoryPrompt(q,k)
 if(k>=5)return story(q,k)
 return k===0?placeTask(q)[0]:k===2?field(q):k===3?t('Which number goes in the box?','හිස් කොටුවට යෙදිය යුතු සංඛ්‍යාව කුමක් ද?')+'<br>'+equation(q,true):`${fmt(q.a)} ${ops[q.op]} ${fmt(q.b)} = □`
}
function help(q,k){
 if(k>=27)return t(...q.hintText)
 if(k===19)return t('Split the multiplier into tens and ones.','ගුණකය දහයේ ගුණාකාරයක් හා ඉතිරි එකස් ගණන ලෙස වෙන් කරන්න. උදාහරණයක් ලෙස 23 = 20 + 3.')
 if(k===24)return t('Start on the left. After subtracting, bring down the next digit.','වම් කෙළවරෙන් අරඹන්න. අඩු කළ පසු ඊළඟ ඉලක්කම පහළට ගන්න.')
 if(k===25)return t('Consider where the remaining vegetables will go.','ඉතිරි එළවළු අසුරන්නේ කොතැනදැයි සිතන්න.')
 if(k===10)return t('Exchange one unit in the next non-zero column for ten in the column to its right. Repeat across zeros.','වමට ගොස් බිංදුව නොවන පළමු ස්ථානයෙන් එකක් ගන්න. එය දකුණු පස ඊළඟ ස්ථානයේ දහයක් ලෙස ලියන්න. අවශ්‍ය නම් නැවත එසේ කරන්න.')
 if(k===12)return t('Set aside the savings first. Then subtract what was spent.','ඉතිරි කළ යුතු මුදල මුලින් වෙන් කරන්න. පසුව දැනට වැය කළ මුදල අඩු කරන්න.')
 if(k===14)return t('Add what arrived before subtracting what left.','මුලින් ලැබුණු තොගය එකතු කරන්න. පසුව නිකුත් කළ තොගය අඩු කරන්න.')
 if(k===15)return t('Subtract both known harvests from the total.','දන්නා දින දෙකේ අස්වැන්න මුළු අස්වැන්නෙන් අඩු කරන්න.')
 if(!k)return t('Find the cost of all the carrots first.','මුලින් කැරට් සියල්ලටම ගෙවිය යුතු මුදල සොයන්න.')
 if(k===3&&q.hole!==2)return t('Use the completed side to work backwards. Check by putting your number in the box.','ලැබී ඇති පිළිතුරෙන් ආපස්සට සිතන්න. හිස් කොටුවට ඔබේ අගය යොදා බලන්න.')
 return [t('Combine the two amounts. Start with the ones.','ප්‍රමාණ දෙක එකතු කරන්න. එකස් ස්ථානයෙන් පටන් ගන්න.'),t('Find the difference between the two amounts.','ප්‍රමාණ දෙක අතර වෙනස සොයන්න.'),t('How many equal groups are there?','සමාන කාණ්ඩ කීයක් තියෙනවාද?'),t('Use the multiplication table to check how many equal groups fit.','සමාන කාණ්ඩ ගණන සෙවීමට ගුණන වගුව භාවිත කරන්න.')][q.op]
}
function workout(q,k){
 if(q.rows)return q.steps.map(([x,j,y,z])=>[fmt(x),ops[j],fmt(y),'=',fmt(z)].join(' ')).join('<br>')
 if(k>=27)return q.work+(q.offers||q.bill&&q.i<2?'':' = '+fmt(q.answer))
 if(k>=17)return factoryWork(q,k)
 if(k>=5)return working(q,k)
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
 return `<div class="panel case playing">${playToolbar('farm',k)}<strong>${titles()[k]}</strong>
 ${questionRail(i,qs.map(z=>ready(z,k)),"farm.jump")}
 ${k===4?'<p>'+t('Your time includes breaks. Aim for accuracy first.','ගතවන කාලයට විවේක කාලයත් ඇතුළත්. මුලින්ම නිවැරදිව පිළිතුරු දෙන්න.')+'</p>':''}
 ${k===8&&i===4&&mode==='adventure'&&!player().investment?'<p>'+t('Your first garden costs the total on this final bill. It will be paid once from your farm balance, regardless of your answers.','ඔබේ පළමු වගාවට වැය වන්නේ මේ අවසන් බිලේ එකතුවයි. පිළිතුරු කුමක් වුවත් ඒ මුදල ගොවිපොළේ ශේෂයෙන් එක් වරක් පමණක් ගෙවනවා.')+'</p>':''}
 ${k===48?'<p class="leWeight">'+t('Question value','මෙම ප්‍රශ්නයට ලකුණු')+' · '+q.points+' / 100</p>':''}
 ${k===46?'<div class="leLock">🔐 '+qs.map((z,j)=>'<b class="'+(j===i?'active':'')+'">'+(esc(z.input)||'–')+'</b>').join('')+'</div>':''}
 <h3 class="playPrompt">${question(q,k)}</h3>
 ${k===2?'<p>'+t('First tap +, −, × or ÷. Then type the number you get.','මුලින් +, −, × හෝ ÷ ලකුණ ඔබන්න. ඉන්පසු ගණනය කර ලැබෙන සංඛ්‍යාව ලියන්න.')+'</p>':''}
 <div class="choices">${choices.map((s,j)=>button(s,'choose('+j+')',q.choice===j?'chosen':'')).join('')}</div>
 ${extras(q,k)}
 ${k&&!q.tickets&&![7,10,11,30,31].includes(k)?`<label>${t('Answer','පිළිතුර')} ${q.unit?unitName(q):""} <input inputmode="numeric" maxlength="${k===46?1:9}" value="${esc(q.input)}" oninput="farm.type(this.value);this.value=this.value.replace(/[^0-9]/g,'')"></label>`:''}
 ${difficult(q,k)?`<div>${button('💡 '+t('Hint','ඉඟියක්'),'hint()')}${q.hint?'<p>'+help(q,k)+'</p>':''}</div>`:''}
 ${r.notice&&!ready(q,k)?'<p role="alert">'+t('Complete this question before submitting.','යැවීමට පෙර මේ ප්‍රශ්නයට පිළිතුරු දෙන්න.')+'</p>':''}
 <div class="playActions">${i?button('← '+t('Back','ආපසු'),'jump('+(i-1)+')'):''}
 ${i<qs.length-1?button(t('Next →','ඊළඟ →'),'jump('+(i+1)+')','go'):button(t('Submit all answers','සියලු පිළිතුරු යවන්න'),'finish()','go')}
 </div></div>`
}
function review(r){
 const k=r.k
 return `<div class="panel case"><strong>${titles()[k]}</strong>${resultBand(r.mark,r.qs.filter(q=>correct(q,k)).length,r.qs.length)}
 ${k===48?award(player()):''}
 ${k===46?'<h3>🔓 '+t('Vault code','සේප්පුවේ රහස් අංකය')+' · '+r.qs.map(q=>q.answer).join(' ')+'</h3>':''}
 ${k===29?sign(r)+button(t('Download poster','පෝස්ටරය බාගන්න'),'poster()','go'):''}
 ${k===4?'<p>'+r.seconds+t(' seconds',' තත්පර')+'</p>':''}
 ${r.coins!==undefined?'<p>🪙 +'+r.coins+' · ⭐ +'+r.xp+' XP</p>':''}
 ${k===1?labels().map((s,j)=>'<p>'+s+' · '+r.qs.filter(q=>q.op===j&&correct(q,k)).length+'/5</p>').join(''):''}
 ${k<titles().length-1?button(t('Next game →','ඊළඟ ක්‍රීඩාව →'),'start('+(k+1)+')','go'):button(t('My farm','මගේ ගොවිපොළ'),'home()','go')}
 ${button(t('Try again','නැවත උත්සාහ කරන්න'),'start('+k+')')}
 ${r.qs.map((q,j)=>`<div class="clue ${correct(q,k)?'reviewRight':'reviewWrong'}"><b>${correct(q,k)?'✓':'✗'} ${j+1}. ${q.points?"("+ (correct(q,k)?q.points:0)+"/"+q.points+") ":""}${question(q,k)}</b><p>${t('Your answer','ඔබේ පිළිතුර')} · ${!k?(placeTask(q)[2]?.[q.choice]??spots()[q.choice][1]):(k===2?ops[q.choice]+' · ':'')+(q.offers?["A","B"][q.choice]:esc(q.input))}${q.parts?.length?' · '+q.entries.map(esc).join(' / '):''}</p><strong>${t('Answer','පිළිතුර')} · ${!k?(placeTask(q)[2]?.[q.answer]??spots()[q.answer][1]):q.offers?["A","B"][q.offers.indexOf(q.answer)]:q.unit==='million'?(si?'රුපියල් මිලියන '+fmt(q.answer):fmt(q.answer)+' million rupees'):q.unit==='Rs.'?unitName(q)+' '+fmt(q.answer):fmt(q.answer)+(q.unit?' '+unitName(q):'')}</strong><p>${workout(q,k)}</p>${k===7||k===10?columns(q,k):""}</div>`).join('')}</div>`
}
function form(){
 return `<form class="panel" onsubmit="farm.profile(event)"><h2>${t('Start your farm','ඔබේ ගොවිපොළ අරඹමු')}</h2>
 <p>${school.student?t('Completed games are saved to your account.','අවසන් කළ ක්‍රීඩා ගිණුමේ සුරැකේ.'):t('Saved in this browser only.','මෙම බ්‍රවුසරයේ පමණක් සුරැකේ.')}</p>
 <label>${t('Player name','ඔබේ නම')} <input required maxlength="60" name="name" ${school.student?'readonly':''} value="${esc(school.student?school.me.name:draft.name||'').replaceAll('"','&quot;')}" oninput="farm.draft.name=this.value"></label>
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
 return `<div class="leMap"><div><strong>${chapters()[chapter(Math.min(done,titles().length-1))]}</strong>
 <h2>${p?icons[p.icon]+' '+esc(p.land):t('Little Entrepreneur','පුංචි ව්‍යවසායකයා')}</h2>
 ${p?`<p>${esc(p.name)} · ${esc(p.business||p.land)} · ${done}/${titles().length}</p><b>${t('Business money · Rs. ','ව්‍යාපාරයේ මුදල් · රු. ')}${dpNumber(p.cash,'cash',fmt)}　🪙 ${dpNumber(p.coins,'coins')}　⭐ ${dpNumber(p.xp,'xp')} XP</b>`:''}
 </div><div class="leScene" aria-hidden="true"><svg viewBox="0 0 350 166" width="100%"><circle cx="281" cy="39" r="30" fill="#ffcb63"/><path fill="#75b693" d="M0 103Q100 0 198 72Q290 33 350 77V166H0Z"/><path fill="#b6d969" d="M0 114Q90 60 350 99V166H0Z"/><path fill="#f9e1a6" d="M108 90Q216 119 107 166H64Q205 116 108 90"/>
 <path fill="#fff2c6" d="M42 56H142V105H42Z"/><path fill="#b84328" d="M99 56H142V105H99Z"/><path fill="#f27545" d="M27 61L60 24H120L153 61Z"/><path fill="#ffeec5" d="M30 61L70 24L106 61Z"/><path fill="#184b50" d="M59 105V68H82V105M110 70H132V87H110Z"/>
 ${range(5).map(j=>`<g transform="translate(${192+29*j},${123+6*(j%2)})"><ellipse rx="13" ry="6" fill="#94502f"/><path fill="#167355" d="M0 0Q-20-10-11-17Q0-17 0 0Q0-19 12-18Q17-7 0 0"/>${j<done?'<circle cy="-20" r="9" fill="#ff922d"/><circle cy="-20" r="4" fill="#fff09a"/>':''}</g>`).join('')}</svg></div></div>
 ${introduction()}
 ${p||mode==="practice"?mapView(p):""}${award(p)}${p&&mode==="adventure"&&!p.history[48].length?reportActions():""}${reports(p)}${business(p)}
 ${p?`<p>${done===titles().length?t('All twelve chapters complete!','පරිච්ඡේද දොළහම අවසන්!'):done>=5?t('Garden unlocked!','ගෙවත්ත සූදානම්!'):t('Finish five games at any score to earn the garden starter kit.','ඕනෑම ලකුණක් ලබා ක්‍රීඩා පහම අවසන් කළ විට ගෙවත්තට අවශ්‍ය උපකරණ කට්ටලය ලැබෙනවා.')}</p>`:''}
 ${p?.investment?'<p>'+t('Opening balance − Investment + Sales after costs = Balance','ආරම්භක මුදල − වගා වියදම + විකිණීමෙන් ලැබුණු මුදල = ශේෂය')+' · 10 000 − '+fmt(p.investment)+' + '+fmt(p.sale||0)+' = '+fmt(p.cash)+'</p>':''}
 ${mode==='adventure'&&!p?form():`<p>${mode==='adventure'?t('Coins and experience are earned for progress. Mistakes never cost business money.','ඉදිරියට යද්දී කාසි සහ අත්දැකීම් ලකුණු ලැබෙනවා. වැරදුණාට ව්‍යාපාරයේ මුදල් අඩු වෙන්නේ නැහැ.'):''}</p>
 ${active?button(t('Continue · ','ඉදිරියට · ')+titles()[round().k],'resume()','go'):''}
 ${titles().map((s,j)=>{
 const heading=starts.includes(j)?'<h3 id="chapter'+chapter(j)+'" class="phaseTitle">'+chapters()[chapter(j)]+'</h3>':''
 const lock=mode==='adventure'&&j&&!h[j-1].length
 const practice=mode==='practice',run=practice?practices()[j]:p?.round
 const resume=run?.k===j&&!run.done,blocked=!!(!practice&&active&&!resume)
 const scores=practice?(run?.done?[run.mark]:[]):h[j].map(a=>a.mark)
 const split=s.indexOf(' '),icon=split>0?s.slice(0,split):'🌱',title=split>0?s.slice(split+1):s
 const action=resume?`farm.resume(${practice?j:''})`:`farm.start(${j})`
 const label=count(j)+' '+t('questions','ප්‍රශ්න')
 const attempts=scores.length>1?` · ${scores.map(a=>Number(a.toFixed(1))+'%').join(' → ')}`:''
 const card=gamePick({index:j,icon,title,description:label+attempts,scores,resume,locked:!!lock,blocked,action,farmArt:true,
 level:[0,1,1,1,2,0,0,1,1,1,1,0,1,1,2,2,1,0,0,1,0,1,0,1,1,2,0][j]??(j>=37?2:1)})
 return heading+(heading?'<div class="selectGrid farmPicks">':'')+card+(starts.includes(j+1)?'</div>':'')
 }).join('')}`}
 ${p&&!school.student?button(t('New player','අලුත් ක්‍රීඩකයෙක්'),'create()'):''}`
}
function view(){
 const p=player()
 return `<div class="le"><h2>🌱 ${t('Little Entrepreneur','පුංචි ව්‍යවසායකයා')}</h2>
 ${error?'<p>'+t('Saving unavailable','සුරැකීමට නොහැකියි')+'</p>':''}
 ${screen==='home'?`<div class="leSteps">${['adventure','practice'].map((m,i)=>button([t('Adventure','ව්‍යාපාරික ගමන'),t('Practice','පුහුණුව')][i],"setMode('"+m+"')",mode===m?'chosen':'')).join('')}</div>
 ${p?`<label>${t('Player','ක්‍රීඩකයා')} <select onchange="farm.switchTo(+this.value)">${data.people.map((x,j)=>`<option value="${j}" ${j===data.active?'selected':''}>${esc(x.name)} · ${esc(x.land)}</option>`).join('')}</select></label>`:''}${hub(p)}`:
 button('← '+t('Farm dashboard','ගොවිපොළට'),'home()')+(screen==='profile'?form():play(round()))}</div>`
}
function pendingRounds(){
 const runs=Object.values(player()?.practices??(!player()?data.practices:null)??{})
 return [player()?.round,...runs].filter(r=>r&&!r.done&&r.qs).map(r=>({
  name:titles()[r.k],at:r.updated||r.started||0,question:r.i+1,page:24,practice:r!==player()?.round,
  open(){mode=this.practice?'practice':'adventure';if(this.practice)demo=r;screen='play';save()}
 }))
}
return {names:titles,histories:()=>player()?.history.map(h=>h.map(x=>x.mark))||[],pendingRounds,download,htmlReport,voucher,design,poster,pickShop,tender,note,visit,crop,market,share,partial,plant,pad,money,clearCash,progress:()=>({size:titles().length,done:player()?.history.filter(h=>h.length).length||0}),view,start,jump,choose,type,hint,finish,profile,switchTo,setMode,home,create,resume,draft}
})()