// Adapted from React Bits Magic Bento by David Haz. See js/trail-ui-NOTICES.txt.
// Use the existing keyboard-native buttons and the app's view lifecycle.
(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const clamp=(v,min,max)=>Math.min(max,Math.max(min,v))
 let stop=()=>{}
 function mount(){
  stop()
  const grid=document.querySelector('main .selectGrid')
  if(!grid||![3,4,22,23].includes(page))return
  const cards=[...grid.querySelectorAll('.coursePick')]
  if(!cards.length)return
  grid.classList.add('mathBento')
  const controller=new AbortController()
  const on=(el,event,fn)=>el.addEventListener(event,fn,{passive:true,signal:controller.signal})
  const active=new Set()
  let raf=0,last=0
  function draw(now){
   raf=0
   const dt=Math.min(.05,(now-last)/1000||.016)
   last=now
   for(const s of active){
    const {card,x,y,width,height}=s
    const inside=s.inside&&!motion.matches
    const u=clamp(x/Math.max(1,width),0,1)-.5
    const v=clamp(y/Math.max(1,height),0,1)-.5
    const targets=inside?[-v*4,u*4]:[0,0]
    const steps=Math.max(1,Math.ceil(dt*240)),h=dt/steps
    let moving=false
    for(let i=0;i<2;i++){
     for(let j=0;j<steps;j++){
      s.speed[i]+=(170*(targets[i]-s.rot[i])-20*s.speed[i])*h
      s.rot[i]+=s.speed[i]*h
     }
     if(Math.abs(s.speed[i])>.02||Math.abs(s.rot[i]-targets[i])>.005)moving=true
    }
    card.style.setProperty('--mx',x+'px')
    card.style.setProperty('--my',y+'px')
    card.style.setProperty('--rx',s.rot[0]+'deg')
    card.style.setProperty('--ry',s.rot[1]+'deg')
    if(!moving)active.delete(s)
   }
   if(active.size)raf=requestAnimationFrame(draw)
  }
  function wake(s){active.add(s);if(!raf)raf=requestAnimationFrame(draw)}
  for(const card of cards){
   const s={card,rot:[0,0],speed:[0,0],inside:false,x:0,y:0,width:1,height:1}
   function move(e){
    if(motion.matches||e.pointerType==='touch')return
    const rect=card.getBoundingClientRect()
    Object.assign(s,{x:e.clientX-rect.left,y:e.clientY-rect.top,width:rect.width,height:rect.height,inside:true})
    card.classList.add('lit');wake(s)
   }
   function leave(){s.inside=false;card.classList.remove('lit');wake(s)}
   on(card,'pointerenter',move);on(card,'pointermove',move)
   on(card,'pointerleave',leave);on(card,'pointercancel',leave)
   on(card,'pointerdown',e=>{
    if(motion.matches||e.button!==0||!e.isPrimary)return
    const rect=card.getBoundingClientRect()
    const ring=document.createElement('span')
    ring.className='mathWave';ring.setAttribute('aria-hidden','true')
    ring.style.left=e.clientX-rect.left+'px';ring.style.top=e.clientY-rect.top+'px'
    card.appendChild(ring)
    setTimeout(()=>ring.remove(),550)
   })
  }
  stop=()=>{controller.abort();cancelAnimationFrame(raf);active.clear();stop=()=>{}}
 }
 window.addEventListener('trail-view',mount)
 if(document.querySelector('main .coursePick'))mount()
})()
