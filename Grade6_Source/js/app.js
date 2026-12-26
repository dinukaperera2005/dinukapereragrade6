let si = false, page = 0
const $ = selector => document.querySelector(selector)
const t = (en, sinhala) => si ? sinhala : en
const btn = (label, action, style='') =>
  `<button class="${style}" onclick="${action}">${label}</button>`
function go(n) { page = n; render() }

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
    ${btn(labels[1]+' →','go(1)','go')}</div></section>` :
    btn('← '+labels[page>=3?1:0],page>=3?'go(1)':'go(0)','back')
  if (page >= 3) {
    html += activities[page-3].view()
  } else {
    html += '<h2>'+labels[page===2?2:1]+'</h2>'
    if (!activities.length) {
      const message = page === 2
        ? t('Your progress will appear here once you start an activity.','ඔබ ක්‍රියාකාරකමක් ආරම්භ කළ පසු ඔබේ ප්‍රගතිය මෙහි දිස් වේ.')
        : t('The first activity is coming soon.','පළමු ක්‍රියාකාරකම ළඟදීම මෙහි පළ වේ.')
      html += '<div class="panel"><p>'+message+'</p></div>'
    } else {
      html += activities.map((item,i) => `<article>
        <div><strong>${t('Activity','ක්‍රියාකාරකම')} ${String(i+1).padStart(2,'0')}</strong>
        <h3>${t(...item.title)}</h3>${page===2?item.progress():''}</div>
        ${btn(t('Open','විවෘත කරන්න')+' →','go('+(i+3)+')')}</article>`).join('')
    }
  }
  $('main').innerHTML = html
}
render()
