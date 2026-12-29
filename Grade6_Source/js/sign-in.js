;(function gate(){
const $id=id=>document.getElementById(id),form=$id('entryForm'),pw=$id('gatePW'),root=document.documentElement
let sinhala=navigator.language.startsWith('si'),state='checking',busy=false
const copy={
grade:['GRADE 6 · MATHEMATICS','6 ශ්‍රේණිය · ගණිතය'],title:['Maths Adventure','ගණිත චාරිකාව'],
heading:['Welcome back!','ආයුබෝවන්!'],intro:['Sign in to continue your maths adventure.','ගණිත චාරිකාවට එක් වීමට ඔබේ ගිණුමට පිවිසෙන්න.'],
user:['Student ID or teacher email','ශිෂ්‍ය අංකය හෝ ගුරුවරයාගේ විද්‍යුත් තැපැල් ලිපිනය'],password:['Password','මුරපදය'],show:['Show','පෙන්වන්න'],hide:['Hide','සඟවන්න'],
submit:['Sign in  →','පිවිසෙන්න  →'],retry:['Try again','නැවත උත්සාහ කරන්න'],checking:['Checking your account…','ගිණුම පරීක්ෂා කරමින්…'],
notice:['Need an ID or a password reset? Ask your teacher. Your teacher can see your results, hints and estimated active time. Sign out on shared devices.','ශිෂ්‍ය අංකය හෝ නව මුරපදයක් අවශ්‍ය නම් ගුරුවරයා අමතන්න. ඔබේ ප්‍රතිඵල, භාවිත කළ ඉඟි හා ක්‍රියාකාරී කාලය ගුරුවරයාට දැකිය හැකියි. පොදු උපාංගයකදී භාවිතයෙන් පසු ගිණුමෙන් ඉවත් වන්න.'],
invalid:['Check your ID or email and password. If you still cannot sign in, contact your teacher.','අංකය හෝ විද්‍යුත් තැපැල් ලිපිනය සහ මුරපදය පරීක්ෂා කරන්න. ගැටලුව දිගටම පවතී නම් ගුරුවරයා අමතන්න.'],
offline:['Unable to verify access. Check your connection and retry.','පිවිසීම තහවුරු කළ නොහැක. අන්තර්ජාල සම්බන්ධතාව පරීක්ෂා කර නැවත උත්සාහ කරන්න.'],
expired:['Please sign in again.','කරුණාකර නැවත පිවිසෙන්න.']}
function paint(){
 root.lang=sinhala?'si':'en'
 const label=k=>copy[k][+sinhala]
 document.querySelectorAll('#entry [data-copy]').forEach(e=>e.textContent=label(e.dataset.copy))
 $id('introLang').textContent=sinhala?'English':'සිංහල'
 $id('introBack').textContent=sinhala?'← මුල් පිටුව':'← Home'
 $id('gateLang').textContent=sinhala?'English':'සිංහල'
 $id('gateStatus').dataset.loading=state==='checking'?'yes':'no'
 $id('gateStatus').textContent=state?label(state):''
 $id('gateRetry').hidden=state!=='offline'
 $id('gateGo').disabled=busy
}
const welcome=$id('welcome'),box=document.querySelector('.gateBox')
function showGate(on){
 welcome.hidden=on;box.hidden=!on
 window.scrollTo(0,0)
 if(on)(form.hidden?$id('introBack'):$id('gateID')).focus()
 else welcome.querySelector('[data-enter]').focus()
}
welcome.querySelectorAll('[data-enter]').forEach(button=>button.onclick=()=>showGate(true))
$id('introBack').onclick=()=>{pw.value='';showGate(false)}
$id('introLang').onclick=$id('gateLang').onclick=()=>{sinhala=!sinhala;paint()}
$id('gateTheme').onclick=()=>{
 root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
 try{localStorage.setItem('dp.maths.theme',root.dataset.theme)}catch{}
}
if(!root.dataset.theme)root.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'
$id('showPW').onclick=()=>{
 pw.type=pw.type==='password'?'text':'password'
 $id('showPW').dataset.copy=pw.type==='text'?'hide':'show'
 paint()
}
$id('gateRetry').onclick=()=>location.reload()
form.onsubmit=async e=>{
 e.preventDefault()
 if(busy)return
 busy=true;state='checking';paint()
 try{await school.login({id:$id('gateID').value,password:pw.value})}
 catch(error){state=/^(400|401|403|422)$/.test(error.message)?'invalid':'offline';pw.value='';busy=false;paint()}
}
function load(name){
 return new Promise((resolve,reject)=>{
 const script=document.createElement('script')
 script.src='js/'+name+'.js?v=signin31';script.onload=resolve;script.onerror=reject
 document.head.appendChild(script)
 })
}
async function start(){
 paint()
 try{
 if(!school.enabled)throw Error('config')
 if(!await school.verify()){state='';form.hidden=false;paint();if(location.hash==='#signin')showGate(true);return}
 for(const name of ['activities','place-games','entrepreneur','railway','app'])await load(name)
 if(!document.querySelector('main').childElementCount)throw Error('load')
 root.classList.remove('locked')
 let validating=false
 async function validate(){
 if(validating||document.hidden||root.classList.contains('locked'))return
 validating=true
 try{if(!await school.verify())throw Error('expired')}
 catch{root.classList.add('locked');$id('classDialog').close();location.reload()}
 finally{validating=false}
 }
 setInterval(validate,300000)
 document.addEventListener('visibilitychange',validate)
 window.addEventListener('pagehide',()=>root.classList.add('locked'))
 }catch(e){
 state=/^(400|401|403)$/.test(e.message)?'expired':'offline'
 form.hidden=state!=='expired';paint()
 }
}
start()
})()