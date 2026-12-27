import React from 'react'
import {createRoot} from 'react-dom/client'
import {createPortal} from 'react-dom'
import Dock from './Dock.jsx'
import ClickSpark from './ClickSpark.jsx'
import GradientText from './GradientText.jsx'
import HalftoneReveal from './HalftoneReveal.jsx'
import './touch.css'

const host=document.createElement('div')
host.id='trailUI'
document.body.append(host)
const reactRoot=createRoot(host), spark=React.createRef()
const phone=matchMedia('(max-width:900px)'), quiet=matchMedia('(prefers-reduced-motion:reduce)')
const paths=[
 'M3 11 12 3l9 8v10h-6v-7H9v7H3Z',
 'M8 6h8q4 0 5 6l1 6q0 4-4 1l-3-3H9l-3 3q-4 3-4-1l1-6q1-6 5-6ZM6 11h4m-2-2v4m7-1h.4m2-2h.4',
 'M2 21q10-6 20 0M10 18q4-6 3-11M13 7Q5 2 3 10l10-3q-8 0-6 6l6-6q6 1 6 6l-6-6q3-6 9-1l-9 1q-1-6-7-4',
 'M4 20v-5h3v5Zm7 0V9h3v11Zm7 0V4h3v16ZM3 10l6-6',
 'M4 6h16M4 12h16M4 18h16'
]
function Portrait({src,small,sinhala,controls}){
 const [ready,setReady]=React.useState(false)
 const [photo,setPhoto]=React.useState(false)
 return <>
   <HalftoneReveal src={src} mode="mono" shape="dot" cellSize={small?3:4}
     angle={45} inkColor="#f4f1ea" paperColor="#0b0b0c" revealRadius={small?115:160}
     linger={0.9} onReady={setReady} className={ready&&!photo?'printed':''}/>
   {ready&&controls&&createPortal(
    <div className="portraitMode" role="group" aria-label={sinhala?'ඡායාරූපය පෙන්වන ආකාරය':'Portrait style'}>
     <button type="button" aria-pressed={photo} onClick={()=>setPhoto(true)}>{sinhala?'මුල් ඡායාරූපය':'Original photo'}</button>
     <button type="button" aria-pressed={!photo} onClick={()=>setPhoto(false)}>{sinhala?'තිත් රටාව':'Dot effect'}</button>
    </div>,controls)}
 </>
}
function refresh(){
 if(typeof page==='undefined')return
 const dark=document.documentElement.dataset.theme==='dark'
 const labels=si?['මුල','ක්‍රීඩා','දූපත','ප්‍රගතිය','තවත්']:['Home','Games','Island','Progress','More']
 const active=page===0?0:page===32?2:page===2?3:[18,19,31].includes(page)?4:1
 const title=document.querySelector('#trailTitle')
 if(title&&!title.dataset.ready){title.textContent="";title.dataset.ready="1"}
 const size=Math.min(innerHeight<510?50:68,Math.max(48,Math.floor((innerWidth-52)/5)))
 const items=labels.map((label,i)=>({
   label,active:i===active,className:i===active?'here':'',
   icon:<span className="navGlyph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[i]}/></svg><span>{label}</span></span>,
   onClick:()=>i===4?drawerOpen():go([0,1,32,2][i])
 }))
 const portrait=document.querySelector('.teacherPhoto')
 const src=portrait?.querySelector('img')?.src
 reactRoot.render(<>
 {src&&!quiet.matches&&createPortal(<Portrait controls={document.getElementById('portraitControls')} src={src} small={innerWidth<=730} sinhala={si}/>,portrait)}
 {phone.matches&&page!==31&&<nav id="trailNav" aria-label={si?'ප්‍රධාන මෙනුව':'Main navigation'}>
 <Dock items={items} theme={dark?'dark':'light'} baseItemSize={size} gap={3} panelHeight={size+12} magnification={size+(quiet.matches?0:4)} showLabels={false} bounce={!quiet.matches} tiles={false} showIndicators={false}/>
 </nav>}
 {title&&createPortal(<GradientText colors={dark?['#7ae9d4','#ffe396','#9dd1ff']:['#08675e','#4351b1','#9c3e14']} animationSpeed={10}>{si?'චාරිකාව':'Adventure'}</GradientText>,title)}
 {!quiet.matches&&<ClickSpark ref={spark} sparkColor={['#ed9b1b','#12a891','#7357cc']} sparkCount={9} shape="star" sparkSize={9} sparkRadius={46} duration={520} className="successSpark"/>}
 </>)
}
window.addEventListener('trail-view',refresh)
window.addEventListener('trail-win',()=>requestAnimationFrame(()=>{
 const el=document.querySelector('.ftReview:not(.again),.dailyWin')
 if(!el||quiet.matches)return
 const r=el.getBoundingClientRect()
 spark.current?.spark(r.left+r.width/2,r.top+15)
}))
for(const media of [phone,quiet])media.addEventListener('change',refresh)
window.addEventListener('resize',refresh)
new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
refresh()
