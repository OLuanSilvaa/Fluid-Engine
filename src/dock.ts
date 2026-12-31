// Displace the entire painted face, with zero movement at both side walls.
let serial=0
const bound=new WeakSet<HTMLElement>()
export function dock(dock:HTMLElement){
  if(bound.has(dock))return
  bound.add(dock)
  const prefix='fl-lift-'+ ++serial+'-'
  const canvas=document.createElement('canvas')
  canvas.width=256
  canvas.height=1
  const ctx=canvas.getContext('2d')!
  for(let x=0;x<256;x++){
    const weight=Math.sin(Math.PI*x/255)**2
    ctx.fillStyle='rgb(128,'+Math.round(128+127*weight)+',0)'
    ctx.fillRect(x,0,1,1)
  }
  const image=canvas.toDataURL()
  const defs=document.createElementNS('http://www.w3.org/2000/svg','svg')
  defs.style.cssText='position:absolute;width:0;height:0;pointer-events:none'
  dock.append(defs)
  dock.querySelectorAll('button').forEach((button,index)=>{
    const icon=button.querySelector('i')!
    if(!icon)return
    const id=prefix+index
    const filter=document.createElementNS(defs.namespaceURI,'filter')
    filter.id=id
    filter.setAttribute('primitiveUnits','objectBoundingBox')
    filter.setAttribute('color-interpolation-filters','sRGB')
    for(const a of ['x','y'])filter.setAttribute(a,'-50%')
    for(const a of ['width','height'])filter.setAttribute(a,'200%')
    filter.innerHTML=`<feImage href="${image}" x="0" y="-0.5" width="1" height="2" preserveAspectRatio="none" result="strip"/>
      <feFlood flood-color="rgb(128,128,0)" result="neutral"/>
      <feComposite in="strip" in2="neutral" operator="over" result="field"/>
      <feDisplacementMap in="SourceGraphic" in2="field" xChannelSelector="R" yChannelSelector="G" scale="0"/>`
    defs.append(filter)
    const warp=filter.lastElementChild!
    let height=0,target=0,frame=0,last=0
    function animate(now:number){
      height+=(target-height)*(1-Math.exp(-Math.min(40,now-last)/65))
      last=now
      if(Math.abs(target-height)<.002)height=target
      warp.setAttribute('scale',String(height))
      if(height!==target)frame=requestAnimationFrame(animate)
      else{
        frame=0
        if(!height)icon.style.removeProperty('filter')
      }
    }
    function set(value:number){
      target=value
      if(frame)return
      last=performance.now()
      icon.style.filter='url(#'+id+')'
      frame=requestAnimationFrame(animate)
    }
    button.addEventListener('pointermove',e=>{
      if(e.pointerType==='touch'||e.buttons||matchMedia('(prefers-reduced-motion: reduce)').matches)return
      const rect=button.getBoundingClientRect()
      const fluid=Number(dock.dataset.fluidity||1)
      set((.16+.2*fluid)*(.7+.5*(rect.bottom-e.clientY)/rect.height))
    })
    button.addEventListener('pointerleave',()=>set(0))
    button.addEventListener('pointerdown',()=>set(0))
  })
}
