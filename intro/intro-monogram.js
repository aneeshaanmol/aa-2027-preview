/* Intro v5 (INTRO_MONOGRAM_V5 in build.py). After the correct password, on ivory paper, an A (infinity) A monogram draws itself
   (Bodoni Moda A outlines drawn then filled in navy, the infinity drawn as one gold hairline). The infinity then opens as a window onto
   the Myconian terraces, which move with a subtle depth parallax (WebGL, depth map from Depth Anything) and drifting haze, and the
   scene dissolves into the page. About 5.5 s. Once per browser session. Restore files: _restore/before-intro-monogram-v5-1214/
   v6 (INTRO_REVEAL_HOME_V6, introCfg.reveal): no hotel image. The ivory paper gets an infinity-shaped hole that grows until the live
   home page underneath is fully revealed. About 3 s. Restore: _restore/before-intro-reveal-home-1215/ */
(function(){
function C0(){return (window.AA&&window.AA.introCfg)||{}}
var AA=window.AA=window.AA||{},de=document.documentElement,KEY='aa_intro_seen';
if(AA.intro===false)return;
var FORCE=/[?&]intro=1(&|$)/.test(location.search);
function seen(){if(FORCE)return false;try{return sessionStorage.getItem(KEY)==='1'}catch(e){return false}}
function markSeen(){try{sessionStorage.setItem(KEY,'1')}catch(e){}}
var AUTO=false; /* v6 fix (Dec 15): a guest who is already unlocked (stored password) used to skip the intro entirely, because it only started from the gate. Now the home page plays it once per browser session too. */
try{AUTO=(C0().reveal||FORCE)&&AA.gate!==false&&!de.classList.contains('locked')&&!seen()&&/(^|\/)(index\.html)?$/.test(location.pathname)}catch(e){}
if(AUTO)de.classList.add('aa-gated');
var RM=false;try{RM=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
function slowNet(){var c=navigator.connection||navigator.mozConnection||navigator.webkitConnection;if(!c)return false;
  return !!c.saveData||/(^|-)(2g|3g)$/.test(String(c.effectiveType||''))}
var C=AA.introCfg||{},DIR=C.dir||'intro/v4/',V5=C.v5dir||'intro/v5/',WIN_AT=(C.winAt||2.0)*1000,DISSOLVE_AT=(C.dissolveAt||4.3)*1000,
    DISSOLVE=C.dissolve||1.2,REVEAL=!!C.reveal,FAST=C.fast||0.6,GATE_FADE=C.gate||600,STILL_HOLD=C.hold||1500,MAX_RUN=C.max||9000;
var MONO="<svg class=\"m5\" viewBox=\"0 0 4600 1700\" aria-hidden=\"true\"><g class=\"m5-a m5-a1\"><path pathLength=\"1\" transform=\"translate(114 1600) scale(1 -1)\" d=\"M404.12566220760345 483.6587017774582V492.6831158399582H1024.4531391859055V483.6587017774582ZM798.5948586463928 1529.8564453125 1325.7487474679947 9.0244140625H1469.5782989263535V0H861.2336733341217V9.0244140625H1067.424731016159L670.8851314783096 1237.2755019664764L240.81639552116394 9.0244140625H479.1263704299927V0H39.08617091178894V9.0244140625H230.71191622428543L762.681919336319 1529.8564453125Z\"/></g><g class=\"m5-a m5-a2\"><path pathLength=\"1\" transform=\"translate(2981 1600) scale(1 -1)\" d=\"M404.12566220760345 483.6587017774582V492.6831158399582H1024.4531391859055V483.6587017774582ZM798.5948586463928 1529.8564453125 1325.7487474679947 9.0244140625H1469.5782989263535V0H861.2336733341217V9.0244140625H1067.424731016159L670.8851314783096 1237.2755019664764L240.81639552116394 9.0244140625H479.1263704299927V0H39.08617091178894V9.0244140625H230.71191622428543L762.681919336319 1529.8564453125Z\"/></g><path class=\"m5-inf\" pathLength=\"1\" transform=\"translate(2300 835)\" d=\"M0.0 -0.0 L8.5 -8.5 L17.0 -17.0 L25.6 -25.5 L34.2 -34.0 L42.8 -42.4 L51.5 -50.8 L60.2 -59.2 L69.1 -67.6 L78.0 -75.8 L87.0 -84.1 L96.2 -92.2 L105.5 -100.3 L114.9 -108.3 L124.5 -116.2 L134.2 -124.0 L144.1 -131.7 L154.2 -139.2 L164.5 -146.6 L175.0 -153.8 L185.7 -160.8 L196.7 -167.7 L207.8 -174.3 L219.3 -180.7 L230.9 -186.8 L242.8 -192.7 L255.0 -198.2 L267.5 -203.4 L280.2 -208.2 L293.2 -212.7 L306.4 -216.7 L319.9 -220.2 L333.7 -223.3 L347.6 -225.8 L361.8 -227.7 L376.2 -229.0 L390.8 -229.7 L405.6 -229.7 L420.4 -229.0 L435.4 -227.5 L450.3 -225.2 L465.3 -222.0 L480.2 -218.0 L494.9 -213.1 L509.5 -207.2 L523.8 -200.5 L537.8 -192.7 L551.3 -184.0 L564.3 -174.4 L576.7 -163.8 L588.4 -152.3 L599.4 -139.9 L609.5 -126.7 L618.6 -112.7 L626.7 -98.0 L633.6 -82.7 L639.5 -66.8 L644.0 -50.5 L647.3 -33.9 L649.3 -17.0 L650.0 -0.0 L649.3 17.0 L647.3 33.9 L644.0 50.5 L639.5 66.8 L633.6 82.7 L626.7 98.0 L618.6 112.7 L609.5 126.7 L599.4 139.9 L588.4 152.3 L576.7 163.8 L564.3 174.4 L551.3 184.0 L537.8 192.7 L523.8 200.5 L509.5 207.2 L494.9 213.1 L480.2 218.0 L465.3 222.0 L450.3 225.2 L435.4 227.5 L420.4 229.0 L405.6 229.7 L390.8 229.7 L376.2 229.0 L361.8 227.7 L347.6 225.8 L333.7 223.3 L319.9 220.2 L306.4 216.7 L293.2 212.7 L280.2 208.2 L267.5 203.4 L255.0 198.2 L242.8 192.7 L230.9 186.8 L219.3 180.7 L207.8 174.3 L196.7 167.7 L185.7 160.8 L175.0 153.8 L164.5 146.6 L154.2 139.2 L144.1 131.7 L134.2 124.0 L124.5 116.2 L114.9 108.3 L105.5 100.3 L96.2 92.2 L87.0 84.1 L78.0 75.8 L69.1 67.6 L60.2 59.2 L51.5 50.8 L42.8 42.4 L34.2 34.0 L25.6 25.5 L17.0 17.0 L8.5 8.5 L0.0 0.0 L-8.5 -8.5 L-17.0 -17.0 L-25.6 -25.5 L-34.2 -34.0 L-42.8 -42.4 L-51.5 -50.8 L-60.2 -59.2 L-69.1 -67.6 L-78.0 -75.8 L-87.0 -84.1 L-96.2 -92.2 L-105.5 -100.3 L-114.9 -108.3 L-124.5 -116.2 L-134.2 -124.0 L-144.1 -131.7 L-154.2 -139.2 L-164.5 -146.6 L-175.0 -153.8 L-185.7 -160.8 L-196.7 -167.7 L-207.8 -174.3 L-219.3 -180.7 L-230.9 -186.8 L-242.8 -192.7 L-255.0 -198.2 L-267.5 -203.4 L-280.2 -208.2 L-293.2 -212.7 L-306.4 -216.7 L-319.9 -220.2 L-333.7 -223.3 L-347.6 -225.8 L-361.8 -227.7 L-376.2 -229.0 L-390.8 -229.7 L-405.6 -229.7 L-420.4 -229.0 L-435.4 -227.5 L-450.3 -225.2 L-465.3 -222.0 L-480.2 -218.0 L-494.9 -213.1 L-509.5 -207.2 L-523.8 -200.5 L-537.8 -192.7 L-551.3 -184.0 L-564.3 -174.4 L-576.7 -163.8 L-588.4 -152.3 L-599.4 -139.9 L-609.5 -126.7 L-618.6 -112.7 L-626.7 -98.0 L-633.6 -82.7 L-639.5 -66.8 L-644.0 -50.5 L-647.3 -33.9 L-649.3 -17.0 L-650.0 -0.0 L-649.3 17.0 L-647.3 33.9 L-644.0 50.5 L-639.5 66.8 L-633.6 82.7 L-626.7 98.0 L-618.6 112.7 L-609.5 126.7 L-599.4 139.9 L-588.4 152.3 L-576.7 163.8 L-564.3 174.4 L-551.3 184.0 L-537.8 192.7 L-523.8 200.5 L-509.5 207.2 L-494.9 213.1 L-480.2 218.0 L-465.3 222.0 L-450.3 225.2 L-435.4 227.5 L-420.4 229.0 L-405.6 229.7 L-390.8 229.7 L-376.2 229.0 L-361.8 227.7 L-347.6 225.8 L-333.7 223.3 L-319.9 220.2 L-306.4 216.7 L-293.2 212.7 L-280.2 208.2 L-267.5 203.4 L-255.0 198.2 L-242.8 192.7 L-230.9 186.8 L-219.3 180.7 L-207.8 174.3 L-196.7 167.7 L-185.7 160.8 L-175.0 153.8 L-164.5 146.6 L-154.2 139.2 L-144.1 131.7 L-134.2 124.0 L-124.5 116.2 L-114.9 108.3 L-105.5 100.3 L-96.2 92.2 L-87.0 84.1 L-78.0 75.8 L-69.1 67.6 L-60.2 59.2 L-51.5 50.8 L-42.8 42.4 L-34.2 34.0 L-25.6 25.5 L-17.0 17.0 L-8.5 8.5 L-0.0 0.0Z\"/></svg>";
var RMODE=false,root,skip,dev,state='idle',T={},useStill=false,ready=false,img=null,dep=null,gl=null,raf=0,glT0=0,cv=null;
function q(s){return root.querySelector(s)}
function load(u,cb){var im=new Image();im.decoding='async';im.onload=function(){if(im.decode){im.decode().then(function(){cb(im)},function(){cb(im)})}else cb(im)};im.onerror=function(){cb(null)};im.src=u;return im}
function preload(){
  var left=2;function done(){if(--left===0)ready=!!(img&&dep)}
  load(DIR+'hero-'+dev+'.jpg',function(i){img=i;done()});load(DIR+'depth-'+dev+'.jpg',function(i){dep=i;done()});
}
function build(){
  if(root)return;
  dev=(innerHeight>innerWidth)?'mobile':'desktop';
  useStill=(RM&&!REVEAL)||slowNet();RMODE=RM&&REVEAL;
  root=document.createElement('div');root.id='aaintro';root.className='v5 '+(REVEAL?'v6 ':'')+dev;
  root.style.setProperty('--ai-dissolve',DISSOLVE+'s');root.style.setProperty('--ai-fast',FAST+'s');
  root.innerHTML=(REVEAL?'<div class="p6" aria-hidden="true"></div>':'<div class="w5" aria-hidden="true"><canvas class="w5-gl"></canvas><img class="w5-img" alt=""></div>')
    +'<div class="m5wrap">'+MONO+'</div>'
    +'<button type="button" class="ai-skip">Skip Intro</button>';
  skip=q('.ai-skip');skip.addEventListener('click',function(){finish(true)});
  document.body.appendChild(root);
  if(!useStill&&!REVEAL)preload();
}
/* WebGL depth parallax: one image, its depth map, a slow camera drift and push, and drifting ivory haze in the distance */
var VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
var FS='precision mediump float;varying vec2 v;uniform sampler2D tx,dp;uniform vec2 res,isz,foc;uniform float t;'
 +'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'
 +'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'
 +'float fb(vec2 p){return .55*n(p)+.3*n(p*2.03+7.)+.15*n(p*4.01+3.);}'
 +'void main(){vec2 u=vec2(v.x,1.-v.y);float ra=res.x/res.y,ia=isz.x/isz.y;vec2 k=ra>ia?vec2(1.,ia/ra):vec2(ra/ia,1.);'
 +'float e=t/3.8;e=clamp(e,0.,1.);float es=e*e*(3.-2.*e);float z=1.04+.11*(.35*e+.65*es);'
 +'vec2 c=.5+(u-.5)*k/z+(foc-.5)*(1.-1./z);'
 +'vec2 cam=vec2(-.016+.032*es,.008-.016*es);'
 +'float d=texture2D(dp,c).r;vec2 c2=c+cam*(d-.45);d=texture2D(dp,c2).r;c2=c+cam*(d-.45);'
 +'vec3 col=texture2D(tx,clamp(c2,.001,.999)).rgb;'
 +'float hz=(.30-.14*es)*pow(1.-d,1.6)*(.55+.45*fb(c2*3.+vec2(t*.05,t*.012)));'
 +'col=mix(col,vec3(.969,.957,.929),clamp(hz,0.,.6));gl_FragColor=vec4(col,1.);}';
function glInit(){
  try{
    cv=q('.w5-gl');gl=cv.getContext('webgl',{alpha:false,antialias:false,premultipliedAlpha:false,preserveDrawingBuffer:false});if(!gl)return false;
    function sh(tp,src){var s=gl.createShader(tp);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
    var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return false;gl.useProgram(pr);
    var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    var lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
    function tex(unit,im){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im)}
    tex(0,img);tex(1,dep);
    gl.uniform1i(gl.getUniformLocation(pr,'tx'),0);gl.uniform1i(gl.getUniformLocation(pr,'dp'),1);
    var dpr=Math.min(window.devicePixelRatio||1,2),w=Math.round(innerWidth*dpr),h=Math.round(innerHeight*dpr),mx=2600/Math.max(w,h);if(mx<1){w=Math.round(w*mx);h=Math.round(h*mx)}
    cv.width=w;cv.height=h;gl.viewport(0,0,w,h);
    gl.uniform2f(gl.getUniformLocation(pr,'res'),w,h);gl.uniform2f(gl.getUniformLocation(pr,'isz'),img.naturalWidth,img.naturalHeight);
    gl.uniform2f(gl.getUniformLocation(pr,'foc'),dev==='mobile'?.58:.6,dev==='mobile'?.45:.54);
    gl.uT=gl.getUniformLocation(pr,'t');
    return gl.getError()===gl.NO_ERROR;
  }catch(e){gl=null;return false}
}
function frame(now){if(state!=='run'&&!root.classList.contains('ai-dissolve'))return;if(!glT0)glT0=now;gl.uniform1f(gl.uT,(now-glT0)/1000);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);raf=requestAnimationFrame(frame)}
function openWindow(){
  if(state!=='run')return;
  if(RMODE){DISSOLVE=.7;root.style.setProperty('--ai-dissolve','.7s');finish(false);return}   /* reduced motion: no scaling reveal, the monogram simply dissolves into the page */
  if(REVEAL){root.classList.add('win');T.end=setTimeout(function(){finish(false)},DISSOLVE_AT-WIN_AT);return}   /* v6: the hole in the paper opens onto the home page */
  if(!ready){T.end=setTimeout(function(){finish(false)},250);return}   /* hotel image not loaded: monogram only, then the page */
  if(glInit()){root.classList.add('gl');gl.uniform1f(gl.uT,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);raf=requestAnimationFrame(frame)}
  else{var i=q('.w5-img');i.src=img.src;root.classList.add('flat')}
  root.classList.add('win');
  T.end=setTimeout(function(){finish(false)},DISSOLVE_AT-WIN_AT);
}
function setInert(on){[].forEach.call(document.body.children,function(el){if(el===root)return;if(on){el.setAttribute('inert','');el.setAttribute('data-ai-inert','')}else if(el.hasAttribute('data-ai-inert')){el.removeAttribute('inert');el.removeAttribute('data-ai-inert')}})}
function onKey(e){if(state==='run'&&(e.key==='Escape'||e.key==='Esc')){e.preventDefault();finish(true)}}
function start(gate){
  state='run';markSeen();
  de.classList.add('aa-intro');root.classList.add('on');
  de.classList.remove('locked');de.classList.remove('aa-gated');
  try{window.scrollTo(0,0)}catch(e){}
  setInert(true);document.addEventListener('keydown',onKey,true);
  var inp=gate&&gate.querySelector('input');if(inp)inp.blur();
  if(gate){gate.style.transitionDuration=(GATE_FADE/1000)+'s';gate.classList.add('ai-out');setTimeout(function(){gate.remove()},GATE_FADE+60)}
  setTimeout(function(){if(state==='run'){root.classList.add('live');var a=document.activeElement;if(a&&a!==document.body&&a.blur)a.blur()}},GATE_FADE);
  T.max=setTimeout(function(){finish(false)},MAX_RUN);
  if(RMODE)root.classList.add('rm');
  if(useStill){root.classList.add('still');T.hold=setTimeout(function(){finish(false)},STILL_HOLD);return}
  if(REVEAL&&window.AAHero&&AAHero.go){try{AAHero.go(0,true)}catch(e){}}
  root.classList.add('run');
  T.win=setTimeout(openWindow,WIN_AT);
}
function finish(fast){
  if(state!=='run')return;state='done';
  for(var k in T){clearTimeout(T[k])}
  document.removeEventListener('keydown',onKey,true);
  if(window.AAHero&&AAHero.go){try{AAHero.go(0,true)}catch(e){}}
  var ms=(fast?FAST:DISSOLVE)*1000;
  if(fast)root.classList.add('ai-fast');
  root.classList.add('ai-dissolve');
  setTimeout(function(){de.classList.remove('aa-intro')},Math.min(250,ms/4));
  setTimeout(function(){
    cancelAnimationFrame(raf);if(gl){try{var x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext()}catch(e){}}
    root.remove();setInert(false);de.classList.remove('aa-intro');
    var t=document.querySelector('.hero h1')||document.querySelector('main h1, .pagehead h1, h1')||document.querySelector('main');
    if(t){if(!t.hasAttribute('tabindex')){t.setAttribute('tabindex','-1');t.setAttribute('data-ai-focus','');t.addEventListener('blur',function(){t.removeAttribute('tabindex');t.removeAttribute('data-ai-focus')},{once:true})}
      try{t.focus({preventScroll:true})}catch(e){}}
    try{window.dispatchEvent(new Event('resize'))}catch(e){}
  },ms+40);
}
AA.onUnlock=function(gate){
  if(state!=='idle'||!root||seen())return false;
  try{start(gate)}catch(e){return false}
  return true;
};
document.addEventListener('DOMContentLoaded',function(){
  if(!(de.classList.contains('aa-gated')||de.classList.contains('locked'))||seen())return;
  build();
  if(AUTO&&root){try{start(null)}catch(e){}}
});
})();
