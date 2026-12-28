const reel=document.querySelector('.reel')
if(reel){
 const controls=document.querySelector('.controls')
 controls.hidden=false
 controls.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
 const max=reel.scrollWidth-reel.clientWidth
 const step=reel.children[1].offsetLeft-reel.children[0].offsetLeft
 reel.scrollTo({left:i?(reel.scrollLeft>=max-2?0:reel.scrollLeft+step*2):(reel.scrollLeft<=2?max:reel.scrollLeft-step*2),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 })
}
const photos=[...document.querySelectorAll('figure img')].filter(img=>!img.closest('a'))
if(photos.length){
 const d=document.createElement('dialog')
 d.setAttribute('aria-label','Photograph')
 d.innerHTML='<img alt=""><p aria-live="polite"></p><button aria-label="Previous">←</button><button aria-label="Close">×</button><button aria-label="Next">→</button>'
 document.body.append(d)
 let n
 function show(i){
 n=(i+photos.length)%photos.length
 const src=photos[n],img=d.querySelector('img')
 img.src=src.src;img.alt=src.alt
 d.querySelector('p').textContent=(n+1)+' / '+photos.length+' · '+(src.closest('figure').querySelector('figcaption')?.textContent||src.alt)
 }
 photos.forEach((img,i)=>{
 const b=document.createElement('button')
 b.className='zoom';b.setAttribute('aria-label','Enlarge '+img.alt)
 img.before(b);b.append(img);b.onclick=()=>{show(i);d.showModal()}
 })
 d.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>i===1?d.close():show(n+i-1))
 d.onclick=e=>{if(e.target===d)d.close()}
 d.onkeydown=e=>{if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1)}
}

// Keep native pinch-to-zoom and vertical scrolling available.
const viewer=document.querySelector('dialog')
if(viewer){
 let origin=null
 viewer.addEventListener('touchstart',e=>{
   origin=e.touches.length===1?e.touches[0]:null
 },{passive:true})
 viewer.addEventListener('touchend',e=>{
   if(!origin||e.touches.length)return
   const dx=e.changedTouches[0].clientX-origin.clientX
   const dy=e.changedTouches[0].clientY-origin.clientY
   origin=null
   if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5)
     viewer.querySelector(dx<0?'[aria-label="Next"]':'[aria-label="Previous"]').click()
 },{passive:true})
}
