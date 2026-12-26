// Use four-digit numbers. Each entry creates one challenge.
const targets = [3254,6081,9470,5026,8030];

// Each round gives the left endpoint, interval size and positions in intervals.
const trails = [
  ['🔎','Missing Mark','සැඟවුණු ලකුණ','Find a number on a changing scale.','පරිමාණය අනුව නිවැරදි ස්ථානය සොයන්න.',
    [[0,1,3],[4,2,7],[10,5,5],[100,10,1],[200,25,6]]],
  ['🐸','Frog Crossing','ගෙම්බාගේ පිම්ම','Follow two jumps to the landing point.','පිමි දෙකකට පසු ගෙම්බා නවතින තැන සොයන්න.',
    [[0,1,1,4,-2],[0,1,7,-5,2],[0,2,2,5,-1],[10,5,6,-4,3],[50,10,3,-3,7]]],
  ['💎','Buried Treasure','සැඟවුණු නිධානය','Find the point halfway between two flags.','කොඩි දෙක හරි මැද ඇති ස්ථානය සොයන්න.',
    [[0,1,0,6],[2,2,2,8],[10,5,1,7],[20,10,3,7],[100,25,0,4]]]
]
const runs = trails.map(()=>({round:0, best:0, pick:null, hint:false}))
const lineTitle = () => t('Number line','සංඛ්‍යා රේඛාව')
function trailCards(){
  return '<div class="row trailHead"><h2>'+lineTitle()+'</h2><strong>'+t('15 challenges','අභියෝග 15ක්')+'</strong></div>'+
    trails.map(([icon,en,siName,desc,sdesc,levels],id)=>{
      const r=runs[id]
      const action=r.round===levels.length?t('Play again','නැවත කරමු'):r.round||r.pick!==null?t('Continue','ඉදිරියට'):t('Start','අරඹන්න')
      return `<article><div class="tile badge">${icon}</div><div><h3>${t(en,siName)}</h3>
        <p>${t(desc,sdesc)}</p><strong>${t('Best this session','මෙවර හොඳම ප්‍රතිඵලය')} · ${r.best} / ${levels.length}</strong></div>
        ${btn(action+' →','openTrail('+id+')')}</article>`
    }).join('')
}
function openTrail(id){
  if(runs[id].round===trails[id][5].length) Object.assign(runs[id],{round:0,pick:null,hint:false})
  go(4+id)
  window.scrollTo(0,0)
}
function destination(id,[start,step,a,b,c]){
  return id===0?a:id===1?a+b+c:(a+b)/2
}
function chooseTick(i){
  const id=page-4, r=runs[id], target=destination(id,trails[id][5][r.round])
  if(r.pick===target)return
  r.pick=i
  if(i===target) r.best=Math.max(r.best,r.round+1)
  render()
  document.getElementById(i===target?'trailNext':'tick'+i)?.focus({preventScroll:true})
}
function advanceTrail(){
  const id=page-4,r=runs[id]
  if(r.pick!==destination(id,trails[id][5][r.round]))return
  Object.assign(r,{round:r.round+1,pick:null,hint:false})
  render()
}
function trailView(id){
  const [icon,en,siName,,,levels]=trails[id],r=runs[id],row=levels[r.round]
  const head=`<div class="panel trail"><strong>${lineTitle()}</strong><h2>${icon} ${t(en,siName)}</h2>`
  if(!row)return head+'<p>'+t('All five solved!','අභියෝග පහම සාර්ථකයි!')+' 5 / 5</p>'+
    btn(t('Play again','නැවත කරමු'),'openTrail('+id+')')+
    btn(id===2?t('My progress','මගේ ප්‍රගතිය'):t('Next game','ඊළඟ ක්‍රීඩාව'),id===2?'go(2)':'openTrail('+(id+1)+')','go')+'</div>'
  const [start,step,a,b,c]=row, value=i=>start+i*step
  const target=destination(id,row),ok=r.pick===target
  const jump=n=>(n>0?' + ':' − ')+Math.abs(n)*step
  let question,hint,solution
  if(id===0){
    question=t('Tap the tick for ','මේ සංඛ්‍යාවට අදාළ ලකුණ තෝරන්න — ')+value(a)
    hint=t('Divide the distance between the ends by 8.','අන්ත දෙක අතර දුර 8න් බෙදන්න.')
    solution=start+' + '+a+' × '+step+' = '+value(a)
  }else if(id===1){
    question=t('Where will the frog land?','ගෙම්බා නවතින්නේ කොතැනද?')+'<br>'+value(a)+jump(b)+jump(c)+' = ?'
    hint=t('Move right for + and left for −. Start at ','+ සඳහා දකුණටත් − සඳහා වමටත් යන්න. ආරම්භය ')+value(a)
    solution=value(a)+jump(b)+' = '+value(a+b)+' · '+value(a+b)+jump(c)+' = '+value(target)
  }else{
    question=t('Tap halfway between '+value(a)+' and '+value(b)+'.',value(a)+' හා '+value(b)+' හරි මැද ලකුණ තෝරන්න.')
    hint=t('Count the gaps between flags. Move half that many from the left flag.','කොඩි අතර පරතර ගණන ගණන් කරන්න. වම් කොඩියේ සිට එයින් අඩක් දකුණට යන්න.')
    solution='('+value(a)+' + '+value(b)+') ÷ 2 = '+value(target)
  }
  const ticks=Array.from({length:9},(_,i)=>{
    const mark=ok&&i===target?icon:id===1&&i===a?'🐸':id===2&&(i===a||i===b)?'🚩':''
    const label=ok||i===0||i===8||id===1&&i===a||id===2&&(i===a||i===b)?value(i):''
    return `<button id="tick${i}" class="tick ${r.pick===i?ok?'hit':'miss':''}" ${ok?'disabled':''} onclick="chooseTick(${i})" aria-label="${t('Tick ','ලකුණ ')}${i+1} ${mark} ${label}"><span>${mark}</span><i></i><small>${label}</small></button>`
  }).join('')
  const message=ok?t('Correct! ','නිවැරදියි! ')+solution:r.pick===null?t('Select a tick on the line.','රේඛාවේ ලකුණක් තෝරන්න.'):t('You chose ','ඔබ තෝරාගත්තේ ')+value(r.pick)+t('. Try again.',' යි. නැවත උත්සාහ කරන්න.')
  return head+`<p>${t('Round','වටය')} ${r.round+1} / 5</p>
    <progress value="${r.round+Number(ok)}" max="5"></progress>
    <h3>${question}</h3><div class="track">${ticks}</div>
    <div role="status">${message}</div>`+
    (ok?`<button class="go" id="trailNext" onclick="advanceTrail()">${r.round===4?t('Finish','අවසන් කරන්න'):t('Next →','ඊළඟට →')}</button>`:
    r.hint||r.pick!==null?'<p>💡 '+hint+' · '+t('One gap','එක් පරතරයක අගය')+' = '+step+'</p>':btn(t('Hint','ඉඟියක්'),'runs[page-4].hint=true;render()','go'))+'</div>'
}
