/* RSVP flow: look up by name -> (pick) -> party form -> save. All guest data comes from the backend per request. */
(function(){
var RSVP_RESTRELAX=false; // Dec 2: removed from the RSVP form at Aneesha's request; set true to restore. The schedule page is unchanged.
// Dec 2: hide family names on the guest-facing page, show a Dear greeting, and enlarge each guest name. Set false to restore the previous Welcome line.
var RSVP_GREETING=true;
var EV_ALL=[["sangeet","The Sunset Sangeet","Sun, June 6 · 5:00 PM"],["haldi","The Haldi Health Club","Mon, June 7 · 10:00 AM"],["wedding","The Wedding Ceremony","Mon, June 7 · 6:30 PM"],["restrelax","Rest &amp; Relax, with a light lunch","Tue, June 8 · Daytime"],["blueroom","The Blue Room (cocktails &amp; reception)","Tue, June 8 · 7:00 PM"]];
var EV=RSVP_RESTRELAX?EV_ALL:EV_ALL.filter(function(e){return e[0]!=="restrelax"});
var $=function(id){return document.getElementById(id)};
var typed='',data=null,uid=0;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function joinFirsts(guests){
  var n=guests.map(function(g){return g.first||''});
  if(n.length<=1)return n[0]||'';
  if(n.length===2)return n[0]+' & '+n[1];
  return n.slice(0,-1).join(', ')+' & '+n[n.length-1];
}
function msg(t,cls){var m=$('lookmsg');m.className='lmsg '+(cls||'');m.textContent=t||''}
function show(step){['s1','s2','s3','s4'].forEach(function(s){$(s).hidden=s!==step});window.scrollTo({top:$(step).getBoundingClientRect().top+scrollY-120,behavior:'smooth'})}
function mrz(){var f=($('fn').value||'GIVEN').toUpperCase().replace(/[^A-Z]/g,'<'),l=($('ln').value||'SURNAME').toUpperCase().replace(/[^A-Z]/g,'<'),pad=new Array(60).join('<');$('mrz').textContent=('P<MYK<'+l+'<<'+f+pad).slice(0,44)+'\n'+('AA2027MYK<6JUN27<8JUN27'+pad).slice(0,44)}
// Dec 2: both first and last name are required. Set REQUIRE_FIRST_AND_LAST to false and restore
// _restore/before-two-name-fields/ to go back to the previous Given name / Surname labels and checks.
var REQUIRE_FIRST_AND_LAST=true;
var NEED_BOTH='Please enter your first and last name.';
function needBoth(){msg(NEED_BOTH,'err')}
function names(){return {first:($('fn').value||'').trim(),last:($('ln').value||'').trim()}}
$('fn').addEventListener('input',function(){mrz();if(($('lookmsg').textContent||'')===NEED_BOTH)msg('')});
$('ln').addEventListener('input',function(){mrz();if(($('lookmsg').textContent||'')===NEED_BOTH)msg('')});
$('fn').addEventListener('invalid',function(e){e.preventDefault();needBoth()});
$('ln').addEventListener('invalid',function(e){e.preventDefault();needBoth()});
mrz();
$('lookup').addEventListener('submit',function(e){e.preventDefault();
  var n=names();
  if(REQUIRE_FIRST_AND_LAST&&(!n.first||!n.last)){needBoth();return}
  typed=(n.first+' '+n.last).trim();msg('Looking…');
  AA.call('lookup',{name:typed,first:n.first,last:n.last}).then(function(r){
    if(r&&r.error===NEED_BOTH){needBoth();return}
    if(!r||!r.ok){msg('Something went wrong. Please try again, or email aneesha.anmol@gmail.com.','err');return}
    if(!r.matches.length){msg("We couldn't find that name. Please check the spelling, try the name on your invitation, or email aneesha.anmol@gmail.com.",'err');return}
    msg('');
    if(r.matches.length===1)return load(r.matches[0].partyId);
    $('picks').innerHTML=r.matches.map(function(m){return '<button type="button" class="pick" data-p="'+esc(m.partyId)+'"><b>'+esc(m.matchedName)+'</b><span>invitation for '+m.size+(m.size>1?' guests':' guest')+'</span></button>'}).join('');
    show('s2');
  }).catch(function(){msg('We could not reach the RSVP service. Please try again in a moment.','err')});
});
$('picks').addEventListener('click',function(e){var b=e.target.closest('.pick');if(b)load(b.getAttribute('data-p'))});
$('back').addEventListener('click',function(){show('s1')});
if($('again'))$('again').addEventListener('click',function(){$('fn').value='';$('ln').value='';show('s1')});
function load(pid){AA.call('party',{partyId:pid,name:typed}).then(function(r){
  if(!r||!r.ok){msg('Could not open that invitation.','err');show('s1');return}
  data=r;render();show('s3')})}
function tog(name,val,cur,label,cls){return '<label><input type="radio" name="'+name+'" value="'+val+'"'+(cur===val?' checked':'')+'><span'+(cls?' class="'+cls+'"':'')+'>'+label+'</span></label>'}
function render(){
  var first=data.guests[0];
  if(RSVP_GREETING){
    document.body.classList.add('rsvp-greeting');
    $('hello').className='ph2 rsvp-dear';
    $('hello').innerHTML='<span class="dear-line">Dear '+esc(joinFirsts(data.guests))+',</span><span class="dear-ask">Please RSVP below</span>';
    $('partyline').textContent=data.guests.length>1?'One person can answer for everyone.':'';
    $('partyline').hidden=data.guests.length<=1;
  }else{
    document.body.classList.remove('rsvp-greeting');
    $('hello').className='ph2';
    $('hello').innerHTML='Welcome, <em>'+esc(first.first)+'</em>';
    $('partyline').hidden=false;
    $('partyline').textContent=data.guests.length>1?'Your party: '+data.guests.map(function(g){return g.first+' '+g.last}).join(', ')+'. One person can answer for everyone.':'Please answer for yourself below.';
  }
  var open=data.open!==false;
  $('closed').hidden=open;
  var h='';
  data.guests.forEach(function(g,gi){
    if(RSVP_GREETING){h+='<fieldset class="gcard" data-gi="'+gi+'"><legend class="gvisa">Visa page</legend><p class="gname">'+esc(g.first+' '+g.last)+'</p>';}
    else {h+='<fieldset class="gcard" data-gi="'+gi+'"><legend>Visa page · '+esc(g.first+' '+g.last)+'</legend>';}
    EV.forEach(function(ev){
      if(g.invited.indexOf(ev[0])<0)return;
      var cur=g.responses[ev[0]]||'',nm='r_'+gi+'_'+ev[0];
      var dd=ev[2].split(' · ');h+='<div class="evrow ev-'+ev[0]+'"><div class="evi"><b>'+ev[1]+'</b><small>'+ev[2]+'</small></div><div class="toggle">'+tog(nm,'yes',cur,'Attending')+tog(nm,'no',cur,'Not attending')+'</div></div>';
    });
    var attends=g.invited.some(function(k){return g.responses[k]==='yes'});
    h+='<div class="mealpick" id="meal_'+gi+'"'+(attends?'':' hidden')+'><span class="ml">Meal for '+esc(g.first)+' · vegetarian or non-vegetarian</span><div class="toggle">'+tog('m_'+gi,'vegetarian',g.meal,'Vegetarian')+tog('m_'+gi,'non-vegetarian',g.meal,'Non-vegetarian')+'</div></div>';
    h+='<div class="allergy"><label for="al_'+gi+'">Allergies or dietary restrictions for '+esc(g.first)+'</label><input id="al_'+gi+'" maxlength="500" autocomplete="off" placeholder="e.g. nut allergy, gluten-free (leave blank if none)" value="'+esc(g.allergies||'')+'"></div>';
    h+='</fieldset>';
  });
  $('guests').innerHTML=h;
  var p=data.party||{};
  $('com').value=p.notes||'';
  if($('cem'))$('cem').value='';   // never prefilled with an email on file
  Array.prototype.forEach.call(document.querySelectorAll('#rsvpform input,#rsvpform textarea,#rsvpform button[type=submit]'),function(i){i.disabled=!open});
  var any=data.guests.some(function(g){return Object.keys(g.responses).some(function(k){return g.responses[k]})});
  $('savebtn').textContent='Send RSVP';
}
// the meal question shows as soon as a guest says Attending to any event
$('guests').addEventListener('change',function(e){var m=e.target.name&&e.target.name.match(/^r_(\d+)_/);if(m){var card=e.target.closest('.gcard');$('meal_'+m[1]).hidden=!card.querySelector('input[name^="r_'+m[1]+'_"][value="yes"]:checked')}});
$('rsvpform').addEventListener('submit',function(e){e.preventDefault();
  var gs=data.guests.map(function(g,gi){var res={};g.invited.forEach(function(ev){var c=document.querySelector('input[name="r_'+gi+'_'+ev+'"]:checked');res[ev]=c?c.value:''});
    var attends=g.invited.some(function(k){return res[k]==='yes'});
    var m=document.querySelector('input[name="m_'+gi+'"]:checked');return {id:g.id,responses:res,meal:attends&&m?m.value:'',allergies:$('al_'+gi).value}});
  var miss=[];data.guests.forEach(function(g,gi){g.invited.forEach(function(ev){if(!gs[gi].responses[ev])miss.push(g.first)});if(g.invited.some(function(k){return gs[gi].responses[k]==='yes'})&&!gs[gi].meal)miss.push(g.first+' (meal)')});
  var er=$('saveerr');
  if(miss.length){er.textContent='Please answer every event, and choose vegetarian or non-vegetarian for each guest who is attending. Still needed: '+miss.filter(function(v,i,a){return a.indexOf(v)===i}).join(', ')+'.';return}
  var em=$('cem')?$('cem').value.trim():'';
  if(em&&!/^[^@\s,;]+@[^@\s,;]+\.[^@\s,;]+$/.test(em)){er.textContent='Please check the email address for your confirmation, or leave it blank.';$('cem').focus();return}
  er.textContent='';$('savebtn').disabled=true;
  var payload={partyId:data.partyId,name:typed,guests:gs,party:{notes:$('com').value}};if(em)payload.email=em;
  AA.call('submit',payload).then(function(r){
    $('savebtn').disabled=false;
    if(r&&r.ok){$('thanksline').textContent=$('thanksline').getAttribute('data-msg')||'Thank you, your RSVP is saved.';show('s4')}
    else er.textContent=(r&&r.error==='closed')?'RSVPs are now closed. Please email aneesha.anmol@gmail.com.':'Sorry, that did not save. Please try again.';
  }).catch(function(){$('savebtn').disabled=false;er.textContent='We could not reach the RSVP service. Please try again.'});
});

/* RSVP_MULTI_EMAIL start */
// Dec 18 (RSVP_MULTI_EMAIL): up to 5 confirmation emails. Rows, "+ Add another email", REMOVE, comma/semicolon lists, checks every address.
(function(){
var MAX=5,list=$('cemlist'),add=$('cemadd'),form=$('rsvpform');
if(!list||!add||!form)return;
var EMAIL_RE=/^[^@\s,;]+@[^@\s,;]+\.[^@\s,;]+$/;
function rows(){return Array.prototype.slice.call(list.querySelectorAll('.cemrow'))}
function inputs(){return rows().map(function(r){return r.querySelector('input')})}
function refresh(){var r=rows();add.hidden=r.length>=MAX;add.disabled=!inputs()[0]||inputs()[0].disabled;
  r.forEach(function(row){var b=row.querySelector('.cemremove');if(b){b.hidden=r.length<2;b.disabled=add.disabled}});}
function addRow(focus){
  if(rows().length>=MAX)return null;
  var row=document.createElement('div');row.className='cemrow';
  var inp=document.createElement('input');inp.className='ceminput';inp.type='text';inp.inputMode='email';inp.autocomplete='email';inp.autocapitalize='off';inp.spellcheck=false;inp.maxLength=254;inp.placeholder='partner@example.com';inp.setAttribute('aria-label','Another email for your confirmation');
  var rm=document.createElement('button');rm.type='button';rm.className='cemremove';rm.textContent='Remove';rm.setAttribute('aria-label','Remove this email');
  rm.addEventListener('click',function(){row.parentNode.removeChild(row);refresh();add.focus()});
  row.appendChild(inp);row.appendChild(rm);list.appendChild(row);refresh();
  if(focus)inp.focus();
  return inp;
}
// split one box that holds several comma/semicolon separated addresses across rows
function spread(inp){
  if(!inp||!/[,;]/.test(inp.value))return;
  var parts=inp.value.split(/[,;]/).map(function(x){return x.trim()}).filter(Boolean);
  inp.value=parts.shift()||'';
  var all=rows(),idx=all.indexOf(inp.parentNode);
  parts.forEach(function(p){
    var next=null;
    for(var k=idx+1;k<rows().length;k++){var n=inputs()[k];if(!n.value.trim()){next=n;break}}
    if(!next){ if(rows().length>=MAX){next=null} else { next=addRow(false); } }
    if(next){ if(!next.value.trim())next.value=p; else next.value=next.value+', '+p; idx=rows().indexOf(next.parentNode);}
    else { inp.value=inp.value?(inp.value+', '+p):p; }
  });
  refresh();
}
function spreadAll(){inputs().forEach(spread)}
add.addEventListener('click',function(){addRow(true)});
list.addEventListener('paste',function(e){
  var t=(e.clipboardData||window.clipboardData).getData('text')||'';
  if(!/[,;]/.test(t))return;
  e.preventDefault();
  var inp=e.target; if(inp.value.trim())inp.value=inp.value.trim()+', '+t; else inp.value=t;
  spread(inp);
});
list.addEventListener('blur',function(e){if(e.target&&e.target.tagName==='INPUT')spread(e.target)},true);
list.addEventListener('input',function(e){if(e.target&&e.target.tagName==='INPUT'&&/[,;]\s*$/.test(e.target.value)===false&&/[,;]\s*\S/.test(e.target.value))spread(e.target)});
// collect, clean and check every address; duplicates (any letter case) are kept once
function collect(){
  spreadAll();
  var out=[],seen={},bad=null,count=0;
  inputs().forEach(function(inp){
    inp.value.split(/[,;]/).map(function(x){return x.trim()}).filter(Boolean).forEach(function(v){
      count++;
      if(!EMAIL_RE.test(v)){if(!bad)bad=inp;return}
      var k=v.toLowerCase(); if(seen[k])return; seen[k]=1; out.push(v);
    });
  });
  return {list:out,bad:bad,tooMany:out.length>MAX};
}
window.AA_CEM_COLLECT=collect;
// runs in the capture phase, before the existing submit handler; stops the submit when an address needs checking
form.addEventListener('submit',function(e){
  var er=$('saveerr'),c=collect(),msg='';
  if(c.bad)msg=inputs().filter(function(i){return i.value.trim()}).length>1?'Please check each email address for your confirmation, or leave them blank.':'Please check the email address for your confirmation, or leave it blank.';
  else if(c.tooMany)msg='Please enter up to '+MAX+' email addresses for your confirmation.';
  form.removeAttribute('data-cem');
  if(msg){e.preventDefault();e.stopImmediatePropagation();if(er)er.textContent=msg;if(c.bad)c.bad.focus();return}
  if(er&&/^Please (check (each|the) email|enter up to)/.test(er.textContent))er.textContent='';
  if(c.list.length)form.setAttribute('data-cem',c.list.join(', '));
},true);
// the existing handler sends payload.email from the first box; swap in the cleaned list of every address
if(window.fetch){
  var origFetch=window.fetch;
  window.fetch=function(input,init){
    try{
      if(init&&typeof init.body==='string'&&init.body.charAt(0)==='{'){
        var o=JSON.parse(init.body);
        if(o&&o.action==='submit'){
          var v=form.getAttribute('data-cem');
          if(v)o.email=v; else delete o.email;
          init=Object.assign({},init,{body:JSON.stringify(o)});
        }
      }
    }catch(x){}
    return origFetch.call(this,input,init);
  };
}
// a freshly loaded form starts with one empty box (never prefilled); also follows the closed state of the form
var g=$('guests');
if(g&&window.MutationObserver)new MutationObserver(function(){
  rows().slice(1).forEach(function(r){r.parentNode.removeChild(r)});
  inputs().forEach(function(i){i.value=''});
  refresh();
}).observe(g,{childList:true});
refresh();
})();
/* RSVP_MULTI_EMAIL end */
})();
