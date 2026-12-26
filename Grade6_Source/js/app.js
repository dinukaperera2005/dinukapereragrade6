let si = false, page = 0
const $ = selector => document.querySelector(selector)
const t = (en, sinhala) => si ? sinhala : en
const btn = (label, action, style='') =>
  `<button class="${style}" onclick="${action}">${label}</button>`
const routes=['home','activities','progress','term-1','module-01','place-value','number-detective','builder','bank','scanner','teacher','vault','battle','missing-digit','explorer','transformer','speed','think','about','timetable']
function go(n){
  if(page!==n) history.pushState(null,'','#'+routes[n])
  page=n;render();window.scrollTo(0,0)
}
function restorePage(){
  page=Math.max(0,routes.indexOf(location.hash.slice(1)))
  render()
}
window.addEventListener('hashchange',restorePage)
function trail(labels){
 const back=page>=18?0:page>=6?5:page>=4?page-1:page===3?1:0
 return btn('← '+(back===5?pathLabels()[2]:back>=3?pathLabels()[back-3]:labels[back]),'go('+back+')','back')
}
function topMenu(labels){
 const link=(n,label,active=page===n)=>btn(label,'go('+n+')',active?'on':'')
 const branch=(label,content,active)=>`<details><summary class="${active?'on':''}">${label}</summary><div>${content}</div></details>`
 const [term,mod,lesson]=pathLabels()
 const about=t('About us','අප ගැන'),times=t('Class timetable','පන්ති කාලසටහන')
 return link(0,labels[0])+branch(labels[1],
 branch(term,branch(mod,link(5,lesson),page>=4&&page<18),page>=3&&page<18),page===1||page>=3&&page<18)+
 link(2,labels[2])+branch(about,link(18,t('About us','අප ගැන'))+link(19,times),page>=18)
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
 ${btn(times+' ↓',"document.getElementById('times').scrollIntoView()",'go')}</div>`
 const timetable=`<div id="times"><h2>2027 · ${times}</h2>
 <a href="assets/timetable-2027.webp" target="_blank" rel="noopener" style="display:block;max-width:900px;margin:18px auto;text-align:center">
 <img src="assets/timetable-2027.webp" width="1200" height="1200" style="display:block;width:100%;height:auto;border-radius:16px;margin-bottom:12px" alt="${t('Dinuka Perera Mathematics 2027 timetable for Grades 6–11 at ECSL Mawathagama','දිනුක පෙරේරා ගණිතය 2027 පන්ති කාලසටහන • 6–11 ශ්‍රේණි • ECSL මාවතගම')}">
 ${t('Open full-size timetable','කාලසටහන විශාල කර බලන්න')} ↗</a></div>`
 return page===18?profile+timetable:timetable+btn(t('About us →','අප ගැන →'),'go(18)','go')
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

function render() {
  refreshTheme()
  root.lang = si ? 'si' : 'en'
  const labels = [t('Home','මුල් පිටුව'), t('Games','ක්‍රීඩා'), t('My progress','මගේ ප්‍රගතිය')]
  $('nav').innerHTML = topMenu(labels)
  $('.switch').innerHTML = btn('English','si=false;render()',si?'':'on') +
    btn('සිංහල','si=true;render()',si?'on':'')
  const grade = t('GRADE 6 · MATHEMATICS','6 ශ්‍රේණිය · ගණිතය')
  let html = page === 0 ? `<section>
    <img src="assets/mountains.svg" alt="">
    <div><strong>${grade}</strong><h1>${t('Maths Adventure','ගණිත චාරිකාව')}</h1>
    <p>${t('Explore maths, one step at a time.','පියවරෙන් පියවර ගණිතය ඉගෙන ගනිමු.')}</p>
    ${btn(labels[1]+' →','go(1)','go')}</div></section>` :
    trail(labels)
  $('main').innerHTML = html + (page>=18?aboutPage():catalog())
}
restorePage()