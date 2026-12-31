import {dock} from './dock.ts'
export {dock}
import css from './glass.css?raw'
import {flow,finish} from './flow.js'
import {installPressure} from './pressure.js'
import {stretchWindow,resetEdge} from './magnet.js'
import {liquidResize} from './resize.ts'
export {cursor} from './cursor.ts'
export {melt} from './melt.ts'
export {finish}

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const get=el=>typeof el==='string'?document.querySelector(el):el
const clamp=(n,min,max)=>Math.max(min,Math.min(n,max))
const bindings=new WeakMap()
const rangeControls=new WeakSet()
let initialized=false

export function depth(target,amount=6){
  const el=get(target)
  const n=clamp(Math.round(Number(amount)||0),0,32)
  const layers=[]
  for(let i=1;i<=n;i++){
    const shade=30+Math.round(i/n*35)
    layers.push('calc(var(--fl-side-x,0px) * '+i+') calc(var(--fl-side-y,1px) * '+i+') 0 color-mix(in srgb,var(--fluid-side,var(--fluid-color,#216bff)),#071534 '+shade+'%)')
  }
  if(n)el.dataset.fluidDepth=String(n)
  else el.removeAttribute('data-fluid-depth')
  el.style.setProperty('--fl-layers',layers.join(',')||'0 0 transparent')
}

export function tilt(target,degrees=12){
  const el=get(target)
  el.dataset.fluidTilt=String(clamp(Number(degrees)||0,0,45))
  return ()=>{el.removeAttribute('data-fluid-tilt');rest(el)}
}
function rest(el){
  el.style.removeProperty('--fl-side-x')
  el.style.removeProperty('--fl-side-y')
  el.style.removeProperty('--fl-rx')
  el.style.removeProperty('--fl-ry')
}
function move(e){
  if(reduced.matches||e.pointerType==='touch')return
  const el=e.target.closest?.('[data-fluid-tilt],.fl-button')
  if(!el)return
  const r=el.getBoundingClientRect()
  if(!r.width||!r.height)return
  const x=clamp((e.clientX-r.left)/r.width,0,1),y=clamp((e.clientY-r.top)/r.height,0,1)
  el.style.setProperty('--fl-light-x',x*100+'%')
  el.style.setProperty('--fl-light-y',y*100+'%')
  if(el.hasAttribute('data-fluid-tilt')){
    const angle=Number(el.dataset.fluidTilt||12)
    el.style.setProperty('--fl-side-x',((1-2*x)*angle/26)+'px')
    el.style.setProperty('--fl-side-y',(1+(1-2*y)*angle/35)+'px')
    el.style.setProperty('--fl-rx',(1-2*y)*angle+'deg')
    el.style.setProperty('--fl-ry',(2*x-1)*angle+'deg')
  }
}
export function resize(target,change){
  const el=get(target)
  resetEdge(el)
  const before=el.getBoundingClientRect()
  change(el)
  const expand=el.getBoundingClientRect().width>before.width
  if(el.matches('.fl-glass'))stretchWindow(el,expand)
  return liquidResize(el,before,expand)
}
function place(button,el,side){
  if(!side)return
  const r=button.getBoundingClientRect()
  const w=el.offsetWidth,h=el.offsetHeight
  const up=side==='top'||(side==='auto'&&innerHeight-r.bottom<h+22&&r.top>innerHeight-r.bottom)
  el.style.left=clamp(r.left+(r.width-w)/2,12,innerWidth-12-w)+'px'
  el.style.top=clamp(up?r.top-h-10:r.bottom+10,12,innerHeight-12-h)+'px'
}
export function bind(trigger,target,options={}){
  const button=get(trigger),el=get(target)
  if(!el||!button)throw Error('Fluid: elemento ou acionador ausente')
  if(bindings.has(el))return bindings.get(el)
  const dropdown=el.matches('.fl-dropdown')
  const side=options.placement??button.dataset.fluidPlacement??(dropdown?'auto':null)
  const outside=options.outside??dropdown
  let opened=!el.hidden,resolveLast,waiting
  const sync=()=>button.setAttribute('aria-expanded',String(opened))
  if(el.id)button.setAttribute('aria-controls',el.id)
  sync()
  function change(next){
    if(next===opened)return waiting||Promise.resolve(true)
    if(!el.isConnected||!button.isConnected)return Promise.resolve(false)
    resolveLast?.(false)
    opened=next
    sync()
    resetEdge(el)
    resetEdge(button)
    if(next){el.hidden=false;place(button,el,side)}
    const result=new Promise(resolve=>resolveLast=resolve)
    waiting=result
    const duration=Number(options.duration??el.dataset.fluidDuration)
    const fluidity=Number(options.fluidity??el.dataset.fluidity??1)
    flow(el,button,!next,()=>{
      el.hidden=!next
      waiting=null
      resolveLast(true)
      resolveLast=null
      if(!next&&document.activeElement===document.body)button.focus({preventScroll:true})
      el.dispatchEvent(new CustomEvent(next?'fluid:open':'fluid:close',{bubbles:true}))
    },()=>{},{
      duration:Number.isFinite(duration)?clamp(duration,0,10000):undefined,
      fluidity:Number.isFinite(fluidity)?clamp(fluidity,0,1.3):1,
      quality:options.quality??el.dataset.fluidQuality
    })
    return result
  }
  const api={open:()=>change(true),close:()=>change(false),toggle:()=>change(!opened),
    get isOpen(){return opened},
    destroy(){
      if(waiting)finish()
      controller.abort()
      bindings.delete(el)
      button.removeAttribute('aria-expanded')
      button.removeAttribute('aria-controls')
    }}
  const controller=new AbortController()
  const on=(node,type,fn)=>node.addEventListener(type,fn,{signal:controller.signal})
  on(button,'click',api.toggle)
  on(el,'click',e=>{if(e.target.closest('[data-fluid-close]'))api.close()})
  on(document,'keydown',e=>{
    if(opened&&e.key==='Escape'&&!e.defaultPrevented){e.preventDefault();api.close().then(ok=>{if(ok)button.focus()})}
  })
  if(outside)on(document,'pointerdown',e=>{
    if(opened&&!el.contains(e.target)&&!button.contains(e.target))api.close()
  })
  if(side){
    const position=()=>{if(opened)place(button,el,side)}
    on(window,'resize',position)
    document.addEventListener('scroll',position,{capture:true,passive:true,signal:controller.signal})
    position()
  }
  bindings.set(el,api)
  return api
}
export function init(root=document){
  if(!initialized){
    initialized=true
    const style=document.createElement('style')
    style.dataset.fluidStyles=''
    style.textContent=css
    document.head.prepend(style)
    installPressure(document,()=>!reduced.matches)
    document.addEventListener('pointerdown',e=>{
      const handle=e.target.closest?.('[data-fluid-drag]')
      const panel=handle?.closest('.fl-window')
      if(!panel||!e.isPrimary||e.button||e.target.closest('button,input,a,textarea'))return
      const r=panel.getBoundingClientRect()
      handle.setPointerCapture(e.pointerId)
      const drag=event=>{
        const x=clamp(r.x+event.clientX-e.clientX,0,innerWidth-r.width)
        const y=clamp(r.y+event.clientY-e.clientY,0,innerHeight-r.height)
        panel.style.left=x+r.width/2+'px'
        panel.style.top=y+r.height/2+'px'
      }
      handle.addEventListener('pointermove',drag)
      handle.addEventListener('lostpointercapture',()=>handle.removeEventListener('pointermove',drag),{once:true})
    })
    document.addEventListener('pointermove',move,{passive:true})
    document.addEventListener('pointerout',e=>{
      const el=e.target.closest?.('[data-fluid-tilt]')
      if(el&&!el.contains(e.relatedTarget))rest(el)
    })
  }
  for(const el of root.querySelectorAll('.fl-range')){
    const update=()=>el.style.setProperty('--fl-range',100*clamp((Number(el.value)-Number(el.min||0))/(Number(el.max||100)-Number(el.min||0)||1),0,1)+'%')
    update()
    if(!rangeControls.has(el)){el.addEventListener('input',update);rangeControls.add(el)}
  }
  for(const el of root.querySelectorAll('.fl-dock'))dock(el)
  for(const el of root.querySelectorAll('[data-fluid-depth]'))depth(el,el.dataset.fluidDepth||6)
  for(const el of root.querySelectorAll('[data-fluid-toggle]')){
    const target=document.getElementById(el.dataset.fluidToggle)
    if(target)bind(el,target)
  }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>init(),{once:true})
else init()
