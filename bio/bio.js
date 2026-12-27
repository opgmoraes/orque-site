const motion=matchMedia('(prefers-reduced-motion: no-preference)')
const links=[...document.querySelectorAll('main a:not(.insta)')]
const depth=document.querySelector('.depth')
const defs=document.querySelector('body>svg defs')

// Both secondary actions share the same rounded lens when their sizes match.
function refraction(){
 links.forEach(a=>a.style.removeProperty('backdrop-filter'))
 defs.querySelectorAll('filter').forEach(f=>f.remove())
 if(!motion.matches||!CSS.supports('backdrop-filter','url(#bioLens)'))return
 for(const a of links.slice(1)){
  const w=a.clientWidth,h=a.clientHeight,r=Math.min(22,h/2),id='glass'+w+'x'+h
  if(!document.getElementById(id)){
   const canvas=document.createElement('canvas')
   canvas.width=w;canvas.height=h
   const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(w,h)
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const dx=x-Math.max(r,Math.min(w-r,x)),dy=y-Math.max(r,Math.min(h-r,y))
    const length=Math.hypot(dx,dy)||1
    const bend=115*Math.max(0,1-(r-length)/10)**2/length
    pixels.data.set([128-dx*bend,128-dy*bend,128,255],4*(y*w+x))
   }
   ctx.putImageData(pixels,0,0)
   defs.insertAdjacentHTML('beforeend','<filter id="'+id+'" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage href="'+canvas.toDataURL()+'" width="100%" height="100%" preserveAspectRatio="none" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="20" xChannelSelector="R" yChannelSelector="G"/></filter>')
  }
  a.style.backdropFilter='blur(14px) saturate(150%) url(#'+id+')'
 }
}
let x=0,y=0,tx=0,ty=0,frame=0
function tick(){
 frame=0
 if(!motion.matches)return
 x+=(tx-x)*.1;y+=(ty-y)*.1
 depth.style.setProperty('--dx',x+'px')
 depth.style.setProperty('--dy',y+'px')
 if(Math.abs(tx-x)+Math.abs(ty-y)>.08)frame=requestAnimationFrame(tick)
}
function aim(u,v){
 if(!motion.matches)return
 tx=u;ty=v
 if(!frame)frame=requestAnimationFrame(tick)
}
function reflect(e){
 if(!motion.matches)return
 aim((.5-e.clientX/innerWidth)*36,(.5-e.clientY/innerHeight)*28)
 const a=e.target.closest('a:not(.insta)')
 if(!a)return
 const box=a.getBoundingClientRect()
 const u=(e.clientX-box.left)/box.width,v=(e.clientY-box.top)/box.height
 a.style.setProperty('--x',100*u+'%')
 a.style.setProperty('--y',100*v+'%')
 a.style.setProperty('--rx',(0.5-v)*4+'deg')
 a.style.setProperty('--ry',(u-0.5)*4+'deg')
}
for(const type of ['pointerdown','pointermove'])document.addEventListener(type,reflect,{passive:true})
document.documentElement.addEventListener('pointerleave',()=>aim(0,0))
document.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')aim(0,0)})
document.addEventListener('pointercancel',()=>aim(0,0))
motion.addEventListener('change',()=>{
 depth.removeAttribute('style')
 links.forEach(a=>a.removeAttribute('style'))
 refraction()
})
let resize
new ResizeObserver(()=>{clearTimeout(resize);resize=setTimeout(refraction,100)}).observe(document.querySelector('main'))
document.fonts.ready.then(refraction)
