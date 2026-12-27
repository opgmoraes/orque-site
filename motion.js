// The outgoing scene is inert, so navigation and the new conversation stay live.
function depart(){
 const host=demo.parentElement
 host.querySelector('.outgoing')?.remove()
 if(reduced.matches||!demo.children.length)return
 const old=demo.cloneNode(true)
 old.removeAttribute('id')
 old.removeAttribute('aria-live')
 old.setAttribute('aria-hidden','true')
 old.inert=true
 old.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'))
 old.className='outgoing'
 host.append(old)
 const animation=move(old,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-18px) scale(.97)',filter:'blur(4px)'}],260)
 animation.finished.then(()=>old.remove(),()=>old.remove())
}

;(()=>{
 const hero=$('#inicio'),intro=$('.intro'),heading=$('h1'),mark=$('.original')
 const bar=$('header'),drift=$('.drift'),light=$('.aurora'),studio=$('.studio')
 const panes=all('.glass,.dialogue,.cta')
 const clamp=n=>Math.max(0,Math.min(1,n))
 const fine=matchMedia('(hover:hover) and (pointer:fine)')
 // Keep word wrapping and the accessible heading intact during the reveal.
 function opening(){
  if(reduced.matches||location.hash&&location.hash!=='#inicio'||scrollY>80)return
  let delay=120
  move(mark,[{opacity:0,transform:'translateY(16px) scale(.78) rotate(-12deg)'},{opacity:1,transform:'scale(1.03)',offset:.7},{transform:'none'}],820)
  const textNodes=[heading.firstChild,heading.querySelector('span').firstChild]
  textNodes.forEach((node,row)=>{
   const fragment=document.createDocumentFragment()
   node.textContent.split(' ').forEach((word,i)=>{
    if(i)fragment.append(' ')
    const item=document.createElement('b')
    item.textContent=word
    fragment.append(item)
    if(row)item.style.setProperty('--offset',i*100/4+'%')
   })
   node.replaceWith(fragment)
  })
  const animations=all('h1 b').map((b,i)=>move(b,[
   {opacity:0,transform:'translateY(.34em) rotateX(-20deg)',filter:'blur(6px)'},
   {opacity:1,transform:'none',filter:'blur(0px)'}
  ],660,delay+i*50+(i>=4?70:0)))
  enter($('.intro p'),510)
  all('.actions a').forEach((a,i)=>enter(a,610+i*80))
  Promise.allSettled(animations.map(a=>a.finished)).then(()=>{
   all('h1 b').forEach(b=>b.replaceWith(b.textContent))
   heading.normalize()
  })
 }
 opening()
 let x=0,y=0,tx=0,ty=0,frame=0,dirty=true
 function render(){
  frame=0
  if(reduced.matches||document.hidden)return
  x+=(tx-x)*.105;y+=(ty-y)*.105
  const top=scrollY,h=innerHeight,small=innerWidth<=820
  const p=clamp(top/hero.offsetHeight)
  const rect=studio.getBoundingClientRect()
  const entry=clamp((h-rect.top)/(h*.56))
  const visible=p<1
  if(dirty){
   bar.classList.toggle('compact',top>54)
   hero.classList.toggle('past',!visible)
   intro.style.transform='translate3d(0,'+(p*(small?24:54))+'px,0) scale('+(1-.045*p)+')'
   studio.style.transform='translate3d(0,'+(1-entry)*30+'px,0) scale('+(1-(1-entry)*.028)+')'
   studio.style.opacity=.64+.36*entry
   dirty=false
  }
  if(visible){
   drift.style.transform='translate3d('+x*22+'px,'+(p*h*.21+y*15)+'px,0) rotate('+p*12+'deg)'
   light.style.transform='translate3d('+(-x*35)+'px,'+(-y*20-p*h*.09)+'px,0)'
  }
  if(Math.abs(tx-x)+Math.abs(ty-y)>.004)request()
 }
 function request(){if(!frame&&!reduced.matches)frame=requestAnimationFrame(render)}
 function scroll(){
  dirty=true
  if(!fine.matches)bar.style.setProperty('--beam',(50+Math.sin(scrollY/245)*42)+'%')
  request()
 }
 addEventListener('scroll',scroll,{passive:true})
 addEventListener('resize',scroll)
 document.addEventListener('visibilitychange',scroll)
 addEventListener('pointermove',e=>{
  if(!fine.matches||reduced.matches)return
  tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1
  request()
 },{passive:true})
 document.documentElement.addEventListener('pointerleave',()=>{tx=ty=0;request()})
 panes.forEach(el=>{
  function reflect(e){
   if(reduced.matches)return
   const r=el.getBoundingClientRect()
   el.style.setProperty('--beam',100*(e.clientX-r.left)/r.width+'%')
   el.style.setProperty('--light-y',100*(e.clientY-r.top)/r.height+'%')
  }
  el.addEventListener('pointermove',reflect,{passive:true})
  el.addEventListener('pointerdown',reflect,{passive:true})
 })
 document.addEventListener('pointerdown',e=>{
  const b=e.target.closest('button,a,summary,select')
  if(!b||reduced.matches||b.disabled)return
  b.classList.add('pressed')
  const release=()=>{
   b.classList.remove('pressed')
   window.removeEventListener('pointerup',release)
   window.removeEventListener('pointercancel',release)
   window.removeEventListener('blur',release)
  }
  window.addEventListener('pointerup',release)
  window.addEventListener('pointercancel',release)
  window.addEventListener('blur',release)
 },{passive:true})
 reduced.addEventListener('change',()=>{
  if(reduced.matches){
   document.getAnimations().filter(a=>a instanceof Animation&&a.effect?.target?.closest('main,header')).forEach(a=>a.cancel())
   ;[intro,studio,drift,light].forEach(el=>el.removeAttribute('style'))
   bar.classList.remove('compact')
  }
  layout();scroll()
 })
 scroll()
})()
