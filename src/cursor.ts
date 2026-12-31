export function cursor(root:HTMLElement,color='#101422'){
  const layer=document.createElement('div')
  if(!layer.showPopover)return ()=>{}
  layer.className='fl-cursor'
  layer.setAttribute('popover','manual')
  layer.setAttribute('aria-hidden','true')
  layer.innerHTML='<svg style="display:block;width:112px;height:112px;max-width:none;max-height:none;margin:0;padding:0;border:0;transform:none" viewBox="-56 -56 112 112"><path stroke="#ffffffbf" stroke-width="1.1"/></svg>'
  const shape=layer.querySelector('path')!
  shape.style.fill=color
  document.body.append(layer)
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let x=0,y=0,tailX=0,tailY=0,vx=0,vy=0
let frame=0,last=0,visible=false

function hide(){
  if(!visible)return
  cancelAnimationFrame(frame)
  frame=0
  visible=false
  document.documentElement.classList.remove('fl-pointer')
  layer?.hidePopover()
}

function draw(now:number){
  frame=0
  const tx=x+15,ty=y+6
  // Integrate the heavy end independently of the pointer hotspot.
  const elapsed=Math.min(.05,Math.max(0,(now-last)/1000))
  last=now
  const steps=Math.ceil(elapsed*120)
  for(let i=0;i<steps;i++){
    const dt=elapsed/steps
    vx+=((tx-tailX)*480-vx*29)*dt
    vy+=((ty-tailY)*480-vy*29)*dt
    tailX+=vx*dt
    tailY+=vy*dt
  }
  const settled=reduced.matches||Math.hypot(tx-tailX,ty-tailY)<.04&&Math.hypot(vx,vy)<1
  if(settled){tailX=tx;tailY=ty;vx=vy=0}
  const dx=tailX-x,dy=tailY-y
  const length=Math.hypot(dx,dy)
  if(length>65){
    tailX=x+dx*65/length
    tailY=y+dy*65/length
  }
  const angle=Math.atan2(dy,dx)
  const d=Math.min(length,45)
  const stretch=Math.max(0,(d-16)/29)
  const radius=7.4-stretch*1.6
  const bend=Math.max(-1,Math.min(1,(vy*Math.cos(angle)-vx*Math.sin(angle))/750))*stretch*9
  const path=shape
  // The two ends merge into one lobe when the pointer crosses the tail.
  const neck=Math.max(0,Math.min(1,(d-7)/9))
  const a=4.2+(radius-4.2)*(1-neck)
  const b=radius
  const h=neck*(4.3-.1*stretch)
  path.setAttribute('d',`M0 ${-a}
    C${d*.34} ${-a+h+bend} ${d*.62} ${-b+h+bend} ${d} ${-b}
    A${b} ${b} 0 0 1 ${d} ${b}
    C${d*.62} ${b-h+bend} ${d*.34} ${a-h+bend} 0 ${a}
    A${a} ${a} 0 0 1 0 ${-a}Z`)
  path.setAttribute('transform','rotate('+(angle*180/Math.PI)+')')
  layer.style.transform='translate3d('+(x-56)+'px,'+(y-56)+'px,0)'
  if(!settled)frame=requestAnimationFrame(draw)
}

function move(e:PointerEvent){
  if(reduced.matches||!root.contains(e.target as Node)||e.pointerType!=='mouse'||!(e.target instanceof Element)||
    e.target.closest('input,textarea,[contenteditable=true],.resize,.drawing,webview,iframe,dialog'))return hide()
  x=e.clientX;y=e.clientY
  if(!visible){
    visible=true
    tailX=x+15;tailY=y+6;vx=vy=0
    last=performance.now()
    layer.showPopover()
    document.documentElement.classList.add('fl-pointer')
    draw(last)
  }else if(!frame){
    last=performance.now()
    frame=requestAnimationFrame(draw)
  }
}

  window.addEventListener('pointermove',move,true)
  window.addEventListener('pointerdown',move,true)
  window.addEventListener('blur',hide)
  document.addEventListener('visibilitychange',hide)
  document.documentElement.addEventListener('pointerleave',hide)
  return ()=>{
  hide()
  layer.remove()
  window.removeEventListener('pointermove',move,true)
  window.removeEventListener('pointerdown',move,true)
  window.removeEventListener('blur',hide)
  document.removeEventListener('visibilitychange',hide)
  document.documentElement.removeEventListener('pointerleave',hide)
}
}
