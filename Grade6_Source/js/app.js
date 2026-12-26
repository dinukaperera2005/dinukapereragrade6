let si=false,page=0,q=0,d=[0,0,0,0],feedback=0,best=0
const $=x=>document.querySelector(x),t=(a,b)=>si?b:a,title=()=>t('Place Value Peak','ස්ථානීය අගය කන්ද'),btn=(a,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+a+'</button>'

function go(n){page=n;render()}

function reset(){q=feedback=0;d.fill(0);go(3)}

function change(i,v){d[i]=(d[i]+v+10)%10;feedback=0;render();document.getElementById(i+'_'+v).focus({preventScroll:true})}

function check(){if(feedback===1){q++;best=Math.max(best,q);d.fill(0);feedback=0}else feedback=+d.join('')===targets[q]?1:2;render()}

// Render the selected page in the current language.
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

function render(){
 refreshTheme()
document.documentElement.lang=si?'si':'en'
let labels=[t('Home','මුල් පිටුව'),t('Activities','ක්‍රියාකාරකම්'),t('My progress','මගේ ප්‍රගතිය')],names=si?['දහස්','සිය','දස','එකස්']:['Thousands','Hundreds','Tens','Ones']
$('nav').innerHTML=labels.map((a,i)=>btn(a,'go('+i+')',i===(page>=3?1:page)?'on':'')).join('')
$('.switch').innerHTML=btn('English','si=false;render()',si?'':'on')+btn('සිංහල','si=true;render()',si?'on':'')
let action=q===targets.length?t('Play again','නැවත කරමු'):q||d.some(Boolean)?t('Continue','ඉදිරියට'):t('Start activity','ආරම්භ කරමු'),run=q===targets.length?'reset()':'go(3)',module=t('MODULE 01 · NUMBERS','මොඩියුලය 01 · සංඛ්‍යා'),grade=t('GRADE 6 · MATHEMATICS','6 ශ්‍රේණිය · ගණිතය')
let html=page===0?'<section>'+'<img src="assets/mountains.svg" alt="">'+'<div><strong>'+grade+'</strong><h1>'+t('Maths Adventure','ගණිත චාරිකාව')+'</h1><p>'+t('Build numbers and climb to the summit.','සංඛ්‍යා ගොඩනඟමින් කඳු මුදුනට යමු.')+'</p>'+btn(action+'　→',run,'go')+'</div></section>':btn('← '+labels[page>=3?1:0],'go('+(page>=3?1:0)+')','back')
if(page>=4)html+=trailView(page-4)
else if(page<2)html+='<div class=row><h2>'+(page?labels[1]:t('Featured activity','අද ක්‍රියාකාරකම'))+'</h2>'+(page?grade:btn(t('View all','සියල්ල බලන්න')+' →','go(1)'))+'</div><article><div class=tile><b>123</b></div><div><strong>'+module+'</strong><h3>'+title()+'</h3><p>'+t('Place value · '+targets.length+' challenges','ස්ථානීය අගය · අභියෝග '+targets.length+'ක්')+'</p></div>'+btn(action+' →',run)+'</article>'
else if(page===2||q===targets.length)html+='<div class=panel><strong>'+module+'</strong><h2>'+(page===2?labels[2]:t('You reached the summit!','ඔබ කඳු මුදුනට ළඟා වුණා!'))+'</h2><p>'+title()+' · '+t('Best this session','මෙවර හොඳම ප්‍රතිඵලය')+' '+best+' / '+targets.length+'</p><progress value="'+best+'" max="'+targets.length+'"></progress>'+btn(action,run,'go')+'</div>'
else{
let digits=String(targets[q]).split(''),i=d.findIndex((v,j)=>v!=digits[j])
let clue=digits.map((v,j)=>v*10**(3-j)).filter(Boolean).reverse().join(' + ')
let control=(j,v)=>'<button id="'+j+'_'+v+'" aria-label="'+names[j]+(v>0?t(' increase',' වැඩි කරන්න'):t(' decrease',' අඩු කරන්න'))+'" onclick="change('+j+','+v+')">'+(v>0?'+':'−')+'</button>'
html+='<div class=panel><div class=row><strong>'+title()+'</strong>'+t('Challenge ','අභියෝගය ')+(q+1)+' / '+targets.length+'</div><progress value="'+q+'" max="'+targets.length+'"></progress><p>'+t('Use + and − to build the number shown in expanded form.','විහිදුවා ලියා ඇති සංඛ්‍යාව + සහ − යොදාගෙන සාදන්න.')+'</p><h2>'+clue+'</h2><div class=digits>'+names.map((n,j)=>'<div>'+n+control(j,1)+'<b>'+d[j]+'</b>'+control(j,-1)+'</div>').join('')+'</div><div role=status>'+(feedback===1?t('Correct! ','නිවැරදියි! ')+targets[q]:feedback===2?t('Try again. Check the '+names[i].toLowerCase()+' digit.',names[i]+' ස්ථානය නැවත බලන්න.'):'')+'</div>'+btn(feedback===1?(q===targets.length-1?t('Finish','අවසන් කරන්න'):t('Next →','ඊළඟට →')):t('Check answer','පිළිතුර පරීක්ෂා කරන්න'),'check()','go')+'</div>'
}
if(page<=2)html+=trailCards()
$('main').innerHTML=html}
render()
