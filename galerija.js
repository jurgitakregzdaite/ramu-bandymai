(()=>{
const d=document.querySelector('dialog'),pic=d.querySelector('img'),[close,prev,next]=d.querySelectorAll('button')
let pos=0, start=0, photos
function show(i){
 pos=(i+photos.length)%photos.length
 const a=photos[pos]
 pic.src=a.href
 pic.alt=a.querySelector('img')?.alt||a.textContent
 d.querySelector('span').textContent=pic.alt+' · '+(pos+1)+' / '+photos.length
}
document.querySelectorAll('.plates [data-set]').forEach(a=>a.onclick=e=>{
 if(!d.showModal||e.ctrlKey||e.metaKey)return
 e.preventDefault()
 photos=[...a.closest('ul').querySelectorAll('a')]
 show(photos.indexOf(a))
 d.showModal()
})
close.onclick=()=>d.close()
prev.onclick=()=>show(pos-1)
next.onclick=()=>show(pos+1)
d.onkeydown=e=>{if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()}
pic.ontouchstart=e=>start=e.touches[0].clientX
pic.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>55)show(pos-Math.sign(dx))}
})()
