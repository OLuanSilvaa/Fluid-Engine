// biblioteca/src/dock.ts
var te = 0, W = /* @__PURE__ */ new WeakSet();
function Q(e) {
	if (W.has(e)) return;
	W.add(e);
	let t = "fl-lift-" + ++te + "-", n = document.createElement("canvas");
	n.width = 256, n.height = 1;
	let r = n.getContext("2d");
	for (let e = 0; e < 256; e++) {
		let t = Math.sin(Math.PI * e / 255) ** 2;
		r.fillStyle = "rgb(128," + Math.round(128 + 127 * t) + ",0)", r.fillRect(e, 0, 1, 1);
	}
	let i = n.toDataURL(), a = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	a.style.cssText = "position:absolute;width:0;height:0;pointer-events:none", e.append(a), e.querySelectorAll("button").forEach((n, r) => {
		let o = n.querySelector("i");
		if (!o) return;
		let s = t + r, c = document.createElementNS(a.namespaceURI, "filter");
		c.id = s, c.setAttribute("primitiveUnits", "objectBoundingBox"), c.setAttribute("color-interpolation-filters", "sRGB");
		for (let e of ["x", "y"]) c.setAttribute(e, "-50%");
		for (let e of ["width", "height"]) c.setAttribute(e, "200%");
		c.innerHTML = `<feImage href="${i}" x="0" y="-0.5" width="1" height="2" preserveAspectRatio="none" result="strip"/>
      <feFlood flood-color="rgb(128,128,0)" result="neutral"/>
      <feComposite in="strip" in2="neutral" operator="over" result="field"/>
      <feDisplacementMap in="SourceGraphic" in2="field" xChannelSelector="R" yChannelSelector="G" scale="0"/>`, a.append(c);
		let l = c.lastElementChild, u = 0, d = 0, f = 0, p = 0;
		function m(e) {
			u += (d - u) * (1 - Math.exp(-Math.min(40, e - p) / 65)), p = e, Math.abs(d - u) < .002 && (u = d), l.setAttribute("scale", String(u)), u === d ? (f = 0, u || o.style.removeProperty("filter")) : f = requestAnimationFrame(m);
		}
		function h(e) {
			d = e, f ||= (p = performance.now(), o.style.filter = "url(#" + s + ")", requestAnimationFrame(m));
		}
		n.addEventListener("pointermove", (t) => {
			if (t.pointerType === "touch" || t.buttons || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
			let r = n.getBoundingClientRect();
			h((.16 + .2 * Number(e.dataset.fluidity || 1)) * (.7 + .5 * (r.bottom - t.clientY) / r.height));
		}), n.addEventListener("pointerleave", () => h(0)), n.addEventListener("pointerdown", () => h(0));
	});
}
// biblioteca/src/glass.css?raw
var oe = "body .fl-magnetic.fl-magnetic{\n  isolation:isolate;background:transparent!important;border-color:transparent!important;\n  backdrop-filter:none!important;box-shadow:var(--fl-rim-shadow)!important;\n  transition-property:transform,width\n}\nbody .fl-magnetic.fl-magnetic:after{\n  content:\"\";position:absolute;inset:var(--fl-rim-pad);pointer-events:none;z-index:-2;\n  background:var(--fl-rim-stroke) center/100% 100% no-repeat,var(--fl-rim-image) center/100% 100%,var(--fl-rim-fill);\n  backdrop-filter:var(--fl-rim-blur);clip-path:var(--fl-rim-path)\n}\nbody .fl-glass.fl-magnetic:before{display:none}\n\n.fl-rim-lens{position:absolute;inset:var(--fl-rim-pad);clip-path:var(--fl-rim-path);pointer-events:none;z-index:-1;overflow:hidden}\n.fl-rim-lens>span{background-size:cover;filter:blur(2px)}\n[data-fluid-theme=dark] .fl-rim-lens>span{filter:brightness(.54) blur(2px)}\n.fl-pressure-spot{position:fixed;pointer-events:none;z-index:999}\n.fl-pressure-spot{border-radius:50%;background:radial-gradient(ellipse at 50% 33%,#0e275536,transparent 59%),radial-gradient(ellipse at 50% 70%,#fff8,transparent 52%);mask-image:radial-gradient(black 30%,transparent 71%)}\n.fl-joined{background-clip:text!important;border-color:transparent!important;box-shadow:none!important;backdrop-filter:none!important}\n.fl-joined::before{visibility:hidden}\n.fluid-bridge::after{content:\"\";position:absolute;inset:0;background:var(--fl-glints,none)}\n.fluid-bridge{position:absolute;pointer-events:none;isolation:isolate;backdrop-filter:blur(6px) saturate(1.27)}\n.fluid-bridge.colored{backdrop-filter:none}\n.fluid-bridge>div,.fluid-bridge>svg{position:absolute;inset:0;width:100%;height:100%}\n.fluid-bridge>div+div{mix-blend-mode:plus-lighter}\n.fluid-bridge>svg{stroke:var(--fluid-edge,#ffffff99);stroke-width:2;filter:drop-shadow(0 1px 1px #fff7)}\n.fluid-bridge.colored>svg{stroke:#ffffff7d;filter:drop-shadow(0 2px 2px #fffa) drop-shadow(0 -2px 2px #14204b33)}\n.fl-rim-lens>span{position:absolute;left:0;top:0;transform-origin:0 0}\n\n.fl-overlay{position:fixed;inset:auto;margin:0;max-width:none;max-height:none;border:0;padding:0;background:none;pointer-events:none}\n.fl-overlay.fl-casting{filter:drop-shadow(0 18px 26px #09204435) drop-shadow(0 4px 7px #11264720)}\n.fl-warping{opacity:0!important}\n.fl-transitioning{pointer-events:none!important}\n.fl-cursor{position:fixed;inset:0 auto auto 0;margin:0;padding:0;border:0;background:none;width:112px;height:112px;overflow:clip;pointer-events:none;will-change:transform}\nhtml.fl-pointer,html.fl-pointer *{cursor:none!important}\n.fl-glass,.fl-button,.fl-switch,.fl-group{box-sizing:border-box;position:relative}\n.fl-glass{isolation:isolate;color:inherit;background:rgb(255 255 255 / var(--fluid-opacity,.72));backdrop-filter:blur(var(--fluid-blur,18px)) saturate(1.35);border:1px solid #ffffffcc;border-radius:var(--fluid-radius,24px);padding:24px;box-shadow:inset 0 1px 2px #fffd,0 18px 36px #09204423,0 4px 8px #11264712}\n[data-fluid-theme=dark] .fl-glass,.fl-glass[data-fluid-theme=dark]{color:#f3f7ff;background:rgb(16 29 53 / var(--fluid-opacity,.79));border-color:#ffffff42;box-shadow:inset 0 1px 2px #ffffff47,0 18px 40px #08102242}\n.fl-window,.fl-dropdown{position:fixed;z-index:var(--fluid-z,10000);max-width:calc(100vw - 24px);max-height:calc(100dvh - 24px);margin:0}\n.fl-window{width:420px;inset:50% auto auto 50%;translate:-50% -50%}\n.fl-dropdown{width:280px;padding:16px}\n.fl-window[hidden],.fl-dropdown[hidden],[data-fluid-panel][hidden]{display:none!important}\n.fl-scroll{max-height:calc(100dvh - 80px);overflow:auto;scrollbar-width:thin}\n.fl-button{\n --fl-hi:color-mix(in srgb,var(--fluid-color,#216bff),white 30%);\n --fl-lo:color-mix(in srgb,var(--fluid-color,#216bff),#001142 20%);\n --fl-layers:0 0 transparent;\n display:inline-flex;align-items:center;justify-content:center;gap:.55em;\n font:inherit;font-weight:600;color:white;cursor:pointer;user-select:none;\n min-height:42px;border:1px solid #ffffff70;border-radius:var(--fluid-radius,16px);padding:.68em 1.15em;\n background:radial-gradient(ellipse 63% 83% at 20% -5%,#ffffff66,transparent),linear-gradient(165deg,var(--fl-hi),var(--fl-lo));\n box-shadow:inset 0 1px 3px #ffffffbf,inset 0 -2px 4px #00154825,var(--fl-layers),0 6px 13px #06183d26;\n transition:transform .32s cubic-bezier(.18,1.4,.31,1),box-shadow .18s\n}\n.fl-button::before{content:\"\";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .18s;background:radial-gradient(ellipse at var(--fl-light-x,50%) var(--fl-light-y,15%),#ffffffb0,transparent 64%)}\n.fl-button:enabled:hover::before{opacity:.65}\n.fl-button:enabled:active{transform:translateY(2px) scale(.97, .93)}\n.fl-button:disabled,.fl-switch:disabled{opacity:.52;cursor:default}\n:is(.fl-button,.fl-switch):focus-visible{outline:3px solid var(--fluid-color,#216bff);outline-offset:4px}\n.fl-group{isolation:isolate;display:inline-flex;gap:12px;align-items:center}\n.fl-group.fl-vertical{flex-direction:column}\n.fl-group>.fl-button{z-index:1}\n.fl-group>.fl-button.fl-joined{background:none!important}\n.fl-group>.fl-button:enabled:hover{transform:translateY(-5px) scale(1.09)}\n.fl-switch[type=checkbox]{appearance:none;display:inline-block;vertical-align:middle;flex:none;width:50px;height:29px;border-radius:30px;cursor:pointer;padding:0;margin:0;border:1px solid #ffffff70;background-color:#8696af;background-image:linear-gradient(155deg,#ffffff55,transparent 60%,#06163125);box-shadow:inset 0 2px 5px #07204642,0 1px 1px #fff7;transition:background-color .22s}\n.fl-switch[type=checkbox]:checked{background-color:var(--fluid-color,#216bff)}\n.fl-switch[type=checkbox]::before{content:\"\";position:absolute;left:2px;top:2px;width:23px;height:23px;border-radius:50%;background:radial-gradient(ellipse at 31% 19%,white,#ffffff65 23%,transparent 55%),linear-gradient(148deg,white 12%,#deeaff 70%,white);box-shadow:inset 0 0 0 1px white,inset 0 -2px 3px #537fa644,0 2px 5px #07254456;transition:transform .34s cubic-bezier(.2,1.36,.38,1),width .14s}\n.fl-switch[type=checkbox]:checked::before{transform:translateX(21px)}\n.fl-switch[type=checkbox]:active::before{width:28px;border-radius:55% 45% 45% 55%}\n.fl-switch[type=checkbox]:checked:active::before{transform:translateX(16px)}\n[data-fluid-tilt]{transform:perspective(var(--fluid-perspective,850px)) rotateX(var(--fl-rx,var(--fluid-x,0deg))) rotateY(var(--fl-ry,var(--fluid-y,0deg)));transform-style:preserve-3d;transition:transform .42s cubic-bezier(.18,.86,.23,1.12)}\n[data-fluid-tilt]>*{transform:translateZ(var(--fluid-lift,8px))}\n[data-fluid-depth]:not(.fl-button){box-shadow:inset 0 1px 3px #ffffffbf,var(--fl-layers),0 14px 25px #00194226}\n@media(prefers-reduced-motion:reduce){\n .fl-button,.fl-switch,.fl-switch::before,[data-fluid-tilt],.fl-button::before{transition:none!important;transform:none}\n .fl-group>.fl-button:enabled:hover,.fl-button:enabled:active{transform:none}\n}\n\n.fl-range{accent-color:var(--fluid-color,#216bff);cursor:pointer}\n[data-fluid-drag]{touch-action:none;cursor:grab}\n[data-fluid-drag]:active{cursor:grabbing}\n.fl-dock{display:inline-flex;align-items:center;gap:12px;padding:12px;perspective:750px}\n.fl-dock button{border:0;background:none;padding:0;position:relative;cursor:pointer}\n.fl-dock button>i{font-style:normal;transition:transform .3s cubic-bezier(.15,1.45,.32,1);pointer-events:none}\n.fl-dock button:hover>i{transform:translateY(-7px) scale(1.12)}\n@media(prefers-reduced-motion:reduce){.fl-dock button:hover>i{transform:none}}\n\n[data-fluid-depth]{transition:transform .35s cubic-bezier(.18,.86,.23,1.12),box-shadow .22s ease-out}\n.fl-range[type=range]{appearance:none;border:0;background:transparent;height:26px}\n.fl-range::-webkit-slider-runnable-track{height:6px;border-radius:99px;background:linear-gradient(to right,var(--fluid-color,#216bff) var(--fl-range),#7189bb42 var(--fl-range));box-shadow:inset 0 1px 2px #12274417}\n.fl-range::-webkit-slider-thumb{appearance:none;margin-top:-7px;border:1px solid #fffd;border-radius:50%;height:20px;width:20px;background:linear-gradient(145deg,#fff 28%,#d4e4ff);box-shadow:inset 0 1px 2px white,0 1px 5px #12336255;transition:transform .22s cubic-bezier(.2,1.5,.4,1)}\n.fl-range:active::-webkit-slider-thumb{transform:scale(1.25,.92)}\n.fl-range::-moz-range-track{height:6px;background:#7189bb42;border-radius:10px}\n.fl-range::-moz-range-progress{height:6px;background:var(--fluid-color,#216bff);border-radius:10px}\n.fl-range::-moz-range-thumb{background:#fff;border:1px solid #d4e4ff;border-radius:50%;height:20px;width:20px;box-shadow:0 1px 5px #12336255}\n@media(prefers-reduced-motion:reduce){[data-fluid-depth],.fl-range::-webkit-slider-thumb{transition:none}}\n", 
// biblioteca/src/window.frag?raw
i = "#version 300 es\nprecision highp float;\nuniform vec3 view,tint,lightTint;\nuniform vec4 rect;\nuniform float softness,topProgress;\nuniform vec3 seed;\nuniform float progress,corner,flip,opacity,dark;\nuniform sampler2D content;\n\n\nout vec4 pixel;\n// SHADING\n\n// Work upwards from the trigger. Each row of the surface and its contents\n// travels together, including the delayed, narrower end of the sheet.\nvec3 surface(vec2 p){\n  float t=progress;\n  float nearY=seed.y+seed.z;\n  float farY=seed.y-seed.z;\n  float delay=min(.56,.42*softness);\n  float y0=mix(farY,rect.y,smoothstep(0.,1.-.86*delay,topProgress));\n  float y1=mix(nearY,rect.y+rect.w,smoothstep(delay,1.,t));\n  float height=max(1.,y1-y0);\n  float v=clamp((p.y-y0)/height,0.,1.);\n  float lag=smoothstep(.04,.96,v);\n  t=mix(topProgress,progress,lag);\n  float k=smoothstep(delay*lag,1.-delay*(1.-lag),t);\n  float pulse=sin(3.14159265*k)*softness;\n  float width=mix(seed.z,.5*rect.z,k);\n  float size=min(rect.z,rect.w);\n  float bend=sin(7.*v+9.*t)+.38*sin(15.*v-8.*t);\n  float x=mix(seed.x,rect.x+.5*rect.z,k)+size*.053*pulse*bend;\n  width*=1.+.15*pulse*sin(9.*v-6.*t);\n  float u=(p.x-x)/width;\n  float wave=sin(3.14159265*t)*size*.024*softness;\n  float q=p.y-wave*(sin(3.7*u+7.*t)+.48*sin(6.*u-8.*t))*(1.-v);\n  float z=(q-y0)/height;\n  float r=min(min(width,.5*height),mix(seed.z,corner,k)+12.*pulse);\n  vec2 d=abs(vec2(p.x-x,q-y0-height*.5))-vec2(width,.5*height)+r;\n  float dist=length(max(d,0.))+min(max(d.x,d.y),0.)-r;\n  // A monotone vertical displacement keeps every row in the texture.\n  z+=sin(z*3.14159265)*.112*sin(t*3.14159265)*softness;\n  return vec3(.5+.5*u,z,dist);\n}\nvoid main(){\n  vec2 px=vec2(gl_FragCoord.x,view.y-gl_FragCoord.y)/view.x;\n  vec2 p=vec2(px.x,flip*px.y);\n  vec3 s=surface(p);\n  float dist=s.z;\n  // Adjacent fragments already computed this distance. Reuse their slope.\n  vec2 grad=vec2(dFdx(dist),-flip*dFdy(dist))*view.x;\n  float aa=max(.2,fwidth(dist));\n  if(dist>aa){pixel=vec4(0.);return;}\n  dist/=max(1.,length(grad));\n  grad.y*=flip;\n  vec2 uv=vec2(s.x,flip<0.?1.-s.y:s.y);\n  float lag=smoothstep(.04,.96,s.y);\n  float t=mix(topProgress,progress,lag);\n  float motion=sin(3.141593*t)*softness;\n  float ripple=sin(6.*s.x+9.*s.y-11.*t)+.42*sin(15.*s.x-6.*s.y+7.*t);\n  float glass=smoothstep(.13+.34*lag,.6+.4*lag,t+.06*motion*ripple);\n  float depth=clamp(1.+dist/mix(seed.z+motion*26.,9.,glass),0.,1.);\n  float z=sqrt(max(0.,1.-depth*depth));\n  vec2 flow=vec2(cos(7.*s.x+4.*s.y-10.*t),ripple);\n  vec3 n=normalize(vec3(grad*depth+.32*motion*z*flow,max(z,.001)));\n  vec3 light=shade(view.zy/view.x*.5+(uv-.5)*2.5,n,z);\n  vec3 pearl=mix(vec3(1.),vec3(.065,.115,.195),dark);\n  float edge=exp(min(0.,dist)*.23);\n  vec3 col=mix(light,pearl,glass*(1.-.73*edge));\n  col+=vec3(.78,.92,1.)*exp(-abs(dist+1.4)*1.35)*(.58+.36*abs(n.y));\n  col+=lightTint*.31*exp(-abs(dist+4.5)*.91);\n  vec2 inset=vec2(.045+.18*(1.-glass),.056)*motion;\n  vec2 pageUV=(uv-.5)*(1.+inset)+.5+flow*.003*motion;\n  vec4 ink=texture(content,pageUV);\n  float visibility=smoothstep(.045+.15*lag,.32+.27*lag,t);\n  col=mix(col,ink.rgb,ink.a*visibility);\n  float alpha=(1.-smoothstep(-aa*.55,aa*.55,s.z))*smoothstep(0.,.09,topProgress);\n  alpha*=mix(1.,opacity,glass*(1.-edge)*(1.-ink.a*visibility));\n  pixel=vec4(col*alpha,alpha);\n}\n", 
// biblioteca/src/shading.glsl?raw
a = "float panel(vec3 ray, vec3 source, vec2 size){\n  vec3 l=normalize(source);\n  vec3 tangent=normalize(cross(l,vec3(0,0,1)));\n  vec2 uv=vec2(dot(ray,tangent),dot(ray,cross(l,tangent)))/size;\n  return smoothstep(.2,.65,dot(ray,l))*exp(-dot(uv,uv));\n}\nvec3 shade(vec2 p,vec3 n,float z){\n  vec2 world=p-view.zy/view.x*.5;\n#ifdef VOLUME\n  vec3 eye=normalize(vec3(world,-lens.y));\n#else\n  vec3 eye=normalize(vec3(world*.095,-1.));\n#endif\n  vec3 ray=reflect(eye,n);\n  vec3 through=refract(eye,n,1./1.48);\n  float facing=clamp(dot(-eye,n),0.,1.);\n  float fresnel=.038+.962*pow(1.-facing,5.);\n  vec3 deep=tint*tint*.64;\n  vec3 col=mix(deep,tint,.6+.26*through.y+.12*through.x);\n  col=mix(col,vec3(.94,.98,1),.25*exp(-1.7*z));\n  // Light collected through the lower surface of the lens.\n  float focus=dot(n.xy,normalize(vec2(.38,.94)));\n  col=mix(col,lightTint,.86*smoothstep(.05,.83,focus));\n  col+=lightTint*.56*exp(-95.*pow(abs(facing-.43),2.))*max(0.,focus);\n  col=mix(col,deep,.72*exp(-100.*(facing-.23)*(facing-.23)));\n  vec3 sky=mix(vec3(.14,.22,.5),vec3(.94,.98,1),smoothstep(-.2,.8,-ray.y));\n  col=mix(col,sky,fresnel);\n  col+=vec3(.37,.4,.48)*panel(ray,vec3(-.43,-.8,.18),vec2(.86,.56));\n  vec3 key=vec3(-2.5,-3.6,1.8)-vec3(world,z);\n  col=mix(col,vec3(1),panel(ray,key,vec2(.49,.15)));\n  col+=vec3(.52)*panel(ray,key+vec3(1.,-.2,1.1),vec2(.2,.048));\n  col+=vec3(.62)*panel(ray,vec3(-.8,-.56,.18),vec2(.13,.06));\n  col+=lightTint*.82*panel(ray,vec3(4.,-.9,-.9)-vec3(world,z),vec2(.52,.095));\n  col+=lightTint*.78*panel(ray,vec3(-.8,.2,-.57),vec2(.49,.104));\n  col+=vec3(.9)*panel(ray,vec3(.43,.73,-.51),vec2(.4,.064));\n  col+=vec3(.88)*exp(-430.*(facing-.155)*(facing-.155))*max(0.,-focus);\n  col+=lightTint*.76*exp(-520.*(facing-.12)*(facing-.12))*max(0.,focus);\n  return col;\n}";
// biblioteca/src/flow.js
async function o(e, t, n, r = !1) {
	let i = e.cloneNode(!0), a = [e, ...e.querySelectorAll("*")], o = [i, ...i.querySelectorAll("*")], s = "display position inset box-sizing width height margin padding border border-radius background color font letter-spacing line-height text-align white-space overflow opacity flex flex-direction flex-wrap align-items justify-content gap grid-template-columns grid-template-rows grid-column grid-row box-shadow text-shadow transform object-fit fill stroke stroke-width vertical-align appearance accent-color".split(" ");
	o.forEach((e, t) => {
		let n = a[t];
		if (!e.style) return;
		let r = getComputedStyle(n);
		e.removeAttribute("style");
		for (let t of s) {
			let n = r.getPropertyValue(t);
			(!n.includes("url(") || n.includes("data:")) && e.style.setProperty(t, n);
		}
		e.removeAttribute("srcset"), e.getAttribute("src")?.startsWith("data:") || e.removeAttribute("src");
		for (let t of [...e.attributes]) /^on/i.test(t.name) && e.removeAttribute(t.name);
		if (e.matches(".fl-switch")) {
			let t = document.createElement("span");
			t.style.cssText = "display:inline-block;box-sizing:border-box;width:50px;height:29px;flex:none;border-radius:30px;background:radial-gradient(circle 11px at " + (n.checked ? "74%" : "26%") + " 50%,white 90%,transparent 100%)," + r.backgroundColor, e.replaceWith(t);
		}
		e.matches("input") && (e.toggleAttribute("checked", n.checked), e.setAttribute("value", n.type === "password" ? "••••" : n.value)), e.matches("textarea") && (e.textContent = n.value), e.matches("option") && e.toggleAttribute("selected", n.selected), e.matches("script,style,link,iframe,object,embed,.fl-rim-lens") && e.remove();
	}), i.style.cssText += ";position:relative;inset:auto;transform:none;margin:0;width:100%;height:100%;background:none;border-color:transparent;box-shadow:none;opacity:1;overflow:hidden", r && i.style.setProperty("background", getComputedStyle(e).background, "important");
	let c = new XMLSerializer().serializeToString(i), l = new Image();
	return l.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"none\" width=\"" + Math.round(t.width * n) + "\" height=\"" + Math.round(t.height * n) + "\" viewBox=\"0 0 " + t.width + " " + t.height + "\"><foreignObject width=\"100%\" height=\"100%\">" + c + "</foreignObject></svg>"), l.decode().then(() => {
		let e = document.createElement("canvas");
		return e.width = l.width, e.height = l.height, e.getContext("2d").drawImage(l, 0, 0), e;
	});
}
var s = document.createElement("canvas");
s.className = "fl-overlay", s.setAttribute("aria-hidden", "true"), s.setAttribute("popover", "manual");
var c, l, u, d = (e) => c.getUniformLocation(l, e);
function f() {
	u?.finish();
}
function p(e, t, n = !1, r = () => {}, f = () => {}, p = {}) {
	if (u?.el === e && u.source === t && u.closing !== n) {
		u.reverse(r, f);
		return;
	}
	u?.finish();
	let m = !1;
	function h() {
		m || (m = !0, f());
	}
	if (n || (e.hidden = !1), document.hidden || p.duration === 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) {
		document.hidden || h(), r();
		return;
	}
	let g = e.getBoundingClientRect(), _ = t.getBoundingClientRect(), v = Math.min(devicePixelRatio, 2, Math.sqrt(24e5 / (innerWidth * innerHeight))), y = e.style.scale, b = e.style.translate, x, S = !1, C = {
		el: e,
		source: t,
		closing: n,
		reverse(e, t) {
			n = !n, C.closing = n, S = !0, r = e, f = t, m = !1;
		},
		finish() {
			u === C && (u = null, x?.cancel(), x && (e.style.scale = y, e.style.translate = b), e.classList.remove("fl-warping", "fl-transitioning"), s.hidePopover && s.matches(":popover-open") && s.hidePopover(), r());
		}
	};
	u = C;
	let w = p.fluidity;
	!c && p.quality !== "light" && s.showPopover && (c = s.getContext("webgl2", {
		alpha: !0,
		antialias: !1
	})) && document.body.append(s);
	let T = !c || c.isContextLost() || p.quality === "light" || !g.width || !g.height, E = () => Math.max(1, p.duration ?? (n ? 360 : 480)), D = {
		phase: +!!n,
		speed: (n ? -1 : 1) / E()
	}, O = { ...D };
	function k(e, t, r) {
		let i = (n ? -1 : 1) / E(), a = e.speed - i, o = Math.exp(-t / r);
		e.phase = Math.min(1, Math.max(0, e.phase + i * t + a * r * (1 - o))), e.speed = i + a * o;
	}
	function A(e) {
		let t;
		function r(i) {
			if (u !== C) return;
			let a = i - (t ?? i);
			t = i, h(), k(D, a, 14), k(O, a, 14 + (n ? Math.min(85, 62 * w) : 0)), O.phase = Math.max(D.phase, O.phase), e(D.phase, O.phase), (n ? O.phase > 0 : D.phase < 1) ? requestAnimationFrame(r) : C.finish();
		}
		requestAnimationFrame(r);
	}
	function j() {
		e.dataset.fluidRenderer = "light", e.classList.remove("fl-warping");
		let t = _.x + _.width / 2 - g.x - g.width / 2, n = _.y + _.height / 2 - g.y - g.height / 2, r = getComputedStyle(e).transform, i = r === "none" ? "" : r;
		e.classList.add("fl-transitioning"), x = e.animate([
			{
				transform: i + " translate(" + t + "px," + n + "px) scale(.08)",
				opacity: 0
			},
			{
				transform: i + " translate(" + t * .28 + "px," + n * .28 + "px) scale(" + (.76 - .15 * w) + "," + (.76 + .12 * w) + ")",
				opacity: .94,
				offset: .56
			},
			{
				transform: i + " translate(0px,0px) scale(1)",
				opacity: 1
			}
		], {
			duration: 1e3,
			easing: "ease-in-out",
			fill: "both"
		}), x.pause(), x.currentTime = D.phase * 1e3, A((t, r) => {
			let i = r - t;
			x.currentTime = (t + i * .5) * 1e3, S && (e.style.scale = "1 " + (1 + i * .55), e.matches(".fl-window") || (e.style.translate = "0 " + -i * .55 * n + "px"));
		});
	}
	if (T) return j();
	let M = o(e, g, v);
	n || e.classList.add("fl-warping"), M.then((t) => {
		if (u !== C) return;
		(function(e, t, n, r, o) {
			l || function() {
				l = c.createProgram();
				for (let [e, t] of [[c.VERTEX_SHADER, "#version 300 es\n      void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}"], [c.FRAGMENT_SHADER, i.replace("// SHADING", a)]]) {
					let n = c.createShader(e);
					if (c.shaderSource(n, t), c.compileShader(n), !c.getShaderParameter(n, c.COMPILE_STATUS)) throw Error(c.getShaderInfoLog(n));
					c.attachShader(l, n);
				}
				if (c.linkProgram(l), !c.getProgramParameter(l, c.LINK_STATUS)) throw Error(c.getProgramInfoLog(l));
				c.useProgram(l);
				for (let [e, t] of ["content"].entries()) c.activeTexture(c.TEXTURE0 + e), c.bindTexture(c.TEXTURE_2D, c.createTexture()), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_MIN_FILTER, c.LINEAR_MIPMAP_LINEAR), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_MAG_FILTER, c.LINEAR), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_WRAP_S, c.CLAMP_TO_EDGE), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_WRAP_T, c.CLAMP_TO_EDGE), c.uniform1i(d(t), e);
				c.activeTexture(c.TEXTURE0);
			}(), function(e) {
				c.texImage2D(c.TEXTURE_2D, 0, c.RGBA, c.RGBA, c.UNSIGNED_BYTE, e), c.generateMipmap(c.TEXTURE_2D);
			}(o);
			let u = getComputedStyle(e), f = n.x + n.width / 2, p = n.y + n.height / 2, m = Math.max(1, Math.min(32, n.width / 2, n.height / 2)), h = innerWidth, g = innerHeight, _ = Math.floor((Math.min(f - m, t.x) - 80) * r), v = Math.floor((Math.min(p - m, t.y) - 80) * r), y = Math.ceil((Math.max(f + m, t.right) + 80) * r), b = Math.ceil((Math.max(p + m, t.bottom) + 80) * r);
			Object.assign(s.style, {
				left: "0px",
				top: "0px",
				width: h + "px",
				height: g + "px"
			}), s.width !== Math.round(h * r) && (s.width = Math.round(h * r)), s.height !== Math.round(g * r) && (s.height = Math.round(g * r)), c.viewport(0, 0, s.width, s.height), c.disable(c.SCISSOR_TEST), c.clear(c.COLOR_BUFFER_BIT), c.enable(c.SCISSOR_TEST), c.scissor(_, s.height - b, y - _, b - v);
			let x = p < t.y + t.height / 2 ? -1 : 1;
			c.uniform1f(d("flip"), x), c.uniform4f(d("rect"), +t.x, x > 0 ? +t.y : 0 - t.bottom, t.width, t.height), c.uniform3f(d("seed"), +f, x * +p, m), c.uniform3f(d("view"), r, s.height, s.width), c.uniform1f(d("corner"), parseFloat(u.borderRadius));
			let S = e.closest("[data-fluid-theme=\"dark\"]"), C = u.getPropertyValue("--fluid-color").trim(), w = (/^#[0-9a-f]{6}$/i.test(C) ? C : "#216bff").slice(1).match(/../g).map((e) => parseInt(e, 16) / 255);
			c.uniform1f(d("dark"), +!!S), c.uniform1f(d("opacity"), Math.min(1, Math.max(.1, parseFloat(u.getPropertyValue("--fluid-opacity")) || .75))), c.uniform3fv(d("tint"), w), c.uniform3f(d("lightTint"), .38, .93, 1);
		})(e, g, _, v, t), s.style.opacity = "0", s.showPopover(), e.dataset.fluidRenderer = "webgl2", e.classList.add("fl-transitioning"), c.uniform1f(d("softness"), w);
		let n = d("progress"), r = d("topProgress");
		A((t, i) => {
			let a = Math.min(1, t / .79), o = Math.min(1, i / .79), l = Math.max(0, Math.min(1, (t - .79) / .18));
			s.classList.toggle("fl-casting", t < .79), e.classList.toggle("fl-warping", t < .79), s.style.opacity = 1 - l * l * (3 - 2 * l), c.uniform1f(n, a * a * (3 - 2 * a)), c.uniform1f(r, o * o * (3 - 2 * o)), c.drawArrays(c.TRIANGLES, 0, 3);
		});
	}).catch((t) => {
		u === C && (e.dataset.fluidRenderer = "light", j());
	});
}
document.addEventListener("visibilitychange", () => {
	document.hidden && f();
}), window.addEventListener("resize", () => u?.finish()), window.addEventListener("scroll", () => u?.finish(), { passive: !0 });
// biblioteca/src/magnet.js
var m = /* @__PURE__ */ new Map(), h = matchMedia("(prefers-reduced-motion: reduce)"), g = (e, t, n) => Math.min(n, Math.max(t, e)), _ = 0, v = 0;
function y(e, t) {
	let n = {
		sigma: t,
		x: 0,
		y: 0,
		vx: 0,
		vy: 0,
		tx: 0,
		ty: 0
	};
	if (m.set(e, n), !e.matches(".fl-glass")) return n.translate = e.style.translate, n.scale = e.style.scale, n.control = !0, n;
	let r = getComputedStyle(e), i = e.style;
	i.setProperty("--fl-rim-fill", r.backgroundColor), i.setProperty("--fl-rim-image", r.backgroundImage), i.setProperty("--fl-rim-blur", r.backdropFilter), i.setProperty("--fl-rim-pad", -8 - parseFloat(r.borderLeftWidth) + "px");
	let a = r.boxShadow.split(/, (?![^()]*\))/).filter((e) => !e.includes("inset"));
	return i.setProperty("--fl-rim-shadow", a.join(", ") || "none"), n;
}
function b(e, t) {
	if (!e.offsetWidth || !e.offsetHeight) return;
	let n = g(t.x, -4, 4), r = g(t.y, -4, 4), i = n * Math.sign(t.px - e.offsetWidth / 2), a = r * Math.sign(t.py - e.offsetHeight / 2);
	e.style.translate = n / 2 + "px " + r / 2 + "px", e.style.scale = 1 + i / e.offsetWidth + " " + (1 + a / e.offsetHeight);
}
function x(e, t) {
	let n = e.offsetWidth, r = e.offsetHeight, i = Math.min(n / 2, r / 2, parseFloat(getComputedStyle(e).borderTopLeftRadius) || 20), a = [], o = Math.max(1, Math.min(t.sigma * .55, i * Math.PI / 20));
	function s(e, n) {
		let r = Math.exp(-((e - t.cx) ** 2 + (n - t.cy) ** 2) / (2 * t.sigma ** 2));
		a.push([e + 8 + t.x * r, n + 8 + t.y * r]);
	}
	let c = [
		[n - i, i],
		[n - i, r - i],
		[i, r - i],
		[i, i]
	];
	c.forEach(([e, t], n) => {
		let r = (n - 1) * Math.PI / 2, [a, l] = c[(n + 3) % 4], u = Math.ceil(Math.hypot(e - a, t - l) / o);
		for (let n = 0; n < u; n++) s(a + (e - a) * n / u + i * Math.cos(r), l + (t - l) * n / u + i * Math.sin(r));
		let d = Math.max(10, Math.ceil(i * 1.571 / o));
		for (let n = 0; n < d; n++) {
			let a = r + Math.PI * .5 * n / d;
			s(e + i * Math.cos(a), t + i * Math.sin(a));
		}
	});
	let l = a.length, u = (e, t, n) => e.map((e, r) => (e + (t[r] - n[r]) / 6).toFixed(3)).join(" "), d = "M" + a[0].join(" ");
	for (let e = 0; e < l; e++) {
		let t = a[e], n = a[(e + 1) % l];
		d += "C" + u(t, n, a[(e + l - 1) % l]) + " " + u(n, t, a[(e + 2) % l]) + " " + n.map((e) => e.toFixed(3)).join(" ");
	}
	d += "Z", S(e, d, n + 16, r + 16), e.matches(".fl-glass") && function(e, t) {
		let n = document.querySelector("[data-fluid-wall]");
		if (!n) return;
		if (!t.lens) {
			t.lens = document.createElement("span"), t.lens.className = "fl-rim-lens";
			let r = document.createElement("span");
			r.style.backgroundImage = getComputedStyle(n).backgroundImage, r.style.backgroundPosition = n.style.backgroundPosition || "center", t.lens.append(r), e.append(t.lens);
		}
		let r = t.lens.style, i = e.getBoundingClientRect(), a = n.getBoundingClientRect(), o = Math.min(1, Math.hypot(t.x, t.y) / 6), s = 1 + .23 * o, c = t.cx + 8, l = t.cy + 8;
		r.maskImage = "radial-gradient(circle at " + c + "px " + l + "px,black,transparent 58px)", r.opacity = .48 * o;
		let u = t.lens.firstChild, d = c - (i.left + t.cx - a.left) * s + 2 * t.x, f = l - (i.top + t.cy - a.top) * s + 2 * t.y;
		u.style.width = a.width + "px", u.style.height = a.height + "px", u.style.transform = "translate(" + d + "px," + f + "px) scale(" + s + ")";
	}(e, t);
}
function S(e, t, n, r) {
	e.style.setProperty("--fl-rim-path", "path(evenodd,\"" + t + "\")");
	let i = e.matches(".fl-glass") ? 4 : 2.4, a = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 " + n + " " + r + "\" preserveAspectRatio=\"none\"><path d=\"" + t + "\" fill=\"none\" stroke=\"white\" stroke-opacity=\".72\" stroke-width=\"" + i + "\"/></svg>";
	e.style.setProperty("--fl-rim-stroke", "url(\"data:image/svg+xml," + encodeURIComponent(a) + "\")"), e.classList.add("fl-magnetic");
}
function C(e, t, n) {
	let r = e.offsetWidth, i = e.offsetHeight, a = r / 2 + 40, o = (e) => (e = g(e, 0, 1)) * e * (3 - 2 * e), s = (e, n) => o((t - e) / .28) * (1 - o((t - .39) / (n - .39))), c = "";
	function l(e) {
		let r = e === 1 ? 40 : i + 40, l = s(0, .94), u = e * (n ? 14 * l : -32 * l + 5 * Math.sin(Math.PI * o((t - .68) / .32))), d = e * (n ? 44 + 14 * l : 90 + 48 * l);
		if (n) for (let [t, n, i, o, u] of [[
			26,
			14,
			7,
			.035,
			.78
		], [
			44,
			9,
			7,
			.1,
			.65
		]]) {
			let d = s(o, u);
			if (d < .015) continue;
			let f = i * d, p = n * d, m = r + e * t * l, h = (t, n) => a + p * (t + .12 * e) + " " + (m + e * f * n);
			c += "M" + h(-1, -.45) + " C" + h(-1, -1.3) + " " + h(-.32, -.93) + " " + h(.4, -1) + " S" + h(1.1, -.6) + " " + h(.86, .16) + " C" + h(.63, .89) + " " + h(.32, 1) + " " + h(-.12, 1) + " S" + h(-1, .43) + " " + h(-1, -.45) + "Z";
		}
		return "H" + (a - d) + " C" + (a - .39 * d) + " " + r + " " + (a - .4 * d) + " " + (r + u) + " " + a + " " + (r + u) + " S" + (a + .39 * d) + " " + r + " " + (a + d) + " " + r;
	}
	S(e, "M72 40" + l(1) + "H" + (40 + r - 32) + "a32 32 0 0 1 32 32V" + (40 + i - 32) + "a32 32 0 0 1 -32 32" + l(-1) + "H72a32 32 0 0 1 -32 -32V72a32 32 0 0 1 32 -32Z" + c, r + 80, i + 80);
}
function w(e) {
	m.has(e) && T(e);
}
function T(e) {
	if (m.get(e)?.control) e.style.translate = m.get(e).translate, e.style.scale = m.get(e).scale, m.delete(e);
	else {
		m.get(e)?.lens?.remove(), e.classList.remove("fl-magnetic");
		for (let t of [
			"fill",
			"image",
			"blur",
			"pad",
			"shadow",
			"path",
			"stroke"
		]) e.style.removeProperty("--fl-rim-" + t);
		m.delete(e);
	}
}
function E(e) {
	_ = 0;
	let t = g(e - v, 1, 36) / 1e3, n = 1 - Math.exp(-t * 27);
	v = e;
	for (let [r, i] of m) if (i.resize) {
		let t = (e - i.resize.start) / 620;
		t >= 1 || r.hidden || r.classList.contains("fl-warping") ? T(r) : (C(r, Math.max(0, t), i.resize.expanding), D());
	} else if (!r.isConnected || r.closest("[hidden],.fl-warping,.fl-transitioning")) T(r);
	else {
		i.press && e >= i.press && (i.press = 0, i.tx = i.ty = 0), i.cx += (i.px - i.cx) * n, i.cy += (i.py - i.cy) * n;
		for (let e = 0; e < 6; e++) i.vx += ((i.tx - i.x) * 1150 - 38 * i.vx) * t / 6, i.vy += ((i.ty - i.y) * 1150 - 38 * i.vy) * t / 6, i.x += i.vx * t / 6, i.y += i.vy * t / 6;
		if (i.press || Math.hypot(i.x - i.tx, i.y - i.ty, i.vx / 30, i.vy / 30) > .015 || (i.tx || i.ty) && Math.hypot(i.cx - i.px, i.cy - i.py) > .1) D();
		else if (!i.tx && !i.ty) {
			T(r);
			continue;
		}
		i.control ? b(r, i) : x(r, i);
	}
}
function D() {
	_ ||= requestAnimationFrame(E);
}
function O() {
	P = null, F && !I && (L = performance.now(), I = requestAnimationFrame(B));
	for (let e of m.values()) e.press || (e.tx = e.ty = 0);
	m.size && D();
}
var k;
function A(e, t = !1) {
	if (O(), !t && (e.pointerType !== "mouse" || e.buttons) || h.matches) return;
	let n = k ? Math.hypot(e.clientX - k.clientX, e.clientY - k.clientY) / Math.max(5, e.timeStamp - k.timeStamp) : 0;
	k = e;
	let r = [], i = document.querySelector("dialog[open]");
	for (let a of document.querySelectorAll("[data-fluid-magnet],.fl-group>.fl-button")) {
		if (a.matches(":disabled") || m.get(a)?.resize || i && !i.contains(a) || a.closest("[hidden],.fl-warping,.fl-transitioning")) continue;
		let o = a.getBoundingClientRect(), s = a.matches(".fl-glass"), c = s ? 36 : 19, l = e.clientX - o.left, u = e.clientY - o.top;
		if (!o.width || l < -c - 16 || l > o.width + c + 16 || u < -c || u > o.height + c || (!s && !t && r.push({
			el: a,
			r: o
		}), t && (!a.contains(e.target) || a.matches(".fl-switch")))) continue;
		let d = Math.min(o.width / 2, o.height / 2, parseFloat(getComputedStyle(a).borderTopLeftRadius) || 20), f = l - g(l, d, o.width - d), p = u - g(u, d, o.height - d), h = Math.hypot(f, p), _ = h - d;
		if (!h || _ >= c || _ <= -(t ? 32 : 6)) continue;
		let v = t ? s ? -5 : -3.5 : (s ? 4 : 2) * (1 + Math.min(.6, n * .32)) * (1 - Math.max(0, _) / c) ** 2 * g(1 + _ / 6, 0, 1), b = m.get(a) || y(a, s ? 21 : 9);
		b.press || (t && (b.press = performance.now() + 115), b.tx = v * f / h, b.ty = v * p / h, b.px = (l - _ * f / h) * a.offsetWidth / o.width, b.py = (u - _ * p / h) * a.offsetHeight / o.height, b.cx ??= b.px, b.cy ??= b.py, D());
	}
	(function(e, t) {
		for (let n of e) for (let r of e) {
			if (!n.el.parentElement.matches(".fl-group") || n === r || n.el.parentElement !== r.el.parentElement) continue;
			let e = n.el.parentElement.matches(".fl-vertical"), i = e ? n.r.bottom : n.r.right, a = e ? r.r.top : r.r.left;
			if (a - i < -12 || a - i > 34) continue;
			let o = e ? "left" : "top", s = e ? "width" : "height", c = n.r[o] + n.r[s] / 2, l = r.r[o] + r.r[s] / 2, u = (i + a) / 2;
			if (!(Math.abs(c - l) > 25 || Math.abs((e ? t.clientX : t.clientY) - (c + l) / 2) > Math.max(20, n.r[s] * .55) || Math.abs((e ? t.clientY : t.clientX) - u) > 20)) {
				P = {
					a: n.el,
					b: r.el,
					vertical: e
				}, I ||= (L = performance.now(), requestAnimationFrame(B));
				return;
			}
		}
	})(r, e);
}
var j = 0;
document.addEventListener("pointermove", (e) => {
	cancelAnimationFrame(j), j = requestAnimationFrame(() => A(e));
}, { passive: !0 }), document.addEventListener("pointerdown", (e) => {
	cancelAnimationFrame(j);
	for (let [e, t] of m) t.resize || T(e);
	if (e.button !== 0) return;
	if (e.target.closest(".fl-group>.fl-button")) {
		O(), F && z();
		return;
	}
	A(e, !0);
	let t = e.target.closest("[data-fluid-magnet]");
	if (!t || h.matches) return;
	let n = document.createElement("div");
	n.className = "fl-pressure-spot";
	let r = t.matches(".fl-glass") ? 86 : 32;
	Object.assign(n.style, {
		width: r + "px",
		height: r + "px",
		left: e.clientX - r / 2 + "px",
		top: e.clientY - r / 2 + "px"
	}), document.body.append(n), n.animate([
		{
			opacity: 0,
			transform: "scale(.35)"
		},
		{
			opacity: 1,
			offset: .29
		},
		{
			opacity: 0,
			transform: "scale(1.16)"
		}
	], 280).finished.then(() => n.remove());
}, !0), document.documentElement.addEventListener("pointerleave", O), window.addEventListener("blur", O), window.addEventListener("scroll", O, { passive: !0 });
var M = document.createElement("div");
M.className = "fluid-bridge", M.setAttribute("aria-hidden", "true"), M.innerHTML = "<div></div><div></div><svg xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"none\"/></svg>";
var N = M.querySelector("path"), P = null, F = null, I = 0, L = 0, R = 0;
function z() {
	F &&= (F.a.classList.remove("fl-joined"), F.b.classList.remove("fl-joined"), M.remove(), null);
}
function ee(e, t, n) {
	let r = t.getPropertyValue("--fl-hi"), i = t.getPropertyValue("--fl-lo");
	if (!r || !i) {
		e.style.background = t.backgroundColor;
		return;
	}
	let { x: a, y: o, width: s, height: c } = n, l = 15 * Math.PI / 180, u = Math.sin(l), d = Math.cos(l), f = a * u + o * d, p = f + s * u + c * d, m = .56 * Math.SQRT2;
	e.style.background = "radial-gradient(ellipse " + s * .8 * m + "px " + c * 1.05 * m + "px at " + (a + .2 * s) + "px " + (o - .05 * c) + "px,#ffffff66,transparent),linear-gradient(165deg," + r + " " + f + "px," + i + " " + p + "px)";
}
function B(e) {
	let t = Math.min(50, e - L);
	if (L = e, I = 0, P && (!F || P.a !== F.a || P.b !== F.b) && (z(), (F = P).a.parentElement.prepend(M), F.a.classList.add("fl-joined"), F.b.classList.add("fl-joined"), R = 0), !F) return;
	R += (+!!P - R) * (1 - Math.exp(-t / 65));
	let { a: n, b: r, vertical: i } = F, a = n.getBoundingClientRect(), o = r.getBoundingClientRect();
	if (!n.isConnected || !r.isConnected || n.closest(".fl-warping,.fl-transitioning") || !P && R < .01 || !a.width || !o.width || h.matches) {
		z();
		return;
	}
	let s = n.parentElement, c = s.getBoundingClientRect(), l = Math.min(a.left, o.left), u = Math.min(a.top, o.top), d = Math.max(a.right, o.right) - l, f = Math.max(a.bottom, o.bottom) - u, p = getComputedStyle(n), m = getComputedStyle(r);
	function g(e, t, n) {
		let r = i ? e.height : e.width, a = i ? e.width : e.height;
		return {
			x: i ? e.top - u : e.left - l,
			y: i ? e.left - l : e.top - u,
			w: r,
			h: a,
			r: Math.min(r / 2, a / 2, parseFloat(n.borderTopLeftRadius) * e.width / t.offsetWidth)
		};
	}
	let _ = g(a, n, p), v = g(o, r, m), y = function(e, t, n, r) {
		let i = (e, t) => n ? t + " " + e : e + " " + t;
		function a(e, t) {
			let { x: n, y: r, w: a, h: o, r: s } = e, c = t > 0 ? n + a : n, l = t > 0 ? n : n + a, u = t > 0 ? r : r + o;
			t > 0 && r + o;
			let d = (e, n) => i(c - t * e, u + t * n), f = (e, n) => i(l + t * e, u + t * n), p = s * .44771525;
			return {
				p: d,
				h: o,
				r: s,
				body: "L" + d(s, o) + " L" + f(s, o) + " C" + f(p, o) + " " + f(0, o - p) + " " + f(0, o - s) + " L" + f(0, s) + " C" + f(0, p) + " " + f(p, 0) + " " + f(s, 0) + " L" + d(s, 0)
			};
		}
		let o = a(e, 1), s = a(t, -1), c = t.x - e.x - e.w, l = Math.min(e.h, t.h) * (.015 + .149 * r);
		function u(n, a) {
			let s = Math.max(0, 2 - c * .12) + (1 - r) * 1.5, u = i((e.x + e.w + t.x) / 2, (e.y + t.y) / 2 + (e.h + t.h) / 4 + (n === o ? -l : l)), d = Math.max(1.5, c * .16 + 1), f = c / 2 - d, p = (n === o ? 1 : -1) * (t.y + t.h / 2 - (e.y + e.h / 2)) / 2, m = (e) => Math.min(e.h * .21, e.r * .65);
			return " C" + n.p(n.r * .35, 0) + " " + n.p(s, m(n) * .46) + " " + n.p(s, m(n)) + " C" + n.p(s, n.h / 2 - l) + " " + n.p(-f, n.h / 2 - l + p) + " " + u + " C" + a.p(-f, a.h / 2 + l + p) + " " + a.p(s, a.h / 2 + l) + " " + a.p(s, a.h - m(a)) + " C" + a.p(s, a.h - m(a) * .46) + " " + a.p(a.r * .35, a.h) + " " + a.p(a.r, a.h);
		}
		return "M" + o.p(o.r, 0) + u(o, s) + s.body + u(s, o) + o.body + "Z";
	}(_, v, i, R), b = (_.x + _.w + v.x) / 2, x = Math.max(7, (v.x - _.x - _.w) * .65), S = i ? "bottom" : "right", C = [], w = !1;
	for (let [e, t, i, s] of [[
		0,
		a,
		p,
		n
	], [
		1,
		o,
		m,
		r
	]]) {
		let n = Number(getComputedStyle(s, "::before").opacity);
		if (Math.abs(n - (s.matches(":hover") ? .65 : 0)) > .001 && (w = !0), n > 0) {
			let e = parseFloat(i.getPropertyValue("--fl-light-x") || "50") / 100, r = parseFloat(i.getPropertyValue("--fl-light-y") || "15") / 100, a = t.left - l + e * t.width, o = t.top - u + r * t.height, s = Math.max(e, 1 - e) * t.width * Math.SQRT2, c = Math.max(r, 1 - r) * t.height * Math.SQRT2;
			C.push(`radial-gradient(ellipse ${s}px ${c}px at ${a}px ${o}px, rgb(255 255 255 / ${n * 176 / 255}), transparent 64%)`);
		}
		let r = M.children[e];
		ee(r, i, {
			x: t.left - l,
			y: t.top - u,
			width: t.width,
			height: t.height
		}), r.style.maskImage = "linear-gradient(to " + S + "," + (e ? "transparent" : "black") + " " + (b - x) + "px," + (e ? "black" : "transparent") + " " + (b + x) + "px)";
	}
	M.style.setProperty("--fl-glints", C.join(",") || "none"), N.setAttribute("d", y), M.classList.toggle("colored", !0);
	let T = s.matches(".fl-vertical"), E = (e) => e.backgroundColor === "rgba(0, 0, 0, 0)" ? "transparent" : "black";
	N.parentElement.style.maskImage = T ? "linear-gradient(to bottom," + E(p) + " 30%," + E(m) + " 70%)" : "none", Object.assign(M.style, {
		width: d + "px",
		height: f + "px",
		left: l - c.left - s.clientLeft + "px",
		top: u - c.top - s.clientTop + "px",
		clipPath: "path(\"" + y + "\")"
	});
	let D = [
		a.left,
		a.top,
		a.width,
		a.height,
		o.left,
		o.top,
		o.width,
		o.height
	], O = F.last && D.every((e, t) => Math.abs(e - F.last[t]) < .005);
	F.last = D, (w || !O || R < .999 || !P) && (I = requestAnimationFrame(B));
}
// biblioteca/src/resize.ts
var V = /* @__PURE__ */ new WeakMap();
// biblioteca/src/cursor.ts
function e(e, t = "#101422") {
	let n = document.createElement("div");
	if (!n.showPopover) return () => {};
	n.className = "fl-cursor", n.setAttribute("popover", "manual"), n.setAttribute("aria-hidden", "true"), n.innerHTML = "<svg style=\"display:block;width:112px;height:112px;max-width:none;max-height:none;margin:0;padding:0;border:0;transform:none\" viewBox=\"-56 -56 112 112\"><path stroke=\"#ffffffbf\" stroke-width=\"1.1\"/></svg>";
	let r = n.querySelector("path");
	r.style.fill = t, document.body.append(n);
	let i = matchMedia("(prefers-reduced-motion: reduce)"), a = 0, o = 0, s = 0, c = 0, l = 0, u = 0, d = 0, f = 0, p = !1;
	function m() {
		p && (cancelAnimationFrame(d), d = 0, p = !1, document.documentElement.classList.remove("fl-pointer"), n?.hidePopover());
	}
	function h(e) {
		d = 0;
		let t = a + 15, p = o + 6, m = Math.min(.05, Math.max(0, (e - f) / 1e3));
		f = e;
		let g = Math.ceil(m * 120);
		for (let e = 0; e < g; e++) {
			let e = m / g;
			l += ((t - s) * 480 - l * 29) * e, u += ((p - c) * 480 - u * 29) * e, s += l * e, c += u * e;
		}
		let _ = i.matches || Math.hypot(t - s, p - c) < .04 && Math.hypot(l, u) < 1;
		_ && (s = t, c = p, l = u = 0);
		let v = s - a, y = c - o, b = Math.hypot(v, y);
		b > 65 && (s = a + v * 65 / b, c = o + y * 65 / b);
		let x = Math.atan2(y, v), S = Math.min(b, 45), C = Math.max(0, (S - 16) / 29), w = 7.4 - C * 1.6, T = Math.max(-1, Math.min(1, (u * Math.cos(x) - l * Math.sin(x)) / 750)) * C * 9, E = r, D = Math.max(0, Math.min(1, (S - 7) / 9)), O = 4.2 + (w - 4.2) * (1 - D), k = D * (4.3 - .1 * C);
		E.setAttribute("d", `M0 ${-O}
    C${S * .34} ${-O + k + T} ${S * .62} ${-w + k + T} ${S} ${-w}
    A${w} ${w} 0 0 1 ${S} ${w}
    C${S * .62} ${w - k + T} ${S * .34} ${O - k + T} 0 ${O}
    A${O} ${O} 0 0 1 0 ${-O}Z`), E.setAttribute("transform", "rotate(" + x * 180 / Math.PI + ")"), n.style.transform = "translate3d(" + (a - 56) + "px," + (o - 56) + "px,0)", _ || (d = requestAnimationFrame(h));
	}
	function g(t) {
		if (i.matches || !e.contains(t.target) || t.pointerType !== "mouse" || !(t.target instanceof Element) || t.target.closest("input,textarea,[contenteditable=true],.resize,.drawing,webview,iframe,dialog")) return m();
		a = t.clientX, o = t.clientY, p ? d ||= (f = performance.now(), requestAnimationFrame(h)) : (p = !0, s = a + 15, c = o + 6, l = u = 0, f = performance.now(), n.showPopover(), document.documentElement.classList.add("fl-pointer"), h(f));
	}
	return window.addEventListener("pointermove", g, !0), window.addEventListener("pointerdown", g, !0), window.addEventListener("blur", m), document.addEventListener("visibilitychange", m), document.documentElement.addEventListener("pointerleave", m), () => {
		m(), n.remove(), window.removeEventListener("pointermove", g, !0), window.removeEventListener("pointerdown", g, !0), window.removeEventListener("blur", m), document.removeEventListener("visibilitychange", m), document.documentElement.removeEventListener("pointerleave", m);
	};
}
// biblioteca/src/melt.ts
var ne = "#version 300 es\nout vec2 uv;\nvoid main(){\n  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);\n  uv=vec2(p.x,1.-p.y);\n  gl_Position=vec4(p*2.-1.,0.,1.);\n}", re = "#version 300 es\nprecision highp float;\nin vec2 uv;\nout vec4 color;\nuniform sampler2D desktop;\nuniform float time;\nuniform vec2 size;\n\n// Perspective projection of four frosted walls and a recessed back panel.\nvec3 room(vec2 p){\n  vec2 d=abs(p*2.-1.);\n  float r=max(d.x,d.y);\n  float depth=smoothstep(.53,1.,r);\n  float seam=abs(d.x-d.y);\n  float edge=min(abs(r-.53),r>.53?seam:1.);\n  vec3 glass=mix(vec3(.46,.61,.74),vec3(.84,.94,.99),depth);\n  glass+=.13*(1.-p.y)+.09*sin(p.x*5.+p.y*3.);\n  glass-=.16*smoothstep(.51,.54,r)*(1.-depth);\n  glass+=.12*smoothstep(-.03,.03,d.y-d.x)*depth;\n  glass+=.32*exp(-edge*180.)+.09*exp(-edge*24.);\n  glass+=.019*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5);\n  return glass;\n}\nfloat wave(float x,float t){\n  return .47*sin(x*13.+t*4.)+.29*sin(x*29.-t*6.)+.16*cos(x*53.+t*8.)+.08*sin(x*91.);\n}\nvoid main(){\n  bool returning=time>.46;\n  float t=returning?(time-.46)/.54:time/.46;\n  float x=uv.x;\n  float w=wave(x,t);\n  float stretch=sin(3.141593*t);\n  float fall=returning?smoothstep(0.,.88,t)+.045*sin(15.*t)*smoothstep(.6,.86,t)*(1.-smoothstep(.86,1.,t)):t*t;\n  float aspect=size.x/size.y;\n  float front=fall+.21*w*stretch;\n  float gap=returning?front-uv.y:uv.y-front;\n  float y=returning?uv.y/max(.01,front):gap/max(.01,1.-front*.76);\n  // Rounded streams blend into the sheet, with smaller beads pulled away by gravity.\n  float field=gap/length(vec2(1.,.21*stretch*(wave(x+.001,t)-wave(x-.001,t))/(.002*aspect)));\n  float direction=returning?1.:-1.;\n  float cell=floor(x*10.);\n  for(int i=-1;i<=1;i++){\n    float seed=cell+float(i)+.5;\n    float cx=.1*seed+.014*sin(seed*17.+t*4.);\n    float base=fall+.21*wave(cx,t)*stretch;\n    vec2 p=vec2((x-cx)*aspect,(uv.y-base)*direction);\n    float len=stretch*(.086+.063*cos(seed*5.));\n    float radius=stretch*(.031+.011*sin(seed*8.));\n    vec2 tip=p-vec2(0.,len);\n    float stream=radius-length(vec2(p.x,p.y-clamp(p.y,0.,len)));\n    float bead=radius*1.16-length(tip);\n    float trail=radius*.37-length(tip-vec2(.016*stretch,(.038+.063*t)*stretch));\n    float drop=max(trail,max(stream,bead));\n    float k=.045*stretch+.0001;\n    field=max(field,drop)+pow(max(k-abs(field-drop),0.),2.)/(4.*k);\n  }\n  float depth=max(field,0.);\n  float rim=exp(-depth*32.)*stretch;\n  vec2 slope=vec2(dFdx(field),-dFdy(field))*size.y;\n  vec2 ripple=vec2(sin(x*38.+uv.y*7.-t*8.),cos(uv.y*24.-t*12.+w*4.));\n  vec3 normal=normalize(vec3(-slope*rim*2.6+.13*ripple*stretch,1.));\n  vec3 reflected=reflect(vec3(0.,0.,-1.),normal);\n  float fresnel=pow(1.-normal.z,2.);\n  vec2 q=vec2(x,y);\n  q.x+=stretch*.033*sin(x*17.+y*5.+t*4.)*sin(x*3.141593);\n  q.y+=stretch*.12*sin(y*3.141593)*wave(x+.06*y,t);\n  q+=normal.xy*vec2(.056/aspect,.056);\n  vec3 sheet=texture(desktop,clamp(q,0.,1.)).rgb;\n  float highlight=pow(max(0.,dot(reflected,normalize(vec3(-.42,-.72,.55)))),24.);\n  float strip=exp(-80.*pow(abs(reflected.y+.63),2.));\n  sheet*=1.-.42*rim;\n  sheet=mix(sheet,room(.5+.46*reflected.xy),.55*fresnel);\n  sheet+=vec3(.24,.8,1.)*rim*(.2+.55*max(normal.y,0.));\n  sheet+=stretch*(highlight+.44*strip);\n  float pixel=max(.00001,fwidth(field));\n  vec3 bg=room(uv)-.24*exp(-abs(field)*24.);\n  vec3 result=mix(bg,sheet,smoothstep(-pixel,pixel,field));\n  result+=vec3(.7,.94,1.)*exp(-abs(field)*size.y*.52)*stretch;\n  color=vec4(result,1.);\n}", H = !1, U = () => new Promise((e) => requestAnimationFrame(e));
async function t(e, t, n = 1500) {
	if (H) return t();
	H = !0;
	let r = document.createElement("canvas"), i = null, a = !1;
	try {
		if (!n || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		await U(), await U();
		let s = e.getBoundingClientRect(), c = await o(e, s, Math.min(1.5, devicePixelRatio), !0);
		if (r.width = c.width, r.height = c.height, r.style.cssText = "position:fixed;pointer-events:none;z-index:2147483647", Object.assign(r.style, {
			left: s.left + "px",
			top: s.top + "px",
			width: s.width + "px",
			height: s.height + "px"
		}), !(i = r.getContext("webgl2", {
			alpha: !1,
			antialias: !1
		}))) return;
		let l = i.createProgram();
		for (let [e, t] of [[i.VERTEX_SHADER, ne], [i.FRAGMENT_SHADER, re]]) {
			let n = i.createShader(e);
			if (i.shaderSource(n, t), i.compileShader(n), !i.getShaderParameter(n, i.COMPILE_STATUS)) throw Error(i.getShaderInfoLog(n) || "Shader");
			i.attachShader(l, n);
		}
		if (i.linkProgram(l), !i.getProgramParameter(l, i.LINK_STATUS)) throw Error(i.getProgramInfoLog(l) || "WebGL");
		i.useProgram(l), i.bindTexture(i.TEXTURE_2D, i.createTexture()), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, i.RGBA, i.UNSIGNED_BYTE, c), i.uniform2f(i.getUniformLocation(l, "size"), c.width, c.height);
		let u = i.getUniformLocation(l, "time");
		r.oncontextmenu = (e) => e.preventDefault();
		let d = await U();
		document.body.append(r);
		let f = 0;
		do
			i.uniform1f(u, f), i.drawArrays(i.TRIANGLES, 0, 3), !a && f >= .42 && (a = !0, t()), f = (await U() - d) / n;
		while (f < 1);
	} catch (e) {
		console.warn("Fluid.melt", e);
	} finally {
		r.remove(), i?.getExtension("WEBGL_lose_context")?.loseContext(), H = !1, a || t();
	}
}
// biblioteca/src/main.js
var G = matchMedia("(prefers-reduced-motion: reduce)"), K = (e) => typeof e == "string" ? document.querySelector(e) : e, q = (e, t, n) => Math.max(t, Math.min(e, n)), J = /* @__PURE__ */ new WeakMap(), Y = /* @__PURE__ */ new WeakSet(), X = !1;
function Z(e, t = 6) {
	let n = K(e), r = q(Math.round(Number(t) || 0), 0, 32), i = [];
	for (let e = 1; e <= r; e++) {
		let t = 30 + Math.round(e / r * 35);
		i.push("calc(var(--fl-side-x,0px) * " + e + ") calc(var(--fl-side-y,1px) * " + e + ") 0 color-mix(in srgb,var(--fluid-side,var(--fluid-color,#216bff)),#071534 " + t + "%)");
	}
	r ? n.dataset.fluidDepth = String(r) : n.removeAttribute("data-fluid-depth"), n.style.setProperty("--fl-layers", i.join(",") || "0 0 transparent");
}
function n(e, t = 12) {
	let n = K(e);
	return n.dataset.fluidTilt = String(q(Number(t) || 0, 0, 45)), () => {
		n.removeAttribute("data-fluid-tilt"), ie(n);
	};
}
function ie(e) {
	e.style.removeProperty("--fl-side-x"), e.style.removeProperty("--fl-side-y"), e.style.removeProperty("--fl-rx"), e.style.removeProperty("--fl-ry");
}
function ae(e) {
	if (G.matches || e.pointerType === "touch") return;
	let t = e.target.closest?.("[data-fluid-tilt],.fl-button");
	if (!t) return;
	let n = t.getBoundingClientRect();
	if (!n.width || !n.height) return;
	let r = q((e.clientX - n.left) / n.width, 0, 1), i = q((e.clientY - n.top) / n.height, 0, 1);
	if (t.style.setProperty("--fl-light-x", r * 100 + "%"), t.style.setProperty("--fl-light-y", i * 100 + "%"), t.hasAttribute("data-fluid-tilt")) {
		let e = Number(t.dataset.fluidTilt || 12);
		t.style.setProperty("--fl-side-x", (1 - 2 * r) * e / 26 + "px"), t.style.setProperty("--fl-side-y", 1 + (1 - 2 * i) * e / 35 + "px"), t.style.setProperty("--fl-rx", (1 - 2 * i) * e + "deg"), t.style.setProperty("--fl-ry", (2 * r - 1) * e + "deg");
	}
}
function r(e, t) {
	let n = K(e);
	w(n);
	let r = n.getBoundingClientRect();
	t(n);
	let i = n.getBoundingClientRect().width > r.width;
	return n.matches(".fl-glass") && function(e, t) {
		if (h.matches) return;
		m.has(e) && T(e);
		let n = y(e, 18);
		n.resize = {
			start: performance.now(),
			expanding: t
		}, e.style.setProperty("--fl-rim-pad", "-41px"), C(e, 0, t), D();
	}(n, i), function(e, t, n) {
		if (function(e) {
			V.get(e)?.cancel(), V.delete(e);
		}(e), matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let r = e.getBoundingClientRect(), i = r.width, a = r.height;
		if (!i || !a || !t.width || !t.height) return;
		let o = e.dataset.fluidQuality === "light", s = [], c = o ? 12 : 28;
		for (let e = 0; e <= c; e++) {
			let l = e / c, u = (1 - l) ** 3, d = Math.sin(Math.PI * l) * (1 - l), f = Math.sin(2 * Math.PI * l) * d * (n ? 1 : -1), p = {
				transformOrigin: "0 0",
				transform: `translate(${(t.left - r.left) * u}px,${(t.top - r.top) * u}px) scale(${1 + (t.width / i - 1) * u + .054 * f},${1 + (t.height / a - 1) * u - .068 * f}) skewX(${f * 1.8}deg)`
			};
			if (!o) {
				let e = (n ? u : 1 - u) * 26, t = Math.min(100, a * .18) * d, r = t * (1 + Math.sin(6 * l) * .6), o = t * (1 - Math.sin(6 * l) * .6);
				p.clipPath = `path("M ${e} 0 C ${i * .38} 0 ${i * .27} ${r} ${i * .53} ${r * .65} S ${i * .75} 0 ${i - e} 0 Q ${i} 0 ${i} ${e} C ${i} ${a * .35} ${i - o * .6} ${a * .55} ${i} ${a - e} Q ${i} ${a} ${i - e} ${a} C ${i * .7} ${a} ${i * .7} ${a - o} ${i * .46} ${a - o * .65} S ${i * .25} ${a} ${e} ${a} Q 0 ${a} 0 ${a - e} C 0 ${a * .65} ${r * .7} ${a * .4} 0 ${e} Q 0 0 ${e} 0 Z")`;
			}
			s.push(p);
		}
		let l = e.animate(s, { duration: o ? 250 : n ? 450 : 410 });
		return V.set(e, l), l.onfinish = () => {
			V.get(e) === l && V.delete(e);
		}, l;
	}(n, r, i);
}
function se(e, t, n) {
	if (!n) return;
	let r = e.getBoundingClientRect(), i = t.offsetWidth, a = t.offsetHeight, o = n === "top" || n === "auto" && innerHeight - r.bottom < a + 22 && r.top > innerHeight - r.bottom;
	t.style.left = q(r.left + (r.width - i) / 2, 12, innerWidth - 12 - i) + "px", t.style.top = q(o ? r.top - a - 10 : r.bottom + 10, 12, innerHeight - 12 - a) + "px";
}
function ce(e, t, n = {}) {
	let r = K(e), i = K(t);
	if (!i || !r) throw Error("Fluid: elemento ou acionador ausente");
	if (J.has(i)) return J.get(i);
	let a = i.matches(".fl-dropdown"), o = n.placement ?? r.dataset.fluidPlacement ?? (a ? "auto" : null), s = n.outside ?? a, c = !i.hidden, l, u, d = () => r.setAttribute("aria-expanded", String(c));
	i.id && r.setAttribute("aria-controls", i.id), d();
	function m(e) {
		if (e === c) return u || Promise.resolve(!0);
		if (!i.isConnected || !r.isConnected) return Promise.resolve(!1);
		l?.(!1), c = e, d(), w(i), w(r), e && (i.hidden = !1, se(r, i, o));
		let t = new Promise((e) => l = e);
		u = t;
		let a = Number(n.duration ?? i.dataset.fluidDuration), s = Number(n.fluidity ?? i.dataset.fluidity ?? 1);
		return p(i, r, !e, () => {
			i.hidden = !e, u = null, l(!0), l = null, !e && document.activeElement === document.body && r.focus({ preventScroll: !0 }), i.dispatchEvent(new CustomEvent(e ? "fluid:open" : "fluid:close", { bubbles: !0 }));
		}, () => {}, {
			duration: Number.isFinite(a) ? q(a, 0, 1e4) : void 0,
			fluidity: Number.isFinite(s) ? q(s, 0, 1.3) : 1,
			quality: n.quality ?? i.dataset.fluidQuality
		}), t;
	}
	let h = {
		open: () => m(!0),
		close: () => m(!1),
		toggle: () => m(!c),
		get isOpen() {
			return c;
		},
		destroy() {
			u && f(), g.abort(), J.delete(i), r.removeAttribute("aria-expanded"), r.removeAttribute("aria-controls");
		}
	}, g = new AbortController(), _ = (e, t, n) => e.addEventListener(t, n, { signal: g.signal });
	if (_(r, "click", h.toggle), _(i, "click", (e) => {
		e.target.closest("[data-fluid-close]") && h.close();
	}), _(document, "keydown", (e) => {
		c && e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), h.close().then((e) => {
			e && r.focus();
		}));
	}), s && _(document, "pointerdown", (e) => {
		c && !i.contains(e.target) && !r.contains(e.target) && h.close();
	}), o) {
		let e = () => {
			c && se(r, i, o);
		};
		_(window, "resize", e), document.addEventListener("scroll", e, {
			capture: !0,
			passive: !0,
			signal: g.signal
		}), e();
	}
	return J.set(i, h), h;
}
function $(e = document) {
	if (!X) {
		X = !0;
		let e = document.createElement("style");
		e.dataset.fluidStyles = "", e.textContent = oe, document.head.prepend(e), function(e, t) {
			let n = document.createElementNS("http://www.w3.org/2000/svg", "svg");
			n.setAttribute("width", 0), n.setAttribute("height", 0), n.style.position = "absolute", n.setAttribute("aria-hidden", "true"), n.innerHTML = "<defs><filter id=\"fl-dent\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\" color-interpolation-filters=\"sRGB\">\n    <feFlood flood-color=\"#808080\" result=\"neutral\"/>\n    <feImage result=\"dent\"/>\n    <feMerge result=\"field\"><feMergeNode in=\"neutral\"/><feMergeNode in=\"dent\"/></feMerge>\n    <feDisplacementMap in=\"SourceGraphic\" in2=\"field\" xChannelSelector=\"R\" yChannelSelector=\"G\"/>\n    <feGaussianBlur stdDeviation=\".32\" result=\"pressed\"/>\n    <feImage/>\n    <feComponentTransfer result=\"light\"><feFuncA type=\"linear\"/></feComponentTransfer>\n    <feComposite in=\"light\" in2=\"pressed\" operator=\"atop\"/>\n  </filter></defs>", document.body.append(n);
			let r = n.querySelectorAll("feImage"), i = !1, a = n.querySelector("feDisplacementMap"), o = n.querySelector("feFuncA"), s, c = 0;
			function l() {
				s.el.style.filter = s.filter, s = null;
			}
			function u() {
				c ||= requestAnimationFrame(d);
			}
			function d(e) {
				c = 0;
				let n = s;
				if (!n) return;
				if (!t() || !n.el.isConnected) return l();
				let i = n.el.getBoundingClientRect();
				if (!i.width) return l();
				let d = (n.x - i.left) * n.el.offsetWidth / i.width, f = (n.y - i.top) * n.el.offsetHeight / i.height, p = Math.min(n.el.offsetWidth, n.el.offsetHeight) * 3.45, m = (e) => {
					let t = Math.max(0, e) * .001;
					return 1 - Math.exp(-18 * t) * (Math.cos(22 * t) + 18 / 22 * Math.sin(22 * t));
				}, h = e - n.until;
				if (h > 340) return l();
				n.depth = n.force * (m(e - n.start) - m(h));
				for (let e of r) e.setAttribute("width", p), e.setAttribute("height", p), e.setAttribute("x", d - p / 2), e.setAttribute("y", f - p / 2);
				a.setAttribute("scale", n.depth * Math.min(n.el.offsetWidth, n.el.offsetHeight) * .18), o.setAttribute("slope", Math.max(0, n.depth)), n.el.style.filter = "url(#fl-dent)", (!n.down || e < n.start + 520) && u();
			}
			function f() {
				s?.down && (s.down = !1, s.until = Math.max(s.start + 88, performance.now()), u());
			}
			e.addEventListener("pointerdown", (e) => {
				let n = e.target.closest("[data-fluid-pressure]:not(:disabled)");
				n && t() && e.button === 0 && e.isPrimary && (i ||= ((
				// biblioteca/src/pressure.js
				function() {
					let e = document.createElement("canvas");
					e.width = e.height = 384;
					let t = e.getContext("2d"), n = t.createImageData(e.width, e.height), r = t.createImageData(e.width, e.height);
					for (let t = 0; t < e.width * e.height; t++) {
						let i = (t % e.width + .5 - 192) / 18, a = (Math.floor(t / e.width) + .5 - 192) / 18, o = Math.exp(-.5 * (i * i + a * a)), s = i * o, c = a * o, l = Math.min(1, o * 32);
						n.data.set([
							128 + 184 * s * l,
							128 + 184 * c * l,
							128,
							255
						], 4 * t);
						let u = .38 * s + .93 * c, d = Math.exp(-14 * (u - .58) ** 2 - 2 * (.93 * s - .38 * c) ** 2), f = 76 * u - 44 * o + 96 * d;
						r.data.set(f > 0 ? [
							255,
							255,
							255,
							f
						] : [
							7,
							15,
							49,
							-f
						], 4 * t);
					}
					t.putImageData(n, 0, 0);
					let i = e.toDataURL();
					return t.putImageData(r, 0, 0), [i, e.toDataURL()];
				})().forEach((e, t) => r[t].setAttribute("href", e)), !0), s && l(), s = {
					el: n,
					filter: n.style.filter,
					id: e.pointerId,
					x: e.clientX,
					y: e.clientY,
					down: !0,
					start: performance.now(),
					until: 1e400,
					force: 1
				}, u());
			}), window.addEventListener("pointermove", (e) => {
				if (!s?.down || s.id !== e.pointerId) return;
				let t = s.el.getBoundingClientRect();
				if (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) return f();
				s.x = e.clientX, s.y = e.clientY, s.force = e.pointerType === "pen" ? .65 + .65 * e.pressure : 1, u();
			}, { passive: !0 });
			for (let e of ["pointerup", "pointercancel"]) window.addEventListener(e, (e) => {
				s?.id === e.pointerId && f();
			}, !0);
			window.addEventListener("blur", f);
		}(document, () => !G.matches), document.addEventListener("pointerdown", (e) => {
			let t = e.target.closest?.("[data-fluid-drag]"), n = t?.closest(".fl-window");
			if (!n || !e.isPrimary || e.button || e.target.closest("button,input,a,textarea")) return;
			let r = n.getBoundingClientRect();
			t.setPointerCapture(e.pointerId);
			let i = (t) => {
				let i = q(r.x + t.clientX - e.clientX, 0, innerWidth - r.width), a = q(r.y + t.clientY - e.clientY, 0, innerHeight - r.height);
				n.style.left = i + r.width / 2 + "px", n.style.top = a + r.height / 2 + "px";
			};
			t.addEventListener("pointermove", i), t.addEventListener("lostpointercapture", () => t.removeEventListener("pointermove", i), { once: !0 });
		}), document.addEventListener("pointermove", ae, { passive: !0 }), document.addEventListener("pointerout", (e) => {
			let t = e.target.closest?.("[data-fluid-tilt]");
			t && !t.contains(e.relatedTarget) && ie(t);
		});
	}
	for (let t of e.querySelectorAll(".fl-range")) {
		let e = () => t.style.setProperty("--fl-range", 100 * q((Number(t.value) - Number(t.min || 0)) / (Number(t.max || 100) - Number(t.min || 0) || 1), 0, 1) + "%");
		e(), Y.has(t) || (t.addEventListener("input", e), Y.add(t));
	}
	for (let t of e.querySelectorAll(".fl-dock")) Q(t);
	for (let t of e.querySelectorAll("[data-fluid-depth]")) Z(t, t.dataset.fluidDepth || 6);
	for (let t of e.querySelectorAll("[data-fluid-toggle]")) {
		let e = document.getElementById(t.dataset.fluidToggle);
		e && ce(t, e);
	}
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => $(), { once: !0 }) : $();
export { ce as bind, e as cursor, Z as depth, Q as dock, f as finish, $ as init, t as melt, r as resize, n as tilt };
