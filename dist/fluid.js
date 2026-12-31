var Fluid=(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:`Module`});var t=0,n=new WeakSet;function r(e){if(n.has(e))return;n.add(e);let r=`fl-lift-`+ ++t+`-`,i=document.createElement(`canvas`);i.width=256,i.height=1;let a=i.getContext(`2d`);for(let e=0;e<256;e++){let t=Math.sin(Math.PI*e/255)**2;a.fillStyle=`rgb(128,`+Math.round(128+127*t)+`,0)`,a.fillRect(e,0,1,1)}let o=i.toDataURL(),s=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);s.style.cssText=`position:absolute;width:0;height:0;pointer-events:none`,e.append(s),e.querySelectorAll(`button`).forEach((t,n)=>{let i=t.querySelector(`i`);if(!i)return;let a=r+n,c=document.createElementNS(s.namespaceURI,`filter`);c.id=a,c.setAttribute(`primitiveUnits`,`objectBoundingBox`),c.setAttribute(`color-interpolation-filters`,`sRGB`);for(let e of[`x`,`y`])c.setAttribute(e,`-50%`);for(let e of[`width`,`height`])c.setAttribute(e,`200%`);c.innerHTML=`<feImage href="${o}" x="0" y="-0.5" width="1" height="2" preserveAspectRatio="none" result="strip"/>
      <feFlood flood-color="rgb(128,128,0)" result="neutral"/>
      <feComposite in="strip" in2="neutral" operator="over" result="field"/>
      <feDisplacementMap in="SourceGraphic" in2="field" xChannelSelector="R" yChannelSelector="G" scale="0"/>`,s.append(c);let l=c.lastElementChild,u=0,d=0,f=0,p=0;function m(e){u+=(d-u)*(1-Math.exp(-Math.min(40,e-p)/65)),p=e,Math.abs(d-u)<.002&&(u=d),l.setAttribute(`scale`,String(u)),u===d?(f=0,u||i.style.removeProperty(`filter`)):f=requestAnimationFrame(m)}function h(e){d=e,f||=(p=performance.now(),i.style.filter=`url(#`+a+`)`,requestAnimationFrame(m))}t.addEventListener(`pointermove`,n=>{if(n.pointerType===`touch`||n.buttons||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let r=t.getBoundingClientRect();h((.16+.2*Number(e.dataset.fluidity||1))*(.7+.5*(r.bottom-n.clientY)/r.height))}),t.addEventListener(`pointerleave`,()=>h(0)),t.addEventListener(`pointerdown`,()=>h(0))})}var i=`body .fl-magnetic.fl-magnetic{
  isolation:isolate;background:transparent!important;border-color:transparent!important;
  backdrop-filter:none!important;box-shadow:var(--fl-rim-shadow)!important;
  transition-property:transform,width
}
body .fl-magnetic.fl-magnetic:after{
  content:"";position:absolute;inset:var(--fl-rim-pad);pointer-events:none;z-index:-2;
  background:var(--fl-rim-stroke) center/100% 100% no-repeat,var(--fl-rim-image) center/100% 100%,var(--fl-rim-fill);
  backdrop-filter:var(--fl-rim-blur);clip-path:var(--fl-rim-path)
}
body .fl-glass.fl-magnetic:before{display:none}

.fl-rim-lens{position:absolute;inset:var(--fl-rim-pad);clip-path:var(--fl-rim-path);pointer-events:none;z-index:-1;overflow:hidden}
.fl-rim-lens>span{background-size:cover;filter:blur(2px)}
[data-fluid-theme=dark] .fl-rim-lens>span{filter:brightness(.54) blur(2px)}
.fl-pressure-spot{position:fixed;pointer-events:none;z-index:999}
.fl-pressure-spot{border-radius:50%;background:radial-gradient(ellipse at 50% 33%,#0e275536,transparent 59%),radial-gradient(ellipse at 50% 70%,#fff8,transparent 52%);mask-image:radial-gradient(black 30%,transparent 71%)}
.fl-joined{background-clip:text!important;border-color:transparent!important;box-shadow:none!important;backdrop-filter:none!important}
.fl-joined::before{visibility:hidden}
.fluid-bridge::after{content:"";position:absolute;inset:0;background:var(--fl-glints,none)}
.fluid-bridge{position:absolute;pointer-events:none;isolation:isolate;backdrop-filter:blur(6px) saturate(1.27)}
.fluid-bridge.colored{backdrop-filter:none}
.fluid-bridge>div,.fluid-bridge>svg{position:absolute;inset:0;width:100%;height:100%}
.fluid-bridge>div+div{mix-blend-mode:plus-lighter}
.fluid-bridge>svg{stroke:var(--fluid-edge,#ffffff99);stroke-width:2;filter:drop-shadow(0 1px 1px #fff7)}
.fluid-bridge.colored>svg{stroke:#ffffff7d;filter:drop-shadow(0 2px 2px #fffa) drop-shadow(0 -2px 2px #14204b33)}
.fl-rim-lens>span{position:absolute;left:0;top:0;transform-origin:0 0}

.fl-overlay{position:fixed;inset:auto;margin:0;max-width:none;max-height:none;border:0;padding:0;background:none;pointer-events:none}
.fl-overlay.fl-casting{filter:drop-shadow(0 18px 26px #09204435) drop-shadow(0 4px 7px #11264720)}
.fl-warping{opacity:0!important}
.fl-transitioning{pointer-events:none!important}
.fl-cursor{position:fixed;inset:0 auto auto 0;margin:0;padding:0;border:0;background:none;width:112px;height:112px;overflow:clip;pointer-events:none;will-change:transform}
html.fl-pointer,html.fl-pointer *{cursor:none!important}
.fl-glass,.fl-button,.fl-switch,.fl-group{box-sizing:border-box;position:relative}
.fl-glass{isolation:isolate;color:inherit;background:rgb(255 255 255 / var(--fluid-opacity,.72));backdrop-filter:blur(var(--fluid-blur,18px)) saturate(1.35);border:1px solid #ffffffcc;border-radius:var(--fluid-radius,24px);padding:24px;box-shadow:inset 0 1px 2px #fffd,0 18px 36px #09204423,0 4px 8px #11264712}
[data-fluid-theme=dark] .fl-glass,.fl-glass[data-fluid-theme=dark]{color:#f3f7ff;background:rgb(16 29 53 / var(--fluid-opacity,.79));border-color:#ffffff42;box-shadow:inset 0 1px 2px #ffffff47,0 18px 40px #08102242}
.fl-window,.fl-dropdown{position:fixed;z-index:var(--fluid-z,10000);max-width:calc(100vw - 24px);max-height:calc(100dvh - 24px);margin:0}
.fl-window{width:420px;inset:50% auto auto 50%;translate:-50% -50%}
.fl-dropdown{width:280px;padding:16px}
.fl-window[hidden],.fl-dropdown[hidden],[data-fluid-panel][hidden]{display:none!important}
.fl-scroll{max-height:calc(100dvh - 80px);overflow:auto;scrollbar-width:thin}
.fl-button{
 --fl-hi:color-mix(in srgb,var(--fluid-color,#216bff),white 30%);
 --fl-lo:color-mix(in srgb,var(--fluid-color,#216bff),#001142 20%);
 --fl-layers:0 0 transparent;
 display:inline-flex;align-items:center;justify-content:center;gap:.55em;
 font:inherit;font-weight:600;color:white;cursor:pointer;user-select:none;
 min-height:42px;border:1px solid #ffffff70;border-radius:var(--fluid-radius,16px);padding:.68em 1.15em;
 background:radial-gradient(ellipse 63% 83% at 20% -5%,#ffffff66,transparent),linear-gradient(165deg,var(--fl-hi),var(--fl-lo));
 box-shadow:inset 0 1px 3px #ffffffbf,inset 0 -2px 4px #00154825,var(--fl-layers),0 6px 13px #06183d26;
 transition:transform .32s cubic-bezier(.18,1.4,.31,1),box-shadow .18s
}
.fl-button::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .18s;background:radial-gradient(ellipse at var(--fl-light-x,50%) var(--fl-light-y,15%),#ffffffb0,transparent 64%)}
.fl-button:enabled:hover::before{opacity:.65}
.fl-button:enabled:active{transform:translateY(2px) scale(.97, .93)}
.fl-button:disabled,.fl-switch:disabled{opacity:.52;cursor:default}
:is(.fl-button,.fl-switch):focus-visible{outline:3px solid var(--fluid-color,#216bff);outline-offset:4px}
.fl-group{isolation:isolate;display:inline-flex;gap:12px;align-items:center}
.fl-group.fl-vertical{flex-direction:column}
.fl-group>.fl-button{z-index:1}
.fl-group>.fl-button.fl-joined{background:none!important}
.fl-group>.fl-button:enabled:hover{transform:translateY(-5px) scale(1.09)}
.fl-switch[type=checkbox]{appearance:none;display:inline-block;vertical-align:middle;flex:none;width:50px;height:29px;border-radius:30px;cursor:pointer;padding:0;margin:0;border:1px solid #ffffff70;background-color:#8696af;background-image:linear-gradient(155deg,#ffffff55,transparent 60%,#06163125);box-shadow:inset 0 2px 5px #07204642,0 1px 1px #fff7;transition:background-color .22s}
.fl-switch[type=checkbox]:checked{background-color:var(--fluid-color,#216bff)}
.fl-switch[type=checkbox]::before{content:"";position:absolute;left:2px;top:2px;width:23px;height:23px;border-radius:50%;background:radial-gradient(ellipse at 31% 19%,white,#ffffff65 23%,transparent 55%),linear-gradient(148deg,white 12%,#deeaff 70%,white);box-shadow:inset 0 0 0 1px white,inset 0 -2px 3px #537fa644,0 2px 5px #07254456;transition:transform .34s cubic-bezier(.2,1.36,.38,1),width .14s}
.fl-switch[type=checkbox]:checked::before{transform:translateX(21px)}
.fl-switch[type=checkbox]:active::before{width:28px;border-radius:55% 45% 45% 55%}
.fl-switch[type=checkbox]:checked:active::before{transform:translateX(16px)}
[data-fluid-tilt]{transform:perspective(var(--fluid-perspective,850px)) rotateX(var(--fl-rx,var(--fluid-x,0deg))) rotateY(var(--fl-ry,var(--fluid-y,0deg)));transform-style:preserve-3d;transition:transform .42s cubic-bezier(.18,.86,.23,1.12)}
[data-fluid-tilt]>*{transform:translateZ(var(--fluid-lift,8px))}
[data-fluid-depth]:not(.fl-button){box-shadow:inset 0 1px 3px #ffffffbf,var(--fl-layers),0 14px 25px #00194226}
@media(prefers-reduced-motion:reduce){
 .fl-button,.fl-switch,.fl-switch::before,[data-fluid-tilt],.fl-button::before{transition:none!important;transform:none}
 .fl-group>.fl-button:enabled:hover,.fl-button:enabled:active{transform:none}
}

.fl-range{accent-color:var(--fluid-color,#216bff);cursor:pointer}
[data-fluid-drag]{touch-action:none;cursor:grab}
[data-fluid-drag]:active{cursor:grabbing}
.fl-dock{display:inline-flex;align-items:center;gap:12px;padding:12px;perspective:750px}
.fl-dock button{border:0;background:none;padding:0;position:relative;cursor:pointer}
.fl-dock button>i{font-style:normal;transition:transform .3s cubic-bezier(.15,1.45,.32,1);pointer-events:none}
.fl-dock button:hover>i{transform:translateY(-7px) scale(1.12)}
@media(prefers-reduced-motion:reduce){.fl-dock button:hover>i{transform:none}}

[data-fluid-depth]{transition:transform .35s cubic-bezier(.18,.86,.23,1.12),box-shadow .22s ease-out}
.fl-range[type=range]{appearance:none;border:0;background:transparent;height:26px}
.fl-range::-webkit-slider-runnable-track{height:6px;border-radius:99px;background:linear-gradient(to right,var(--fluid-color,#216bff) var(--fl-range),#7189bb42 var(--fl-range));box-shadow:inset 0 1px 2px #12274417}
.fl-range::-webkit-slider-thumb{appearance:none;margin-top:-7px;border:1px solid #fffd;border-radius:50%;height:20px;width:20px;background:linear-gradient(145deg,#fff 28%,#d4e4ff);box-shadow:inset 0 1px 2px white,0 1px 5px #12336255;transition:transform .22s cubic-bezier(.2,1.5,.4,1)}
.fl-range:active::-webkit-slider-thumb{transform:scale(1.25,.92)}
.fl-range::-moz-range-track{height:6px;background:#7189bb42;border-radius:10px}
.fl-range::-moz-range-progress{height:6px;background:var(--fluid-color,#216bff);border-radius:10px}
.fl-range::-moz-range-thumb{background:#fff;border:1px solid #d4e4ff;border-radius:50%;height:20px;width:20px;box-shadow:0 1px 5px #12336255}
@media(prefers-reduced-motion:reduce){[data-fluid-depth],.fl-range::-webkit-slider-thumb{transition:none}}
`,a=`#version 300 es
precision highp float;
uniform vec3 view,tint,lightTint;
uniform vec4 rect;
uniform float softness,topProgress;
uniform vec3 seed;
uniform float progress,corner,flip,opacity,dark;
uniform sampler2D content;


out vec4 pixel;
// SHADING

// Work upwards from the trigger. Each row of the surface and its contents
// travels together, including the delayed, narrower end of the sheet.
vec3 surface(vec2 p){
  float t=progress;
  float nearY=seed.y+seed.z;
  float farY=seed.y-seed.z;
  float delay=min(.56,.42*softness);
  float y0=mix(farY,rect.y,smoothstep(0.,1.-.86*delay,topProgress));
  float y1=mix(nearY,rect.y+rect.w,smoothstep(delay,1.,t));
  float height=max(1.,y1-y0);
  float v=clamp((p.y-y0)/height,0.,1.);
  float lag=smoothstep(.04,.96,v);
  t=mix(topProgress,progress,lag);
  float k=smoothstep(delay*lag,1.-delay*(1.-lag),t);
  float pulse=sin(3.14159265*k)*softness;
  float width=mix(seed.z,.5*rect.z,k);
  float size=min(rect.z,rect.w);
  float bend=sin(7.*v+9.*t)+.38*sin(15.*v-8.*t);
  float x=mix(seed.x,rect.x+.5*rect.z,k)+size*.053*pulse*bend;
  width*=1.+.15*pulse*sin(9.*v-6.*t);
  float u=(p.x-x)/width;
  float wave=sin(3.14159265*t)*size*.024*softness;
  float q=p.y-wave*(sin(3.7*u+7.*t)+.48*sin(6.*u-8.*t))*(1.-v);
  float z=(q-y0)/height;
  float r=min(min(width,.5*height),mix(seed.z,corner,k)+12.*pulse);
  vec2 d=abs(vec2(p.x-x,q-y0-height*.5))-vec2(width,.5*height)+r;
  float dist=length(max(d,0.))+min(max(d.x,d.y),0.)-r;
  // A monotone vertical displacement keeps every row in the texture.
  z+=sin(z*3.14159265)*.112*sin(t*3.14159265)*softness;
  return vec3(.5+.5*u,z,dist);
}
void main(){
  vec2 px=vec2(gl_FragCoord.x,view.y-gl_FragCoord.y)/view.x;
  vec2 p=vec2(px.x,flip*px.y);
  vec3 s=surface(p);
  float dist=s.z;
  // Adjacent fragments already computed this distance. Reuse their slope.
  vec2 grad=vec2(dFdx(dist),-flip*dFdy(dist))*view.x;
  float aa=max(.2,fwidth(dist));
  if(dist>aa){pixel=vec4(0.);return;}
  dist/=max(1.,length(grad));
  grad.y*=flip;
  vec2 uv=vec2(s.x,flip<0.?1.-s.y:s.y);
  float lag=smoothstep(.04,.96,s.y);
  float t=mix(topProgress,progress,lag);
  float motion=sin(3.141593*t)*softness;
  float ripple=sin(6.*s.x+9.*s.y-11.*t)+.42*sin(15.*s.x-6.*s.y+7.*t);
  float glass=smoothstep(.13+.34*lag,.6+.4*lag,t+.06*motion*ripple);
  float depth=clamp(1.+dist/mix(seed.z+motion*26.,9.,glass),0.,1.);
  float z=sqrt(max(0.,1.-depth*depth));
  vec2 flow=vec2(cos(7.*s.x+4.*s.y-10.*t),ripple);
  vec3 n=normalize(vec3(grad*depth+.32*motion*z*flow,max(z,.001)));
  vec3 light=shade(view.zy/view.x*.5+(uv-.5)*2.5,n,z);
  vec3 pearl=mix(vec3(1.),vec3(.065,.115,.195),dark);
  float edge=exp(min(0.,dist)*.23);
  vec3 col=mix(light,pearl,glass*(1.-.73*edge));
  col+=vec3(.78,.92,1.)*exp(-abs(dist+1.4)*1.35)*(.58+.36*abs(n.y));
  col+=lightTint*.31*exp(-abs(dist+4.5)*.91);
  vec2 inset=vec2(.045+.18*(1.-glass),.056)*motion;
  vec2 pageUV=(uv-.5)*(1.+inset)+.5+flow*.003*motion;
  vec4 ink=texture(content,pageUV);
  float visibility=smoothstep(.045+.15*lag,.32+.27*lag,t);
  col=mix(col,ink.rgb,ink.a*visibility);
  float alpha=(1.-smoothstep(-aa*.55,aa*.55,s.z))*smoothstep(0.,.09,topProgress);
  alpha*=mix(1.,opacity,glass*(1.-edge)*(1.-ink.a*visibility));
  pixel=vec4(col*alpha,alpha);
}
`,o=`float panel(vec3 ray, vec3 source, vec2 size){
  vec3 l=normalize(source);
  vec3 tangent=normalize(cross(l,vec3(0,0,1)));
  vec2 uv=vec2(dot(ray,tangent),dot(ray,cross(l,tangent)))/size;
  return smoothstep(.2,.65,dot(ray,l))*exp(-dot(uv,uv));
}
vec3 shade(vec2 p,vec3 n,float z){
  vec2 world=p-view.zy/view.x*.5;
#ifdef VOLUME
  vec3 eye=normalize(vec3(world,-lens.y));
#else
  vec3 eye=normalize(vec3(world*.095,-1.));
#endif
  vec3 ray=reflect(eye,n);
  vec3 through=refract(eye,n,1./1.48);
  float facing=clamp(dot(-eye,n),0.,1.);
  float fresnel=.038+.962*pow(1.-facing,5.);
  vec3 deep=tint*tint*.64;
  vec3 col=mix(deep,tint,.6+.26*through.y+.12*through.x);
  col=mix(col,vec3(.94,.98,1),.25*exp(-1.7*z));
  // Light collected through the lower surface of the lens.
  float focus=dot(n.xy,normalize(vec2(.38,.94)));
  col=mix(col,lightTint,.86*smoothstep(.05,.83,focus));
  col+=lightTint*.56*exp(-95.*pow(abs(facing-.43),2.))*max(0.,focus);
  col=mix(col,deep,.72*exp(-100.*(facing-.23)*(facing-.23)));
  vec3 sky=mix(vec3(.14,.22,.5),vec3(.94,.98,1),smoothstep(-.2,.8,-ray.y));
  col=mix(col,sky,fresnel);
  col+=vec3(.37,.4,.48)*panel(ray,vec3(-.43,-.8,.18),vec2(.86,.56));
  vec3 key=vec3(-2.5,-3.6,1.8)-vec3(world,z);
  col=mix(col,vec3(1),panel(ray,key,vec2(.49,.15)));
  col+=vec3(.52)*panel(ray,key+vec3(1.,-.2,1.1),vec2(.2,.048));
  col+=vec3(.62)*panel(ray,vec3(-.8,-.56,.18),vec2(.13,.06));
  col+=lightTint*.82*panel(ray,vec3(4.,-.9,-.9)-vec3(world,z),vec2(.52,.095));
  col+=lightTint*.78*panel(ray,vec3(-.8,.2,-.57),vec2(.49,.104));
  col+=vec3(.9)*panel(ray,vec3(.43,.73,-.51),vec2(.4,.064));
  col+=vec3(.88)*exp(-430.*(facing-.155)*(facing-.155))*max(0.,-focus);
  col+=lightTint*.76*exp(-520.*(facing-.12)*(facing-.12))*max(0.,focus);
  return col;
}`;async function s(e,t,n,r=!1){let i=e.cloneNode(!0),a=[e,...e.querySelectorAll(`*`)],o=[i,...i.querySelectorAll(`*`)],s=`display position inset box-sizing width height margin padding border border-radius background color font letter-spacing line-height text-align white-space overflow opacity flex flex-direction flex-wrap align-items justify-content gap grid-template-columns grid-template-rows grid-column grid-row box-shadow text-shadow transform object-fit fill stroke stroke-width vertical-align appearance accent-color`.split(` `);o.forEach((e,t)=>{let n=a[t];if(!e.style)return;let r=getComputedStyle(n);e.removeAttribute(`style`);for(let t of s){let n=r.getPropertyValue(t);(!n.includes(`url(`)||n.includes(`data:`))&&e.style.setProperty(t,n)}e.removeAttribute(`srcset`),e.getAttribute(`src`)?.startsWith(`data:`)||e.removeAttribute(`src`);for(let t of[...e.attributes])/^on/i.test(t.name)&&e.removeAttribute(t.name);if(e.matches(`.fl-switch`)){let t=document.createElement(`span`);t.style.cssText=`display:inline-block;box-sizing:border-box;width:50px;height:29px;flex:none;border-radius:30px;background:radial-gradient(circle 11px at `+(n.checked?`74%`:`26%`)+` 50%,white 90%,transparent 100%),`+r.backgroundColor,e.replaceWith(t)}e.matches(`input`)&&(e.toggleAttribute(`checked`,n.checked),e.setAttribute(`value`,n.type===`password`?`••••`:n.value)),e.matches(`textarea`)&&(e.textContent=n.value),e.matches(`option`)&&e.toggleAttribute(`selected`,n.selected),e.matches(`script,style,link,iframe,object,embed,.fl-rim-lens`)&&e.remove()}),i.style.cssText+=`;position:relative;inset:auto;transform:none;margin:0;width:100%;height:100%;background:none;border-color:transparent;box-shadow:none;opacity:1;overflow:hidden`,r&&i.style.setProperty(`background`,getComputedStyle(e).background,`important`);let c=new XMLSerializer().serializeToString(i),l=new Image;return l.src=`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" width="`+Math.round(t.width*n)+`" height="`+Math.round(t.height*n)+`" viewBox="0 0 `+t.width+` `+t.height+`"><foreignObject width="100%" height="100%">`+c+`</foreignObject></svg>`),l.decode().then(()=>{let e=document.createElement(`canvas`);return e.width=l.width,e.height=l.height,e.getContext(`2d`).drawImage(l,0,0),e})}var c=document.createElement(`canvas`);c.className=`fl-overlay`,c.setAttribute(`aria-hidden`,`true`),c.setAttribute(`popover`,`manual`);var l,u,d,f=e=>l.getUniformLocation(u,e);function p(){u=l.createProgram();for(let[e,t]of[[l.VERTEX_SHADER,`#version 300 es
      void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}`],[l.FRAGMENT_SHADER,a.replace(`// SHADING`,o)]]){let n=l.createShader(e);if(l.shaderSource(n,t),l.compileShader(n),!l.getShaderParameter(n,l.COMPILE_STATUS))throw Error(l.getShaderInfoLog(n));l.attachShader(u,n)}if(l.linkProgram(u),!l.getProgramParameter(u,l.LINK_STATUS))throw Error(l.getProgramInfoLog(u));l.useProgram(u);for(let[e,t]of[`content`].entries())l.activeTexture(l.TEXTURE0+e),l.bindTexture(l.TEXTURE_2D,l.createTexture()),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAG_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),l.uniform1i(f(t),e);l.activeTexture(l.TEXTURE0)}function m(e){l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,e),l.generateMipmap(l.TEXTURE_2D)}function h(e,t,n,r,i){u||p(),m(i);let a=getComputedStyle(e),o=n.x+n.width/2,s=n.y+n.height/2,d=Math.max(1,Math.min(32,n.width/2,n.height/2)),h=innerWidth,g=innerHeight,_=Math.floor((Math.min(o-d,t.x)-80)*r),v=Math.floor((Math.min(s-d,t.y)-80)*r),y=Math.ceil((Math.max(o+d,t.right)+80)*r),b=Math.ceil((Math.max(s+d,t.bottom)+80)*r);Object.assign(c.style,{left:`0px`,top:`0px`,width:h+`px`,height:g+`px`}),c.width!==Math.round(h*r)&&(c.width=Math.round(h*r)),c.height!==Math.round(g*r)&&(c.height=Math.round(g*r)),l.viewport(0,0,c.width,c.height),l.disable(l.SCISSOR_TEST),l.clear(l.COLOR_BUFFER_BIT),l.enable(l.SCISSOR_TEST),l.scissor(_,c.height-b,y-_,b-v);let x=s<t.y+t.height/2?-1:1;l.uniform1f(f(`flip`),x),l.uniform4f(f(`rect`),+t.x,x>0?+t.y:0-t.bottom,t.width,t.height),l.uniform3f(f(`seed`),+o,x*+s,d),l.uniform3f(f(`view`),r,c.height,c.width),l.uniform1f(f(`corner`),parseFloat(a.borderRadius));let S=e.closest(`[data-fluid-theme="dark"]`),C=a.getPropertyValue(`--fluid-color`).trim(),w=(/^#[0-9a-f]{6}$/i.test(C)?C:`#216bff`).slice(1).match(/../g).map(e=>parseInt(e,16)/255);l.uniform1f(f(`dark`),+!!S),l.uniform1f(f(`opacity`),Math.min(1,Math.max(.1,parseFloat(a.getPropertyValue(`--fluid-opacity`))||.75))),l.uniform3fv(f(`tint`),w),l.uniform3f(f(`lightTint`),.38,.93,1)}function g(){return Math.min(devicePixelRatio,2,Math.sqrt(24e5/(innerWidth*innerHeight)))}function _(){d?.finish()}function v(e,t,n=!1,r=()=>{},i=()=>{},a={}){if(d?.el===e&&d.source===t&&d.closing!==n){d.reverse(r,i);return}d?.finish();let o=!1;function u(){o||(o=!0,i())}if(n||(e.hidden=!1),document.hidden||a.duration===0||matchMedia(`(prefers-reduced-motion: reduce)`).matches){document.hidden||u(),r();return}let p=e.getBoundingClientRect(),m=t.getBoundingClientRect(),_=g(),v=e.style.scale,y=e.style.translate,b,x=!1,S={el:e,source:t,closing:n,reverse(e,t){n=!n,S.closing=n,x=!0,r=e,i=t,o=!1},finish(){d===S&&(d=null,b?.cancel(),b&&(e.style.scale=v,e.style.translate=y),e.classList.remove(`fl-warping`,`fl-transitioning`),c.hidePopover&&c.matches(`:popover-open`)&&c.hidePopover(),r())}};d=S;let C=a.fluidity;!l&&a.quality!==`light`&&c.showPopover&&(l=c.getContext(`webgl2`,{alpha:!0,antialias:!1}))&&document.body.append(c);let w=!l||l.isContextLost()||a.quality===`light`||!p.width||!p.height,T=()=>Math.max(1,a.duration??(n?360:480)),E={phase:+!!n,speed:(n?-1:1)/T()},D={...E};function O(e,t,r){let i=(n?-1:1)/T(),a=e.speed-i,o=Math.exp(-t/r);e.phase=Math.min(1,Math.max(0,e.phase+i*t+a*r*(1-o))),e.speed=i+a*o}function k(e){let t;function r(i){if(d!==S)return;let a=i-(t??i);t=i,u(),O(E,a,14),O(D,a,14+(n?Math.min(85,62*C):0)),D.phase=Math.max(E.phase,D.phase),e(E.phase,D.phase),(n?D.phase>0:E.phase<1)?requestAnimationFrame(r):S.finish()}requestAnimationFrame(r)}function A(){e.dataset.fluidRenderer=`light`,e.classList.remove(`fl-warping`);let t=m.x+m.width/2-p.x-p.width/2,n=m.y+m.height/2-p.y-p.height/2,r=getComputedStyle(e).transform,i=r===`none`?``:r;e.classList.add(`fl-transitioning`),b=e.animate([{transform:i+` translate(`+t+`px,`+n+`px) scale(.08)`,opacity:0},{transform:i+` translate(`+t*.28+`px,`+n*.28+`px) scale(`+(.76-.15*C)+`,`+(.76+.12*C)+`)`,opacity:.94,offset:.56},{transform:i+` translate(0px,0px) scale(1)`,opacity:1}],{duration:1e3,easing:`ease-in-out`,fill:`both`}),b.pause(),b.currentTime=E.phase*1e3,k((t,r)=>{let i=r-t;b.currentTime=(t+i*.5)*1e3,x&&(e.style.scale=`1 `+(1+i*.55),e.matches(`.fl-window`)||(e.style.translate=`0 `+-i*.55*n+`px`))})}if(w)return A();let j=s(e,p,_);n||e.classList.add(`fl-warping`),j.then(t=>{if(d!==S)return;h(e,p,m,_,t),c.style.opacity=`0`,c.showPopover(),e.dataset.fluidRenderer=`webgl2`,e.classList.add(`fl-transitioning`),l.uniform1f(f(`softness`),C);let n=f(`progress`),r=f(`topProgress`);k((t,i)=>{let a=Math.min(1,t/.79),o=Math.min(1,i/.79),s=Math.max(0,Math.min(1,(t-.79)/.18));c.classList.toggle(`fl-casting`,t<.79),e.classList.toggle(`fl-warping`,t<.79),c.style.opacity=1-s*s*(3-2*s),l.uniform1f(n,a*a*(3-2*a)),l.uniform1f(r,o*o*(3-2*o)),l.drawArrays(l.TRIANGLES,0,3)})}).catch(t=>{d===S&&(e.dataset.fluidRenderer=`light`,A())})}document.addEventListener(`visibilitychange`,()=>{document.hidden&&_()}),window.addEventListener(`resize`,()=>d?.finish()),window.addEventListener(`scroll`,()=>d?.finish(),{passive:!0});function y(){let e=document.createElement(`canvas`);e.width=e.height=384;let t=e.getContext(`2d`),n=t.createImageData(e.width,e.height),r=t.createImageData(e.width,e.height);for(let t=0;t<e.width*e.height;t++){let i=(t%e.width+.5-192)/18,a=(Math.floor(t/e.width)+.5-192)/18,o=Math.exp(-.5*(i*i+a*a)),s=i*o,c=a*o,l=Math.min(1,o*32);n.data.set([128+184*s*l,128+184*c*l,128,255],4*t);let u=.38*s+.93*c,d=Math.exp(-14*(u-.58)**2-2*(.93*s-.38*c)**2),f=76*u-44*o+96*d;r.data.set(f>0?[255,255,255,f]:[7,15,49,-f],4*t)}t.putImageData(n,0,0);let i=e.toDataURL();return t.putImageData(r,0,0),[i,e.toDataURL()]}function b(e,t){let n=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);n.setAttribute(`width`,0),n.setAttribute(`height`,0),n.style.position=`absolute`,n.setAttribute(`aria-hidden`,`true`),n.innerHTML=`<defs><filter id="fl-dent" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">
    <feFlood flood-color="#808080" result="neutral"/>
    <feImage result="dent"/>
    <feMerge result="field"><feMergeNode in="neutral"/><feMergeNode in="dent"/></feMerge>
    <feDisplacementMap in="SourceGraphic" in2="field" xChannelSelector="R" yChannelSelector="G"/>
    <feGaussianBlur stdDeviation=".32" result="pressed"/>
    <feImage/>
    <feComponentTransfer result="light"><feFuncA type="linear"/></feComponentTransfer>
    <feComposite in="light" in2="pressed" operator="atop"/>
  </filter></defs>`,document.body.append(n);let r=n.querySelectorAll(`feImage`),i=!1,a=n.querySelector(`feDisplacementMap`),o=n.querySelector(`feFuncA`),s,c=0;function l(){s.el.style.filter=s.filter,s=null}function u(){c||=requestAnimationFrame(d)}function d(e){c=0;let n=s;if(!n)return;if(!t()||!n.el.isConnected)return l();let i=n.el.getBoundingClientRect();if(!i.width)return l();let d=(n.x-i.left)*n.el.offsetWidth/i.width,f=(n.y-i.top)*n.el.offsetHeight/i.height,p=Math.min(n.el.offsetWidth,n.el.offsetHeight)*3.45,m=e=>{let t=Math.max(0,e)*.001;return 1-Math.exp(-18*t)*(Math.cos(22*t)+18/22*Math.sin(22*t))},h=e-n.until;if(h>340)return l();n.depth=n.force*(m(e-n.start)-m(h));for(let e of r)e.setAttribute(`width`,p),e.setAttribute(`height`,p),e.setAttribute(`x`,d-p/2),e.setAttribute(`y`,f-p/2);a.setAttribute(`scale`,n.depth*Math.min(n.el.offsetWidth,n.el.offsetHeight)*.18),o.setAttribute(`slope`,Math.max(0,n.depth)),n.el.style.filter=`url(#fl-dent)`,(!n.down||e<n.start+520)&&u()}function f(){s?.down&&(s.down=!1,s.until=Math.max(s.start+88,performance.now()),u())}e.addEventListener(`pointerdown`,e=>{let n=e.target.closest(`[data-fluid-pressure]:not(:disabled)`);n&&t()&&e.button===0&&e.isPrimary&&(i||=(y().forEach((e,t)=>r[t].setAttribute(`href`,e)),!0),s&&l(),s={el:n,filter:n.style.filter,id:e.pointerId,x:e.clientX,y:e.clientY,down:!0,start:performance.now(),until:1/0,force:1},u())}),window.addEventListener(`pointermove`,e=>{if(!s?.down||s.id!==e.pointerId)return;let t=s.el.getBoundingClientRect();if(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)return f();s.x=e.clientX,s.y=e.clientY,s.force=e.pointerType===`pen`?.65+.65*e.pressure:1,u()},{passive:!0});for(let e of[`pointerup`,`pointercancel`])window.addEventListener(e,e=>{s?.id===e.pointerId&&f()},!0);window.addEventListener(`blur`,f)}var x=new Map,S=matchMedia(`(prefers-reduced-motion: reduce)`),C=(e,t,n)=>Math.min(n,Math.max(t,e)),w=0,T=0;function E(e,t){let n={sigma:t,x:0,y:0,vx:0,vy:0,tx:0,ty:0};if(x.set(e,n),!e.matches(`.fl-glass`))return n.translate=e.style.translate,n.scale=e.style.scale,n.control=!0,n;let r=getComputedStyle(e),i=e.style;i.setProperty(`--fl-rim-fill`,r.backgroundColor),i.setProperty(`--fl-rim-image`,r.backgroundImage),i.setProperty(`--fl-rim-blur`,r.backdropFilter),i.setProperty(`--fl-rim-pad`,-8-parseFloat(r.borderLeftWidth)+`px`);let a=r.boxShadow.split(/, (?![^()]*\))/).filter(e=>!e.includes(`inset`));return i.setProperty(`--fl-rim-shadow`,a.join(`, `)||`none`),n}function D(e,t){if(!e.offsetWidth||!e.offsetHeight)return;let n=C(t.x,-4,4),r=C(t.y,-4,4),i=n*Math.sign(t.px-e.offsetWidth/2),a=r*Math.sign(t.py-e.offsetHeight/2);e.style.translate=n/2+`px `+r/2+`px`,e.style.scale=1+i/e.offsetWidth+` `+(1+a/e.offsetHeight)}function O(e,t){let n=e.offsetWidth,r=e.offsetHeight,i=Math.min(n/2,r/2,parseFloat(getComputedStyle(e).borderTopLeftRadius)||20),a=[],o=Math.max(1,Math.min(t.sigma*.55,i*Math.PI/20));function s(e,n){let r=Math.exp(-((e-t.cx)**2+(n-t.cy)**2)/(2*t.sigma**2));a.push([e+8+t.x*r,n+8+t.y*r])}let c=[[n-i,i],[n-i,r-i],[i,r-i],[i,i]];c.forEach(([e,t],n)=>{let r=(n-1)*Math.PI/2,[a,l]=c[(n+3)%4],u=Math.ceil(Math.hypot(e-a,t-l)/o);for(let n=0;n<u;n++)s(a+(e-a)*n/u+i*Math.cos(r),l+(t-l)*n/u+i*Math.sin(r));let d=Math.max(10,Math.ceil(i*1.571/o));for(let n=0;n<d;n++){let a=r+Math.PI*.5*n/d;s(e+i*Math.cos(a),t+i*Math.sin(a))}});let l=a.length,u=(e,t,n)=>e.map((e,r)=>(e+(t[r]-n[r])/6).toFixed(3)).join(` `),d=`M`+a[0].join(` `);for(let e=0;e<l;e++){let t=a[e],n=a[(e+1)%l];d+=`C`+u(t,n,a[(e+l-1)%l])+` `+u(n,t,a[(e+2)%l])+` `+n.map(e=>e.toFixed(3)).join(` `)}d+=`Z`,A(e,d,n+16,r+16),e.matches(`.fl-glass`)&&k(e,t)}function k(e,t){let n=document.querySelector(`[data-fluid-wall]`);if(!n)return;if(!t.lens){t.lens=document.createElement(`span`),t.lens.className=`fl-rim-lens`;let r=document.createElement(`span`);r.style.backgroundImage=getComputedStyle(n).backgroundImage,r.style.backgroundPosition=n.style.backgroundPosition||`center`,t.lens.append(r),e.append(t.lens)}let r=t.lens.style,i=e.getBoundingClientRect(),a=n.getBoundingClientRect(),o=Math.min(1,Math.hypot(t.x,t.y)/6),s=1+.23*o,c=t.cx+8,l=t.cy+8;r.maskImage=`radial-gradient(circle at `+c+`px `+l+`px,black,transparent 58px)`,r.opacity=.48*o;let u=t.lens.firstChild,d=c-(i.left+t.cx-a.left)*s+2*t.x,f=l-(i.top+t.cy-a.top)*s+2*t.y;u.style.width=a.width+`px`,u.style.height=a.height+`px`,u.style.transform=`translate(`+d+`px,`+f+`px) scale(`+s+`)`}function A(e,t,n,r){e.style.setProperty(`--fl-rim-path`,`path(evenodd,"`+t+`")`);let i=e.matches(`.fl-glass`)?4:2.4,a=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 `+n+` `+r+`" preserveAspectRatio="none"><path d="`+t+`" fill="none" stroke="white" stroke-opacity=".72" stroke-width="`+i+`"/></svg>`;e.style.setProperty(`--fl-rim-stroke`,`url("data:image/svg+xml,`+encodeURIComponent(a)+`")`),e.classList.add(`fl-magnetic`)}function j(e,t,n){let r=e.offsetWidth,i=e.offsetHeight,a=r/2+40,o=e=>(e=C(e,0,1))*e*(3-2*e),s=(e,n)=>o((t-e)/.28)*(1-o((t-.39)/(n-.39))),c=``;function l(e){let r=e===1?40:i+40,l=s(0,.94),u=e*(n?14*l:-32*l+5*Math.sin(Math.PI*o((t-.68)/.32))),d=e*(n?44+14*l:90+48*l);if(n)for(let[t,n,i,o,u]of[[26,14,7,.035,.78],[44,9,7,.1,.65]]){let d=s(o,u);if(d<.015)continue;let f=i*d,p=n*d,m=r+e*t*l,h=(t,n)=>a+p*(t+.12*e)+` `+(m+e*f*n);c+=`M`+h(-1,-.45)+` C`+h(-1,-1.3)+` `+h(-.32,-.93)+` `+h(.4,-1)+` S`+h(1.1,-.6)+` `+h(.86,.16)+` C`+h(.63,.89)+` `+h(.32,1)+` `+h(-.12,1)+` S`+h(-1,.43)+` `+h(-1,-.45)+`Z`}return`H`+(a-d)+` C`+(a-.39*d)+` `+r+` `+(a-.4*d)+` `+(r+u)+` `+a+` `+(r+u)+` S`+(a+.39*d)+` `+r+` `+(a+d)+` `+r}A(e,`M72 40`+l(1)+`H`+(40+r-32)+`a32 32 0 0 1 32 32V`+(40+i-32)+`a32 32 0 0 1 -32 32`+l(-1)+`H72a32 32 0 0 1 -32 -32V72a32 32 0 0 1 32 -32Z`+c,r+80,i+80)}function ee(e,t){if(S.matches)return;x.has(e)&&N(e);let n=E(e,18);n.resize={start:performance.now(),expanding:t},e.style.setProperty(`--fl-rim-pad`,`-41px`),j(e,0,t),P()}function M(e){x.has(e)&&N(e)}function N(e){if(x.get(e)?.control)e.style.translate=x.get(e).translate,e.style.scale=x.get(e).scale,x.delete(e);else{x.get(e)?.lens?.remove(),e.classList.remove(`fl-magnetic`);for(let t of[`fill`,`image`,`blur`,`pad`,`shadow`,`path`,`stroke`])e.style.removeProperty(`--fl-rim-`+t);x.delete(e)}}function te(e){w=0;let t=C(e-T,1,36)/1e3,n=1-Math.exp(-t*27);T=e;for(let[r,i]of x)if(i.resize){let t=(e-i.resize.start)/620;t>=1||r.hidden||r.classList.contains(`fl-warping`)?N(r):(j(r,Math.max(0,t),i.resize.expanding),P())}else if(!r.isConnected||r.closest(`[hidden],.fl-warping,.fl-transitioning`))N(r);else{i.press&&e>=i.press&&(i.press=0,i.tx=i.ty=0),i.cx+=(i.px-i.cx)*n,i.cy+=(i.py-i.cy)*n;for(let e=0;e<6;e++)i.vx+=((i.tx-i.x)*1150-38*i.vx)*t/6,i.vy+=((i.ty-i.y)*1150-38*i.vy)*t/6,i.x+=i.vx*t/6,i.y+=i.vy*t/6;if(i.press||Math.hypot(i.x-i.tx,i.y-i.ty,i.vx/30,i.vy/30)>.015||(i.tx||i.ty)&&Math.hypot(i.cx-i.px,i.cy-i.py)>.1)P();else if(!i.tx&&!i.ty){N(r);continue}i.control?D(r,i):O(r,i)}}function P(){w||=requestAnimationFrame(te)}function F(){B=null,V&&!H&&(U=performance.now(),H=requestAnimationFrame(K));for(let e of x.values())e.press||(e.tx=e.ty=0);x.size&&P()}var I;function ne(e,t=!1){if(F(),!t&&(e.pointerType!==`mouse`||e.buttons)||S.matches)return;let n=I?Math.hypot(e.clientX-I.clientX,e.clientY-I.clientY)/Math.max(5,e.timeStamp-I.timeStamp):0;I=e;let r=[],i=document.querySelector(`dialog[open]`);for(let a of document.querySelectorAll(`[data-fluid-magnet],.fl-group>.fl-button`)){if(a.matches(`:disabled`)||x.get(a)?.resize||i&&!i.contains(a)||a.closest(`[hidden],.fl-warping,.fl-transitioning`))continue;let o=a.getBoundingClientRect(),s=a.matches(`.fl-glass`),c=s?36:19,l=e.clientX-o.left,u=e.clientY-o.top;if(!o.width||l<-c-16||l>o.width+c+16||u<-c||u>o.height+c||(!s&&!t&&r.push({el:a,r:o}),t&&(!a.contains(e.target)||a.matches(`.fl-switch`))))continue;let d=Math.min(o.width/2,o.height/2,parseFloat(getComputedStyle(a).borderTopLeftRadius)||20),f=l-C(l,d,o.width-d),p=u-C(u,d,o.height-d),m=Math.hypot(f,p),h=m-d;if(!m||h>=c||h<=-(t?32:6))continue;let g=t?s?-5:-3.5:(s?4:2)*(1+Math.min(.6,n*.32))*(1-Math.max(0,h)/c)**2*C(1+h/6,0,1),_=x.get(a)||E(a,s?21:9);_.press||(t&&(_.press=performance.now()+115),_.tx=g*f/m,_.ty=g*p/m,_.px=(l-h*f/m)*a.offsetWidth/o.width,_.py=(u-h*p/m)*a.offsetHeight/o.height,_.cx??=_.px,_.cy??=_.py,P())}ae(r,e)}var L=0;document.addEventListener(`pointermove`,e=>{cancelAnimationFrame(L),L=requestAnimationFrame(()=>ne(e))},{passive:!0}),document.addEventListener(`pointerdown`,e=>{cancelAnimationFrame(L);for(let[e,t]of x)t.resize||N(e);if(e.button!==0)return;if(e.target.closest(`.fl-group>.fl-button`)){F(),V&&G();return}ne(e,!0);let t=e.target.closest(`[data-fluid-magnet]`);if(!t||S.matches)return;let n=document.createElement(`div`);n.className=`fl-pressure-spot`;let r=t.matches(`.fl-glass`)?86:32;Object.assign(n.style,{width:r+`px`,height:r+`px`,left:e.clientX-r/2+`px`,top:e.clientY-r/2+`px`}),document.body.append(n),n.animate([{opacity:0,transform:`scale(.35)`},{opacity:1,offset:.29},{opacity:0,transform:`scale(1.16)`}],280).finished.then(()=>n.remove())},!0),document.documentElement.addEventListener(`pointerleave`,F),window.addEventListener(`blur`,F),window.addEventListener(`scroll`,F,{passive:!0});var R=document.createElement(`div`);R.className=`fluid-bridge`,R.setAttribute(`aria-hidden`,`true`),R.innerHTML=`<div></div><div></div><svg xmlns="http://www.w3.org/2000/svg"><path fill="none"/></svg>`;var z=R.querySelector(`path`),B=null,V=null,H=0,U=0,W=0;function G(){V&&=(V.a.classList.remove(`fl-joined`),V.b.classList.remove(`fl-joined`),R.remove(),null)}function re(e,t,n){let r=t.getPropertyValue(`--fl-hi`),i=t.getPropertyValue(`--fl-lo`);if(!r||!i){e.style.background=t.backgroundColor;return}let{x:a,y:o,width:s,height:c}=n,l=15*Math.PI/180,u=Math.sin(l),d=Math.cos(l),f=a*u+o*d,p=f+s*u+c*d,m=.56*Math.SQRT2;e.style.background=`radial-gradient(ellipse `+s*.8*m+`px `+c*1.05*m+`px at `+(a+.2*s)+`px `+(o-.05*c)+`px,#ffffff66,transparent),linear-gradient(165deg,`+r+` `+f+`px,`+i+` `+p+`px)`}function ie(e,t,n,r){let i=(e,t)=>n?t+` `+e:e+` `+t;function a(e,t){let{x:n,y:r,w:a,h:o,r:s}=e,c=t>0?n+a:n,l=t>0?n:n+a,u=t>0?r:r+o;t>0&&r+o;let d=(e,n)=>i(c-t*e,u+t*n),f=(e,n)=>i(l+t*e,u+t*n),p=s*.44771525;return{p:d,h:o,r:s,body:`L`+d(s,o)+` L`+f(s,o)+` C`+f(p,o)+` `+f(0,o-p)+` `+f(0,o-s)+` L`+f(0,s)+` C`+f(0,p)+` `+f(p,0)+` `+f(s,0)+` L`+d(s,0)}}let o=a(e,1),s=a(t,-1),c=t.x-e.x-e.w,l=Math.min(e.h,t.h)*(.015+.149*r);function u(n,a){let s=Math.max(0,2-c*.12)+(1-r)*1.5,u=i((e.x+e.w+t.x)/2,(e.y+t.y)/2+(e.h+t.h)/4+(n===o?-l:l)),d=Math.max(1.5,c*.16+1),f=c/2-d,p=(n===o?1:-1)*(t.y+t.h/2-(e.y+e.h/2))/2,m=e=>Math.min(e.h*.21,e.r*.65);return` C`+n.p(n.r*.35,0)+` `+n.p(s,m(n)*.46)+` `+n.p(s,m(n))+` C`+n.p(s,n.h/2-l)+` `+n.p(-f,n.h/2-l+p)+` `+u+` C`+a.p(-f,a.h/2+l+p)+` `+a.p(s,a.h/2+l)+` `+a.p(s,a.h-m(a))+` C`+a.p(s,a.h-m(a)*.46)+` `+a.p(a.r*.35,a.h)+` `+a.p(a.r,a.h)}return`M`+o.p(o.r,0)+u(o,s)+s.body+u(s,o)+o.body+`Z`}function ae(e,t){for(let n of e)for(let r of e){if(!n.el.parentElement.matches(`.fl-group`)||n===r||n.el.parentElement!==r.el.parentElement)continue;let e=n.el.parentElement.matches(`.fl-vertical`),i=e?n.r.bottom:n.r.right,a=e?r.r.top:r.r.left;if(a-i<-12||a-i>34)continue;let o=e?`left`:`top`,s=e?`width`:`height`,c=n.r[o]+n.r[s]/2,l=r.r[o]+r.r[s]/2,u=(i+a)/2;if(!(Math.abs(c-l)>25||Math.abs((e?t.clientX:t.clientY)-(c+l)/2)>Math.max(20,n.r[s]*.55)||Math.abs((e?t.clientY:t.clientX)-u)>20)){B={a:n.el,b:r.el,vertical:e},H||=(U=performance.now(),requestAnimationFrame(K));return}}}function K(e){let t=Math.min(50,e-U);if(U=e,H=0,B&&(!V||B.a!==V.a||B.b!==V.b)&&(G(),(V=B).a.parentElement.prepend(R),V.a.classList.add(`fl-joined`),V.b.classList.add(`fl-joined`),W=0),!V)return;W+=(+!!B-W)*(1-Math.exp(-t/65));let{a:n,b:r,vertical:i}=V,a=n.getBoundingClientRect(),o=r.getBoundingClientRect();if(!n.isConnected||!r.isConnected||n.closest(`.fl-warping,.fl-transitioning`)||!B&&W<.01||!a.width||!o.width||S.matches){G();return}let s=n.parentElement,c=s.getBoundingClientRect(),l=Math.min(a.left,o.left),u=Math.min(a.top,o.top),d=Math.max(a.right,o.right)-l,f=Math.max(a.bottom,o.bottom)-u,p=getComputedStyle(n),m=getComputedStyle(r);function h(e,t,n){let r=i?e.height:e.width,a=i?e.width:e.height;return{x:i?e.top-u:e.left-l,y:i?e.left-l:e.top-u,w:r,h:a,r:Math.min(r/2,a/2,parseFloat(n.borderTopLeftRadius)*e.width/t.offsetWidth)}}let g=h(a,n,p),_=h(o,r,m),v=ie(g,_,i,W),y=(g.x+g.w+_.x)/2,b=Math.max(7,(_.x-g.x-g.w)*.65),x=i?`bottom`:`right`,C=[],w=!1;for(let[e,t,i,s]of[[0,a,p,n],[1,o,m,r]]){let n=Number(getComputedStyle(s,`::before`).opacity);if(Math.abs(n-(s.matches(`:hover`)?.65:0))>.001&&(w=!0),n>0){let e=parseFloat(i.getPropertyValue(`--fl-light-x`)||`50`)/100,r=parseFloat(i.getPropertyValue(`--fl-light-y`)||`15`)/100,a=t.left-l+e*t.width,o=t.top-u+r*t.height,s=Math.max(e,1-e)*t.width*Math.SQRT2,c=Math.max(r,1-r)*t.height*Math.SQRT2;C.push(`radial-gradient(ellipse ${s}px ${c}px at ${a}px ${o}px, rgb(255 255 255 / ${n*176/255}), transparent 64%)`)}let r=R.children[e];re(r,i,{x:t.left-l,y:t.top-u,width:t.width,height:t.height}),r.style.maskImage=`linear-gradient(to `+x+`,`+(e?`transparent`:`black`)+` `+(y-b)+`px,`+(e?`black`:`transparent`)+` `+(y+b)+`px)`}R.style.setProperty(`--fl-glints`,C.join(`,`)||`none`),z.setAttribute(`d`,v),R.classList.toggle(`colored`,!0);let T=s.matches(`.fl-vertical`),E=e=>e.backgroundColor===`rgba(0, 0, 0, 0)`?`transparent`:`black`;z.parentElement.style.maskImage=T?`linear-gradient(to bottom,`+E(p)+` 30%,`+E(m)+` 70%)`:`none`,Object.assign(R.style,{width:d+`px`,height:f+`px`,left:l-c.left-s.clientLeft+`px`,top:u-c.top-s.clientTop+`px`,clipPath:`path("`+v+`")`});let D=[a.left,a.top,a.width,a.height,o.left,o.top,o.width,o.height],O=V.last&&D.every((e,t)=>Math.abs(e-V.last[t])<.005);V.last=D,(w||!O||W<.999||!B)&&(H=requestAnimationFrame(K))}var q=new WeakMap;function oe(e){q.get(e)?.cancel(),q.delete(e)}function se(e,t,n){if(oe(e),matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let r=e.getBoundingClientRect(),i=r.width,a=r.height;if(!i||!a||!t.width||!t.height)return;let o=e.dataset.fluidQuality===`light`,s=[],c=o?12:28;for(let e=0;e<=c;e++){let l=e/c,u=(1-l)**3,d=Math.sin(Math.PI*l)*(1-l),f=Math.sin(2*Math.PI*l)*d*(n?1:-1),p={transformOrigin:`0 0`,transform:`translate(${(t.left-r.left)*u}px,${(t.top-r.top)*u}px) scale(${1+(t.width/i-1)*u+.054*f},${1+(t.height/a-1)*u-.068*f}) skewX(${f*1.8}deg)`};if(!o){let e=(n?u:1-u)*26,t=Math.min(100,a*.18)*d,r=t*(1+Math.sin(6*l)*.6),o=t*(1-Math.sin(6*l)*.6);p.clipPath=`path("M ${e} 0 C ${i*.38} 0 ${i*.27} ${r} ${i*.53} ${r*.65} S ${i*.75} 0 ${i-e} 0 Q ${i} 0 ${i} ${e} C ${i} ${a*.35} ${i-o*.6} ${a*.55} ${i} ${a-e} Q ${i} ${a} ${i-e} ${a} C ${i*.7} ${a} ${i*.7} ${a-o} ${i*.46} ${a-o*.65} S ${i*.25} ${a} ${e} ${a} Q 0 ${a} 0 ${a-e} C 0 ${a*.65} ${r*.7} ${a*.4} 0 ${e} Q 0 0 ${e} 0 Z")`}s.push(p)}let l=e.animate(s,{duration:o?250:n?450:410});return q.set(e,l),l.onfinish=()=>{q.get(e)===l&&q.delete(e)},l}var J=!1,Y=()=>new Promise(e=>requestAnimationFrame(e)),ce=matchMedia(`(prefers-reduced-motion: reduce)`),X=e=>typeof e==`string`?document.querySelector(e):e,Z=(e,t,n)=>Math.max(t,Math.min(e,n)),Q=new WeakMap,le=new WeakSet,ue=!1;function de(e,t=6){let n=X(e),r=Z(Math.round(Number(t)||0),0,32),i=[];for(let e=1;e<=r;e++){let t=30+Math.round(e/r*35);i.push(`calc(var(--fl-side-x,0px) * `+e+`) calc(var(--fl-side-y,1px) * `+e+`) 0 color-mix(in srgb,var(--fluid-side,var(--fluid-color,#216bff)),#071534 `+t+`%)`)}r?n.dataset.fluidDepth=String(r):n.removeAttribute(`data-fluid-depth`),n.style.setProperty(`--fl-layers`,i.join(`,`)||`0 0 transparent`)}function et(e){e.style.removeProperty(`--fl-side-x`),e.style.removeProperty(`--fl-side-y`),e.style.removeProperty(`--fl-rx`),e.style.removeProperty(`--fl-ry`)}function tt(e){if(ce.matches||e.pointerType===`touch`)return;let t=e.target.closest?.(`[data-fluid-tilt],.fl-button`);if(!t)return;let n=t.getBoundingClientRect();if(!n.width||!n.height)return;let r=Z((e.clientX-n.left)/n.width,0,1),i=Z((e.clientY-n.top)/n.height,0,1);if(t.style.setProperty(`--fl-light-x`,r*100+`%`),t.style.setProperty(`--fl-light-y`,i*100+`%`),t.hasAttribute(`data-fluid-tilt`)){let e=Number(t.dataset.fluidTilt||12);t.style.setProperty(`--fl-side-x`,(1-2*r)*e/26+`px`),t.style.setProperty(`--fl-side-y`,1+(1-2*i)*e/35+`px`),t.style.setProperty(`--fl-rx`,(1-2*i)*e+`deg`),t.style.setProperty(`--fl-ry`,(2*r-1)*e+`deg`)}}function nt(e,t,n){if(!n)return;let r=e.getBoundingClientRect(),i=t.offsetWidth,a=t.offsetHeight,o=n===`top`||n===`auto`&&innerHeight-r.bottom<a+22&&r.top>innerHeight-r.bottom;t.style.left=Z(r.left+(r.width-i)/2,12,innerWidth-12-i)+`px`,t.style.top=Z(o?r.top-a-10:r.bottom+10,12,innerHeight-12-a)+`px`}function rt(e,t,n={}){let r=X(e),i=X(t);if(!i||!r)throw Error(`Fluid: elemento ou acionador ausente`);if(Q.has(i))return Q.get(i);let a=i.matches(`.fl-dropdown`),o=n.placement??r.dataset.fluidPlacement??(a?`auto`:null),s=n.outside??a,c=!i.hidden,l,u,d=()=>r.setAttribute(`aria-expanded`,String(c));i.id&&r.setAttribute(`aria-controls`,i.id),d();function f(e){if(e===c)return u||Promise.resolve(!0);if(!i.isConnected||!r.isConnected)return Promise.resolve(!1);l?.(!1),c=e,d(),M(i),M(r),e&&(i.hidden=!1,nt(r,i,o));let t=new Promise(e=>l=e);u=t;let a=Number(n.duration??i.dataset.fluidDuration),s=Number(n.fluidity??i.dataset.fluidity??1);return v(i,r,!e,()=>{i.hidden=!e,u=null,l(!0),l=null,!e&&document.activeElement===document.body&&r.focus({preventScroll:!0}),i.dispatchEvent(new CustomEvent(e?`fluid:open`:`fluid:close`,{bubbles:!0}))},()=>{},{duration:Number.isFinite(a)?Z(a,0,1e4):void 0,fluidity:Number.isFinite(s)?Z(s,0,1.3):1,quality:n.quality??i.dataset.fluidQuality}),t}let p={open:()=>f(!0),close:()=>f(!1),toggle:()=>f(!c),get isOpen(){return c},destroy(){u&&_(),m.abort(),Q.delete(i),r.removeAttribute(`aria-expanded`),r.removeAttribute(`aria-controls`)}},m=new AbortController,h=(e,t,n)=>e.addEventListener(t,n,{signal:m.signal});if(h(r,`click`,p.toggle),h(i,`click`,e=>{e.target.closest(`[data-fluid-close]`)&&p.close()}),h(document,`keydown`,e=>{c&&e.key===`Escape`&&!e.defaultPrevented&&(e.preventDefault(),p.close().then(e=>{e&&r.focus()}))}),s&&h(document,`pointerdown`,e=>{c&&!i.contains(e.target)&&!r.contains(e.target)&&p.close()}),o){let e=()=>{c&&nt(r,i,o)};h(window,`resize`,e),document.addEventListener(`scroll`,e,{capture:!0,passive:!0,signal:m.signal}),e()}return Q.set(i,p),p}function $(e=document){if(!ue){ue=!0;let e=document.createElement(`style`);e.dataset.fluidStyles=``,e.textContent=i,document.head.prepend(e),b(document,()=>!ce.matches),document.addEventListener(`pointerdown`,e=>{let t=e.target.closest?.(`[data-fluid-drag]`),n=t?.closest(`.fl-window`);if(!n||!e.isPrimary||e.button||e.target.closest(`button,input,a,textarea`))return;let r=n.getBoundingClientRect();t.setPointerCapture(e.pointerId);let i=t=>{let i=Z(r.x+t.clientX-e.clientX,0,innerWidth-r.width),a=Z(r.y+t.clientY-e.clientY,0,innerHeight-r.height);n.style.left=i+r.width/2+`px`,n.style.top=a+r.height/2+`px`};t.addEventListener(`pointermove`,i),t.addEventListener(`lostpointercapture`,()=>t.removeEventListener(`pointermove`,i),{once:!0})}),document.addEventListener(`pointermove`,tt,{passive:!0}),document.addEventListener(`pointerout`,e=>{let t=e.target.closest?.(`[data-fluid-tilt]`);t&&!t.contains(e.relatedTarget)&&et(t)})}for(let t of e.querySelectorAll(`.fl-range`)){let e=()=>t.style.setProperty(`--fl-range`,100*Z((Number(t.value)-Number(t.min||0))/(Number(t.max||100)-Number(t.min||0)||1),0,1)+`%`);e(),le.has(t)||(t.addEventListener(`input`,e),le.add(t))}for(let t of e.querySelectorAll(`.fl-dock`))r(t);for(let t of e.querySelectorAll(`[data-fluid-depth]`))de(t,t.dataset.fluidDepth||6);for(let t of e.querySelectorAll(`[data-fluid-toggle]`)){let e=document.getElementById(t.dataset.fluidToggle);e&&rt(t,e)}}return document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,()=>$(),{once:!0}):$(),e.bind=rt,e.cursor=function(e,t=`#101422`){let n=document.createElement(`div`);if(!n.showPopover)return()=>{};n.className=`fl-cursor`,n.setAttribute(`popover`,`manual`),n.setAttribute(`aria-hidden`,`true`),n.innerHTML=`<svg style="display:block;width:112px;height:112px;max-width:none;max-height:none;margin:0;padding:0;border:0;transform:none" viewBox="-56 -56 112 112"><path stroke="#ffffffbf" stroke-width="1.1"/></svg>`;let r=n.querySelector(`path`);r.style.fill=t,document.body.append(n);let i=matchMedia(`(prefers-reduced-motion: reduce)`),a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=!1;function m(){p&&(cancelAnimationFrame(d),d=0,p=!1,document.documentElement.classList.remove(`fl-pointer`),n?.hidePopover())}function h(e){d=0;let t=a+15,p=o+6,m=Math.min(.05,Math.max(0,(e-f)/1e3));f=e;let g=Math.ceil(m*120);for(let e=0;e<g;e++){let e=m/g;l+=((t-s)*480-l*29)*e,u+=((p-c)*480-u*29)*e,s+=l*e,c+=u*e}let _=i.matches||Math.hypot(t-s,p-c)<.04&&Math.hypot(l,u)<1;_&&(s=t,c=p,l=u=0);let v=s-a,y=c-o,b=Math.hypot(v,y);b>65&&(s=a+v*65/b,c=o+y*65/b);let x=Math.atan2(y,v),S=Math.min(b,45),C=Math.max(0,(S-16)/29),w=7.4-C*1.6,T=Math.max(-1,Math.min(1,(u*Math.cos(x)-l*Math.sin(x))/750))*C*9,E=r,D=Math.max(0,Math.min(1,(S-7)/9)),O=4.2+(w-4.2)*(1-D),k=w,A=D*(4.3-.1*C);E.setAttribute(`d`,`M0 ${-O}
    C${S*.34} ${-O+A+T} ${S*.62} ${-k+A+T} ${S} ${-k}
    A${k} ${k} 0 0 1 ${S} ${k}
    C${S*.62} ${k-A+T} ${S*.34} ${O-A+T} 0 ${O}
    A${O} ${O} 0 0 1 0 ${-O}Z`),E.setAttribute(`transform`,`rotate(`+x*180/Math.PI+`)`),n.style.transform=`translate3d(`+(a-56)+`px,`+(o-56)+`px,0)`,_||(d=requestAnimationFrame(h))}function g(t){if(i.matches||!e.contains(t.target)||t.pointerType!==`mouse`||!(t.target instanceof Element)||t.target.closest(`input,textarea,[contenteditable=true],.resize,.drawing,webview,iframe,dialog`))return m();a=t.clientX,o=t.clientY,p?d||=(f=performance.now(),requestAnimationFrame(h)):(p=!0,s=a+15,c=o+6,l=u=0,f=performance.now(),n.showPopover(),document.documentElement.classList.add(`fl-pointer`),h(f))}return window.addEventListener(`pointermove`,g,!0),window.addEventListener(`pointerdown`,g,!0),window.addEventListener(`blur`,m),document.addEventListener(`visibilitychange`,m),document.documentElement.addEventListener(`pointerleave`,m),()=>{m(),n.remove(),window.removeEventListener(`pointermove`,g,!0),window.removeEventListener(`pointerdown`,g,!0),window.removeEventListener(`blur`,m),document.removeEventListener(`visibilitychange`,m),document.documentElement.removeEventListener(`pointerleave`,m)}},e.depth=de,e.dock=r,e.finish=_,e.init=$,e.melt=async function(e,t,n=1500){if(J)return t();J=!0;let r=document.createElement(`canvas`),i=null,a=!1;try{if(!n||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;await Y(),await Y();let o=e.getBoundingClientRect(),c=await s(e,o,Math.min(1.5,devicePixelRatio),!0);if(r.width=c.width,r.height=c.height,r.style.cssText=`position:fixed;pointer-events:none;z-index:2147483647`,Object.assign(r.style,{left:o.left+`px`,top:o.top+`px`,width:o.width+`px`,height:o.height+`px`}),!(i=r.getContext(`webgl2`,{alpha:!1,antialias:!1})))return;let l=i.createProgram();for(let[e,t]of[[i.VERTEX_SHADER,`#version 300 es
out vec2 uv;
void main(){
  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  uv=vec2(p.x,1.-p.y);
  gl_Position=vec4(p*2.-1.,0.,1.);
}`],[i.FRAGMENT_SHADER,`#version 300 es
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
}`]]){let n=i.createShader(e);if(i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(n)||`Shader`);i.attachShader(l,n)}if(i.linkProgram(l),!i.getProgramParameter(l,i.LINK_STATUS))throw Error(i.getProgramInfoLog(l)||`WebGL`);i.useProgram(l),i.bindTexture(i.TEXTURE_2D,i.createTexture()),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,c),i.uniform2f(i.getUniformLocation(l,`size`),c.width,c.height);let u=i.getUniformLocation(l,`time`);r.oncontextmenu=e=>e.preventDefault();let d=await Y();document.body.append(r);let f=0;do i.uniform1f(u,f),i.drawArrays(i.TRIANGLES,0,3),!a&&f>=.42&&(a=!0,t()),f=(await Y()-d)/n;while(f<1)}catch(e){console.warn(`Fluid.melt`,e)}finally{r.remove(),i?.getExtension(`WEBGL_lose_context`)?.loseContext(),J=!1,a||t()}},e.resize=function(e,t){let n=X(e);M(n);let r=n.getBoundingClientRect();t(n);let i=n.getBoundingClientRect().width>r.width;return n.matches(`.fl-glass`)&&ee(n,i),se(n,r,i)},e.tilt=function(e,t=12){let n=X(e);return n.dataset.fluidTilt=String(Z(Number(t)||0,0,45)),()=>{n.removeAttribute(`data-fluid-tilt`),et(n)}},e})({});