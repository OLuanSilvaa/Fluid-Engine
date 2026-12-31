import fragment from './window.frag?raw'
import shading from './shading.glsl?raw'

// Capture painted content without reading cross-origin stylesheets.
export async function capture(el,box,ratio,solid=false){
  const clone=el.cloneNode(true)
  const originals=[el,...el.querySelectorAll('*')]
  const nodes=[clone,...clone.querySelectorAll('*')]
  const properties=('display position inset box-sizing width height margin padding border border-radius background color font letter-spacing line-height text-align white-space overflow opacity flex flex-direction flex-wrap align-items justify-content gap grid-template-columns grid-template-rows grid-column grid-row box-shadow text-shadow transform object-fit fill stroke stroke-width vertical-align appearance accent-color').split(' ')
  nodes.forEach((node,i)=>{
    const original=originals[i]
    if(!node.style)return
    const css=getComputedStyle(original)
    node.removeAttribute('style')
    for(const prop of properties){
      const value=css.getPropertyValue(prop)
      if(!value.includes('url(')||value.includes('data:'))node.style.setProperty(prop,value)
    }
    node.removeAttribute('srcset')
    if(!node.getAttribute('src')?.startsWith('data:'))node.removeAttribute('src')
    for(const attr of [...node.attributes])if(/^on/i.test(attr.name))node.removeAttribute(attr.name)
    if(node.matches('.fl-switch')){
      const thumb=document.createElement('span')
      thumb.style.cssText='display:inline-block;box-sizing:border-box;width:50px;height:29px;flex:none;border-radius:30px;background:radial-gradient(circle 11px at '+(original.checked?'74%':'26%')+' 50%,white 90%,transparent 100%),'+css.backgroundColor
      node.replaceWith(thumb)
    }
    if(node.matches('input')){
      node.toggleAttribute('checked',original.checked)
      node.setAttribute('value',original.type==='password'?'••••':original.value)
    }
    if(node.matches('textarea'))node.textContent=original.value
    if(node.matches('option'))node.toggleAttribute('selected',original.selected)
    if(node.matches('script,style,link,iframe,object,embed,.fl-rim-lens'))node.remove()
  })
  clone.style.cssText+=';position:relative;inset:auto;transform:none;margin:0;width:100%;height:100%;background:none;border-color:transparent;box-shadow:none;opacity:1;overflow:hidden'
  if(solid)clone.style.setProperty('background',getComputedStyle(el).background,'important')
  const markup=new XMLSerializer().serializeToString(clone)
  const image=new Image()
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" width="'+Math.round(box.width*ratio)+'" height="'+Math.round(box.height*ratio)+'" viewBox="0 0 '+box.width+' '+box.height+'"><foreignObject width="100%" height="100%">'+markup+'</foreignObject></svg>')
  return image.decode().then(()=>{
    const bitmap=document.createElement('canvas')
    bitmap.width=image.width
    bitmap.height=image.height
    bitmap.getContext('2d').drawImage(image,0,0)
    return bitmap
  })
}

const canvas=document.createElement('canvas')
canvas.className='fl-overlay'
canvas.setAttribute('aria-hidden','true')
canvas.setAttribute('popover','manual')

let gl
let program,active
const loc=name=>gl.getUniformLocation(program,name)
function setup(){
  program=gl.createProgram()
  for(const [type,source] of [
    [gl.VERTEX_SHADER,`#version 300 es
      void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}`],
    [gl.FRAGMENT_SHADER,fragment.replace('// SHADING',shading)]
  ]){
    const shader=gl.createShader(type)
    gl.shaderSource(shader,source)
    gl.compileShader(shader)
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program,shader)
  }
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  for(const [unit,key] of ['content'].entries()){
    gl.activeTexture(gl.TEXTURE0+unit)
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
    gl.uniform1i(loc(key),unit)
  }
  gl.activeTexture(gl.TEXTURE0)
}
function upload(image){
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image)
  gl.generateMipmap(gl.TEXTURE_2D)
}
function prepare(el,r,button,ratio,texture){
  if(!program) setup()
  upload(texture)
  const css=getComputedStyle(el)
  const x=button.x+button.width/2,y=button.y+button.height/2
  const radius=Math.max(1,Math.min(32,button.width/2,button.height/2))
  // Reuse the boot-time framebuffer. Restrict shading to the moving window.
  const left=0,top=0,width=innerWidth,height=innerHeight
  const x0=Math.floor((Math.min(x-radius,r.x)-80)*ratio)
  const y0=Math.floor((Math.min(y-radius,r.y)-80)*ratio)
  const x1=Math.ceil((Math.max(x+radius,r.right)+80)*ratio)
  const y1=Math.ceil((Math.max(y+radius,r.bottom)+80)*ratio)
  Object.assign(canvas.style,{left:left+'px',top:top+'px',width:width+'px',height:height+'px'})
  if(canvas.width!==Math.round(width*ratio))canvas.width=Math.round(width*ratio)
  if(canvas.height!==Math.round(height*ratio))canvas.height=Math.round(height*ratio)
  gl.viewport(0,0,canvas.width,canvas.height)
  gl.disable(gl.SCISSOR_TEST)
  gl.clear(gl.COLOR_BUFFER_BIT)
  gl.enable(gl.SCISSOR_TEST)
  gl.scissor(x0,canvas.height-y1,x1-x0,y1-y0)
  const flip=y<r.y+r.height/2?-1:1
  gl.uniform1f(loc('flip'),flip)
  gl.uniform4f(loc('rect'),r.x-left,flip>0?r.y-top:top-r.bottom,r.width,r.height)
  gl.uniform3f(loc('seed'),x-left,flip*(y-top),radius)
  gl.uniform3f(loc('view'),ratio,canvas.height,canvas.width)

  gl.uniform1f(loc('corner'),parseFloat(css.borderRadius))
  const dark=el.closest('[data-fluid-theme="dark"]')
  const color=css.getPropertyValue('--fluid-color').trim()
  const tint=(/^#[0-9a-f]{6}$/i.test(color)?color:'#216bff').slice(1).match(/../g).map(x=>parseInt(x,16)/255)
  gl.uniform1f(loc('dark'),dark?1:0)
  gl.uniform1f(loc('opacity'),Math.min(1,Math.max(.1,parseFloat(css.getPropertyValue('--fluid-opacity'))||.75)))
  gl.uniform3fv(loc('tint'),tint)
  gl.uniform3f(loc('lightTint'),.38,.93,1)
}

function renderScale(){
  return Math.min(devicePixelRatio,2,Math.sqrt(2400000/(innerWidth*innerHeight)))
}
export function finish(){active?.finish()}
export function flow(el,source,closing=false,done=()=>{},onStart=()=>{},options={}){
  if(active?.el===el&&active.source===source&&active.closing!==closing){
    active.reverse(done,onStart)
    return
  }
  active?.finish()
  let started=false
  function begin(){
    if(started)return
    started=true
    onStart()
  }
  if(!closing) el.hidden=false
  if(document.hidden||options.duration===0||matchMedia('(prefers-reduced-motion: reduce)').matches){
    if(!document.hidden)begin()
    done()
    return
  }
  const r=el.getBoundingClientRect(),button=source.getBoundingClientRect()
  const ratio=renderScale()
  const originalScale=el.style.scale,originalTranslate=el.style.translate
  let animation,reversed=false
  const run={el,source,closing,reverse(nextDone,nextStart){
    closing=!closing
    run.closing=closing
    reversed=true
    done=nextDone
    onStart=nextStart
    started=false
  },finish(){
    if(active!==run) return
    active=null
    animation?.cancel()
    if(animation){
      el.style.scale=originalScale
      el.style.translate=originalTranslate
    }
    el.classList.remove('fl-warping','fl-transitioning')
    if(canvas.hidePopover && canvas.matches(':popover-open')) canvas.hidePopover()
    done()
  }}
  active=run
  const softness=options.fluidity
  if(!gl&&options.quality!=='light'&&canvas.showPopover){
    gl=canvas.getContext('webgl2',{alpha:true,antialias:false})
    if(gl)document.body.append(canvas)
  }
  const light=!gl||gl.isContextLost()||options.quality==='light'||!r.width||!r.height
  const duration=()=>Math.max(1,options.duration??(closing?360:480))
  // Both ends share the original timeline until interrupted. Preserve velocity
  // through the turn, with a longer braking distance at the far edge.
  const edge={phase:closing?1:0,speed:(closing?-1:1)/duration()}
  const top={...edge}
  function advance(part,dt,tau){
    const target=(closing?-1:1)/duration()
    const delta=part.speed-target
    const decay=Math.exp(-dt/tau)
    part.phase=Math.min(1,Math.max(0,part.phase+target*dt+delta*tau*(1-decay)))
    part.speed=target+delta*decay
  }
  function animate(render){
    let last
    function tick(time){
      if(active!==run)return
      const dt=time-(last??time)
      last=time
      begin()
      advance(edge,dt,14)
      advance(top,dt,14+(closing?Math.min(85,62*softness):0))
      top.phase=Math.max(edge.phase,top.phase)
      render(edge.phase,top.phase)
      if(closing?top.phase>0:edge.phase<1)requestAnimationFrame(tick)
      else{

        run.finish()
      }
    }
    requestAnimationFrame(tick)
  }
  function simple(){
    el.dataset.fluidRenderer='light'
    el.classList.remove('fl-warping')
    // Animate the live layer without capturing the DOM or uploading textures.
    const x=button.x+button.width/2-r.x-r.width/2
    const y=button.y+button.height/2-r.y-r.height/2
    const base=getComputedStyle(el).transform
    const transform=base==='none'?'':base
    el.classList.add('fl-transitioning')
    animation=el.animate([
      {transform:transform+' translate('+x+'px,'+y+'px) scale(.08)',opacity:0},
      {transform:transform+' translate('+x*.28+'px,'+y*.28+'px) scale('+
        (.76-.15*softness)+','+(.76+.12*softness)+')',opacity:.94,offset:.56},
      {transform:transform+' translate(0px,0px) scale(1)',opacity:1}
    ],{duration:1000,easing:'ease-in-out',fill:'both'})
    animation.pause()
    animation.currentTime=edge.phase*1000
    animate((phase,far)=>{
      const lag=far-phase
      animation.currentTime=(phase+lag*.5)*1000
      if(reversed){
        el.style.scale='1 '+(1+lag*.55)
        if(!el.matches('.fl-window'))el.style.translate='0 '+(-lag*.55*y)+'px'
      }
    })
    return
  }
  if(light)return simple()
  const texturePromise=capture(el,r,ratio)
  if(!closing) el.classList.add('fl-warping')
  texturePromise.then(texture=>{
    if(active!==run) return
    prepare(el,r,button,ratio,texture)
    canvas.style.opacity='0'
    canvas.showPopover()
    el.dataset.fluidRenderer='webgl2'
    el.classList.add('fl-transitioning')
    gl.uniform1f(loc('softness'),softness)
    const progress=loc('progress')
    const topProgress=loc('topProgress')
    animate((phase,far)=>{
      // Settle the geometry first, then dissolve the stationary overlay
      // into the real window. Reverse the same handoff when minimizing.
      const u=Math.min(1,phase/.79)
      const v=Math.min(1,far/.79)
      const fade=Math.max(0,Math.min(1,(phase-.79)/.18))
      // Only one layer casts a shadow, even while the contents crossfade.
      canvas.classList.toggle('fl-casting',phase<.79)
      el.classList.toggle('fl-warping',phase<.79)
      canvas.style.opacity=1-fade*fade*(3-2*fade)
      gl.uniform1f(progress,u*u*(3-2*u))
      gl.uniform1f(topProgress,v*v*(3-2*v))
      gl.drawArrays(gl.TRIANGLES,0,3)
    })
  }).catch(error=>{if(active===run){el.dataset.fluidRenderer='light';simple()}})
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)finish()})
window.addEventListener('resize',()=>active?.finish())
window.addEventListener('scroll',()=>active?.finish(),{passive:true})

