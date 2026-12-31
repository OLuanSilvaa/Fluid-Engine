const running=new WeakMap<HTMLElement,Animation>()

export function endResize(el:HTMLElement){
  running.get(el)?.cancel()
  running.delete(el)
}

// Animate the live window after layout. A delayed wave travels across both rims.
export function liquidResize(el:HTMLElement,from:DOMRect,expand:boolean){
  endResize(el)
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const to=el.getBoundingClientRect(),w=to.width,h=to.height
  if(!w||!h||!from.width||!from.height)return
  const low=el.dataset.fluidQuality==='light'
  const frames:Keyframe[]=[]
  const count=low?12:28
  for(let i=0;i<=count;i++){
    const t=i/count
    const rest=(1-t)**3
    const wave=Math.sin(Math.PI*t)*(1-t)
    const swing=Math.sin(2*Math.PI*t)*wave*(expand?1:-1)
    const x=(from.left-to.left)*rest,y=(from.top-to.top)*rest
    const sx=1+(from.width/w-1)*rest+.054*swing
    const sy=1+(from.height/h-1)*rest-.068*swing
    const frame:Keyframe={
      transformOrigin:'0 0',
      transform:`translate(${x}px,${y}px) scale(${sx},${sy}) skewX(${swing*1.8}deg)`
    }
    if(!low){
      const r=(expand?rest:1-rest)*26
      const d=Math.min(100,h*.18)*wave
      const a=d*(1+Math.sin(6*t)*.6),b=d*(1-Math.sin(6*t)*.6)
      frame.clipPath=`path("M ${r} 0 C ${w*.38} 0 ${w*.27} ${a} ${w*.53} ${a*.65} S ${w*.75} 0 ${w-r} 0 Q ${w} 0 ${w} ${r} C ${w} ${h*.35} ${w-b*.6} ${h*.55} ${w} ${h-r} Q ${w} ${h} ${w-r} ${h} C ${w*.7} ${h} ${w*.7} ${h-b} ${w*.46} ${h-b*.65} S ${w*.25} ${h} ${r} ${h} Q 0 ${h} 0 ${h-r} C 0 ${h*.65} ${a*.7} ${h*.4} 0 ${r} Q 0 0 ${r} 0 Z")`
    }
    frames.push(frame)
  }
  const animation=el.animate(frames,{duration:low?250:expand?450:410})
  running.set(el,animation)
  animation.onfinish=()=>{if(running.get(el)===animation)running.delete(el)}
  return animation
}
