// Railway adventure. All game numbers in this file are one-based.
const railway=(()=>{
const route=[
[1,'🏡','Railway Workshop','දුම්රිය වැඩපොළ'],[5,'🐄','Milk Valley','කිරි ගම්මානය'],[8,'🛤️','Missing Stations','අතුරුදන් වූ දුම්රිය ස්ථාන'],[12,'❄️','Frozen Mountain','හිම කඳුකරය'],[16,'🐬','Ocean Tunnel','මුහුද යට උමඟ'],[20,'🏙️','Integer City','නිඛිල නගරය'],[24,'🐊','Comparison Jungle','සංසන්දන වනාන්තරය'],[28,'🌏','Weather Express','කාලගුණ චාරිකාව'],[31,'🌉','Mystery Bridge','අබිරහස් පාලම'],[35,'🏆','Grand Central','ප්‍රධාන දුම්රිය ස්ථානය']]
const titles=`Tool detective|මිනුම් උපකරණ සොයමු
Railway builder|රේල් පීලි සවි කරමු
Station numbers|දුම්රිය ස්ථාන අංක කරමු
Track inspector|මාර්ගය පරීක්ෂා කරමු
Milk collector|කිරි එකතු කරමු
Loading platform|කිරි බඳුන් පටවමු
Weekly report|සතියේ වාර්තාව
Track repairs|මාර්ගය අලුත්වැඩියා කරමු
Scale master|පරතරයේ අගය සොයමු
Train driver|දුම්රිය පදවමු
Signal engineer|වැරදි පුවරුව සොයමු
Temperature reader|උෂ්ණත්වය කියවමු
Weather match|කාලගුණය ගළපමු
Below zero|බින්දුවට පහළින්
Set the thermometer|උෂ්ණත්වය සලකුණු කරමු
Sea level|මුහුදු මට්ටම
Iceberg expedition|අයිස් කන්ද ගවේෂණය කරමු
Reservoir gauge|ජල මට්ටම කියවමු
Submarine mission|සබ්මැරීනය පදවමු
Smart lift|විදුලි සෝපානය
Integer sorting|නිඛිල වර්ග කරමු
Couple the carriages|මැදිරි අමුණමු
Find your seat|අසුන සොයමු
Hungry crocodile|බඩගිනි කිඹුලා
Compare integers|නිඛිල සසඳමු
Read the signs|සංකේත වචනයෙන් කියමු
Signal check|හරි ද වැරදි ද
World temperatures|ලෝකයේ උෂ්ණත්ව
Weather reporter|කාලගුණ වාර්තාකරු
Two scales|පරිමාණ දෙකක්
Bridge builder|පාලම හදමු
Secret positions|සැඟවුණු අගයන්
Passenger files|මගී තොරතුරු
Secret code|රහස් අංකය
Control room|පාලක මැදිරිය
Railway Master|අවසන් අභියෝගය`.split('\n').map(x=>x.split('|'))
const names=()=>titles.map(x=>t(...x)),seq=(n,a=0,d=1)=>Array.from({length:n},(_,i)=>a+i*d)
const station=k=>route.reduce((r,x,i)=>k>=x[0]?i:r,0),games=i=>seq((route[i+1]?.[0]||37)-route[i][0],route[i][0])
const key='dp.rail.1.'+school.me.id,colors=['#c93645','#146a92','#137653','#7e42aa']
let state={events:[],train:'',color:0,sound:false},online=false,saving=false,failed=false,section=0,screen='map',current=null,pick=[],hint=false,review=null,attempt=null,drag=null
try{const d=JSON.parse(localStorage.getItem(key));if(Array.isArray(d?.events))Object.assign(state,d)}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(state));failed=false}catch{failed=true}}
const histories=()=>seq(36,1).map(k=>state.events.filter(e=>e.k===k&&!e.practice).map(e=>e.score))
const best=k=>Math.max(-1,...histories()[k-1])
const ticket=s=>s<0?'○':s===100?'👑':s>=90?'💎':s>=75?'🥇':s>=60?'🥈':s>=40?'🥉':'🎫'
const count=()=>histories().filter(h=>h.length).length
const badge=()=>histories().every(h=>h.includes(100))?'👑':histories().every(h=>h.some(x=>x>=90))?'💎':['🚂','🚃','🎨','🛤️','🚉','🌉','🚄','🏔️','🏆'][[3,5,10,15,20,25,30,36].filter(x=>count()>=x).length]
function question(game,i,seed){
 const modern=seed>=10000000
 const final=[2,8,9,3,10,23,14,21,22,22,24,25,26,31,32,34,7,17,29,33]
 let k=game===36?final[i]:game===35?[6,18,29,33,27][i]:game,j=game===36?i%5:i
 let r=(seed+game*479+i*157)|0
 const rand=n=>{r=(Math.imul(r,1664525)+1013904223)>>>0;return Math.floor(r/4294967296*n)}
 const mix=arr=>{let a=[...arr];for(let h=a.length-1;h>0;h--){let b=rand(h+1);[a[h],a[b]]=[a[b],a[h]]}return a}
 const q={modern,k,unit:'',info:'',hint:'',why:'',scene:station(k)}
 function ask(prompt,answer,choices,why='',tip=''){
 q.prompt=prompt;q.answers=[answer].flat().map(String);q.why=why;q.hint=tip
 if(choices)q.options=mix([...new Set(choices.map(String))])
 return q
 }
 function line(values,opts={}){Object.assign(q,{values},opts)}
 const more=t('Values increase to the right or upwards.','දකුණට හෝ ඉහළට යන විට අගය වැඩි වෙනවා.'),space=t('Equal gaps stand for equal changes in value.','සමාන පරතරවලදී අගය එකම ප්‍රමාණයකින් වෙනස් වෙනවා.')
 const order=up=>t(up?'Choose from smallest to largest (ascending order).':'Choose from largest to smallest (descending order).',up?'කුඩාම අගයේ සිට විශාලම අගය දක්වා තෝරන්න (ආරෝහණ පිළිවෙළ).':'විශාලම අගයේ සිට කුඩාම අගය දක්වා තෝරන්න (අවරෝහණ පිළිවෙළ).')
 const unit=[1,2,5,10,50][j],a=rand(6)*unit,pos=1+rand(5),vals=seq(7,a,unit),target=vals[pos],y=rand(5)+1,x=j%2?-y:y
 const above=t('Above zero','බින්දුවට ඉහළින්'),below=t('Below zero','බින්දුවට පහළින්'),zero=t('At zero','බින්දුවේ')
 if(k===1){
 q.info=['📏','📐','🧵 📏','🛤️','📏'][j];line(vals)
 if(j===3&&seed>=20000000){
 const first=10*(1+rand(5));line(seq(7,first,10))
 return ask(t('Which number is written under the first tick on the left?','වම් පැත්තේ පළමු ලකුණට යටින් ලියා ඇති සංඛ්‍යාව කුමක් ද?'),first,[first,first+10,first+60,0],t('The first tick shown is '+first+'. The earlier ticks are outside the picture.','රූපයේ වම් පැත්තේ පළමු ලකුණ '+first+' යි. ඊට පෙර ඇති ලකුණු රූපයේ පෙන්වා නැහැ.'))
 }
 const qs=[
 [t('What is equal along the ruler?','කෝදුව දිගේ සමාන වන්නේ කුමක් ද?'),t('Gaps between successive unit marks','යාබද ඒකක ලකුණු අතර පරතරය'),t('All the numbers','සියලුම සංඛ්‍යා')],
 [t('What happens to the numbers towards the right?','දකුණට යන විට සංඛ්‍යාවල අගයට කුමක් සිදු වේ ද?'),t('They increase','වැඩි වේ'),t('They decrease','අඩු වේ')],
 [t('Which tool can measure a curved edge?','වක්‍ර දාරයක් මැනීමට සුදුසු උපකරණය කුමක් ද?'),t('Flexible measuring tape','නැමිය හැකි මිනුම් පටිය'),t('Straight wooden ruler','ලී කෝදුව')],
 [t('Must the first visible mark be zero?','පෙනෙන මුල් ලකුණ බින්දුව විය යුතුම ද?'),t('No','නැහැ'),t('Yes','ඔව්')],
 [t('What does the arrow mean?','ඊ හිසෙන් දැක්වෙන්නේ කුමක් ද?'),t('The line continues','රේඛාව තවදුරටත් දිවෙයි'),t('The line ends','රේඛාව අවසන් වේ')]]
 const [p,b,c]=qs[j];return ask(p,b,[b,c],[space,more,b,t('A visible section may start at 60, for example.','උදාහරණයක් ලෙස පෙනෙන කොටස 60න් ඇරඹිය හැකියි.'),b][j])}
 if(k===2&&modern){
 const start=rand(3)*unit,board=seq(7,start,unit)
 line(board,{hide:[1,2,3,4,5],missing:pos})
 return ask(t('Which number belongs at the diamond? Each gap is worth '+unit+'.','දියමන්ති ලකුණ ඇති තැනට යෙදිය යුතු සංඛ්‍යාව කුමක් ද? එක් පරතරයක අගය '+unit+' යි.'),board[pos],[board[pos],board[pos-1],board[pos+1]],start+' + '+pos+' × '+unit+' = '+board[pos])
 }
 if(k===2){line(vals,{missing:pos,click:true,build:true});return ask(t('Tap the empty place where the missing sleeper belongs.','අඩු සිල්පර කොටය සවි කළ යුතු තැන තෝරන්න.'),target,null,space)}
 if(k===3||k===8){line(vals,{hide:[pos,pos+1]});return ask(t('Choose a number for A first, then one for B.','මුලින් A සඳහාත් ඉන්පසු B සඳහාත් ගැළපෙන සංඛ්‍යා තෝරන්න.'),[target,target+unit],[target,target+unit,target-unit,target+unit*2],t('Step size ','පරතරයේ අගය ')+unit,unit>=10?space:'')}
 if(k===4||k===11){const wrong=vals[6]+unit+1;line(vals,{wrong:pos,label:wrong,click:true});return ask(t('One board breaks the pattern. Tap that board.','සමාන පරතරවලට නොගැළපෙන අංකය තෝරන්න.'),wrong,null,t('That board should show ','එහි දැක්විය යුතු අංකය ')+target+'. '+space)}
 if(k>=5&&k<=7){
 const days=t(['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],['සඳුදා','අඟහරුවාදා','බදාදා','බ්‍රහස්පතින්දා','සිකුරාදා','සෙනසුරාදා','ඉරිදා'])
 const milk=mix([2,3,4,5,6,7,4]).map(n=>n*50)
 if(k===5){line(seq(9,0,50),{marker:milk[j],hide:[milk[j]/50]});return ask(t('How many litres does the milk can mark?','කිරි බඳුනෙන් දැක්වෙන ලීටර් ගණන කීය ද?'),milk[j],null,'1 '+t('gap','පරතරය')+' = 50 L')}
 if(k===6){line(seq(9,0,50),{click:true});return ask(t('Load the milk at the correct mark.','නිවැරදි ලකුණ ළඟ කිරි බඳුන තබන්න.')+' '+milk[j]+' L',milk[j],null,space)}
 q.info=days.map((d,h)=>d+' '+milk[h]+' L').join(' · ')
 if(j<2)return ask(t('Which day received the '+(j?'least':'most')+' milk?',(j?'අඩුම':'වැඩිම')+' කිරි ප්‍රමාණය ලැබුණු දිනය කුමක් ද?'),days[milk.indexOf(j?100:350)],days,(j?100:350)+' L')
 if(j===2){q.unordered=true;return ask(t('Choose both days with equal quantities.','සමාන කිරි ප්‍රමාණ ලැබුණු දින දෙක තෝරන්න.'),days.filter((_,h)=>milk[h]===200),days,'200 L')}
 if(j===3)return ask(t('How many litres separate the highest and lowest amounts?','වැඩිම හා අඩුම කිරි ප්‍රමාණ අතර වෙනස ලීටර් කීය ද?'),250,null,'350 − 100 = 250 L')
 return ask(order(true)+' '+t('Use each different quantity only once.','එකම කිරි ප්‍රමාණය එක් වරක් පමණක් තෝරන්න.'),[100,150,200,250,300,350],milk,more)}
 if(k===9){line(vals,{hide:[1,2,4,5]});return ask(t('How much does the number increase from one tick to the next on the right?','එක් පරතරයක අගය කීය ද?'),unit,null,'('+vals[3]+' − '+a+') ÷ 3 = '+unit,t('Count gaps, not marks.','ලකුණු වෙනුවට පරතර ගණන් කරන්න.'))}
 if(k===10){line(vals,{click:true,hide:modern?[1,2,3,4,5]:[pos,6-pos]});return ask(t('Stop the train at station ','දුම්රිය නැවැත්විය යුතු ස්ථානයේ අංකය ')+target,target,null,space)}
 if(k===12||k===13||k===14||k===15){
 const temp=[20,10,0,-5,-15][j],v=seq(9,-20,5)
 line(v,{vertical:true,thermo:true,marker:k===15?null:temp,click:k===15,hide:k===12?[v.indexOf(temp)]:[]})
 if(k===12)return ask(t('Read the temperature in °C.','උෂ්ණත්වය °C වලින් ලියන්න.'),temp,null,t('One gap is 5 °C.','එක් පරතරයක අගය 5 °C යි.'))
 if(k===13&&modern){
 const readings=t(['20 degrees above zero','10 degrees above zero','At zero','5 degrees below zero','15 degrees below zero'],['බින්දුවට වඩා අංශක 20ක් වැඩියි','බින්දුවට වඩා අංශක 10ක් වැඩියි','හරියටම බින්දුවයි','බින්දුවට වඩා අංශක 5ක් අඩුයි','බින්දුවට වඩා අංශක 15ක් අඩුයි'])
 return ask(t('Which weather report describes this Celsius reading?','මෙම සෙල්සියස් උෂ්ණත්වයට ගැළපෙන කාලගුණ වාර්තාව තෝරන්න.'),readings[j],[readings[j],readings[(j+1)%5],readings[(j+3)%5]],temp+' °C · '+readings[j])
 }
 if(k===13){const weather=t(['☀️ Warm afternoon','🌧 Cool rainy morning','🧊 Water starts freezing','❄️ Snowy road','🏔 Icy peak'],['☀️ උණුසුම් දහවල','🌧 සිසිල් වැසි උදෑසන','🧊 ජලය මිදීම ඇරඹේ','❄️ හිම පාර','🏔 අයිස් කඳු මුදුන']);q.info=weather[j];return ask(t('Which weather report matches the thermometer?','උෂ්ණත්වමානයට ගැළපෙන වාර්තාව තෝරන්න.'),temp+' °C',[temp,temp+5,temp-5].map(n=>n+' °C'),more)}
 if(k===14)return ask(t('Where is this reading relative to zero?','මෙම අගය බින්දුවට සාපේක්ෂව පිහිටන්නේ කොතැන ද?'),temp>0?above:temp<0?below:zero,[above,zero,below],more)
 return ask(t('Set the thermometer to ','උෂ්ණත්වමානයේ සලකුණු කරන්න. ')+temp+' °C',temp,null,more)}
 if(k>=16&&k<=20){
 const d=k===17?50:k===19?10:1,v=seq(9,-4*d,d),n=(k===19?-(1+rand(4)):[0,2,-3,3,-4][j])*d
 const note=t('Zero marks the reference level. Below it, values are negative.','බින්දුවෙන් යොමු මට්ටම දැක්වෙනවා. ඊට පහළින් ඇත්තේ ඍණ අගයන්.')
 q.info=k===20?'🛗 0 = '+t('ground floor','බිම් මහල'):k===18?'💧 0 = '+t('normal water level','සාමාන්‍ය ජල මට්ටම'):'🌊 0 = '+t('sea level','මුහුදු මට්ටම')
 line(v,{vertical:true,click:k>=19,marker:k>=19?null:n,water:k!==20})
 if(k===19)return ask(t('Dive to '+(-n)+' m below sea level.','මුහුදු මට්ටමට මීටර් '+(-n)+'ක් පහළට යන්න.'),n,null,n+' m. '+note)
 if(k===20)return ask(t('Go to floor ','සෝපානය ගෙන යා යුතු මහල ')+n,n,null,more)
 if(k===17){const h=50*(1+rand(3)),b=-50*(1+rand(4));q.ice=[h,b];q.marker=null;return ask(t('Choose the iceberg’s top reading first, then its bottom reading. Use metres relative to sea level.','අයිස් කන්දේ මුදුන හා පතුල දැක්වෙන අගයන් පිළිවෙළින් මීටර්වලින් තෝරන්න.'),[h,b],[h,b,-h,-b,0],note,t('Start at sea level.','මුහුදු මට්ටමෙන් පටන් ගන්න.'))}
 return ask(k===18?t('How many metres above (+) or below (−) normal is the water? Enter 0 for normal.','සාමාන්‍ය මට්ටමට සාපේක්ෂව ජල මට්ටම මීටර්වලින් ලියන්න. ඉහළ නම් ධන අගයක් ද පහළ නම් ඍණ අගයක් ද සමාන නම් 0 ද ලියන්න.'):t('What signed value in metres represents this point?','මේ ස්ථානය නිරූපණය කරන නිඛිලය මීටර්වලින් ලියන්න.'),n,null,n+' m. '+note)}
 if(k===21){const m=[-y,y,0,-y-5,y+5][j],l=t(['Negative integer','Zero','Positive integer'],['ඍණ නිඛිලයක්','බින්දුව','ධන නිඛිලයක්']);return ask(t('Classify ','වර්ග කරන්න. ')+m,l[Math.sign(m)+1],l,t('Zero is neither positive nor negative.','බින්දුව ධන හෝ ඍණ හෝ නොවන නිඛිලයකි.'))}
 if(k===22){const l=[-7,-y,0,y,8];q.train=true;return ask(order(j%2===0),j%2?l.reverse():l,l,more)}
 if(k===23){line(seq(11,-5),{click:true,vertical:j%2===1,hide:modern?[1,2,3,4,6,7,8,9]:[5-y,5+y]});return ask(t('Mark the integer ','සලකුණු කරන්න. ')+x,x,null,more)}
 if(k>=24&&k<=27){
 const b=[y+2,-y,-y,0,-y-2][j],c=[y+4,-y-3,-y,-y,2][j],l=['<','=','>'],s=l[Math.sign(b-c)+1]
 const reason=b+' '+s+' '+c+'. '+(b===c?t('Both are at the same point.','දෙකම එකම ලක්ෂ්‍යයේ පිහිටයි.'):more)
 if(k===26&&modern){
 const words=t(['is less than','is equal to','is greater than'],['ට වඩා කුඩාය','ට සමානය','ට වඩා විශාලය']).map(v=>t(b+' '+v+' '+c,b+' යනු '+c+v))
 return ask(t('Choose the sentence that reads this statement. ','මෙය වචනවලින් නිවැරදිව දක්වන වාක්‍යය තෝරන්න. ')+b+' '+s+' '+c,words[l.indexOf(s)],words,reason)
 }
 if(k===26){const words=t(['is less than','is equal to','is greater than'],['ට වඩා කුඩාය','ට සමානය','ට වඩා විශාලය']).map(v=>t(b+' '+v+' '+c,b+' යනු '+c+v));return ask(b+' '+s+' '+c,words[l.indexOf(s)],words,reason)}
 if(k===27){const yes=t('True','හරි'),no=t('False','වැරදියි'),op=j%2?l[(l.indexOf(s)+1)%3]:s;return ask(b+' '+op+' '+c,op===s?yes:no,[yes,no],reason)}
 if(k===24)line(seq(Math.max(b,c)-Math.min(b,c)+3,Math.min(b,c)-1),{markPair:[b,c]})
 return ask(t('Choose the correct symbol. ','ගැළපෙන සංකේතය තෝරන්න. ')+(k===24?'🐊 ':'')+b+'   □   '+c,s,l,reason,b<0&&c<0?more:'')}
 if(k===28||k===29){
 const cities=t(['Moscow','London','Tokyo','Jaffna'],['මොස්කව්','ලන්ඩන්','ටෝකියෝ','යාපනය']),v=[-15,-5,5,30]
 q.info=t('Sample readings · ','උදාහරණයක් සඳහා ගත් අගයන් · ')+cities.map((n,h)=>n+' '+v[h]+' °C').join(' · ')
 if(k===28&&modern&&j===4){line(seq(10,-15,5),{click:true});return ask(t('Mark the lowest temperature.','අඩුම උෂ්ණත්වය සලකුණු කරන්න.'),-15,null,more)}
 if(k===28){line(seq(10,-15,5),{click:true,hide:j===4?[0,1,2]:[]});return ask(t('Mark the temperature of ','උෂ්ණත්වය සලකුණු කරන්න. ')+cities[j%4],v[j%4],null,more)}
 if(j<2)return ask(t(j?'Warmest city?':'Coldest city?',j?'වැඩිම උෂ්ණත්වය ඇති නගරය කුමක් ද?':'අඩුම උෂ්ණත්වය ඇති නගරය කුමක් ද?'),cities[j?3:0],cities,more)
 if(j===2)return ask(order(false),[...v].reverse(),v,more)
 const h=j===3?1:0,z=j===3?2:3
 line(seq(10,-15,5),{markPair:[v[h],v[z]]})
 return ask(t('Temperature difference in °C','උෂ්ණත්ව වෙනස °C වලින් ලියන්න.')+' · '+cities[h]+' / '+cities[z],v[z]-v[h],null,(v[z]-v[h])/5+' × 5 = '+(v[z]-v[h]),t('Count the gaps across zero.','බින්දුව හරහා පරතර ගණන් කරන්න.'))}
 if(k===30){
 q.dual=true
 return ask(t(['Read the red level in °C.','Read the same level in °F.','Highest marked °C reading?','At 0 °C what does the °F scale show?','Can this scale show 100 °C?'],['රතු තීරුවේ අගය °C වලින් ලියන්න.','එම අගය °F වලින් කියවන්න.','සලකුණු කළ වැඩිම °C අගය කීය ද?','0 °C හි °F අගය කීය ද?','මෙහි 100 °C මැනිය හැකි ද?'])[j],[20,68,50,32,t('No','නැහැ')][j],j===4?[t('Yes','ඔව්'),t('No','නැහැ')]:null,t('Read across the same horizontal level. The Celsius scale ends at 50 °C.','එකම තිරස් මට්ටම දෙපස බලන්න. සෙල්සියස් පරිමාණය 50 °C දී අවසන් වෙනවා.'))}
 if(k===31){const l=-y,h=l+j+2;line(seq(h-l+1,l),{click:true,bridge:true});return ask(t('Choose every integer strictly between the ends, smallest first.','දෙකෙළවර අතර පිහිටි සියලු නිඛිල කුඩාම අගයේ සිට තෝරන්න.'),seq(h-l-1,l+1),null,order(true),t('Leave out both ends.','දෙකෙළවර අගයන් දෙක අත්හරින්න.'))}
 if(k===32){
 line(seq(9),{letters:true})
 if(j===0){q.open=true;return ask(t('Choose any point B–H for zero. Each gap is one unit. Then label A and I in order.','එක් පරතරයක අගය 1 යි. බින්දුව සඳහා B සිට H දක්වා ඕනෑම ලක්ෂ්‍යයක් තෝරන්න. ඉන්පසු A හා I අගයන් පිළිවෙළින් දෙන්න.'),['B','-1','7'],null,more,space)}
 return ask(t('If '+String.fromCharCode(65+pos)+' is zero, what is A? ',String.fromCharCode(65+pos)+' හි අගය බින්දුව නම් A හි අගය කීය ද? ')+t('One unit per gap.','පරතරයක අගය 1 යි.'),-pos,null,more,space)}
 if(k===33){
 const v=[2,3,-1,-3,6,8,-3,1];q.info=t('Differences from a reference mark','යොමු ලකුණකට සාපේක්ෂ වෙනස්කම්')+' · '+v.map((n,h)=>String.fromCharCode(65+h)+' '+(n>0?'+':'')+n).join(' · ')
 line(seq(12,-3),{markPair:v})
 return ask(t(['Largest value?','Smallest value?','How many are below zero?','How many values are strictly between 5 and 10?','Which value occurs twice?'],['විශාලතම අගය කීය ද?','කුඩාම අගය කීය ද?','බින්දුවට අඩු අගයන් කීයක් තිබේ ද?','5 හා 10 අතර අගයන් කීයක් තිබේ ද?','දෙවරක් සඳහන් අගය කුමක් ද?'])[j],[8,-3,3,2,-3][j],null,more)}
 line(seq(13,-6))
 return ask(t('The only integer between the two ends is '+x+'. Select the smaller end first.', 'දෙකෙළවර අතර ඇති එකම නිඛිලය '+x+' යි. කුඩා කෙළවර මුලින් තෝරන්න.'),[x-1,x+1],[x-1,x,x+1,x+2],more,t('Find its two neighbours.','යාබද නිඛිල දෙක සොයන්න.'))
}
const B=(label,action,cls='')=>'<button type="button" class="'+cls+'" onclick="railway.act(\''+action+'\')">'+label+'</button>'
function locomotive(){
 const n=count(),luxury=badge(),gold=luxury==='👑',engine=gold?'#efb728':luxury==='💎'?'#44bfd9':colors[state.color]
 const wheels=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#183342" stroke="#081d2a" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="'+r*.56+'" fill="#e7af4e"/><circle cx="'+x+'" cy="'+y+'" r="3" fill="#71482c"/>'
 const cars=seq([3,10,20,30].filter(a=>n>=a).length).map(i=>'<g transform="translate('+(126+i*88)+' 18)"><rect x="-10" y="35" width="18" height="6" fill="#243847"/><rect width="80" height="38" rx="7" fill="'+engine+'"/><rect x="-2" y="-4" width="84" height="8" rx="4" fill="#183343"/>'+seq(4).map(j=>'<rect x="'+(6+j*18)+'" y="7" width="14" height="16" rx="3" fill="#fff6ca"/>').join('')+wheels(15,42,8)+wheels(65,42,8)+'</g>').join('')
 return '<svg viewBox="0 0 '+(130+88*[3,10,20,30].filter(a=>n>=a).length)+' 74" aria-hidden="true">'+cars+'<path d="M16 44L2 63H110V44" fill="#183342"/><rect x="17" y="22" width="86" height="30" rx="11" fill="'+engine+'"/><rect x="70" y="8" width="44" height="44" rx="6" fill="'+engine+'"/><path fill="#173346" d="M26 22V9H22V3H44V9H40V22ZM65 12V5Q89 -2 119 5V12Z"/><rect x="77" y="16" width="29" height="18" rx="3" fill="#ecfcff"/><path stroke="#fbd389" stroke-width="4" d="M51 22V50M15 49H115"/><circle cx="17" cy="32" r="6" fill="#ffde64"/>'+wheels(26,61,9)+wheels(51,61,9)+wheels(87,56,15)+'<path stroke="#f6f4df" stroke-width="3" d="M26 61L87 56"/></svg>'
}
const scenery=i=>'<div class="rrScene rr'+i+'" aria-hidden="true"><div>☁️　　 '+['🏡 🌳','🐄 🌾','🚦 🌲','🏔️ ⛄','🐟 🐋','🏬 🏢','🌴 🐊','🌤️ 🌍','🌉 🌲','🏰 🏆'][i]+'　　 ☁️</div><b>'+locomotive()+'</b></div>'
function board(q,readonly=false){
 if(q.dual&&q.modern)return '<svg class="rrGauge" viewBox="0 0 220 330" role="img" aria-label="°C / °F"><text x="50" y="22">°C</text><text x="170" y="22">°F</text><rect x="102" y="36" width="16" height="267" rx="8" fill="#bdced7"/><rect x="102" y="148" width="16" height="155" fill="#d53542"/><circle cx="110" cy="304" r="14" fill="#d53542"/>'+seq(8,50,-10).map((n,j)=>'<g transform="translate(0 '+(40+j*36)+')"><path d="M72 0H102M118 0H148" stroke="currentColor"/><text x="50" y="5">'+n+'</text><text x="170" y="5">'+(32+n*1.8)+'</text></g>').join('')+'</svg>'
 if(q.dual)return '<div class="rrDual"><b>°C</b><b>°F</b>'+seq(8,50,-10).map(n=>'<span>'+n+'</span><i class="'+(n<=20?'rrRed':'')+'"></i><span>'+(n*1.8+32)+'</span>').join('')+'</div>'
 if(!q.values)return ''
 const vertical=q.vertical,tiles=q.values.map((v,i)=>{
 const label=q.letters?String.fromCharCode(65+i):q.wrong===i?q.label:v
 const on=!readonly&&!paired(q)&&pick.includes(String(label)),hidden=q.hide?.includes(i)||q.missing===i
 const mark=q.k===2&&q.missing===i||q.marker===v||q.markPair?.includes(v)||q.ice?.includes(v)
 const icon=paired(q)&&hidden&&!readonly?'AB'[q.hide.indexOf(i)]:on?(q.k===10?'🚂':q.k===19?'🤿':q.k===20?'🛗':'●'):mark?(q.k===5?'🥛':'◆'):''
 const gap=paired(q)?q.hide.indexOf(i):-1
 const text=gap>=0&&!readonly?esc(pick[gap]??'?'):hidden&&!readonly?'?':label
 return '<div class="rrTick '+(mark?'marked ':'')+(on?'sel ':'')+(q.thermo&&v<=(q.click?(readonly?-99:Number(pick[0]??-99)):q.marker)?'heat ':'')+(q.water&&v<=(q.k===18?q.marker:0)?'wet':'')+'">'+(q.click&&!readonly?B('<em>'+icon+'</em>'+text,'line'+i):'<span><em>'+icon+'</em>'+text+'</span>')+'</div>'
 })
 const slider=q.click&&!readonly&&[10,15,19,20].includes(q.k)?'<label class="rrSlider">'+t('Slide to a mark, or tap it.','ලකුණක් තෝරන්න හෝ දර්ශකය ගෙන යන්න.')+'<input type="range" min="0" max="'+(q.values.length-1)+'" value="'+Math.max(0,q.values.indexOf(Number(pick[0])))+'" oninput="railway.slide(this.value)" onchange="railway.act(\'line\'+this.value)"></label>':''
 return slider+'<div class="rrScroll"><div class="rrAxis '+(vertical?'vert':'')+' '+(q.bridge?'bridge':'')+'">'+(vertical?tiles.reverse():tiles).join('')+'</div></div>'
}
let practiceMode=!!state.run?.practice
const symbols=['📏','🛤️','🔢','🔎','🥛','🚚','📋','🔧','📐','🚂','🚦','🌡️','🌦️','❄️','🎚️','🌊','🧊','💧','🤿','🛗','📦','🚃','🎯','🐊','⚖️','📝','🚥','🌏','📰','🌡️','🌉','🕵️','🎟️','🔐','🎛️','🏆']
function map(){
 const practice=practiceMode,h=histories(),titles=names(),run=state.run
 const scores=practice?seq(36,1).map(k=>state.events.filter(e=>e.practice&&e.k===k).map(e=>e.score)):h
 const done=scores.filter(x=>x.length).length,resuming=run&&run.practice===practice
 const next=resuming?run.k:scores.findIndex(x=>!x.length)+1,idx=station(next||36)
 const start=practice?'try':'game'
 return `<h2>🚂 ${t('The Great Railway Adventure','අපූරු දුම්රිය චාරිකාව')}</h2>
 <div class="leSteps">${B(t('Adventure','දුම්රිය චාරිකාව'),'adventure',practice?'':'chosen')}${B(t('Practice','පුහුණුව'),'practice',practice?'chosen':'')}</div>
 <div class="leMap"><div><strong>${route[idx][1]} ${t(...route[idx].slice(2))}</strong>
 <h2>${esc(state.train||t('Number Line Express','සංඛ්‍යා රේඛා දුම්රිය'))}</h2>
 <p>${esc(school.me.name)} · ${done}/36 ${t('games','ක්‍රීඩා')} ${practice?'':badge()}</p>
 <progress max="36" value="${done}" aria-label="${t('Games completed','අවසන් කළ ක්‍රීඩා')}"></progress>
 </div>${scenery(idx)}</div>
 <p>${practice?t('Choose a game to practise. Practice scores do not change your adventure marks.','පුහුණු වීමට ක්‍රීඩාවක් තෝරන්න. පුහුණුවේදී ලැබෙන ලකුණු චාරිකාවේ ලකුණුවලට බලපාන්නේ නැහැ.'):t('Complete games to add carriages to your train. Your best score in each game earns a ticket.','ක්‍රීඩා අවසන් කර දුම්රියට අලුත් මැදිරි එකතු කරමු. සෑම ක්‍රීඩාවකම හොඳම ලකුණ අනුව ප්‍රවේශ පත්‍රයක් ලැබෙනවා.')}</p>
 <div class="leSteps">${next?B((resuming?t('Resume','නැවත අරඹමු'):t('Continue','ඉදිරියට යමු'))+' · '+titles[next-1]+' →',resuming?'resume':start+next,'go'):''}
 ${count()===36?B(t('Certificate','සහතිකය'),'cert'):''}</div>
 <p class="trainHelp">${t('Open the button below to name your train and pick a colour. This does not affect your marks.','පහළ බොත්තම ඔබා දුම්රියට නමක් දී පාටක් තෝරන්න. මෙය ඔබේ ලකුණුවලට බලපාන්නේ නැහැ.')}</p><details class="trainOptions"><summary>🚂 ${t('Customise your train','දුම්රිය සරසමු')}</summary>
 <label>${t('Train name','දුම්රියේ නම')} <input id="rrName" maxlength="22" value="${esc(state.train)}"></label>
 <div class="leSteps">${B(t('Save','සුරකින්න'),'name')}${colors.map((c,i)=>B('<span style="color:'+c+'">●</span> '+t(['Red','Blue','Green','Purple'][i],['රතු','නිල්','කොළ','දම්'][i])+(state.color===i?' ✓':''),'color'+i)).join('')}</div></details>
 ${route.map(([first,icon,en,sl],i)=>`<h3 class="phaseTitle">${i+1}. ${t(en,sl)}</h3><div class="selectGrid farmPicks">${games(i).map(k=>{
 const resume=resuming&&run.k===k
 return gamePick({index:k-1,icon:symbols[k-1],title:titles[k-1],description:(k===36?20:5)+' '+t('questions','ප්‍රශ්න'),scores:scores[k-1],resume,action:"railway.act('"+(resume?'resume':start+k)+"')",farmArt:true,level:[7,17,29,30,32,34,35,36].includes(k)?2:[1,2,3,5,6,8,10,12,13,14,16,20,21,24].includes(k)?0:1})
 }).join('')}</div>`).join('')}`+'<details><summary>🎟️ '+t('Train upgrades and tickets','දුම්රියේ දියුණුව හා ප්‍රවේශ පත්‍ර')+'</summary><p>🎫 0–39% · 🥉 40–59% · 🥈 60–74% · 🥇 75–89% · 💎 90–99% · 👑 100%</p><p>'+t('New carriages at 3, 10, 20 and 30 completed games. Earn the Diamond Express with at least 90% in every game, or the Royal Express with 100% in all 36.','ක්‍රීඩා 3ක්, 10ක්, 20ක් හා 30ක් අවසන් කරන විට අලුත් මැදිරි ලැබෙනවා. සෑම ක්‍රීඩාවකින්ම අවම වශයෙන් 90%ක් ලබාගත් විට දියමන්ති දුම්රියත් සියල්ලෙන්ම 100%ක් ලබාගත් විට රාජකීය දුම්රියත් ලැබෙනවා.')+'</p></details><p>'+status()+'</p>'
}
function status(){return failed?t('Device storage unavailable','උපාංගයේ සුරැකිය නොහැක'):saving?t('Saving…','සුරකිමින්…'):online&&!state.events.some(x=>x.pending)?t('Railway synced','ප්‍රතිඵල ගිණුමේ සුරැකුණා'):t('Railway progress saved on this device','චාරිකාවේ ප්‍රගතිය මේ උපාංගයේ සුරැකුණා')}
function lengthOf(r){return r.k===36?20:5}
function prepare(r){
 if(!r.drafts){
 r.drafts=r.rows.map(x=>({given:x.given,hint:x.hint}))
 r.index=r.rows.length
 if(r.review)r.drafts.push({given:r.review.given,hint:r.review.hint})
 r.rows=[];delete r.review
 }
 r.index??=0
 if(r.lang!==si){
 r.drafts.forEach((d,i)=>{
 if(!d?.positions)return
 const q=question(r.k,i,r.seed)
 if(q.options)d.given=d.positions.map(j=>q.options[j])
 })
 r.lang=si
 }
}
function promptAt(r,i){
 const q=question(r.k,i,r.seed),given=r.drafts[i]?.given||[]
 if(q.open){
 const z=given[0]?.charCodeAt(0)-65
 if(z>=1&&z<=7)q.answers=[given[0],String(-z),String(8-z)]
 }
 return q
}
let editingGap=-1
const paired=q=>q?.options&&q.hide?.length===2&&[3,8].includes(q.k)
function gapControls(){
 const active=editingGap<0?pick.length:editingGap
 const instruction=active===2?t('Both filled. Tap A or B to change it, or continue.','දෙකම පුරවා අවසන්. වෙනස් කිරීමට A හෝ B ඔබන්න. නැතිනම් ඉදිරියට යන්න.'):t('Choose a number below for '+('AB'[active])+'.',('AB'[active])+' සඳහා පහතින් සංඛ්‍යාවක් තෝරන්න.')
 return '<div class="gapPick">'+[0,1].map(i=>'<button type="button" aria-pressed="'+(active===i)+'" '+(i>pick.length?'disabled':'')+' onclick="railway.act(\'gap'+i+'\')">'+(active===i?'➜ ':'')+'AB'[i]+' = '+esc(pick[i]??'?')+'</button>').join('')+'</div><p class="gapHint" role="status">'+instruction+'</p>'
}
function restorePick(r){
 editingGap=-1
 prepare(r)
 const d=r.drafts[r.index]
 pick=d?.given?.slice()||[]
 hint=!!d?.hint
}
function remember(r){
 const q=question(r.k,r.index,r.seed)
 r.drafts[r.index]={given:pick.slice(),hint,positions:q.options?pick.map(x=>q.options.indexOf(x)):null}
 save()
}
function ready(q,v){
 return v?.length===q.answers.length&&(q.options||q.click||q.open||/^[+-]?\d+$/.test(v[0]))
}
function describe(q,x){
 if(q.click&&q.hide&&q.hide.includes(q.values.indexOf(Number(x)))){
 const pos=q.values.indexOf(Number(x))+1
 return t('Mark '+pos+(q.vertical?' from bottom':' from left'),(q.vertical?'පහළ සිට ':'වමේ සිට ')+pos+' වැනි ලකුණ')
 }
 return x
}
function summary(r){
 const total=lengthOf(r)
 return '<h2>'+t('Review your answers','ඔබේ පිළිතුරු නැවත බලන්න')+'</h2><p>'+t('Tap an answer to change it. Submit when all your answers are ready.','පිළිතුරක් වෙනස් කිරීමට එය තෝරන්න. සියල්ල අවසන් වූ පසු පිළිතුරු යවන්න.')+'</p><div class="rrSummary">'+seq(total).map(i=>B((i+1)+'. '+r.drafts[i].given.map(x=>esc(describe(promptAt(r,i),x))).join(' · '),'edit'+i)).join('')+'</div>'+B(t('Submit all '+total+' answers','පිළිතුරු '+total+'ම යවන්න'),'submit','go')
}
function checkAll(r){
 if(!r||!r.summary)return
 const rows=[]
 for(let i=0;i<lengthOf(r);i++){
 const q=promptAt(r,i),d=r.drafts[i]
 if(!ready(q,d?.given)){r.index=i;r.summary=false;restorePick(r);return}
 const given=d.given,ok=q.unordered?[...given].sort().join('|')===[...q.answers].sort().join('|'):given.every((v,j)=>v===q.answers[j])
 rows.push({given,answer:q.answers,ok,hint:d.hint,lang:si?'si':'en'})
 }
 const score=rows.filter(x=>x.ok).length*100/rows.length
 attempt={k:r.k,practice:r.practice,seed:r.seed,seconds:r.seconds,rows,score,at:Date.now(),id:crypto.randomUUID(),pending:school.student}
 state.events.push(attempt);delete state.run;screen='result';current=null;pick=[];hint=false;save()
 if(score>0)chime()
 island.world.result('rail',r.k-1,score,r.practice,rows.map(x=>[0,0,0,0,x.ok]))
 sync()
}
function flags(r){return seq(lengthOf(r)).map(i=>!!ready(promptAt(r,i),r.drafts[i]?.given))}
function jump(i){
 const r=state.run
 if(!r||!Number.isInteger(i)||i<0||i>=lengthOf(r))return
 remember(r);r.index=i;restorePick(r);save();draw()
}
function typed(field){
 if(!state.run||screen!=='play')return
 pick=[field.value.trim().replace(/−/g,'-')];remember(state.run);updateRail(state.run.index,flags(state.run))
}
function selectionGuide(q){
 if(paired(q))return gapControls()
 if(q.answers.length<2)return ''
 let msg=t('Selected '+pick.length+' of '+q.answers.length+'. Tap a selected item again to remove it.','තෝරා ඇති ගණන '+pick.length+' / '+q.answers.length+'. තේරීමක් ඉවත් කිරීමට එය නැවත ඔබන්න.')
 if(q.open)msg=t(['Choose the letter for zero.','Now choose the value at A.','Now choose the value at I.','Review A and I. Use Clear to start again.'],['බින්දුවට අදාළ අකුර තෝරන්න.','දැන් A හි අගය තෝරන්න.','දැන් I හි අගය තෝරන්න.','A හා I අගයන් බලන්න. නැවත ඇරඹීමට “මකන්න” ඔබන්න.'])[pick.length]
 if(q.k===17&&pick.length<2)msg=pick.length?t('Next, choose the bottom reading.','දැන් පතුලේ අගය තෝරන්න.'):t('First, choose the top reading.','මුලින් මුදුනේ අගය තෝරන්න.')
 return '<p class="gapHint" role="status">'+msg+'</p>'
}
function play(){
 const r=state.run
 if(r.lang!==si)restorePick(r)
 prepare(r)
 if(r.summary)return '<div class="panel case playing">'+summary(r)+'</div>'
 const i=r.index,q=current=promptAt(r,i),n=lengthOf(r)
 if(q.open&&pick.length){const z=pick[0].charCodeAt(0)-65;q.answers=[pick[0],String(-z),String(8-z)]}
 let controls=''
 {
 if(q.open)controls=!pick.length?'BCDEFGH'.split('').map((x,j)=>B(x,'origin'+j)).join(''):seq(17,-8).map((v,j)=>B(v,'num'+j)).join('')
 else if(q.options)controls=q.options.map((v,j)=>B(esc(v),'opt'+j,pick.includes(v)?'chosen':'')).join('')
 else if(!q.click)controls='<input id="rrInput" type="text" maxlength="8" aria-label="'+t('Your answer','ඔබේ පිළිතුර')+'" value="'+esc(pick[0]||'')+'" oninput="railway.typed(this)" onkeydown="if(event.key===\'Enter\')railway.act(\'check\')">'+B('−','minus')
 }
 return '<div class="panel case playing">'+playToolbar('rail',r.k)+'<strong>'+names()[r.k-1]+' · '+(r.practice?t('Practice','පුහුණුව'):t('Adventure','දුම්රිය චාරිකාව'))+'</strong>'+questionRail(i,flags(r),'railway.jump')+
 '<p>'+esc(q.info)+'</p><h3 class="playPrompt">'+esc(q.prompt)+'</h3><div class="railway">'+board(q)+'</div>'+selectionGuide(q)+'<div class="'+(q.options?'choices':'rrControls')+'">'+controls+'</div><div class="rrAnswer">'+(!paired(q)&&(q.options||q.click||q.open)?pick.map((x,j)=>'<b>'+(q.open?['0 → ','A = ','I = '][j]:q.k===17?t(['Top ','Bottom '],['මුදුන ','පතුල '])[j]:'')+(q.train?'🚃 ':'')+esc(describe(q,x))+'</b>').join(' '):'')+'</div>'+
 B(t('Clear','මකන්න'),'clear')+(q.hint?B('💡 '+t('Hint','ඉඟිය'),'hint'):'')+'<p role="status" id="rrNote">'+(hint?esc(q.hint):'')+'</p><div class="playActions">'+(i?B('← '+t('Back','ආපසු'),'previous'):'')+B(r.editing||i+1===n?t('Review answers','පිළිතුරු නැවත බලන්න'):t('Next →','ඊළඟ →'),'check','go')+'</div></div>'
}
function report(events,teacher=false,single=false){
 events=events.filter(e=>e&&Number.isInteger(e.k)&&e.k>=1&&e.k<=36&&Array.isArray(e.rows)&&e.rows.every(x=>Array.isArray(x?.given)&&Array.isArray(x?.answer)))
 const scored=events.filter(e=>!e.practice)
 const results=seq(36,1).map(k=>scored.filter(e=>e.k===k).sort((a,b)=>a.at-b.at).map(e=>e.score))
 const rows=route.map(([k,icon,en,sl],i)=>{
 const list=games(i).map(n=>Math.max(-1,...scored.filter(e=>e.k===n).map(e=>e.score))).filter(s=>s>=0)
 return '<div class="rrGame"><b>'+icon+' '+t(en,sl)+'</b>'+list.length+'/'+games(i).length+' · '+(list.length?Math.round(list.reduce((a,b)=>a+b,0)/list.length)+'%':'—')+'</div>'
 }).join('')
 return (single?'':'<h3>'+t('Number Line · best score averages','සංඛ්‍යා රේඛාව · හොඳම ලකුණුවල සාමාන්‍යය')+'</h3>'+rows+'<details><summary>'+t('First → best · attempts','පළමු ලකුණ → හොඳම ලකුණ · උත්සාහ ගණන')+'</summary>'+results.map((h,i)=>h.length?'<p>'+esc(names()[i])+' · '+h[0]+'% → '+Math.max(...h)+'% · '+h.length+'</p>':'').join('')+'</details>')+events.slice().sort((a,b)=>b.at-a.at).map(e=>(single?'<details open>':'<details>')+'<summary>'+ticket(e.score)+' '+esc(names()[e.k-1])+' · '+(e.practice?t('Practice','පුහුණුව'):e.score+'%')+' · '+new Date(e.at).toLocaleString('en-GB',{timeZone:'Asia/Colombo'})+'</summary><p>💡 '+e.rows.filter(x=>x.hint).length+' · '+Math.round(e.seconds)+' s</p>'+e.rows.map((x,i)=>{
 const q=question(e.k,i,e.seed)
 return '<div class="rrReview">'+(x.ok?'✅':'❌')+' '+(i+1)+'. '+esc(q.info)+' '+esc(q.prompt)+board(q,true)+'<p>'+t('Your answer','ඔබේ පිළිතුර')+' · '+esc(x.given.join(', '))+(x.hint?' 💡':'')+'<br>'+t('Correct answer','නිවැරදි පිළිතුර')+' · '+esc(x.answer.join(', '))+'</p>'+esc(q.why)+'</div>'
 }).join('')+'</details>').join('')
}
function view(){
 let body=screen==='map'?map():B('← '+t('Railway dashboard','දුම්රිය චාරිකාවට'),'back')
 if(screen==='play'&&state.run)body+=play()
 if(screen==='report')body+=report(state.events)
 if(screen==='result')body+='<h2>'+ticket(attempt.score)+' '+(attempt.practice?t('Practice complete','පුහුණුව අවසන්')+' · '+attempt.rows.filter(x=>x.ok).length+'/'+attempt.rows.length:attempt.score+'%')+'</h2>'+scenery(section)+B(t('Retry','නැවත උත්සාහ කරන්න'),(attempt.practice?'try':'game')+attempt.k)+(attempt.k<36?B(t('Next game →','ඊළඟ ක්‍රීඩාව →'),'game'+(attempt.k+1),'strong'):'')+(count()===36?B(t('Certificate','සහතිකය'),'cert'):'')+report([attempt],false,true)
 if(screen==='cert')body+='<div class="rrCert"><h1>🏆 '+t('Railway Master','දුම්රිය චාරිකාවේ ශූරයා')+'</h1><h2>'+esc(school.me.name)+'</h2>'+t('Completed all 36 Number Line games','සංඛ්‍යා රේඛාවේ ක්‍රීඩා 36 ම අවසන් කළා')+'<h3>Dinuka Perera · Mathematics</h3></div>'+B(t('Print / Save PDF','මුද්‍රණය / PDF'),'print')
 return '<div class="le '+(screen==='map'||screen==='play'?'rrHub':'panel railway')+'" id="rr" style="--train:'+colors[state.color]+'">'+body+'</div>'
}
function draw(top=false){
 const el=document.getElementById('rr')
 if(el){const open=el.querySelector('.trainOptions')?.open;el.outerHTML=view();if(open&&document.querySelector('#rr .trainOptions'))document.querySelector('#rr .trainOptions').open=true;syncPlay();if(top)document.getElementById('rr').scrollIntoView({block:'start'})}
}
function chime(){
 if(!soundOn)return
 try{const c=new AudioContext(),o=c.createOscillator(),g=c.createGain();o.frequency.value=760;g.gain.value=.05;g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.32);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+.33);o.onended=()=>c.close()}catch{}
}
function choose(v){
 const x=String(v)
 if(paired(current)){
 const slot=editingGap<0?pick.length:editingGap
 if(slot===2){editingGap=pick.indexOf(x);return}
 if(pick[1-slot]===x){
 if(pick.length<2)return
 pick[1-slot]=pick[slot]
 }
 pick[slot]=x;editingGap=-1
 }else if(current.answers.length===1)pick=[x]
 else if(current.open&&pick.includes(x))pick=pick.slice(0,pick.indexOf(x))
 else if(pick.includes(x))pick=pick.filter(value=>value!==x)
 else if(pick.length<current.answers.length)pick.push(x)
}
function act(action,confirmed=false){
 const n=Number(action.replace(/^\D+/,'')),op=action.replace(/\d+$/,''),r=state.run,q=current,field=document.getElementById('rrInput')
 if(field)pick=[field.value.trim().replace(/−/g,'-')]

 if(op==='print'){window.print();return}
 if(op==='name'||op==='color')state.train=document.getElementById('rrName').value.trim().slice(0,22)
 if(op==='color')state.color=n
 if(op==='sound'){state.sound=!state.sound;chime()}
 if(op==='adventure'||op==='practice')practiceMode=op==='practice'
 if(op==='back'){screen='map';current=null;pick=[];hint=false;review=null}
 if(op==='report')screen='report'
 if(op==='cert'&&count()===36)screen='cert'
 if(op==='game'||op==='try'||op==='resume'){
 if(op!=='resume'&&r&&(r.k!==n||r.practice!==(op==='try'))&&!confirmed&&!confirm(t('Start another game? This replaces the unfinished round.','වෙනත් ක්‍රීඩාවක් ඇරඹුවොත් දැනට අවසන් නොකළ වටය ඉවත් වෙනවා. ඉදිරියට යමු ද?')))return
 if(op!=='resume'&&(!r||r.k!==n||r.practice!==(op==='try'))&&howToPlay.open('rail',n,()=>act(action,true)))return
 if(op!=='resume'&&(!r||r.k!==n||r.practice!==(op==='try')))state.run={k:n,seed:20000000+Math.floor(Math.random()*10000000),practice:op==='try',rows:[],seconds:0}
 practiceMode=state.run.practice;section=station(state.run.k);screen='play';restorePick(state.run)
 }
 if(op==='clear'){pick=[];editingGap=-1}
 if(op==='gap'&&paired(q)&&n<=pick.length)editingGap=n
 if(op==='hint')hint=true
 if(op==='minus'){field.value=field.value.startsWith('-')?field.value.slice(1):'-'+field.value;typed(field);field.focus();return}
 if(op==='origin')choose(String.fromCharCode(66+n))
 if(op==='num')choose(n-8)
 if(op==='opt')choose(q.options[n])
 if(op==='line')choose(q.wrong===n?q.label:q.values[n])
 if(op==='submit')checkAll(r)
 else if(op==='edit'&&r?.summary){
 r.index=n;r.summary=false;r.editing=true;restorePick(r)
 }else if(op==='previous'&&r.index>0){
 remember(r);r.index--;r.editing=false;restorePick(r)
 }else if(op==='check'&&r&&!r.summary){
 if(!ready(q,pick)){document.getElementById('rrNote').textContent=t('Complete your answer first.','පළමුව පිළිතුර සම්පූර්ණ කරන්න.');return}
 if(field)pick=[String(Number(pick[0]))]
 remember(r)
 if(r.editing||r.index+1===lengthOf(r)){
 const missing=flags(r).indexOf(false)
 if(missing<0)r.summary=true
 else{r.index=missing;restorePick(r)}
 r.editing=false
 }
 else{r.index++;restorePick(r)}
 }else if(r&&screen==='play'&&!r.summary)remember(r)
 save();draw(['back','check','edit','previous','submit','resume','game','try','report','cert'].includes(op))
 
}
setInterval(()=>{if(screen==='play'&&state.run&&document.getElementById('rr')&&!document.hidden&&document.hasFocus())state.run.seconds++},1000)
async function sync(initial=false){
 if(!school.student||saving)return
 saving=true
 try{
 const pending=state.events.filter(e=>e.pending)
 if(initial){
 const old=await school.railRPC({}),ids=new Set(state.events.map(e=>e.id))
 for(const e of old)if(!ids.has(e.id))state.events.push({...e,pending:false})
 }
 for(const e of pending){await school.railRPC({payload:e});e.pending=false}
 online=true;save()
 }catch{online=false}finally{saving=false;if(screen==='map'&&document.activeElement?.id!=='rrName')draw();if(online&&state.events.some(e=>e.pending))sync()}
}
async function teacher(id){
 const el=document.getElementById('rrTeacher')
 if(!el)return
 try{const events=await school.railRPC({pupil:id});el.innerHTML=report(events,true)}
 catch{el.textContent=t('Railway results unavailable. Check the Railway SQL setup.','දුම්රිය චාරිකාවේ ප්‍රතිඵල ලබාගත නොහැක. SQL සැකසුම පරීක්ෂා කරන්න.')}
}
function slide(index){
 if(!current?.click)return
 pick=[String(current.values[Number(index)])];remember(state.run);updateRail(state.run.index,flags(state.run))
 const box=document.querySelector('#rr .rrAxis')
 if(!box)return
 const wrap=document.createElement('div');wrap.innerHTML=board(current)
 box.innerHTML=wrap.querySelector('.rrAxis').innerHTML
 document.querySelector('#rr .rrAnswer').textContent=pick[0]
}
return {view,act,jump,results(){screen="report";go(25)},histories,slide,typed,names,badge,teacher,sync,progress:()=>[count(),36]}
})()
