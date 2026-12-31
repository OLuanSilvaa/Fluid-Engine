// A Gaussian indentation. Its derivatives drive both refraction and lighting.
// Bake the two small textures once, then move them in button-local units.
function textures(){
  const c=document.createElement('canvas')
  c.width=c.height=384
  const ctx=c.getContext('2d')
  const map=ctx.createImageData(c.width,c.height)
  const light=ctx.createImageData(c.width,c.height)
  for(let i=0;i<c.width*c.height;i++){
    const x=((i%c.width)+.5-192)/18
    const y=(Math.floor(i/c.width)+.5-192)/18
    const z=Math.exp(-.5*(x*x+y*y))
    const nx=x*z,ny=y*z
    const taper=Math.min(1,z*32)
    map.data.set([128+184*nx*taper,128+184*ny*taper,128,255],4*i)
    const slope=.38*nx+.93*ny
    const spec=Math.exp(-14*(slope-.58)**2-2*(.93*nx-.38*ny)**2)
    const tone=76*slope-44*z+96*spec
    light.data.set(tone>0?[255,255,255,tone]:[7,15,49,-tone],4*i)
  }
  ctx.putImageData(map,0,0)
  const field=c.toDataURL()
  ctx.putImageData(light,0,0)
  return [field,c.toDataURL()]
}

export function installPressure(dock,enabled){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  svg.setAttribute('width',0)
  svg.setAttribute('height',0)
  svg.style.position='absolute'
  svg.setAttribute('aria-hidden','true')
  svg.innerHTML=`<defs><filter id="fl-dent" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">
    <feFlood flood-color="#808080" result="neutral"/>
    <feImage result="dent"/>
    <feMerge result="field"><feMergeNode in="neutral"/><feMergeNode in="dent"/></feMerge>
    <feDisplacementMap in="SourceGraphic" in2="field" xChannelSelector="R" yChannelSelector="G"/>
    <feGaussianBlur stdDeviation=".32" result="pressed"/>
    <feImage/>
    <feComponentTransfer result="light"><feFuncA type="linear"/></feComponentTransfer>
    <feComposite in="light" in2="pressed" operator="atop"/>
  </filter></defs>`
  document.body.append(svg)
  const images=svg.querySelectorAll('feImage')
  let loaded=false
  const warp=svg.querySelector('feDisplacementMap')
  const alpha=svg.querySelector('feFuncA')
  let contact,frame=0
  function stop(){
    contact.el.style.filter=contact.filter
    contact=null
  }
  function schedule(){
    if(!frame)frame=requestAnimationFrame(draw)
  }
  function draw(time){
    frame=0
    const s=contact
    if(!s)return
    if(!enabled()||!s.el.isConnected)return stop()
    const rect=s.el.getBoundingClientRect()
    if(!rect.width)return stop()
    // Reproject during magnification even when the finger stays still.
    const x=(s.x-rect.left)*s.el.offsetWidth/rect.width
    const y=(s.y-rect.top)*s.el.offsetHeight/rect.height
    const size=Math.min(s.el.offsetWidth,s.el.offsetHeight)*3.45
    // Closed-form spring response keeps timing independent of frame rate.
    const spring=ms=>{
      const t=Math.max(0,ms)*.001
      return 1-Math.exp(-18*t)*(Math.cos(22*t)+18/22*Math.sin(22*t))
    }
    const released=time-s.until
    if(released>340)return stop()
    s.depth=s.force*(spring(time-s.start)-spring(released))
    for(const img of images){
      img.setAttribute('width',size)
      img.setAttribute('height',size)
      img.setAttribute('x',x-size/2)
      img.setAttribute('y',y-size/2)
    }
    warp.setAttribute('scale',s.depth*Math.min(s.el.offsetWidth,s.el.offsetHeight)*.18)
    alpha.setAttribute('slope',Math.max(0,s.depth))
    s.el.style.filter='url(#fl-dent)'
    if(!s.down||time<s.start+520)schedule()
  }
  dock.addEventListener('pointerdown',e=>{
    const el=e.target.closest('[data-fluid-pressure]:not(:disabled)')
    if(!el||!enabled()||e.button!==0||!e.isPrimary)return
    if(!loaded){textures().forEach((data,i)=>images[i].setAttribute('href',data));loaded=true}
    if(contact)stop()
    contact={el,filter:el.style.filter,id:e.pointerId,x:e.clientX,y:e.clientY,down:true,start:performance.now(),until:Infinity,force:1}
    schedule()
  })
  function release(){
    if(!contact?.down)return
    contact.down=false
    contact.until=Math.max(contact.start+88,performance.now())
    schedule()
  }
  window.addEventListener('pointermove',e=>{
    if(!contact?.down||contact.id!==e.pointerId)return
    const r=contact.el.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return release()
    contact.x=e.clientX
    contact.y=e.clientY
    contact.force=e.pointerType==='pen'?.65+.65*e.pressure:1
    schedule()
  },{passive:true})
  for(const type of ['pointerup','pointercancel'])window.addEventListener(type,e=>{
    if(contact?.id===e.pointerId)release()
  },true)
  window.addEventListener('blur',release)
}
