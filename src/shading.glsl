float panel(vec3 ray, vec3 source, vec2 size){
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
}