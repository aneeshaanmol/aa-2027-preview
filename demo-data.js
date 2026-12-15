/* DEMO MODE ONLY. build.py leaves this file out of the page when a backend URL is configured,
   so a live site never contains guest names. */
(function(){
// Dec 2: preview of the fill-in Guest List. Set USE_REAL_GUESTS to false to restore the example families
// (saved in P_EXAMPLE, and in _restore/before-real-guest-demo/). Backend-only columns are not included here.
var USE_REAL_GUESTS=false;   // public GitHub copy: example families only, no real guest names
var P_EXAMPLE={
P001:{g:[["Jamie","Sample"],["Riley","Sample"]],inv:["sangeet","haldi","wedding","blueroom"],family:"Sample"},
P002:{g:[["Pat","Placeholder"]],inv:["sangeet","haldi","wedding"],family:"Placeholder"},
P003:{g:[["Taylor","Testperson"],["Morgan","Testperson"],["Casey","Testperson"]],inv:["wedding","blueroom"],family:"Testperson"},
P004:{g:[["Jamie","Sample"]],inv:["sangeet","blueroom"],family:"Sample (second)"},
P005:{g:[["Aneesha","Varma"]],inv:["sangeet","haldi","wedding","blueroom"],family:"Varma"}};
var P_REAL={};   // real guest list removed from the public GitHub copy
var P=USE_REAL_GUESTS?P_REAL:P_EXAMPLE;
// Rest & Relax invites omitted (RSVP_RESTRELAX=false). Add "restrelax" back next to blueroom if that flag is turned on.
var N=function(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z\s]/g,' ').replace(/\s+/g,' ').trim()};
function lev(a,b){var m=[],i,j;for(i=0;i<=a.length;i++)m[i]=[i];for(j=0;j<=b.length;j++)m[0][j]=j;for(i=1;i<=a.length;i++)for(j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return m[a.length][b.length]}
function near(a,b){return a===b||(Math.max(a.length,b.length)>=4&&Math.min(a.length,b.length)>=3&&lev(a,b)<=1)}
function store(){try{return JSON.parse(localStorage.getItem('aa_demo')||'{}')}catch(e){return {}}}
function party(pid,typed){
  var p=P[pid];if(!p)return null;var t=N(typed).split(' ');var ok=p.g.some(function(x){var f=N(x[0]),l=N(x[1]);return (near(t[0],f)&&near(t[t.length-1],l))||(near(t[0],l)&&near(t[t.length-1],f))});if(!ok)return null;
  var s=store()[pid]||{};
  return {ok:true,partyId:pid,family:p.family||(p.g[0][1]+' family'),open:true,deadline:'2027-02-20T23:59:59-05:00',
    guests:p.g.map(function(x,i){var r=(s.guests||{})[i]||{};return {id:String(i),first:x[0],last:x[1],invited:x[2]||p.inv,responses:r.responses||{},meal:r.meal||'',allergies:r.allergies||''}}),
    party:s.party||{}};
}
window.AA_DEMO_API=function(q){
  if(q.action==='auth')return {ok:true};
  if(q.action==='lookup'){
    var typed;if(q.first!=null||q.last!=null){var first=String(q.first||'').trim(),last=String(q.last||'').trim();if(!first||!last)return {ok:false,error:'Please enter your first and last name.'};typed=first+' '+last}
    else{typed=String(q.name||'').trim();if(N(typed).split(' ').filter(Boolean).length<2)return {ok:false,error:'Please enter your first and last name.'}}
    var t=N(typed).split(' ');var m=[];
    Object.keys(P).forEach(function(pid){P[pid].g.forEach(function(x){var f=N(x[0]),l=N(x[1]);if((near(t[0],f)&&near(t[t.length-1],l))||(near(t[0],l)&&near(t[t.length-1],f)))m.push({partyId:pid,matchedName:x[0]+' '+x[1],size:P[pid].g.length})})});return {ok:true,matches:m}}
  if(q.action==='party')return party(q.partyId,q.name)||{ok:false,error:'not found'};
  if(q.action==='submit'){var s=store();var g={};(q.guests||[]).forEach(function(x){g[x.id]={responses:x.responses,meal:x.meal,allergies:x.allergies}});s[q.partyId]={guests:g,party:q.party};localStorage.setItem('aa_demo',JSON.stringify(s));return {ok:true,saved:new Date().toISOString()}}
  return {ok:false};
};
})();
