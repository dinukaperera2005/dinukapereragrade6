let si = school.me?.medium==='si', page = 0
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
function topicArt(id,repeat){
 const colors=['#116f68','#7354bb','#ce5227','#245597']
 const tile=(x,y,value,j,w=48)=>`<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="-19" width="${w}" height="44" rx="11" fill="#173959" opacity=".22"/><rect x="${-w/2}" y="-23" width="${w}" height="44" rx="11" fill="${colors[j]}"/><text y="8" text-anchor="middle" fill="white" font-size="25">${value}</text></g>`
 const clock=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/45})"><circle r="45" fill="#7354bb"/><circle r="38" fill="#fffaf0"/>${repeat(12,j=>`<path d="M0-34v6" transform="rotate(${30*j})" stroke="#7354bb" stroke-width="3"/>`)}<path d="M-18-10L0 0V-24" fill="none" stroke="#17425e" stroke-width="5" stroke-linecap="round"/><circle r="4" fill="#f66e38"/></g>`
 switch(id){
 case 5:return repeat(3,j=>`<g transform="translate(${92+j*68} 0)"><path d="M0 20v51" stroke="currentColor" stroke-width="4"/>${repeat([3,5,2][j],b=>`<rect x="-18" y="${60-b*10}" width="36" height="9" rx="5" fill="${colors[j]}"/>`)}<text y="99" fill="currentColor" font-size="23" text-anchor="middle">${[300,50,2][j]}</text></g>`)+`<path d="M55 73h210" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`
 case 24:return repeat(4,j=>tile(69+j*60,j%2?72:46,['+','−','×','÷'][j],j))
 case 25:return `<path d="M37 60h246m-236-9-10 9 10 9m226-18 10 9-10 9" stroke="currentColor" stroke-width="4" stroke-linejoin="round" fill="none"/>${repeat(6,j=>`<path d="M${60+j*40} 51v18" stroke="currentColor" stroke-width="3"/><text x="${60+j*40}" y="94" font-size="20" fill="currentColor" text-anchor="middle">${j}</text>`)}<path d="M100 45Q140-16 180 45l-13-4m13 4 2-13" stroke="#ee7642" stroke-width="5" fill="none"/><circle cx="180" cy="60" r="7" fill="#ee7642"/>`
 case 26:return `<path d="M85 92H270M85 92L215 17" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><path d="M85 92h74a74 74 0 0 0-10-37Z" fill="#ffc451" stroke="#c97526" stroke-width="3"/><circle cx="85" cy="92" r="8" fill="#ed7443"/><text x="176" y="78" font-size="27" fill="currentColor">30°</text>`
 case 27:return clock(121,60,51)+tile(224,61,'10:00',0,94)
 case 28:return tile(92,60,198,0,74)+`<text x="160" y="74" text-anchor="middle" font-size="45" fill="currentColor">≈</text>`+tile(228,60,200,1,74)
 case 29:return `<path d="M96 52l64 37 64-37" fill="none" stroke="currentColor" stroke-width="4"/>`+tile(96,34,3,0)+tile(224,34,4,1)+tile(160,88,12,2)+`<text x="160" y="43" fill="currentColor" text-anchor="middle" font-size="30">×</text>`
 case 30:return repeat(4,j=>`<g transform="translate(${67+j*62} 0)">${repeat((j+1)**2,b=>`<circle cx="${(b%(j+1)-j/2)*12}" cy="${60-Math.floor(b/(j+1))*12}" r="5" fill="${colors[j]}"/>`)}<text y="94" fill="currentColor" font-size="22" text-anchor="middle">${(j+1)**2}</text></g>`)
 default:return ''
 }
}
function moduleIllustration(i,id){
 if([3,20,21].includes(id))return termArt(i).replace('class="termArt"','class="moduleScene termPostcard"')
 const repeat=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
 const drawings=[
 `<g transform="rotate(-8 145 60)">
 <rect x="83" y="17" width="124" height="91" rx="12" fill="#b95e2f"/>
 <rect x="83" y="12" width="124" height="91" rx="12" fill="#f5a347"/>
 <rect x="92" y="21" width="106" height="73" rx="6" fill="#fff7db"/>
 ${repeat(3,j=>`<g transform="translate(0 ${36+j*22})"><path d="M92 0H198" stroke="#926243" stroke-width="3"/>
 ${repeat(6,b=>`<rect x="${96+b*13+(b>=[2,4,3][j]?21:0)}" y="-9" width="11" height="18" rx="5" fill="${['#13998a','#f57456','#5864b9'][j]}"/>`)}</g>`)}</g>
 <g fill="currentColor" font-size="32"><text x="38" y="80">+</text><text x="226" y="55">÷</text><text x="277" y="91">×</text></g>`,
 `<g transform="rotate(-13 145 65)"><path d="M71 97V20l93 77Z M88 82V54l34 28Z" fill="#ffbe4f" fill-rule="evenodd" stroke="#d58126" stroke-width="3" stroke-linejoin="round"/>
 ${repeat(10,j=>`<path d="M${80+7*j} 96v-${j%2?5:9}" stroke="#92501b" stroke-width="2"/>`)}</g>
 <circle cx="199" cy="59" r="44" fill="#574797"/><circle cx="199" cy="55" r="44" fill="#8f78df"/><circle cx="199" cy="55" r="36" fill="#fffdf6"/>
 ${repeat(12,j=>`<path transform="rotate(${30*j} 199 55)" d="M199 24v5" stroke="#70669d" stroke-width="3" stroke-linecap="round"/>`)}
 <path d="M185 47l14 8 12-19" fill="none" stroke="#302c5b" stroke-width="5" stroke-linecap="round"/><circle cx="199" cy="55" r="4" fill="#ff784b"/>
 <path d="M266 75h33m-33 0 24-27m-8 27q0-8-5-12" stroke="currentColor" stroke-width="3" fill="none"/>`,
 `<path d="M25 84Q108 3 165 62T305 36" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="5 7"/>
 ${repeat(4,j=>`<g transform="translate(${65+j*60} ${[68,42,74,46][j]}) rotate(${[-10,6,-5,12][j]})"><rect x="-23" y="-18" width="46" height="46" rx="12" fill="#163654" opacity=".22"/><rect x="-23" y="-23" width="46" height="46" rx="12" fill="${['#087f78','#2363ad','#7955b6','#cb4f35'][j]}"/><text x="0" y="9" text-anchor="middle" fill="white" font-size="26">${[2,4,8,16][j]}</text></g>`)}`
 ]
 return `<svg class="moduleScene" viewBox="0 0 320 120" aria-hidden="true" font-family="Nunito, sans-serif" font-weight="900">
 <ellipse cx="160" cy="64" rx="121" ry="51" fill="currentColor" opacity=".09"/>
 <path fill="currentColor" opacity=".7" d="M39 17l3 9 9 3-9 3-3 9-3-9-9-3 9-3zm231 65 3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
 <g fill="currentColor" opacity=".45"><circle cx="11" cy="61" r="4"/><circle cx="309" cy="31" r="5"/><circle cx="63" cy="104" r="4"/></g>${page===3?drawings[i]:topicArt(id,repeat)}</svg>`
}
function coursePage(){
 const tree=syllabus(),[name,children]=tree[page||1]
 if(page===24)return farm.view()
 if(!children?.length){
   const index=tree[coursePath().at(-2)][1].indexOf(page)
   return `<div class="panel moduleRow mod${index} soonPanel">
     <div class="soonArt">${moduleIllustration(index,page)}</div>
     <h2>${name}</h2><p><span aria-hidden="true">✦</span> ${t('Will be available soon!','ළඟදීම ලබා ගත හැකියි!')}</p>
   </div>`
 }
 const counts=availableGames()
 function totals(id){
  if(counts[id])return counts[id]
  return (tree[id]?.[1]||[]).reduce(([a,b],child)=>{
   const [d,n]=totals(child);return [a+d,b+n]
  },[0,0])
 }
 return `<h2 class="selectHeading">${name}</h2><div class="selectGrid">${children.map((id,i)=>{
 const [done,size]=totals(id),pct=size?Math.round(done*100/size):0
 const title=tree[id][0].replace(/^\d+\. /,'')
 return `<button class="pickCard coursePick tone${i}" onclick="go(${id})">
 <span class="cover">${moduleIllustration(i,id)}<b class="pickIndex">0${i+1}</b></span>
 <span class="pickBody"><b class="pickName">${title}</b>
 ${size?`<span class="courseCount">${done} / ${size} ${t('games','ක්‍රීඩා')} <b>${pct}%</b></span><span class="track"><i style="width:${pct}%"></i></span>`:`<span class="state soon">${t('Coming soon','ළඟදීම')}</span>`}
 <span class="pickFoot"><span>${tree[id][1]?.length?tree[id][1].length+' '+(page===1?t('modules','මොඩියුල'):t('topics','පාඩම්')):''}</span><b>${t('Open','විවෘත කරන්න')} →</b></span></span></button>`
 }).join('')}</div>`
}
function gamePick({index,icon,title,description,scores=[],resume=false,locked=false,action,timed=false,farmArt=false,level=1,summary='',blocked=false,cta=''}){
 const best=scores.length?Math.max(...scores):null
 const state=locked?'locked':resume?'running':best===null?'fresh':!timed&&best<50?'practice':'passed'
 const label={locked:t('Locked','අගුළු දමා ඇත'),running:t('In progress','කරගෙන යමින් පවතී'),fresh:t('New','අලුත්'),practice:t('Needs practice','තව පුහුණු වෙමු'),passed:t('Completed','අවසන් කළා')}[state]
 const play=cta||(resume?t('Resume','ඉදිරියට යමු'):best===null?t('Play','අරඹන්න'):t('Retry','නැවත උත්සාහ කරන්න'))
 const count=best===null||timed?0:starCount(best)
 const rating=best!==null&&!timed?`<span class="pickStars" aria-label="${count} / 3 ${t('stars','තරු')}">${'★'.repeat(count)}<i>${'☆'.repeat(3-count)}</i></span>`:''
 const score=best===null?'':t('Best ','වැඩිම ලකුණු ')+Number(best.toFixed(1))+(timed?t(' solved','ක් නිවැරදියි'):'%')
 const difficulty=t(['Easy','Medium','Challenge'],['පහසු','මධ්‍යම','අභියෝගාත්මක'])[level]
 return `<button class="pickCard gamePick tone${index%4} ${state}" ${locked||blocked?'disabled':`onclick="${action}"`}>
 <span class="cover ${farmArt?'valley':'paper'}" aria-hidden="true">
 <b class="pickIndex">${String(index+1).padStart(2,'0')}</b>
 <span class="pickIcon">${icon}</span><span class="state ${state}">${locked?'🔒 ':''}${label}</span></span>
 <span class="pickBody"><b class="pickName">${title}</b><span class="pickDesc">${description}</span>
 ${summary||score?`<span class="pickScore">${summary||score} ${rating}</span>`:''}
 <span class="pickFoot"><span class="difficulty"><i aria-hidden="true">${'●'.repeat(level+1)}${'○'.repeat(2-level)}</i> ${difficulty}</span>
 <b>${locked?t('Finish the previous game','පෙර ක්‍රීඩාව අවසන් කරන්න'):blocked?t('Finish the current game','දැනට කරන ක්‍රීඩාව අවසන් කරන්න'):play+' →'}</b></span></span></button>`
}
function trail(labels){
 const tree=syllabus(),path=coursePath()
 const items=[[0,labels[0]],...path.map(id=>[id,tree[id]?.[0]||({2:labels[2],18:t('About us','අප ගැන'),19:t('Class timetable','පන්ති කාලසටහන')})[id]])]
 if(page>=6&&page<=17)items.push([page,page===6?gameName():pv.names()[page-6][1]])
 const name=t('Page path','පිටු මාර්ගය'),[back,parentName]=items.at(-2)
 const narrow=items.length>2?`<div class="miniPath" role="navigation" aria-label="${name}"><button class="upOne" onclick="go(${back})" aria-label="${t('Back to ','ආපසු · ')}${parentName}">←</button><details><summary><b>${items.at(-1)[1]}</b> <span aria-hidden="true">⌄</span></summary><div>${items.slice(0,-1).map(([id,label])=>btn(label,'go('+id+')')).join('')}</div></details></div>`:''
 return narrow+`<div class="crumbs" role="navigation" aria-label="${name}">${items.map(([id,label],i)=>i===items.length-1?`<b aria-current="page">${label}</b>`:btn(label,'go('+id+')')).join('<span aria-hidden="true">›</span>')}</div>`
}
function topMenu(labels,mobile=false){
 const tree=syllabus(),path=coursePath()
 const link=(n,label)=>btn(label,'go('+n+')',page===n?'on':'')
 function item(n){
   const [label,children]=tree[n]
   if(!children?.length)return link(n,label)
   const level=n===1?0:n===3?1:2
   return `<details name="${mobile?'side':'top'}-${level}" ${level&&path.includes(n)?'open':''}><summary class="${path.includes(n)?'on':''}">${label}</summary><div>${link(n,t('View','බලන්න')+' · '+label+' →')}${children.map(item).join('')}</div></details>`
 }
 return link(0,labels[0])+item(1)+link(2,labels[2])+link(19,t('Timetable','කාලසටහන'))+link(18,t('About us','අප ගැන'))
}
function drawerOpen(){
 const panel=$('#sideMenu')
 if(!panel.open)panel.showModal()
}
function shell(labels){
 $('#jumpTop').setAttribute('aria-label',t('Back to top','ඉහළට යන්න'))
 const panel=$('#sideMenu'),title=t('Menu','මෙනුව')
 if(panel.open)panel.close()
 $('#menuToggle').setAttribute('aria-label',title)
 const language=btn('EN','si=false;render()',si?'':'on')+btn('සිංහල','si=true;render()',si?'on':'')
 const languageGroup=`<div class="switch" role="group" aria-label="${t('Language','භාෂාව')}">${language}</div>`
 $('header nav').innerHTML=topMenu(labels)
 $('header nav').setAttribute('aria-label',title)
 $('#language').innerHTML=languageGroup
 panel.setAttribute('aria-label',title)
 panel.innerHTML=`<div class="drawerHead"><b>${title}</b><button aria-label="${t('Close','වසන්න')}" onclick="this.closest('dialog').close()">✕</button></div><nav aria-label="${title}">${topMenu(labels,true)}</nav>${languageGroup}`
 panel.onclick=e=>{if(e.target===panel&&e.clientX>panel.getBoundingClientRect().right)panel.close()}
 const icons=contacts().map(([href,color,label,detail,icon])=>`<a href="${href}" ${href.startsWith('https')?'target="_blank" rel="noopener noreferrer"':''} aria-label="${label}" title="${label}" style="background:${color}"><svg width="22" height="22" viewBox="0 0 24 24" fill="white" aria-hidden="true">${icon}</svg></a>`).join('')
 $('footer').innerHTML=`<div><b>© ${new Date().getFullYear()} Dinuka Perera Mathematics</b><small lang="si">ගණිතයේ නියත A</small></div><div class="footLinks">${btn(t('About us','අප ගැන'),'go(18)')}${btn(t('Contact','අප අමතන්න'),"go(18);document.getElementById('contact').scrollIntoView()")}${icons}</div>`
}
function toggleQuestions(button){
 const dots=button.closest('.questionRail').querySelector('.questionDots')
 const expanded=dots.classList.toggle('expanded')
 button.setAttribute('aria-expanded',String(expanded))
 button.textContent=expanded?t('Show fewer','අඩුවෙන් පෙන්වන්න'):t('Show all','සියල්ල පෙන්වන්න')
}
function topVisibility(){
 const y=window.scrollY
 $('header').classList.toggle('raised',y>8)
 const up=$('#jumpTop')
 if(up)up.hidden=y<Math.max(600,window.innerHeight)||y+window.innerHeight>=document.documentElement.scrollHeight-110||!!$('main').querySelector?.('.playing')
}
window.addEventListener('scroll',topVisibility,{passive:true})
document.addEventListener('focusin',event=>{
 const input=event.target
 if(!input.matches('input,select,textarea')||!window.visualViewport)return
 setTimeout(()=>{
 if(input!==document.activeElement)return
 const rect=input.getBoundingClientRect(),v=window.visualViewport
 if(rect.bottom>v.offsetTop+v.height-12||rect.top<v.offsetTop+76)input.scrollIntoView({block:'center'})
 },340)
})
window.addEventListener('resize',()=>{if(window.innerWidth>1060&&$('#sideMenu').open)$('#sideMenu').close()})
const contacts=()=>[
 ['https://wa.me/94750305790','#08794b','WhatsApp','075 030 5790','<path fill="none" stroke="white" stroke-width="1.8" d="M4 17A9.5 9.5 0 1 1 7.3 20.3L2 22Z"/><path d="M8 6.8q-2 1-1 4 2 5 7 6 3 .7 3.4-2.6l-3.1-1.5-1.4 1.4Q10.5 13 9.6 11l1-1.4-1.2-2.8Z"/>'],
 ['https://www.facebook.com/share/1GA6qZYrjt/','#125ccd','Facebook',t('Visit our page','අපේ පිටුව බලන්න'),'<path d="M14 22V13h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8H18V2.3Q16.6 2 15 2c-3 0-5 1.9-5 5.1v2.4H7V13h3v9Z"/>'],
 ['tel:+94776122451','#174453',t('Call us','අප අමතන්න'),'077 612 2451','<path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2q.5-.5 1.2-.2 1.9.7 4.4.7v5.1Q4 22 3 3h5q0 2.5.8 4.5.2.6-.2 1.2Z"/>']
 ]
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
 <h1 class="dpBrand">Dinuka Perera <span>Mathematics</span></h1>
 <b class="dpMotto" lang="si">ගණිතයේ නියත <em>A</em></b>
 <p>${t('Explore Grade 6 mathematics through games in English and Sinhala. Try each activity at your own pace and review your answers.','සිංහලෙන් හෝ ඉංග්‍රීසියෙන් ක්‍රීඩා කරමින් 6 ශ්‍රේණියේ ගණිතය ඉගෙන ගනිමු. ඔබේ වේගයට ක්‍රියාකාරකම් කරලා පිළිතුරු පරීක්ෂා කර බලන්න.')}</p>
 <div class="teacherBio">
 <div class="teacherPhoto"><img src="assets/dinuka-perera.webp" alt="${t('Dinuka Perera','දිනුක පෙරේරා')}"></div>
 <div class="teacherText"><h2>${t('About Teacher','ගුරුවරයා ගැන')}</h2>
 <div class="teacherName">${t('Dinuka Perera','දිනුක පෙරේරා')}</div>
 <p>${t('Dinuka Perera studied at Maliyadeva College, Kurunegala. He earned district rankings from the Grade 5 Scholarship Examination through to the Advanced Level, with nine A grades at Ordinary Level and three A grades at Advanced Level. He is now an engineering undergraduate at the University of Moratuwa.','ශිෂ්‍යත්ව විභාගයේ සිටම සාමාන්‍ය පෙළ A9 සහ උසස් පෙළ A3 සමඟ දිස්ත්‍රික් ශ්‍රේණි සහිතව කුරුණෑගල මලියදේව විද්‍යාලයෙන් උගත් මොරටුව විශ්වවිද්‍යාලයේ ඉංජිනේරු පීඨයේ විද්‍යාර්ථයෙකි.')}</p>
 </div></div>
 <h2 id="contact">${t('Contact us','අප අමතන්න')}</h2>
 <div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:18px">
 ${contacts().map(([url,color,label,detail,icon])=>`<a href="${url}" ${url.startsWith('https')?'target="_blank" rel="noopener noreferrer"':''} style="display:flex;align-items:center;gap:12px;padding:16px;border-radius:16px;background:${color};color:white;text-decoration:none;flex:1 1 200px"><svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="white">${icon}</svg><span><b>${label}</b><br>${detail}</span></a>`).join('')}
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

function termArt(i){
 const art=[
 `<circle cx="260" cy="42" r="25" fill="#ffd369"/><path fill="#74bca6" d="M0 113L92 46l62 54 49-42 97 55Z"/><path fill="#25897d" d="M103 118L204 14l93 104Z"/><path fill="ivory" d="M168 51l36-37 36 37-24-8-11 15-14-15Z"/><path fill="#96ce79" d="M0 87Q90 58 300 115V130H0Z"/><path fill="#156556" d="M0 106Q150 132 300 78V130H0Z"/><path d="M102 130Q239 103 202 78" stroke="#ffe694" fill="none" stroke-width="10"/><path fill="#105550" d="M245 110l15-52 15 52m-50 0 10-34 10 34"/>`,
 `<circle cx="156" cy="65" r="24" fill="#fff3c9"/><path fill="#9e91dc" d="M0 115L105 70l67 36 81-41 47 33v32H0Z"/><path fill="#6a67b8" d="M0 100q90-24 180 4t120-14v40H0Z"/><g class="balloon"><path d="M217 72l7 23h14l7-23" fill="none" stroke="#52395e" stroke-width="2"/><path fill="#f15b66" d="M220 80C142-2 320-2 242 80Z"/><path fill="#ffdc87" d="M228 80C192-2 270-2 234 80Z"/><rect x="222" y="91" width="18" height="12" rx="3" fill="#914634"/></g>`,
 `<circle cx="166" cy="54" r="29" fill="#fff6cb"/><path fill="#ef8b71" d="M0 100L115 65l80 46 105-40v59H0Z"/><path fill="#458aa0" d="M0 87q70 10 140 2t160 2v39H0Z"/><path fill="#294e67" d="M129 130l77-38 94-8v46Z"/><path fill="white" d="M219 95l8-58h22l8 58Z"/><path fill="#e24b45" d="M225 53h26l2 13h-30ZM218 36l20-17 20 17Z"/><path stroke="#313250" stroke-width="4" d="M225 39h26m-13 42v13"/><path stroke="white" stroke-width="3" d="M40 101h35m58 9h21m-71 9h29"/>`
 ]
 return `<svg class="termArt" preserveAspectRatio="xMidYMid slice" aria-hidden="true" viewBox="0 0 300 130"><path fill="${['#b9eee6','#dcd7ff','#ffceb2'][i]}" d="M0 0h300v130H0z"/><path fill="white" opacity=".8" d="M62 45a13 13 0 0 1 13-15 18 18 0 0 1 35 3 12 12 0 0 1 13 12Z"/>${art[i]}</svg>`
}
function connector(i){
 const traveller=window.matchMedia('(prefers-reduced-motion: reduce)').matches?'':`<g class="traveller" opacity="0"><animateMotion dur="7s" begin="${i?3.5:0}s" repeatCount="indefinite" path="ROAD" keyPoints="0;1;1" keyTimes="0;0.5;1" calcMode="linear"/><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.08;0.42;0.5;1" dur="7s" begin="${i?3.5:0}s" repeatCount="indefinite"/><g class="foxHead"><path fill="#fb8737" stroke="#943f25" stroke-width="1.5" d="M-15 -16L-5 -10Q0 -12 5 -10L15 -16V4Q0 22 -15 4Z"/><path fill="#fff4db" d="M-14 1Q-8 -3 0 5Q8 -3 14 1V4Q0 20 -14 4Z"/><g fill="#342638"><circle cx="-6" cy="-3" r="2"/><circle cx="6" cy="-3" r="2"/><circle cy="5" r="2"/></g></g></g>`
 const road=(type,box,d)=>`<svg class="termRoad ${type}" viewBox="${box}" preserveAspectRatio="none" aria-hidden="true">
 ${[32,26,3].map((size,j)=>`<path d="${d}" stroke-width="${size}" vector-effect="non-scaling-stroke" class="lane${j}"/>`).join('')}${traveller.replace('ROAD',d)}</svg>`
 return `<div class="bend bend${i}" aria-hidden="true">${road('wide','0 0 140 120','M0 0 C115 0 25 120 140 120')}${road('narrow','0 0 200 92','M0 0 C0 65 200 27 200 92')}<span>★</span></div>`
}
function recentRound(){
 const runs=[...pv.pendingRounds(),...farm.pendingRounds()]
 const r=game.round
 if(r&&!r.done)runs.push({name:gameName()+' · '+t('Mission ','මෙහෙයුම ')+(r.m+1),at:r.updated||0,question:r.index+1,page:6})
 return runs.sort((a,b)=>b.at-a.at)[0]
}
function continueJourney(){
 const run=recentRound()
 if(!run){refreshJourney();return}
 run.open?.()
 go(run.page)
}
function journeyAction(){
 const run=recentRound()
 if(!run)return ''
 return `<button class="jumpBack" onclick="continueJourney()"><span class="playMark" aria-hidden="true">▶</span><span><b>${t('Continue playing','නැවත ක්‍රීඩා කරමු')}</b><small>${esc(run.name)} · ${run.practice?t('Practice · ','පුහුණුව · '):''}${t('Question ','ප්‍රශ්නය ')}${run.question}</small></span></button>`
}
function termStats(){
 const [done,count]=Object.values(availableGames()).reduce(([d,c],[a,b])=>[d+a,c+b],[0,0])
 const pct=Math.round(100*done/count)
 return `<span class="termStats"><span><b>★ ${done}/${count}</b> ${t('games','ක්‍රීඩා')} <b>${pct}%</b></span><progress aria-label="${t('First term progress','පළමු වාරයේ ප්‍රගතිය')}" max="${count}" value="${done}"></progress></span>`
}
function refreshJourney(){
 if(page!==0)return
 const action=$('#journeyAction'),stats=$('#firstStats')
 if(action)action.innerHTML=journeyAction()
 if(stats)stats.innerHTML=termStats()
}
function challengeDay(date=new Date()){
 const [year,month,day]=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Colombo',year:'numeric',month:'2-digit',day:'2-digit'}).format(date).split('-')
 return Math.floor(Date.UTC(+year,+month-1,+day)/86400000)
}
// A date seed keeps the class on the same problem across devices and retries.
function dailyRandom(seed){
 let state=seed
 return limit=>{
  state=(state+0x6d2b79f5)|0
  let x=Math.imul(state^(state>>>15),state|1)
  x^=x+Math.imul(x^(x>>>7),x|61)
  return Math.floor(((x^(x>>>14))>>>0)/4294967296*limit)
 }
}
function dailyType(day){
 function shuffleBlock(block){
  const pick=dailyRandom(block^0x234abc),order=Array.from({length:10},(_,i)=>i)
  for(let i=9;i>0;i--){
   const j=pick(i+1)
   ;[order[i],order[j]]=[order[j],order[i]]
  }
  return order
 }
 const block=Math.floor(day/10),order=shuffleBlock(block)
 if(order[0]===shuffleBlock(block-1)[9]) [order[0],order[1]]=[order[1],order[0]]
 return order[day-block*10]
}
function refreshDaily(){
 const slot=document.getElementById('dailySlot')
 if(slot&&slot.firstElementChild?.dataset.day!==String(challengeDay()))slot.innerHTML=dailyCard()
}
function scheduleDaily(){
 // Next midnight in Sri Lanka (UTC+05:30).
 setTimeout(()=>{refreshDaily();scheduleDaily()},86400000-(Date.now()+19800000)%86400000+100)
}
scheduleDaily()
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDaily()})
function dailyProblem(day){
 const pick=dailyRandom(day)
 const a=12+pick(77),b=3+pick(16),c=1234+pick(6400),d=154+pick(900)
 const digit=1+pick(9),n=a*1000+digit*100+pick(100)
 switch(dailyType(day)){
 case 5:return [t(`A shop sells ${b} notebooks for Rs. ${fmt(a*b)} altogether. Each notebook costs the same. How many rupees does one notebook cost?`,`එකම මිලට ඇති අභ්‍යාස පොත් ${b}ක මුළු මිල රු. ${fmt(a*b)}කි. එක් පොතක මිල රුපියල් කීයද?`),a,`${fmt(a*b)} ÷ ${b}`]
 case 6:return [t(`A farmer packs ${b} crates with ${a} oranges in each. After selling ${a} oranges, how many are left?`,`ගොවියෙක් පෙට්ටි ${b}කට දොඩම් ගෙඩි ${a} බැගින් ඇසිරුවා. ඉන් දොඩම් ගෙඩි ${a}ක් විකිණූ පසු ඉතිරි වූ දොඩම් ගෙඩි ගණන කීයද?`),a*b-a,`(${a} × ${b}) − ${a}`]
 case 7:return [t(`A school orders ${a} packets of 100 sheets of paper each. How many sheets will it receive?`,`පාසලකට කඩදාසි පැකට් ${a}ක් ඇණවුම් කළා. එක් පැකට්ටුවක කඩදාසි කොළ 100ක් තිබෙනවා. පාසලට ලැබෙන මුළු කඩදාසි කොළ ගණන කීයද?`),a*100,`${a} × 100`]
 case 8:return [t(`A library has ${fmt(c)} books. How many more books does it need to reach 10 000?`,`පුස්තකාලයක පොත් ${fmt(c)}ක් තිබෙනවා. පොත් ගණන 10 000ක් වීමට තවත් පොත් කීයක් අවශ්‍යද?`),10000-c,`10 000 − ${fmt(c)}`]
 case 9:return [t(`A video has ${a} million views. Write the number of views in digits.`,`වීඩියෝවක් නැරඹූ වාර ගණන මිලියන ${a}කි. එම සංඛ්‍යාව ඉලක්කම්වලින් ලියන්න.`),a*1000000,`${a} × 1 000 000`]
 case 0:return [t(`The school library has ${fmt(c)} books. It receives ${fmt(d)} more. How many books does it have now?`,`පාසල් පුස්තකාලයේ පොත් ${fmt(c)}ක් තිබුණා. තවත් පොත් ${fmt(d)}ක් ලැබුණා. දැන් පොත් කීයක් තිබෙනවාද?`),c+d,`${fmt(c)} + ${fmt(d)}`]
 case 1:return [t(`A farmer picked ${fmt(c)} mangoes and sold ${fmt(d)} of them. How many are left?`,`ගොවියෙක් අඹ ගෙඩි ${fmt(c)}ක් කඩා ඉන් ${fmt(d)}ක් විකුණුවා. අඹ ගෙඩි කීයක් ඉතිරි වුණාද?`),c-d,`${fmt(c)} − ${fmt(d)}`]
 case 2:return [t(`Each box holds ${a} pencils. How many pencils are in ${b} full boxes?`,`එක් පෙට්ටියක පැන්සල් ${a}ක් තිබෙනවා. එවැනි පෙට්ටි ${b}ක පැන්සල් කීයක් තිබෙනවාද?`),a*b,`${a} × ${b}`]
 case 3:return [t(`A teacher shares ${fmt(a*b)} stickers equally among ${b} students. How many stickers does each student get?`,`ගුරුවරයෙක් ස්ටිකර් ${fmt(a*b)}ක් සිසුන් ${b} දෙනකු අතර සමසේ බෙදා දුන්නා. එක් සිසුවකුට ලැබුණු ස්ටිකර් ගණන කීයද?`),a,`${fmt(a*b)} ÷ ${b}`]
 default:return [t(`In the number ${fmt(n)}, what value does the digit in the hundreds place represent?`,`${fmt(n)} යන සංඛ්‍යාවේ සියස්ථානයේ ඇති ඉලක්කමෙන් නිරූපණය වන අගය කීයද?`),digit*100,`${digit} × 100`]
 }
}
const dailyKey=()=>'dp.daily.v2.'+school.me.id
let solvedToday=null
function dailyCard(){
 const day=challengeDay(),[question,answer,work]=dailyProblem(day)
 let solved=solvedToday===day
 try{solved=solved||localStorage.getItem(dailyKey())===String(day)}catch{}
 return `<div data-day="${day}" class="dailyQuest ${solved?'solved':''}"><div class="dailySeal" aria-hidden="true">${solved?'★':'?'}</div>
 <div><b>${t('Daily challenge','අද දවසේ අභියෝගය')}</b><p>${question}</p>
 ${solved?`<div role="status" class="dailyWin">${t('Well done!','හරිම අගෙයි!')} ${work} = ${fmt(answer)} ✓</div>`:
 `<form onsubmit="checkDaily(event,${day})"><input name="answer" inputmode="numeric" required maxlength="10" pattern="[0-9 ]+" autocomplete="off" aria-label="${t('Your answer','ඔබේ පිළිතුර')}" placeholder="${t('Your answer','ඔබේ පිළිතුර')}"><button>${t('Check','පරීක්ෂා කරන්න')}</button></form><small role="status" id="dailyFeedback">${t('Just for fun · Try as often as you like.','විනෝදයට පමණයි · කැමති වාර ගණනක් උත්සාහ කරන්න.')}</small>`}</div></div>`
}
function checkDaily(event,day){
 event.preventDefault()
 if(day!==challengeDay()){$('#dailySlot').innerHTML=dailyCard();return}
 const input=event.target.elements.answer,answer=input.value.replaceAll(' ','')
 if(!answer||Number(answer)!==dailyProblem(day)[1]){
 $('#dailyFeedback').textContent=t('Try again. Read the question once more.','ප්‍රශ්නය නැවත කියවා තවත් වරක් උත්සාහ කරන්න.')
 input.select();return
 }
 solvedToday=day
 try{localStorage.setItem(dailyKey(),String(day))}catch{}
 $('#dailySlot').innerHTML=dailyCard()
}
function home(grade){
 const first=school.me?.name?.trim().split(/\s+/)[0]||''
 const hello=first?t('Hi, '+first+'!','ආයුබෝවන්, '+first+'!'):t('Welcome!','ආයුබෝවන්!')
 const tree=syllabus()
 const stages=tree[1][1].map((id,i)=>`<div class="stop rise" style="animation-delay:${i*.13}s"><button class="trailCard" onclick="go(${id})">
 ${termArt(i)}<span class="badge" aria-hidden="true">0${i+1}</span>
 <span class="termName"><span>${tree[id][0]}<small>${i?t('Coming soon','ළඟදීම'):t('3 modules','මොඩියුල 3ක්')}</small>${i?'':'<span id="firstStats">'+termStats()+'</span>'}</span><span class="openTerm" aria-hidden="true">→</span></span></button></div>${i<2?connector(i):''}`).join('')
 return `<div class="adventureHome"><div class="summit"><div class="rise intro">
 <strong>${grade}</strong><div class="hello">${esc(hello)} 👋</div><h1>${t('Maths','ගණිත')} <span>${t('Adventure','චාරිකාව')}</span></h1>
 <p>${t('Welcome, young explorers, to your Grade 6 maths adventure!','6 ශ්‍රේණියේ රසවත් ගණිත චාරිකාවට පුංචි ඔයාලාව සාදරයෙන් පිළිගන්නවා!')}</p><div id="journeyAction">${journeyAction()}</div></div>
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
          <g class="float" style="animation-delay: -1.2s"><rect x="420" y="196" width="56" height="56" rx="14" fill="#2b3f66"></rect><text x="448" y="236">7</text></g>
          <g class="float" style="animation-delay: -2.1s"><circle cx="100" cy="200" r="26" fill="#8a5cd6"></circle><text x="100" y="211">+</text></g>
          <g class="float" style="animation-delay: -.6s"><circle cx="540" cy="232" r="24" fill="#d9467a"></circle><text x="540" y="243">÷</text></g>
        </g><g transform="translate(428 341) scale(.82)">
<ellipse cy="78" rx="78" ry="10" fill="#103f38" opacity=".28"/>
<path fill="#ff8933" d="M22 61Q65 65 77 9Q105 83 22 74Z"/><path fill="#fff5dc" d="M63 40Q75 26 77 9Q87 32 81 47L73 40 70 48Z"/>
<rect x="-42" y="1" width="79" height="61" fill="#214568" rx="16"/>
<path stroke="#423039" stroke-width="19" stroke-linecap="round" d="M-15 52v17m30-17v17"/>
<path fill="#ff8a39" d="M-24 0Q-60 82 0 61Q60 82 24 0Z"/>
<ellipse cy="41" rx="19" ry="21" fill="#fff4db"/>
<g class="paw"><path stroke="#fa832c" fill="none" stroke-width="17" stroke-linecap="round" d="M-25 31Q-57 38-65 9"/><circle cx="-65" cy="9" r="12" fill="#533644"/></g>
<path d="M-36 8Q0 29 36 8L30 25 18 26 25 46 5 35-30 25Z" fill="#ffbf25"/>
<path fill="#fc832a" d="M-55-7L-53-78Q-31-75-21-56Q0-62 21-56Q34-76 53-78L55-7Q0 45-55-7Z"/>
<path fill="#ad4832" d="M-47-67L-45-37-29-51ZM47-67L45-37 29-51Z"/>
<path fill="#fff4db" d="M-55-7Q-34-28 0-6Q34-28 55-7Q0 45-55-7Z"/>
<g fill="#29243a"><ellipse cx="-23" cy="-23" rx="5" ry="8"/><ellipse cx="23" cy="-23" rx="5" ry="8"/><path d="M-9-8Q0-13 9-8Q0 8-9-8Z"/></g>
<path stroke="#3f2832" stroke-width="3" fill="none" d="M-10 1Q0 12 10 1"/>
</g></svg></div>
 <h2>${t('Your learning trail','ඔබේ ඉගෙනුම් මාවත')}</h2><div class="trailStops">${stages}</div><div id="dailySlot">${dailyCard()}</div></div>`
}
let lastView=-1
function animateView(){
 const changed=lastView!==page
 if(changed&&lastView!=null&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
 document.getElementById('dpRoute')?.animate?.([{transform:'scaleX(0)',opacity:1},{transform:'scaleX(1)',opacity:1,offset:.75},{transform:'scaleX(1)',opacity:0}],{duration:390,easing:'ease-out'})
 lastView=page
 if(!changed||page===0||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const main=$('main')
 main.animate?.([{opacity:.45,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:290,easing:'ease-out'})
 const items=main.querySelectorAll?.(':scope > article, .selectGrid > button, .farmWorld .zone, .leList article, :scope > .panel > h2')
 Array.from(items||[]).slice(0,12).forEach((item,i)=>item.animate?.(
  [{opacity:0,transform:'translateY(12px) scale(.985)'},{opacity:1,transform:'none'}],
  {duration:320,delay:Math.min(i,6)*48,easing:'cubic-bezier(.2,.7,.3,1)',fill:'backwards'}))
}
function playToolbar(){
 return `<div class="playToolbar"><button type="button" onclick="toggleSound()" aria-pressed="${soundOn}">${soundOn?t('🔊 Sound on','🔊 හඬ සක්‍රියයි'):t('🔇 Sound off','🔇 හඬ අක්‍රියයි')}</button><button class="focusToggle" type="button" onclick="togglePlayFocus()" aria-pressed="false">${t('⛶ Focus mode','⛶ අවධානය යොමු කරමු')}</button></div>`
}
function questionRail(index,flags,handler){
 const first=Math.max(0,Math.min(index-2,flags.length-5))
 const count=flags.filter(Boolean).length
 const answered=t('Answered','පිළිතුරු දුන් ගණන')
 return `<div class="questionRail">
 <div class="railLabels"><b>${t('Question','ප්‍රශ්නය')} ${index+1} / ${flags.length}</b><span>${answered} · <b class="answeredNow">${count}</b></span></div>
 <progress aria-label="${answered}" max="${flags.length}" value="${count}"></progress>
 <div class="questionDots" id="roundNumbers">${flags.map((yes,j)=>`<button type="button" onclick="${handler}(${j})" data-near="${j>=first&&j<first+5}" aria-label="${t('Question','ප්‍රශ්නය')} ${j+1}${yes?' ✓':''}" ${index===j?'aria-current="step"':''} class="${yes?'answered':''}">${j+1}</button>`).join('')}</div>${flags.length>5?`<button class="allNumbers" type="button" aria-controls="roundNumbers" aria-expanded="false" onclick="toggleQuestions(this)">${t('Show all','සියල්ල පෙන්වන්න')}</button>`:''}</div>`
}
function updateRail(index,flags){
 const rail=$('main').querySelector?.('.questionRail')
 if(!rail)return
 const count=flags.filter(Boolean).length
 rail.querySelector('progress').value=count
 rail.querySelector('.answeredNow').textContent=count
 const dot=rail.querySelectorAll('button')[index]
 dot.classList.toggle('answered',flags[index])
 dot.setAttribute('aria-label',t('Question','ප්‍රශ්නය')+' '+(index+1)+(flags[index]?' ✓':''))
}
let playFocused=false,ownsFullscreen=false,previousPrompt=''
function focusLabel(){
 const btn=$('main').querySelector?.('.focusToggle')
 if(btn){
 btn.textContent=playFocused?t('↙ Exit focus','↙ සාමාන්‍ය තිරයට'):t('⛶ Focus mode','⛶ අවධානය යොමු කරමු')
 btn.setAttribute('aria-pressed',String(playFocused))
 }
}
function leavePlayFocus(){
 playFocused=false
 root.classList?.remove('playFocused')
 if(ownsFullscreen&&document.fullscreenElement===root)document.exitFullscreen().catch(()=>{})
 ownsFullscreen=false
 focusLabel()
}
function togglePlayFocus(){
 if(playFocused){leavePlayFocus();return}
 playFocused=true
 root.classList.add('playFocused')
 focusLabel()
 window.scrollTo(0,0)
 if(document.fullscreenEnabled&&!document.fullscreenElement){
 ownsFullscreen=true
 root.requestFullscreen().then(()=>{if(!playFocused&&document.fullscreenElement===root)document.exitFullscreen().catch(()=>{})}).catch(()=>{ownsFullscreen=false})
 }
}
document.addEventListener('fullscreenchange',()=>{if(ownsFullscreen&&!document.fullscreenElement)leavePlayFocus()})
document.addEventListener('keydown',e=>{if(playFocused&&e.key==='Escape')leavePlayFocus()})
function syncPlay(){
 const panel=$('main').querySelector?.('.playing')
 if(!panel){
 if(previousPrompt)$('main').querySelector?.('.roundSummary')?.scrollIntoView({block:'start'})
 if(playFocused)leavePlayFocus()
 previousPrompt=''
 return
 }
 focusLabel()
 panel.querySelectorAll('.choices button').forEach(button=>button.setAttribute('aria-pressed',String(button.classList.contains('chosen'))))
 const prompt=panel.querySelector('.playPrompt')
 const key=page+'-'+panel.querySelector('.questionDots [aria-current]')?.textContent+'-'+prompt?.textContent
 if(key!==previousPrompt){
 const top=panel.getBoundingClientRect().top
 if(top<0||top>window.innerHeight*.55)panel.scrollIntoView({block:'start'})
 if(prompt&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)prompt.animate?.([{opacity:.6,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:185})
 previousPrompt=key
 }
}
function celebrateRound(){
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!document.createElement)return
 const box=document.createElement('div')
 box.className='roundBurst'
 box.setAttribute('aria-hidden','true')
 box.innerHTML=Array.from({length:18},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${i%5*.07}s;color:${['#ecaa27','#22b8a1','#ab85f7','#ff8262'][i%4]}">${i%2?'★':'✦'}</i>`).join('')
 document.body.appendChild(box)
 setTimeout(()=>box.remove(),1700)
}
function render() {
  refreshTheme()
  root.lang = si ? 'si' : 'en'
  const labels = [t('Home','මුල් පිටුව'), t('Games','ක්‍රීඩා'), t('My progress','මගේ ප්‍රගතිය')]
  const teacherRoute=school.me?.teacher && /^#(teacher-dashboard|student-results\/[a-f0-9-]{36})$/.test(location.hash)
  if(teacherRoute)page=31
  shell(labels)
  if(teacherRoute){
    if(playFocused)leavePlayFocus()
    lastView=31
    school.bar()
    return school.teacherPage(location.hash.split('/')[1])
  }
  const grade = t('GRADE 6 · MATHEMATICS','6 ශ්‍රේණිය · ගණිතය')
  let html = page===0 ? home(grade) : trail(labels)
  $('main').innerHTML = html + (page===0?'':page===18||page===19?aboutPage():page<2||page===3||page===4||page>=20?coursePage():catalog())
  school.bar()
  syncPlay()
  if(typeof window.scrollY==='number')topVisibility()
  animateView()
}
restorePage()