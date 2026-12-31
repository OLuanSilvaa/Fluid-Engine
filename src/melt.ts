import {capture} from './flow.js'


const vertex = `#version 300 es
out vec2 uv;
void main(){
  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  uv=vec2(p.x,1.-p.y);
  gl_Position=vec4(p*2.-1.,0.,1.);
}`

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D desktop;
uniform float time;
uniform vec2 size;

// Perspective projection of four frosted walls and a recessed back panel.
vec3 room(vec2 p){
  vec2 d=abs(p*2.-1.);
  float r=max(d.x,d.y);
  float depth=smoothstep(.53,1.,r);
  float seam=abs(d.x-d.y);
  float edge=min(abs(r-.53),r>.53?seam:1.);
  vec3 glass=mix(vec3(.46,.61,.74),vec3(.84,.94,.99),depth);
  glass+=.13*(1.-p.y)+.09*sin(p.x*5.+p.y*3.);
  glass-=.16*smoothstep(.51,.54,r)*(1.-depth);
  glass+=.12*smoothstep(-.03,.03,d.y-d.x)*depth;
  glass+=.32*exp(-edge*180.)+.09*exp(-edge*24.);
  glass+=.019*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5);
  return glass;
}
float wave(float x,float t){
  return .47*sin(x*13.+t*4.)+.29*sin(x*29.-t*6.)+.16*cos(x*53.+t*8.)+.08*sin(x*91.);
}
void main(){
  bool returning=time>.46;
  float t=returning?(time-.46)/.54:time/.46;
  float x=uv.x;
  float w=wave(x,t);
  float stretch=sin(3.141593*t);
  float fall=returning?smoothstep(0.,.88,t)+.045*sin(15.*t)*smoothstep(.6,.86,t)*(1.-smoothstep(.86,1.,t)):t*t;
  float aspect=size.x/size.y;
  float front=fall+.21*w*stretch;
  float gap=returning?front-uv.y:uv.y-front;
  float y=returning?uv.y/max(.01,front):gap/max(.01,1.-front*.76);
  // Rounded streams blend into the sheet, with smaller beads pulled away by gravity.
  float field=gap/length(vec2(1.,.21*stretch*(wave(x+.001,t)-wave(x-.001,t))/(.002*aspect)));
  float direction=returning?1.:-1.;
  float cell=floor(x*10.);
  for(int i=-1;i<=1;i++){
    float seed=cell+float(i)+.5;
    float cx=.1*seed+.014*sin(seed*17.+t*4.);
    float base=fall+.21*wave(cx,t)*stretch;
    vec2 p=vec2((x-cx)*aspect,(uv.y-base)*direction);
    float len=stretch*(.086+.063*cos(seed*5.));
    float radius=stretch*(.031+.011*sin(seed*8.));
    vec2 tip=p-vec2(0.,len);
    float stream=radius-length(vec2(p.x,p.y-clamp(p.y,0.,len)));
    float bead=radius*1.16-length(tip);
    float trail=radius*.37-length(tip-vec2(.016*stretch,(.038+.063*t)*stretch));
    float drop=max(trail,max(stream,bead));
    float k=.045*stretch+.0001;
    field=max(field,drop)+pow(max(k-abs(field-drop),0.),2.)/(4.*k);
  }
  float depth=max(field,0.);
  float rim=exp(-depth*32.)*stretch;
  vec2 slope=vec2(dFdx(field),-dFdy(field))*size.y;
  vec2 ripple=vec2(sin(x*38.+uv.y*7.-t*8.),cos(uv.y*24.-t*12.+w*4.));
  vec3 normal=normalize(vec3(-slope*rim*2.6+.13*ripple*stretch,1.));
  vec3 reflected=reflect(vec3(0.,0.,-1.),normal);
  float fresnel=pow(1.-normal.z,2.);
  vec2 q=vec2(x,y);
  q.x+=stretch*.033*sin(x*17.+y*5.+t*4.)*sin(x*3.141593);
  q.y+=stretch*.12*sin(y*3.141593)*wave(x+.06*y,t);
  q+=normal.xy*vec2(.056/aspect,.056);
  vec3 sheet=texture(desktop,clamp(q,0.,1.)).rgb;
  float highlight=pow(max(0.,dot(reflected,normalize(vec3(-.42,-.72,.55)))),24.);
  float strip=exp(-80.*pow(abs(reflected.y+.63),2.));
  sheet*=1.-.42*rim;
  sheet=mix(sheet,room(.5+.46*reflected.xy),.55*fresnel);
  sheet+=vec3(.24,.8,1.)*rim*(.2+.55*max(normal.y,0.));
  sheet+=stretch*(highlight+.44*strip);
  float pixel=max(.00001,fwidth(field));
  vec3 bg=room(uv)-.24*exp(-abs(field)*24.);
  vec3 result=mix(bg,sheet,smoothstep(-pixel,pixel,field));
  result+=vec3(.7,.94,1.)*exp(-abs(field)*size.y*.52)*stretch;
  color=vec4(result,1.);
}`

let running=false
const paint=()=>new Promise<number>(resolve=>requestAnimationFrame(resolve))

export async function melt(el:HTMLElement,refresh:()=>void,duration=1500){
  if(running)return refresh()
  running=true
  const canvas=document.createElement('canvas')
  let gl:WebGL2RenderingContext|null=null
  let refreshed=false
  try{
    if(!duration || matchMedia('(prefers-reduced-motion: reduce)').matches)return
    await paint()
    await paint()
    const box=el.getBoundingClientRect()
    const frame=await capture(el,box,Math.min(1.5,devicePixelRatio),true)
    canvas.width=frame.width
    canvas.height=frame.height
    canvas.style.cssText='position:fixed;pointer-events:none;z-index:2147483647'
    Object.assign(canvas.style,{left:box.left+'px',top:box.top+'px',width:box.width+'px',height:box.height+'px'})
    gl=canvas.getContext('webgl2',{alpha:false,antialias:false})
    if(!gl)return
    const program=gl.createProgram()!
    for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const){
      const shader=gl.createShader(type)!
      gl.shaderSource(shader,source)
      gl.compileShader(shader)
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader)||'Shader')
      gl.attachShader(program,shader)
    }
    gl.linkProgram(program)
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program)||'WebGL')
    gl.useProgram(program)
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,frame)
    gl.uniform2f(gl.getUniformLocation(program,'size'),frame.width,frame.height)
    const time=gl.getUniformLocation(program,'time')
    canvas.oncontextmenu=e=>e.preventDefault()
    const start=await paint()

    document.body.append(canvas)
    let progress=0
    do{
      gl.uniform1f(time,progress)
      gl.drawArrays(gl.TRIANGLES,0,3)
      if(!refreshed && progress>=.42){
        refreshed=true
        refresh()
      }
      progress=((await paint())-start)/duration
    }while(progress<1)
  }catch(error){
    console.warn('Fluid.melt',error)
  }finally{
    canvas.remove()
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    running=false
    if(!refreshed)refresh()
  }
}
