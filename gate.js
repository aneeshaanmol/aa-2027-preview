/* Shared-password gate. LIGHT client-side protection only (see build.py comments).
   window.AA = {backend, hash} is written into every page by build.py. */
(function(){
function sha256(str){
var K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
var H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
function r(x,n){return (x>>>n)|(x<<(32-n))}
var m=unescape(encodeURIComponent(str)),l=m.length,w=[],i,o,t;
for(i=0;i<l;i++)w[i>>2]=(w[i>>2]||0)|(m.charCodeAt(i)<<(24-(i%4)*8));
w[l>>2]=(w[l>>2]||0)|(0x80<<(24-(l%4)*8));
var n=(((l+8)>>6)+1)*16;for(i=0;i<n;i++)if(w[i]===undefined)w[i]=0;
w[n-1]=l*8;
for(o=0;o<n;o+=16){var W=[],a=H.slice();
for(i=0;i<64;i++){if(i<16)W[i]=w[o+i]|0;else{var s0=r(W[i-15],7)^r(W[i-15],18)^(W[i-15]>>>3),s1=r(W[i-2],17)^r(W[i-2],19)^(W[i-2]>>>10);W[i]=(W[i-16]+s0+W[i-7]+s1)|0}
var S1=r(a[4],6)^r(a[4],11)^r(a[4],25),ch=(a[4]&a[5])^(~a[4]&a[6]),t1=(a[7]+S1+ch+K[i]+W[i])|0,S0=r(a[0],2)^r(a[0],13)^r(a[0],22),mj=(a[0]&a[1])^(a[0]&a[2])^(a[1]&a[2]),t2=(S0+mj)|0;
a=[(t1+t2)|0,a[0],a[1],a[2],(a[3]+t1)|0,a[4],a[5],a[6]]}
for(i=0;i<8;i++)H[i]=(H[i]+a[i])|0}
return H.map(function(x){return ('00000000'+(x>>>0).toString(16)).slice(-8)}).join('')}
var AA=window.AA=window.AA||{};AA.sha256=sha256;
var KEY='aa_gate',de=document.documentElement;
var OFF=AA.gate===false; /* build.py PASSWORD_ENABLED=False: no password screen */
function getCookie(){try{var m=document.cookie.match(/(?:^|;\s*)aa_gate=([^;]*)/);return m?decodeURIComponent(m[1]):''}catch(e){return ''}}
function setCookie(h){try{document.cookie='aa_gate='+encodeURIComponent(h)+'; Path=/; Max-Age=34560000; SameSite=Lax'}catch(e){}}
function clearCookie(){try{document.cookie='aa_gate=; Path=/; Max-Age=0; SameSite=Lax'}catch(e){}}
function persist(h){try{localStorage.setItem(KEY,h)}catch(e){}setCookie(h)}
function forget(){try{localStorage.removeItem(KEY)}catch(e){}clearCookie()}
AA.token=function(){if(OFF)return AA.hash||'';try{var t=localStorage.getItem(KEY);if(t)return t}catch(e){}return getCookie()};
AA.call=function(action,payload){
  payload=payload||{};payload.action=action;payload.pw=AA.token();
  if(!AA.backend){return Promise.resolve(window.AA_DEMO_API?window.AA_DEMO_API(payload):{ok:false,error:'no demo'})}
  return fetch(AA.backend,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)}).then(function(r){return r.json()});
};
/* Dec 15: with a live backend, a stored unlock is checked with Apps Script once per browser session (not on every page),
   so returning guests do not wait on the network for each page. A network error keeps the saved unlock and just shows the gate. */
var SKEY='aa_gate_ok';
function sessOk(t){try{return !!t&&sessionStorage.getItem(SKEY)===t}catch(e){return false}}
function sessSet(t){try{sessionStorage.setItem(SKEY,t)}catch(e){}}
function verify(tok){
  if(!AA.backend)return Promise.resolve(tok===AA.hash);
  return fetch(AA.backend,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'auth',pw:tok})}).then(function(r){return r.json()}).then(function(j){if(j.ok)sessSet(tok);return j.ok?true:false}).catch(function(){return null});
}
function lock(){de.classList.add('locked');if(!OFF)de.classList.add('aa-gated')}
function unlock(){de.classList.remove('locked');de.classList.remove('aa-gated')}
/* Lowercase before hashing so the stored hash is of the lowercased password. */
function hashPw(v){return sha256(String(v||'').toLowerCase())}
if(OFF){unlock()}
else{
  var tok=AA.token();
  if(!tok)lock();
  else if(AA.backend){
    if(sessOk(tok))unlock();
    else{lock();verify(tok).then(function(ok){if(ok)unlock();else{if(ok===false)forget();lock();build()}})}
  }else if(tok!==AA.hash){forget();lock()}
  else unlock();
}
function build(){
  if(document.getElementById('gate'))return;
  var g=document.createElement('div');g.id='gate';
  g.innerHTML=(AA.gv2?'<div class="gbox gv2"><p class="gmono">A<i>&amp;</i>A</p><p class="gcap">Anmol &amp; Aneesha in Greece</p><h1>June 6-8, 2027</h1><p class="gloc">Mykonos, Greece</p><i class="rule"></i><p class="gsub">Please enter the password from your invitation.</p>':'<div class="gbox"><p class="gmono">A<i>&amp;</i>A</p><p class="gcap">Anmol &amp; Aneesha in Greece</p><h1>June 6-8, 2027</h1><i class="rule"></i><p class="gsub">Mykonos, Greece. Please enter the password from your invitation.</p>')+'<form id="gform"><input id="gpw" type="password" placeholder="Password" autocomplete="current-password" aria-label="Password"><button class="btn" type="submit">Enter</button></form><p class="gerr" id="gerr" role="alert"></p></div>';
  (document.body||document.documentElement).appendChild(g);
  document.getElementById('gform').addEventListener('submit',function(e){e.preventDefault();
    var v=document.getElementById('gpw').value,h=hashPw(v),er=document.getElementById('gerr');er.textContent='';
    verify(h).then(function(ok){if(ok){persist(h);
      /* Dec 14: cinematic opening (intro/intro.js) takes over here when it is on; otherwise reload as before. */
      if(AA.onUnlock&&AA.onUnlock(g))return;
      unlock();g.remove();
      /* Stay on the page the guest asked for (e.g. /schedule), now unlocked. */
      location.reload()}else{er.textContent=ok===null?'We could not check the password just now. Please try again in a moment.':'That password is not quite right. Please try again.';}});
  });
  setTimeout(function(){var i=document.getElementById('gpw');if(i)i.focus()},50);
}
document.addEventListener('DOMContentLoaded',function(){if(de.classList.contains('locked'))build()});
})();
