
"use strict";
(function(){
var D=window.FUTURE_DESIGN,T=D.templates,P={};D.palettes.forEach(function(p){P[p.id]=p;});
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
var RULES=[[/math|calculat|algebra|geometry|proof|equation/i,"calculator","math"],[/legal|law|court|elf|case|attorney/i,"ai-chat","legal"],[/patent|spec|invention/i,"catalog-archive","patents"],[/dictionar|wiki|encycloped|definition|word/i,"editorial","dictionary"],[/database|archive|records|library|catalog/i,"catalog-archive","databases"],[/maker|build|create|design|theme|template/i,"generator-studio","maker"],[/singularity|brain|ai model|agent|router/i,"ai-chat","singularity"],[/job|service|hire|profession|nurse|plumber/i,"hero-service","jobs"],[/health|medical|clinic|care/i,"hero-service","health"],[/space|star|orbit|planet|astronom/i,"map-explorer","space"],[/science|lab|physics|chem|biolog/i,"dashboard","science"],[/school|learn|course|education|teach/i,"bento-hub","education"],[/shop|store|product|commerce|buy/i,"product","commerce"],[/music|song|audio/i,"product","music"],[/history|timeline|story|chronicle/i,"timeline-story","history"],[/map|place|city|travel|geo/i,"map-explorer","space"],[/chart|data|statistic|dashboard|analytics/i,"dashboard","databases"],[/phone|mobile|app/i,"phone-app","master"],[/generat|speck|spec maker/i,"generator-studio","maker"],[/home|hub|portal|front door|network/i,"bento-hub","master"]];
function pick(subject,form){var text=String(subject||"").toLowerCase(),best=null,bs=-1;
 T.forEach(function(t){var s=0;RULES.forEach(function(r){if(r[0].test(text)){if(t.archetype===r[1])s+=50;if(t.palette===r[2])s+=30;}});
  if(form==="phone"&&t.archetype==="phone-app")s+=40;
  if(form==="2.0"&&(t.mode==="aurora-glass"||t.mode==="starfield-orbit"))s+=12;
  if(form==="normal"&&t.mode==="gradient-mesh")s+=8;
  var h=0;for(var i=0;i<text.length;i++)h=(h*31+text.charCodeAt(i))>>>0;s+=((h+parseInt(t.id.slice(1,3),10))%7)/10;
  if(s>bs){bs=s;best=t;}});
 var palId=best.palette;RULES.forEach(function(r){if(r[0].test(text))palId=r[2];});
 return {template:best,palette:P[palId]||P[best.palette],score:bs,form:form||"2.0",
  reason:"archetype="+best.archetype+" mode="+best.mode+" palette="+palId};}
function card(t){var p=P[t.palette];
 return '<article class="glass card tpl" data-archetype="'+t.archetype+'" data-mode="'+t.mode+'">'
 +'<div class="tpl-art" aria-hidden="true" style="background:radial-gradient(60% 80% at 20% 20%,'+p.blue+',transparent),radial-gradient(50% 70% at 85% 30%,'+p.accent+',transparent),radial-gradient(50% 60% at 60% 90%,'+p.gold+',transparent),linear-gradient(150deg,'+p.bg+','+p.bg2+')"><span>'+esc(t.id.slice(0,3))+'</span></div>'
 +'<h3>'+esc(t.name)+'</h3><p class="muted">'+esc(t.description)+'</p>'
 +'<p class="muted">'+esc(t.archetype)+' · '+esc(t.mode)+' · palette '+esc(t.palette)+'</p>'
 +'<p class="tpl-links"><a href="templates/all/'+t.id+'.html">Preview</a> <a href="template.html?slug='+t.id+'&amp;form=normal">Normal</a> '
 +'<a href="template.html?slug='+t.id+'&amp;form=app">Phone</a> <a href="template.html?slug='+t.id+'&amp;form=accessible">Accessible</a> '
 +'<a href="template.html?slug='+t.id+'&amp;form=database">Database</a> <a href="generator.html?slug='+t.id+'">Generator</a> '
 +'<a class="apply" href="../../?visualTemplate='+t.id+'#builder">Apply in Maker</a></p></article>';}
function renderGrid(el,filter){var list=T.filter(function(t){return !filter||(t.name+" "+t.archetype+" "+t.mode+" "+t.palette).toLowerCase().indexOf(filter.toLowerCase())!==-1;});
 el.innerHTML=list.map(card).join("");var c=document.getElementById("grid-count");if(c)c.textContent=list.length+" of 48 templates";}
function pickOut(el,subject,form){var r=pick(subject,form),t=r.template;
 el.innerHTML='<h3>Router pick: '+esc(t.name)+'</h3><p>'+esc(t.description)+'</p><p class="muted">'+esc(r.reason)+' · form '+esc(r.form)+'</p>'
 +'<p><a class="btn" href="../../?visualTemplate='+t.id+'&amp;subject='+encodeURIComponent(subject||"")+'#builder">Apply in Maker create flow</a> '
 +'<a class="btn btn-ghost" href="templates/all/'+t.id+'.html">Preview demo</a> '
 +'<a class="btn btn-ghost" href="generator.html?slug='+t.id+'&amp;subject='+encodeURIComponent(subject||"")+'">Generate starter</a></p>';
 return r;}
function records(t,variant){var p=P[t.palette];var rows=[
 ["template",t.name,t.description],["archetype-layout",t.archetype,"Layout archetype "+t.archetype+" ("+t.kind+"); service-first first screen."],
 ["mode-art",t.mode,"Original SVG/canvas art mode "+t.mode+"; reduced-motion static end-state; "+t.perf+"."],
 ["palette",p.name,"bg "+p.bg+", blue "+p.blue+", accent "+p.accent+", gold "+p.gold+", text "+p.text+"."],
 ["forms-accessibility","normal + 2.0 + phone + accessible","48px taps, gold focus ring, labels never color-alone, mobile-first, plain text beside every form."],
 ["router-generator","utilized on create","Router auto-selects by subject/domain in Maker (picker override); independent linked generator emits starter + config."]];
 return rows.map(function(r,i){return {id:t.id+"#"+variant+"-0"+(i+1),section:r[0],title:r[1],body:r[2]};});}
function dbSearch(q){q=String(q||"").toLowerCase();var hits=[];
 T.forEach(function(t){["normal-public","normal-Signature","2-0-public","2-0-Signature"].forEach(function(v){
  records(t,v).forEach(function(r){var hay=(t.id+" "+t.name+" "+r.section+" "+r.title+" "+r.body).toLowerCase();
   if(!q||q.split(/\s+/).every(function(w){return hay.indexOf(w)!==-1;}))hits.push({t:t,variant:v,r:r});});});});
 return hits.slice(0,24);}
function starter(subject,t,form){var p=P[t.palette];var name=subject||t.name;
 return '<!doctype html><html lang="en" data-template="'+t.id+'" data-form="'+form+'"><head><meta charset="utf-8">'
 +'<meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(name)+'</title>'
 +'<style>:root{--bg:'+p.bg+';--bg2:'+p.bg2+';--blue:'+p.blue+';--accent:'+p.accent+';--gold:'+p.gold+';--text:'+p.text+';--muted:'+p.muted+'}'
 +'body{margin:0;font-family:system-ui;background:linear-gradient(160deg,var(--bg),var(--bg2));color:var(--text)}'
 +'.wrap{max-width:1100px;margin:auto;padding:24px}.glass{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.22);border-radius:20px;padding:20px}'
 +'.btn{display:inline-flex;min-height:48px;align-items:center;padding:12px 22px;border-radius:999px;background:var(--gold);color:#07142E;font-weight:800;text-decoration:none}'
 +'@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}</style></head><body><main class="wrap">'
 +'<p>'+esc(t.name)+' · '+esc(form)+' · palette '+esc(p.id)+'</p><h1>'+esc(name)+'</h1><p>'+esc(t.description)+'</p>'
 +'<section class="glass"><h2>Give → Get</h2><p>One clear action first, depth behind it. Normal + 2.0 + phone + accessible forms.</p>'
 +'<p><a class="btn" href="#start">Start free</a></p></section>'
 +'<footer><p>By Anonymous of Peace. Free to use. Template '+t.id+' applied by Signature Future router.</p></footer></main></body></html>';}
window.FutureDesign={pick:pick,card:card,renderGrid:renderGrid,pickOut:pickOut,records:records,dbSearch:dbSearch,starter:starter,esc:esc,templates:T,palettes:P};
document.addEventListener("DOMContentLoaded",function(){
 var page=document.body.dataset.page,form=document.body.dataset.form||"2.0";
 var grid=document.getElementById("grid");if(grid)renderGrid(grid,"");
 var search=document.getElementById("tpl-search");if(search)search.addEventListener("input",function(){renderGrid(grid,search.value);});
 var pickBtn=document.getElementById("pick-btn");
 if(pickBtn)pickBtn.addEventListener("click",function(){pickOut(document.getElementById("pick-out"),
   document.getElementById("subject").value,document.getElementById("pick-form").value);});
 if(page==="template"){
  var q=new URLSearchParams(location.search),slug=q.get("slug")||T[0].id,f=q.get("form")||"2.0";
  var t=T.filter(function(x){return x.id===slug;})[0]||T[0],p=P[t.palette],main=document.getElementById("tpl-main");
  document.title=t.name+" — "+f+" form";
  var nav='<p class="tpl-links"><a href="index.html">Future hub</a> <a href="templates/all/'+t.id+'.html">Preview demo</a> '
   +["normal","2.0","app","accessible","database","database-2.0","generator"].map(function(x){
     return '<a href="template.html?slug='+t.id+'&amp;form='+x+'">'+x+'</a>';}).join(" ")
   +' <a href="../../?visualTemplate='+t.id+'#builder">Apply in Maker</a></p>';
  if(f==="accessible"){main.innerHTML=nav+"<pre>"+esc(t.id+"\n"+t.name+"\n"+t.description+"\nArchetype: "+t.archetype+"\nMode: "+t.mode+"\nPalette: "+t.palette+"\nForms: normal, 2.0, phone, accessible, database, database-2.0, generator\nApply: Maker create flow picker / router auto-select\nBy Anonymous of Peace. Free to use.")+"</pre>";}
  else if(f==="database"||f==="database-2.0"){
   var vars=f==="database"?["normal-public","normal-Signature"]:["2-0-public","2-0-Signature"];
   main.innerHTML=nav+"<h1>"+esc(t.name)+" — "+(f==="database"?"normal database pair":"2.0 database pair")+"</h1>"
    +vars.map(function(v){return "<section class='glass card'><h2>"+v+" database</h2><ul>"
      +records(t,v).map(function(r){return "<li><b>"+esc(r.id)+"</b> "+esc(r.title)+" — "+esc(r.body)+"</li>";}).join("")+"</ul></section>";}).join("")
    +'<p><a href="database.html">Database website + Database AI</a> · <a href="database/'+(f==="database"?"normal-public.json":"database-2-0-public.json")+'">JSON</a></p>';}
  else if(f==="generator"){location.replace("generator.html?slug="+encodeURIComponent(t.id));}
  else{main.innerHTML=nav+'<section class="glass card tpl-hero" style="background:radial-gradient(60% 80% at 20% 20%,'+p.blue+',transparent),radial-gradient(50% 70% at 85% 30%,'+p.accent+',transparent),linear-gradient(150deg,'+p.bg+','+p.bg2+')">'
    +"<p class='eyebrow'>"+esc(f)+" form · "+esc(t.archetype)+" · "+esc(t.mode)+"</p><h1>"+esc(t.name)+"</h1><p class='lede'>"+esc(t.description)+"</p>"
    +"<p><a class='btn' href='../../?visualTemplate="+t.id+"#builder'>Apply in Maker</a> <a class='btn btn-ghost' href='templates/all/"+t.id+".html'>Full preview demo</a></p></section>"
    +"<section class='glass card'><h2>Hard-rule forms</h2><p>Normal, 2.0, phone app, accessible plain, own normal database pair (public + Signature), 2.0 database pair, Database AI, database website, independent linked generator. Palette "+esc(p.name)+". Reduced-motion respected, 48px taps, mobile-first.</p></section>";
   if(f==="app")document.body.classList.add("phone-form"); if(f==="normal")document.body.classList.add("normal-form");}
 }
 if(page==="database"){
  var out=document.getElementById("db-out"),btn=document.getElementById("db-btn");
  function run(){var hits=dbSearch(document.getElementById("db-q").value);
   out.innerHTML=hits.length?hits.map(function(h){return "<article class='glass card'><h3>"+esc(h.r.id)+"</h3><p><b>"+esc(h.t.name)+"</b> · "+esc(h.variant)+" · "+esc(h.r.section)+"</p><p>"+esc(h.r.body)+"</p><p><a href='template.html?slug="+h.t.id+"&amp;form=database'>Open database form</a></p></article>";}).join("")
    :"<p>No records match. Try an archetype, mode or palette name.</p>";}
  if(btn)btn.addEventListener("click",run);run();
 }
 if(page==="generator"){
  var q2=new URLSearchParams(location.search);
  if(q2.get("slug"))document.getElementById("gen-template").value=q2.get("slug");
  if(q2.get("subject"))document.getElementById("gen-subject").value=q2.get("subject");
  var gen=function(){var subj=document.getElementById("gen-subject").value,
    sel=document.getElementById("gen-template").value,f2=document.getElementById("gen-form").value;
   var t=sel==="auto"?pick(subj,f2).template:T.filter(function(x){return x.id===sel;})[0];
   var htmlOut=starter(subj,t,f2);
   document.getElementById("gen-out").value=htmlOut;
   document.getElementById("gen-why").textContent="Generated with "+t.id+" ("+t.archetype+" / "+t.mode+" / palette "+t.palette+"), form "+f2+". Independent generator, linked to Maker + database + master Singularity AI.";
   var dl=document.getElementById("gen-download");
   dl.href=URL.createObjectURL(new Blob([htmlOut],{type:"text/html"}));dl.download="starter-"+t.id+".html";};
  document.getElementById("gen-btn").addEventListener("click",gen);gen();
 }
});
})();
