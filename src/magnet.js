const active=new Map()
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
let frame=0,last=0
function create(el,sigma){
  const state={sigma,x:0,y:0,vx:0,vy:0,tx:0,ty:0}
  active.set(el,state)
  // Keep the native fill, rim and shadow throughout a control's spring cycle.
  if(!el.matches('.fl-glass')){
    state.translate=el.style.translate;state.scale=el.style.scale
    state.control=true
    return state
  }
  const css=getComputedStyle(el)
  const style=el.style
  style.setProperty('--fl-rim-fill',css.backgroundColor)
  style.setProperty('--fl-rim-image',css.backgroundImage)
  style.setProperty('--fl-rim-blur',css.backdropFilter)
  style.setProperty('--fl-rim-pad',(-8-parseFloat(css.borderLeftWidth))+'px')
  const outer=css.boxShadow.split(/, (?![^()]*\))/).filter(s=>!s.includes('inset'))
  style.setProperty('--fl-rim-shadow',outer.join(', ')||'none')
  return state
}
function stretchControl(el,s){
  // Offset by half the stretch so the opposite edge stays anchored.
  if(!el.offsetWidth||!el.offsetHeight)return
  const dx=clamp(s.x,-4,4),dy=clamp(s.y,-4,4)
  const ax=dx*Math.sign(s.px-el.offsetWidth/2)
  const ay=dy*Math.sign(s.py-el.offsetHeight/2)
  el.style.translate=dx/2+'px '+dy/2+'px'
  el.style.scale=(1+ax/el.offsetWidth)+' '+(1+ay/el.offsetHeight)
}
// Sample the rounded perimeter and interpolate with shared cubic tangents.
function contour(el,s){
  const w=el.offsetWidth,h=el.offsetHeight
  const r=Math.min(w/2,h/2,parseFloat(getComputedStyle(el).borderTopLeftRadius)||20)
  const pts=[]
  const spacing=Math.max(1,Math.min(s.sigma*.55,r*Math.PI/20))
  function add(x,y){
    const f=Math.exp(-((x-s.cx)**2+(y-s.cy)**2)/(2*s.sigma**2))
    pts.push([x+8+s.x*f,y+8+s.y*f])
  }
  const corners=[[w-r,r],[w-r,h-r],[r,h-r],[r,r]]
  corners.forEach(([cx,cy],i)=>{
    const angle=(i-1)*Math.PI/2
    const [px,py]=corners[(i+3)%4]
    const count=Math.ceil(Math.hypot(cx-px,cy-py)/spacing)
    for(let j=0;j<count;j++) add(px+(cx-px)*j/count+r*Math.cos(angle),py+(cy-py)*j/count+r*Math.sin(angle))
    const steps=Math.max(10,Math.ceil(r*1.571/spacing))
    for(let j=0;j<steps;j++){
      const a=angle+Math.PI*.5*j/steps
      add(cx+r*Math.cos(a),cy+r*Math.sin(a))
    }
  })
  const n=pts.length
  const point=(a,b,c)=>a.map((v,i)=>(v+(b[i]-c[i])/6).toFixed(3)).join(' ')
  let d='M'+pts[0].join(' ')
  for(let i=0;i<n;i++){
    const a=pts[i],b=pts[(i+1)%n]
    d+='C'+point(a,b,pts[(i+n-1)%n])+' '+point(b,a,pts[(i+2)%n])+' '+b.map(v=>v.toFixed(3)).join(' ')
  }
  d+='Z'
  paint(el,d,w+16,h+16)
  if(el.matches('.fl-glass')) refract(el,s)
}

function refract(el,s){
  const wall=document.querySelector('[data-fluid-wall]')
  if(!wall)return
  if(!s.lens){
    s.lens=document.createElement('span')
    s.lens.className='fl-rim-lens'
    const photo=document.createElement('span')
    photo.style.backgroundImage=getComputedStyle(wall).backgroundImage
    photo.style.backgroundPosition=wall.style.backgroundPosition||'center'
    s.lens.append(photo)
    el.append(s.lens)
  }
  const l=s.lens.style,r=el.getBoundingClientRect(),a=wall.getBoundingClientRect()
  const strength=Math.min(1,Math.hypot(s.x,s.y)/6),zoom=1+.23*strength
  const x=s.cx+8,y=s.cy+8
  l.maskImage='radial-gradient(circle at '+x+'px '+y+'px,black,transparent 58px)'
  l.opacity=.48*strength
  const photo=s.lens.firstChild
  const dx=x-(r.left+s.cx-a.left)*zoom+2*s.x
  const dy=y-(r.top+s.cy-a.top)*zoom+2*s.y
  photo.style.width=a.width+'px'
  photo.style.height=a.height+'px'
  photo.style.transform='translate('+dx+'px,'+dy+'px) scale('+zoom+')'
}
function paint(el,d,w,h){
  el.style.setProperty('--fl-rim-path','path(evenodd,"'+d+'")')
  const line=el.matches('.fl-glass')?4:2.4
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none"><path d="'+d+'" fill="none" stroke="white" stroke-opacity=".72" stroke-width="'+line+'"/></svg>'
  el.style.setProperty('--fl-rim-stroke','url("data:image/svg+xml,'+encodeURIComponent(svg)+'")')
  // Never expose the padded layer before its own clip path is ready.
  el.classList.add('fl-magnetic')
}
// Mirror the upper contour at the lower edge. Two hollow pockets leave
// thin glass bridges that fill in from the deepest pocket first.
function resizeContour(el,t,expanding){
  const w=el.offsetWidth,h=el.offsetHeight,p=40,c=w/2+p
  const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v)}
  const pulse=(delay,end)=>smooth((t-delay)/.28)*(1-smooth((t-.39)/(end-.39)))
  let holes=''
  function edge(sign){
    const y=sign===1?p:h+p
    const amount=pulse(0,.94)
    const depth=sign*(expanding?14*amount:-32*amount+5*Math.sin(Math.PI*smooth((t-.68)/.32)))
    const span=expanding?44+14*amount:90+48*amount
    const x=sign*span
    if(expanding){
      for(const [at,width,height,start,end] of [[26,14,7,.035,.78],[44,9,7,.1,.65]]){
        const k=pulse(start,end)
        if(k<.015) continue
        const ry=height*k,rx=width*k
        const cy=y+sign*at*amount
        const point=(u,v)=>(c+rx*(u+.12*sign))+' '+(cy+sign*ry*v)
        holes+='M'+point(-1,-.45)+' C'+point(-1,-1.3)+' '+point(-.32,-.93)+' '+point(.4,-1)
          +' S'+point(1.1,-.6)+' '+point(.86,.16)
          +' C'+point(.63,.89)+' '+point(.32,1)+' '+point(-.12,1)
          +' S'+point(-1,.43)+' '+point(-1,-.45)+'Z'
      }
    }
    return 'H'+(c-x)+' C'+(c-.39*x)+' '+y+' '+(c-.4*x)+' '+(y+depth)+' '+c+' '+(y+depth)+' S'+(c+.39*x)+' '+y+' '+(c+x)+' '+y
  }
  const r=32
  const d='M'+(p+r)+' '+p+edge(1)+'H'+(p+w-r)+'a32 32 0 0 1 32 32V'+(p+h-r)+'a32 32 0 0 1 -32 32'+edge(-1)+'H'+(p+r)+'a32 32 0 0 1 -32 -32V'+(p+r)+'a32 32 0 0 1 32 -32Z'
  paint(el,d+holes,w+2*p,h+2*p)
}
export function stretchWindow(el,expanding){
  if(reduced.matches) return
  if(active.has(el)) remove(el)
  const state=create(el,18)
  state.resize={start:performance.now(),expanding}
  el.style.setProperty('--fl-rim-pad','-41px')
  resizeContour(el,0,expanding)
  schedule()
}
export function resetEdge(el){if(active.has(el))remove(el)}
function remove(el){
  if(active.get(el)?.control){
    el.style.translate=active.get(el).translate
    el.style.scale=active.get(el).scale
    active.delete(el)
    return
  }
  active.get(el)?.lens?.remove()
  el.classList.remove('fl-magnetic')
  for(const name of ['fill','image','blur','pad','shadow','path','stroke']) el.style.removeProperty('--fl-rim-'+name)
  active.delete(el)
}
function tick(now){
  frame=0
  const dt=clamp(now-last,1,36)/1000
  const step=1-Math.exp(-dt*27)
  last=now
  for(const [el,s] of active){
    if(s.resize){
      const t=(now-s.resize.start)/620
      if(t>=1||el.hidden||el.classList.contains('fl-warping')) remove(el)
      else{resizeContour(el,Math.max(0,t),s.resize.expanding);schedule()}
      continue
    }
    if(!el.isConnected||el.closest('[hidden],.fl-warping,.fl-transitioning')){remove(el);continue}
    if(s.press && now>=s.press){s.press=0;s.tx=s.ty=0}
    s.cx+=(s.px-s.cx)*step
    s.cy+=(s.py-s.cy)*step
    for(let i=0;i<6;i++){
      s.vx+=((s.tx-s.x)*1150-38*s.vx)*dt/6
      s.vy+=((s.ty-s.y)*1150-38*s.vy)*dt/6
      s.x+=s.vx*dt/6
      s.y+=s.vy*dt/6
    }
    if(s.press||Math.hypot(s.x-s.tx,s.y-s.ty,s.vx/30,s.vy/30)>.015||
      ((s.tx||s.ty)&&Math.hypot(s.cx-s.px,s.cy-s.py)>.1)) schedule()
    else if(!s.tx&&!s.ty){remove(el);continue}
    if(s.control) stretchControl(el,s)
    else contour(el,s)
  }
}
function schedule(){if(!frame)frame=requestAnimationFrame(tick)}
function clear(){
  linkTarget=null
  if(link&&!flowFrame){
    flowTime=performance.now()
    flowFrame=requestAnimationFrame(connect)
  }
  for(const s of active.values()) if(!s.press) s.tx=s.ty=0
  if(active.size) schedule()
}
let prev
function interact(e,press=false){
  clear()
  if((!press&&(e.pointerType!=='mouse'||e.buttons))||reduced.matches) return
  const speed=prev?Math.hypot(e.clientX-prev.clientX,e.clientY-prev.clientY)/Math.max(5,e.timeStamp-prev.timeStamp):0
  prev=e
  const near=[]
  const modal=document.querySelector('dialog[open]')
  for(const el of document.querySelectorAll('[data-fluid-magnet],.fl-group>.fl-button')){
    if(el.matches(':disabled')||active.get(el)?.resize||(modal&&!modal.contains(el))||el.closest('[hidden],.fl-warping,.fl-transitioning')) continue
    const r=el.getBoundingClientRect(),large=el.matches('.fl-glass')
    const range=large?36:19
    const x=e.clientX-r.left,y=e.clientY-r.top
    if(!r.width||x < -range-16||x>r.width+range+16||y < -range||y>r.height+range) continue
    if(!large&&!press) near.push({el,r})
    if(press&&(!el.contains(e.target)||el.matches('.fl-switch'))) continue
    const radius=Math.min(r.width/2,r.height/2,parseFloat(getComputedStyle(el).borderTopLeftRadius)||20)
    const vx=x-clamp(x,radius,r.width-radius),vy=y-clamp(y,radius,r.height-radius)
    const len=Math.hypot(vx,vy),d=len-radius
    if(!len||d>=range||d<=-(press?32:6)) continue
    const force=press?(large?-5:-3.5):(large?4:2)*(1+Math.min(.6,speed*.32))*(1-Math.max(0,d)/range)**2*clamp(1+d/6,0,1)
    const s=active.get(el)||create(el,large?21:9)
    if(s.press)continue
    if(press)s.press=performance.now()+115
    s.tx=force*vx/len
    s.ty=force*vy/len
    s.px=(x-d*vx/len)*el.offsetWidth/r.width
    s.py=(y-d*vy/len)*el.offsetHeight/r.height
    s.cx??=s.px
    s.cy??=s.py
    schedule()
  }
  join(near,e)
}
let queued=0
document.addEventListener('pointermove',e=>{
  cancelAnimationFrame(queued)
  queued=requestAnimationFrame(()=>interact(e))
},{passive:true})
document.addEventListener('pointerdown',e=>{
  cancelAnimationFrame(queued)
  for(const [el,s] of active) if(!s.resize) remove(el)
  if(e.button!==0)return
  if(e.target.closest('.fl-group>.fl-button')){
    clear()
    if(link)unlink()
    return
  }
  interact(e,true)
  const el=e.target.closest('[data-fluid-magnet]')
  if(!el||reduced.matches)return
  const spot=document.createElement('div')
  spot.className='fl-pressure-spot'
  const size=el.matches('.fl-glass')?86:32
  Object.assign(spot.style,{width:size+'px',height:size+'px',left:e.clientX-size/2+'px',top:e.clientY-size/2+'px'})
  document.body.append(spot)
  spot.animate([{opacity:0,transform:'scale(.35)'},{opacity:1,offset:.29},{opacity:0,transform:'scale(1.16)'}],280).finished.then(()=>spot.remove())
},true)
document.documentElement.addEventListener('pointerleave',clear)
window.addEventListener('blur',clear)
window.addEventListener('scroll',clear,{passive:true})



const bridge=document.createElement('div')
bridge.className='fluid-bridge'
bridge.setAttribute('aria-hidden','true')
bridge.innerHTML='<div></div><div></div><svg xmlns="http://www.w3.org/2000/svg"><path fill="none"/></svg>'
const outline=bridge.querySelector('path')

let linkTarget=null,link=null,flowFrame=0,flowTime=0,weight=0
function unlink(){
  if(!link)return
  link.a.classList.remove('fl-joined')
  link.b.classList.remove('fl-joined')
  bridge.remove()

  link=null
}
// Extend the tile's 165-degree gradient in the coordinate system of
// the pair. Its first and last stops stay fixed to the original tile.
function material(layer,css,box){
  const hi=css.getPropertyValue('--fl-hi'),lo=css.getPropertyValue('--fl-lo')
  if(!hi||!lo){
    layer.style.background=css.backgroundColor
    return
  }
  const {x,y,width,height}=box
  const angle=15*Math.PI/180
  const sx=Math.sin(angle),sy=Math.cos(angle)
  const start=x*sx+y*sy,end=start+width*sx+height*sy
  const scale=.56*Math.SQRT2
  layer.style.background='radial-gradient(ellipse '+(width*.8*scale)+'px '+(height*1.05*scale)+'px at '+(x+.2*width)+'px '+(y-.05*height)+'px,#ffffff66,transparent),linear-gradient(165deg,'+hi+' '+start+'px,'+lo+' '+end+'px)'
}
// Walk the common outline in local coordinates. For a vertical pair
// transpose the axes, including the control points of the neck.
function silhouette(a,b,v,weight){
  const point=(x,y)=>v?y+' '+x:x+' '+y
  const k=.55228475
  function half(box,dir){
    const {x,y,w,h,r}=box
    const near=dir>0?x+w:x,far=dir>0?x:x+w
    const top=dir>0?y:y+h,bot=dir>0?y+h:y
    const p=(i,j)=>point(near-dir*i,top+dir*j)
    const q=(i,j)=>point(far+dir*i,top+dir*j)
    const t=r*(1-k)
    return {p,h,r,body:'L'+p(r,h)+' L'+q(r,h)+' C'+q(t,h)+' '+q(0,h-t)+' '+q(0,h-r)+
      ' L'+q(0,r)+' C'+q(0,t)+' '+q(t,0)+' '+q(r,0)+' L'+p(r,0)}
  }
  const A=half(a,1),B=half(b,-1)
  const gap=b.x-a.x-a.w
  const depth=Math.min(a.h,b.h)*(.015+.149*weight)
  function neck(l,r){
    const inset=Math.max(0,2-gap*.12)+(1-weight)*1.5
    const mid=point((a.x+a.w+b.x)/2,(a.y+b.y)/2+(a.h+b.h)/4+(l===A?-depth:depth))
    const reach=Math.max(1.5,gap*.16+1)
    const delta=(gap/2-reach)
    const shift=(l===A?1:-1)*((b.y+b.h/2)-(a.y+a.h/2))/2
    const bend=(s)=>Math.min(s.h*.21,s.r*.65)
    return ' C'+l.p(l.r*.35,0)+' '+l.p(inset,bend(l)*.46)+' '+l.p(inset,bend(l))+
      ' C'+l.p(inset,l.h/2-depth)+' '+l.p(-delta,l.h/2-depth+shift)+' '+mid+
      ' C'+r.p(-delta,r.h/2+depth+shift)+' '+r.p(inset,r.h/2+depth)+' '+r.p(inset,r.h-bend(r))+
      ' C'+r.p(inset,r.h-bend(r)*.46)+' '+r.p(r.r*.35,r.h)+' '+r.p(r.r,r.h)
  }
  return 'M'+A.p(A.r,0)+neck(A,B)+B.body+neck(B,A)+A.body+'Z'
}
function join(near,e){
  for(const a of near)for(const b of near){
    if(!a.el.parentElement.matches('.fl-group')||a===b||a.el.parentElement!==b.el.parentElement)continue
    const vertical=a.el.parentElement.matches('.fl-vertical')
    const start=vertical?a.r.bottom:a.r.right,end=vertical?b.r.top:b.r.left
    if(end-start < -12||end-start>34)continue
    const cross=vertical?'left':'top',size=vertical?'width':'height'
    const ca=a.r[cross]+a.r[size]/2,cb=b.r[cross]+b.r[size]/2
    const mid=(start+end)/2
    if(Math.abs(ca-cb)>25||Math.abs((vertical?e.clientX:e.clientY)-(ca+cb)/2)>Math.max(20,a.r[size]*.55)||
       Math.abs((vertical?e.clientY:e.clientX)-mid)>20)continue
    linkTarget={a:a.el,b:b.el,vertical}
    if(!flowFrame){
      flowTime=performance.now()
      flowFrame=requestAnimationFrame(connect)
    }
    return
  }
}
function connect(now){
  const dt=Math.min(50,now-flowTime)
  flowTime=now
  flowFrame=0
  if(linkTarget&&(!link||linkTarget.a!==link.a||linkTarget.b!==link.b)){
    unlink()
    link=linkTarget
    link.a.parentElement.prepend(bridge)
    link.a.classList.add('fl-joined')
    link.b.classList.add('fl-joined')
    weight=0



  }
  if(!link)return
  weight+=((linkTarget?1:0)-weight)*(1-Math.exp(-dt/65))
  const {a,b,vertical}=link
  const A=a.getBoundingClientRect(),B=b.getBoundingClientRect()
  if(!a.isConnected||!b.isConnected||a.closest('.fl-warping,.fl-transitioning')||(!linkTarget&&weight<.01)||!A.width||!B.width||reduced.matches){
    unlink()
    return
  }
  const parent=a.parentElement,outer=parent.getBoundingClientRect()
  const x=Math.min(A.left,B.left),y=Math.min(A.top,B.top)
  const width=Math.max(A.right,B.right)-x,height=Math.max(A.bottom,B.bottom)-y
  const cssA=getComputedStyle(a),cssB=getComputedStyle(b)
  function box(rect,el,css){
    const w=vertical?rect.height:rect.width,h=vertical?rect.width:rect.height
    return {x:vertical?rect.top-y:rect.left-x,y:vertical?rect.left-x:rect.top-y,w,h,
      r:Math.min(w/2,h/2,parseFloat(css.borderTopLeftRadius)*rect.width/el.offsetWidth)}
  }
  const first=box(A,a,cssA),second=box(B,b,cssB)
  const d=silhouette(first,second,vertical,weight)
  const mid=(first.x+first.w+second.x)/2
  const spread=Math.max(7,(second.x-first.x-first.w)*.65)
  const axis=vertical?'bottom':'right'
  // Keep the native hover fade, but paint its light across the entire silhouette.
  const glints=[]
  let fading=false
  for(const [i,rect,css,el] of [[0,A,cssA,a],[1,B,cssB,b]]){
    const opacity=Number(getComputedStyle(el,'::before').opacity)
    if(Math.abs(opacity-(el.matches(':hover')?.65:0))>.001)fading=true
    if(opacity>0){
      const u=parseFloat(css.getPropertyValue('--fl-light-x')||'50')/100
      const v=parseFloat(css.getPropertyValue('--fl-light-y')||'15')/100
      const cx=rect.left-x+u*rect.width,cy=rect.top-y+v*rect.height
      const rx=Math.max(u,1-u)*rect.width*Math.SQRT2
      const ry=Math.max(v,1-v)*rect.height*Math.SQRT2
      glints.push(`radial-gradient(ellipse ${rx}px ${ry}px at ${cx}px ${cy}px, rgb(255 255 255 / ${opacity*176/255}), transparent 64%)`)
    }
    const layer=bridge.children[i]
    material(layer,css,{x:rect.left-x,y:rect.top-y,width:rect.width,height:rect.height})
    layer.style.maskImage='linear-gradient(to '+axis+','+(i?'transparent':'black')+' '+(mid-spread)+'px,'+(i?'black':'transparent')+' '+(mid+spread)+'px)'
  }
  bridge.style.setProperty('--fl-glints',glints.join(',')||'none')
  outline.setAttribute('d',d)
  bridge.classList.toggle('colored',true)
  const nav=parent.matches('.fl-vertical')
  const fade=css=>css.backgroundColor==='rgba(0, 0, 0, 0)'?'transparent':'black'
  outline.parentElement.style.maskImage=nav?'linear-gradient(to bottom,'+fade(cssA)+' 30%,'+fade(cssB)+' 70%)':'none'
  Object.assign(bridge.style,{width:width+'px',height:height+'px',left:x-outer.left-parent.clientLeft+'px',
    top:y-outer.top-parent.clientTop+'px',clipPath:'path("'+d+'")'})
  const geometry=[A.left,A.top,A.width,A.height,B.left,B.top,B.width,B.height]
  const stable=link.last&&geometry.every((v,i)=>Math.abs(v-link.last[i])<.005)
  link.last=geometry
  if(fading||!stable||weight<.999||!linkTarget)flowFrame=requestAnimationFrame(connect)
}

