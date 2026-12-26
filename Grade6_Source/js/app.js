let si = false, page = 0
const $ = selector => document.querySelector(selector)
const t = (en, sinhala) => si ? sinhala : en
const btn = (label, action, style='') =>
  `<button class="${style}" onclick="${action}">${label}</button>`
const routes=['home','activities','progress','term-1','module-01','place-value','number-detective','builder','bank','scanner','teacher','vault','battle','missing-digit','explorer','transformer','speed','think','about','timetable','term-2','term-3','module-02','module-03','operations','number-line','angles','time','estimation','factors','number-patterns']
function go(n){
  if(page!==n) history.pushState(null,'','#'+routes[n])
  page=n;render();window.scrollTo(0,0)
}
function restorePage(){
  page=Math.max(0,routes.indexOf(location.hash.slice(1)))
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
function coursePage(){
 const tree=syllabus(),ids=coursePath(),[name,children]=tree[page||1]
 const crumbs=ids.slice(1).map(n=>btn(tree[n][0],'go('+n+')')).join(' › ')
 const head=crumbs?'<div class="crumbs">'+crumbs+'</div>':''
 if(page===24)return head+farm.view()
 if(!children?.length)return head+'<div class="panel"><h2>'+name+'</h2><p>'+t('Will be available soon!','ළඟදීම ලබා ගත හැකියි!')+'</p></div>'
 return head+children.map((n,i)=>`<article><div class="tile"><b>0${i+1}</b></div><div><strong>${name}</strong><h3>${tree[n][0]}</h3></div>${btn(t('Open','විවෘත කරන්න')+' →','go('+n+')')}</article>`).join('')
}
function trail(labels){
 const back=page>=6&&page<18?5:coursePath().at(-2)||0
 return btn('← '+(syllabus()[back]?.[0]||labels[0]),'go('+back+')','back')
}
function topMenu(labels){
 const tree=syllabus(),path=coursePath()
 const link=(n,label)=>btn(label,'go('+n+')',page===n?'on':'')
 function item(n){
   const [label,children]=tree[n]
   if(!children?.length)return link(n,label)
   return `<details name="level-${n===1?0:n===3?1:2}"><summary class="${path.includes(n)?'on':''}">${label}</summary><div>${children.map(item).join('')}</div></details>`
 }
 return link(0,labels[0])+item(1)+link(2,labels[2])+link(19,t('Class timetable','පන්ති කාලසටහන'))+link(18,t('About us','අප ගැන'))
}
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
 <h1>Dinuka Perera Mathematics</h1><b>ගණිතයේ නියත A</b>
 <p>${t('Explore Grade 6 mathematics through games in English and Sinhala. Try each activity at your own pace and review your answers.','සිංහලෙන් හෝ ඉංග්‍රීසියෙන් ක්‍රීඩා කරමින් 6 ශ්‍රේණියේ ගණිතය ඉගෙන ගනිමු. ඔබේ වේගයට ක්‍රියාකාරකම් කරලා පිළිතුරු පරීක්ෂා කර බලන්න.')}</p>
 <h2>${t('Contact us','අප අමතන්න')}</h2>
 <div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:18px">
 ${[
 ['https://wa.me/94750305790','#08794b','WhatsApp','075 030 5790','<path fill="none" stroke="white" stroke-width="1.8" d="M4 17A9.5 9.5 0 1 1 7.3 20.3L2 22Z"/><path d="M8 6.8q-2 1-1 4 2 5 7 6 3 .7 3.4-2.6l-3.1-1.5-1.4 1.4Q10.5 13 9.6 11l1-1.4-1.2-2.8Z"/>'],
 ['https://www.facebook.com/share/1GA6qZYrjt/','#125ccd','Facebook',t('Visit our page','අපේ පිටුව බලන්න'),'<path d="M14 22V13h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8H18V2.3Q16.6 2 15 2c-3 0-5 1.9-5 5.1v2.4H7V13h3v9Z"/>'],
 ['tel:+94776122451','#174453',t('Call us','අප අමතන්න'),'077 612 2451','<path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2q.5-.5 1.2-.2 1.9.7 4.4.7v5.1Q4 22 3 3h5q0 2.5.8 4.5.2.6-.2 1.2Z"/>']
 ].map(([url,color,label,detail,icon])=>`<a href="${url}" ${url.startsWith('https')?'target="_blank" rel="noopener noreferrer"':''} style="display:flex;align-items:center;gap:12px;padding:16px;border-radius:16px;background:${color};color:white;text-decoration:none;flex:1 1 200px"><svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="white">${icon}</svg><span><b>${label}</b><br>${detail}</span></a>`).join('')}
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

function home(grade,labels){
 const tree=syllabus()
 const stages=tree[1][1].map((id,i)=>{
 const path=i?'M750 0C750 70 250 20 250 90':'M250 0C250 70 750 20 750 90'
 return `<div class="stop rise" style="animation-delay:${i*.18}s"><button class="trailCard" onclick="go(${id})">
 <span class="badge" style="background:${['#d9631e','#7a4fc4','#c23a69'][i]}">0${i+1}</span>
 <span class="termName"><small>${t('Stage ','අදියර ')}${i+1} · ${labels[1]}</small>${tree[id][0]}<span aria-hidden="true">${['+−×','½¼%','△□○'][i]}</span></span>
 <span class="openTerm">${t('Open','විවෘත කරන්න')} →</span></button></div>`+
 (i<2?`<svg class="track" aria-hidden="true" viewBox="0 0 1000 90"><path class="dash" d="${path}" stroke="currentColor" stroke-width="6" stroke-linecap="round" fill="none"/></svg>`:'')
 }).join('')
 return `<div class="adventureHome"><div class="summit"><div class="rise intro">
 <strong>${grade}</strong><h1>${t('Maths Adventure','ගණිත චාරිකාව')}</h1>
 <p>${t('Explore maths, one step at a time.','පියවරෙන් පියවර ගණිතය ඉගෙන ගනිමු.')}</p>
 ${btn(labels[1]+' →','go(1)','go')}</div>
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
          <g class="float" style="animation-delay: -1.2s"><rect x="420" y="240" width="56" height="56" rx="14" fill="#2b3f66"></rect><text x="448" y="280">7</text></g>
          <g class="float" style="animation-delay: -2.1s"><circle cx="100" cy="200" r="26" fill="#8a5cd6"></circle><text x="100" y="211">+</text></g>
          <g class="float" style="animation-delay: -.6s"><circle cx="540" cy="232" r="24" fill="#d9467a"></circle><text x="540" y="243">÷</text></g>
        </g></svg></div>
 <h2>${t('Your learning trail','ඔබේ ඉගෙනුම් මාවත')}</h2><div class="trailStops">${stages}</div></div>`
}
function render() {
  refreshTheme()
  root.lang = si ? 'si' : 'en'
  const labels = [t('Home','මුල් පිටුව'), t('Games','ක්‍රීඩා'), t('My progress','මගේ ප්‍රගතිය')]
  $('nav').innerHTML = topMenu(labels)
  $('.switch').innerHTML = btn('English','si=false;render()',si?'':'on') +
    btn('සිංහල','si=true;render()',si?'on':'')
  const grade = t('GRADE 6 · MATHEMATICS','6 ශ්‍රේණිය · ගණිතය')
  let html = page===0 ? home(grade,labels) : trail(labels)
  $('main').innerHTML = html + (page===0?'':page===18||page===19?aboutPage():page<2||page===3||page===4||page>=20?coursePage():catalog())
}
restorePage()