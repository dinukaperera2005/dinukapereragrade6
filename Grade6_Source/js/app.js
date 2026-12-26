let si = false, page = 0
const $ = selector => document.querySelector(selector)
const t = (en, sinhala) => si ? sinhala : en
const btn = (label, action, style='') =>
  `<button class="${style}" onclick="${action}">${label}</button>`
const routes=['home','activities','progress','term-1','module-01','place-value','number-detective','builder','bank','scanner','teacher','vault','battle','missing-digit','explorer','transformer','speed','think']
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
  if(!page)return ''
  const path=pathLabels(),games=pv.names()
  const steps=[[0,labels[0]]]
  if(page===2)steps.push([2,labels[2]])
  else{
    steps.push([1,labels[1]])
    path.forEach((s,i)=>{if(page>=3+i)steps.push([3+i,s])})
    if(page>=6)steps.push([page,games[page-6][1]])
  }
  const links=steps.map(([n,s])=>n===page?'<b aria-current="page">'+s+'</b>':btn(s,'go('+n+')')).join(' <span>›</span> ')
  return '<div class="route">'+links+'</div>'+(page<6?'':`<div class="gameBar">
    ${btn('← '+t('All games','සියලු ක්‍රීඩා'),'go(5)')}
    <select aria-label="${t('Switch game','ක්‍රීඩාව වෙනස් කරන්න')}" onchange="go(Number(this.value))">
    ${games.map(([icon,title],i)=>'<option value="'+(6+i)+'" '+(page===6+i?'selected':'')+'>'+(i+1)+'. '+title+'</option>').join('')}</select></div>`)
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
  const labels = [t('Home','මුල් පිටුව'), t('Activities','ක්‍රියාකාරකම්'), t('My progress','මගේ ප්‍රගතිය')]
  $('nav').innerHTML = labels.map((label,i) =>
    btn(label, 'go('+i+')', i === (page >= 3 ? 1 : page) ? 'on' : '')).join('')
  $('.switch').innerHTML = btn('English','si=false;render()',si?'':'on') +
    btn('සිංහල','si=true;render()',si?'on':'')
  const grade = t('GRADE 6 · MATHEMATICS','6 ශ්‍රේණිය · ගණිතය')
  let html = page === 0 ? `<section>
    <img src="assets/mountains.svg" alt="">
    <div><strong>${grade}</strong><h1>${t('Maths Adventure','ගණිත චාරිකාව')}</h1>
    <p>${t('Explore maths, one step at a time.','පියවරෙන් පියවර ගණිතය ඉගෙන ගනිමු.')}</p>
    ${btn(t('Play Place Value →','ස්ථානීය අගය ක්‍රීඩා →'),'go(5)','go')}</div></section>` :
    trail(labels)
  $('main').innerHTML = html + catalog()
}
restorePage()