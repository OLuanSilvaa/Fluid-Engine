#version 300 es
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
