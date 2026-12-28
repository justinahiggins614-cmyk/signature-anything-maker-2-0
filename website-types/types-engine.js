/* Website-types generator engine — static + non-static for every type.
   Static: pure HTML/CSS/JS, runs on GitHub Pages now.
   Non-static: client app with state + local storage now, plus API/backend-ready
   spec for accounts/payments/realtime/shared data (needs backend deploy). */
(function (root) {
  "use strict";
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function slug(s){return String(s||"my-site").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"my-site";}

  function moduleHtml(type){
    var k=type.kind;
    if(k==="calculator")return '<label>Amount <input id="m-a" type="number" value="100"></label> <label>Rate % <input id="m-b" type="number" value="20"></label> <button id="m-go" type="button">Calculate</button><p id="m-out" aria-live="polite"></p>';
    if(k==="ai")return '<label>Ask <input id="m-q" type="text" placeholder="Ask about '+esc(type.name)+'"></label> <button id="m-go" type="button">Ask</button><p id="m-out" aria-live="polite"></p><p class="muted">Local demo brain, labeled. Connect a cloud backend for a hosted model.</p>';
    if(k==="generator")return '<button id="m-go" type="button">Generate</button><pre id="m-out" aria-live="polite"></pre>';
    if(k==="lab")return '<label>Value <input id="m-a" type="range" min="1" max="100" value="50"></label><canvas id="m-c" width="520" height="160" style="max-width:100%"></canvas><p id="m-out" aria-live="polite"></p>';
    if(k==="command")return '<div id="m-out" aria-live="polite"></div><button id="m-go" type="button">Refresh status</button>';
    if(k==="tool")return '<label>Text <textarea id="m-q" rows="4" placeholder="Paste text"></textarea></label> <button id="m-go" type="button">Analyze</button><p id="m-out" aria-live="polite"></p>';
    return '<label>Search <input id="m-q" type="search" placeholder="Search '+esc(type.name)+'"></label><ul id="m-list"></ul><p id="m-out" aria-live="polite"></p>';
  }
  function moduleJs(type,dynamic){
    var k=type.kind, save=dynamic?'try{localStorage.setItem("wt-state",JSON.stringify({last:out.textContent,at:Date.now()}));}catch(e){}':'';
    var head='var out=document.getElementById("m-out");';
    if(k==="calculator")return head+'document.getElementById("m-go").onclick=function(){var a=+document.getElementById("m-a").value||0,b=+document.getElementById("m-b").value||0;out.textContent="Result: "+(a*b/100).toFixed(2)+" of "+a+" at "+b+"% (total "+(a+a*b/100).toFixed(2)+")";'+save+'};';
    if(k==="ai")return head+'document.getElementById("m-go").onclick=function(){var q=document.getElementById("m-q").value.trim();out.textContent=q?("Local demo: for \\u201c"+q+"\\u201d, start with the sections above, then use the generator/AI route in the README for the full build."):"Ask a question first.";'+save+'};';
    if(k==="generator")return head+'var n=0;document.getElementById("m-go").onclick=function(){n++;out.textContent="'+esc(type.name)+' output #"+n+" — deterministic starter result. Replace with your generator logic.";'+save+'};';
    if(k==="lab")return head+'var c=document.getElementById("m-c"),x=c.getContext("2d");function draw(){var v=+document.getElementById("m-a").value;x.clearRect(0,0,520,160);x.strokeStyle="#38e1ff";x.lineWidth=3;x.beginPath();for(var i=0;i<=520;i+=8){var y=80-Math.sin(i/40)*v*0.7;i?x.lineTo(i,y):x.moveTo(i,y);}x.stroke();out.textContent="Amplitude "+v;}document.getElementById("m-a").oninput=draw;draw();';
    if(k==="command")return head+'function show(){out.innerHTML="<p>Status: running locally. Sections: '+esc(type.sections.join(", "))+'.</p>";}document.getElementById("m-go").onclick=show;show();';
    if(k==="tool")return head+'document.getElementById("m-go").onclick=function(){var t=document.getElementById("m-q").value;out.textContent=t.length+" characters, "+(t.trim()?t.trim().split(/\\s+/).length:0)+" words.";'+save+'};';
    return 'var items='+JSON.stringify(type.sections.map(function(s){return s+" — sample entry (labeled sample)";}))+';var list=document.getElementById("m-list"),q=document.getElementById("m-q");function render(){var v=q.value.toLowerCase();list.innerHTML=items.filter(function(i){return i.toLowerCase().indexOf(v)>-1;}).map(function(i){return "<li>"+i+"</li>";}).join("")||"<li>No matches.</li>";}q.oninput=render;render();';
  }

  function buildFiles(type,opts){
    opts=opts||{};
    var name=opts.name||("My "+type.name);
    var variant=opts.variant==="dynamic"?"dynamic":"static";
    var version=opts.version==="original"?"original":"2.0";
    var original=version==="original";
    var dynamic=variant==="dynamic";
    var sections=type.sections.map(function(s){return '<section class="card"><h2>'+esc(s)+'</h2><p>'+esc(type.service)+' — '+esc(s)+' section. Replace sample content with real data; sample is labeled sample.</p></section>';}).join("\n");
    var index="<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">"
      +"<link rel=\"manifest\" href=\"manifest.webmanifest\"><meta name=\"theme-color\" content=\"#02081c\"><link rel=\"icon\" href=\"icon.svg\" type=\"image/svg+xml\">"
      +"<title>"+esc(name)+" — "+esc(type.name)+"</title><meta name=\"description\" content=\""+esc(type.definition)+" Free to use.\">"
      +"<style>:root{--bg:#02081c;--card:#0a1733;--text:#f4f6ff;--muted:#a7b0cc;--accent:#2b8cff;--accent2:#38e1ff;--gold:#f6b73c}*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(1000px 500px at 80% -10%,#123a7a,var(--bg));color:var(--text)}main{max-width:960px;margin:auto;padding:24px}h1{font-size:clamp(30px,6vw,52px)} .grad{background:linear-gradient(120deg,var(--accent),var(--accent2),var(--gold));-webkit-background-clip:text;background-clip:text;color:transparent}.card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:18px;margin:14px 0;backdrop-filter:blur(14px)}button{background:linear-gradient(120deg,var(--accent),var(--accent2));border:0;border-radius:999px;padding:12px 20px;font-weight:800;cursor:pointer;min-height:44px}input,textarea,select{padding:11px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:#06122e;color:var(--text);max-width:100%}.muted{color:var(--muted)}@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}</style></head><body><main>"
      +"<p class=\"muted\">"+esc(type.category)+" · "+(original?"Original version":"2.0 version")+" · "+(dynamic?"Non-static app":"Static")+" · Free to use</p>"
      +"<h1>"+esc(name)+"<br><span class=\"grad\">"+esc(type.service)+".</span></h1>"
      +"<p>"+esc(type.definition)+"</p>"
      +"<section class=\"card\"><h2>Do it now</h2>"+moduleHtml(type)+"</section>"
      +sections
      +(original?"<style>:root{--bg:#f7f7f2;--card:#ffffff;--text:#1a1a1a;--muted:#555;--accent:#14532d;--accent2:#166534;--gold:#92400e}body{background:#f7f7f2}.card{background:#fff;border-color:#ddd;backdrop-filter:none}button{background:#14532d;color:#fff}</style>":"")
      +"<section class=\"card\"><h2>Own database + database AI</h2><p>This website has its own database with its own AI and a 2.0 explorer, networked to Singularity AI, phone-app linked.</p><p><a href=\"database.html\">Open Database 2.0</a> · <a href=\"database.json\">database.json</a></p></section>"
      +"<footer class=\"muted\"><p>By Anonymous of Peace. Free to use. "+(dynamic?"Client app with local state; backend features need the API spec in backend-spec.json deployed.":"Static site: runs anywhere, no backend.")+" <a href=\"accessible.txt\" style=\"color:var(--accent2)\">Plain text</a></p></footer>"
      +"</main><script>"+moduleJs(type,dynamic)+"<\/script><script>if(\"serviceWorker\" in navigator){navigator.serviceWorker.register(\"sw.js\").catch(function(){});}var deferredPrompt=null;window.addEventListener(\"beforeinstallprompt\",function(e){e.preventDefault();deferredPrompt=e;var b=document.createElement(\"button\");b.textContent=\"Install phone app\";b.onclick=function(){deferredPrompt.prompt();};document.querySelector(\"main\").prepend(b);});<\/script></body></html>\n";
    var files={};
    files["index.html"]=index;
    files["accessible.txt"]=name.toUpperCase()+"\n"+type.name+" ("+type.category+") — "+variant+" version\n\n"+type.definition+"\nService: "+type.service+"\nSections: "+type.sections.join(", ")+"\n"+(dynamic?"Non-static: client app state + local storage now; accounts/payments/realtime/shared data need backend-spec.json deployed.":"Static: runs anywhere including GitHub Pages, no backend.")+"\nBy Anonymous of Peace. Free to use.\n";
    files["README.txt"]=name+" — "+type.name+" starter ("+version+" "+variant+")\nGenerated by Signature Anything Maker 2.0 website-types universe.\nOpen index.html in any browser. Sample content is labeled sample.\nAI route: "+type.aiRoute+"\nBy Anonymous of Peace. Free to use, no payment needed.\n";
    files["site-config.json"]=JSON.stringify({name:name,type:type.id,category:type.category,kind:type.kind,variant:variant,version:version,sections:type.sections,author:"Anonymous of Peace",free:true},null,2);
    var records=type.sections.map(function(sec,i){return {id:type.id+"-"+(i+1),title:sec+" record",section:sec,summary:type.service+" — "+sec+" entry (sample, labeled). Replace with real records.",status:"sample",version:version,variant:variant};});
    files["database.json"]=JSON.stringify({name:name+" Database",type:type.id,version:version,variant:variant,author:"Anonymous of Peace",free:true,note:"Own database for this website. Sample records labeled; replace/extend freely.",records:records},null,2);
    files["database.html"]="<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>"+esc(name)+" Database 2.0</title><link rel=\"manifest\" href=\"manifest.webmanifest\"><style>body{margin:0;font-family:system-ui;background:#02081c;color:#f4f6ff}main{max-width:900px;margin:auto;padding:22px}.card{background:rgba(255,255,255,.06);border:1px solid rgba(140,190,255,.25);border-radius:18px;padding:16px;margin:12px 0}input,button{padding:11px;border-radius:10px}button{background:linear-gradient(120deg,#2b8cff,#38e1ff);border:0;font-weight:800;cursor:pointer}.muted{color:#a7b0cc}a{color:#38e1ff}</style></head><body><main>"
      +"<p><a href=\"index.html\">Back to site</a> · Phone app linked via manifest</p><h1>"+esc(name)+" Database 2.0</h1>"
      +"<p class=\"muted\">Own database, own AI over its records. Local brain, labeled. Networked to Singularity AI.</p>"
      +"<section class=\"card\"><h2>Database AI — ask the records</h2><label>Question <input id=\"q\" type=\"text\" placeholder=\"Ask about these records\"></label> <button id=\"ask\" type=\"button\">Ask database AI</button><p id=\"ans\" aria-live=\"polite\"></p>"
      +"<p><a href=\""+type.aiRoute+"\">Ask Singularity AI about this database</a></p></section>"
      +"<section class=\"card\"><h2>Records</h2><label>Search <input id=\"s\" type=\"search\"></label><ul id=\"list\"></ul></section>"
      +"<script>var RECORDS="+JSON.stringify(records)+";"
      +"function render(){var v=document.getElementById('s').value.toLowerCase();document.getElementById('list').innerHTML=RECORDS.filter(function(r){return JSON.stringify(r).toLowerCase().indexOf(v)>-1;}).map(function(r){return '<li><b>'+r.title+'</b> — '+r.summary+'</li>';}).join('')||'<li>No records match.</li>';}"
      +"document.getElementById('s').oninput=render;render();"
      +"document.getElementById('ask').onclick=function(){var q=document.getElementById('q').value.toLowerCase();var hits=RECORDS.filter(function(r){return q.split(/\\s+/).some(function(w){return w.length>2&&JSON.stringify(r).toLowerCase().indexOf(w)>-1;});});document.getElementById('ans').textContent=hits.length?('Database AI found '+hits.length+' record(s): '+hits.map(function(r){return r.title;}).join(', ')+'.'):'Database AI: no record matches yet. Add records to database.json or ask Singularity AI.';};"
      +"<\/script></main></body></html>\n";
    files["database-accessible.txt"]=name+" Database 2.0\nOwn database with own AI over records. Records: "+records.map(function(r){return r.title;}).join(", ")+"\nSample labeled. By Anonymous of Peace. Free to use.\n";
    var hue=0;for(var hi=0;hi<type.id.length;hi++)hue=(hue*31+type.id.charCodeAt(hi))%360;
    var initials=type.name.split(/\s+/).slice(0,2).map(function(w){return w[0];}).join("").toUpperCase();
    var appId=type.id+"-"+version+"-"+variant;
    files["manifest.webmanifest"]=JSON.stringify({id:appId,name:name+" ("+version+" "+variant+")",short_name:type.name.slice(0,24),start_url:".",scope:".",display:"standalone",background_color:"#02081c",theme_color:"#02081c",shortcuts:[{name:"Database 2.0",url:"database.html"}],icons:[{src:"icon.svg",sizes:"any",type:"image/svg+xml",purpose:"any"}]},null,2);
    files["icon.svg"]='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="hsl('+hue+',80%,14%)"/><path d="M14 32c0-6 4-10 9-10 8 0 10 20 18 20 5 0 9-4 9-10s-4-10-9-10c-8 0-10 20-18 20-5 0-9-4-9-10z" fill="none" stroke="hsl('+hue+',95%,65%)" stroke-width="4" stroke-linecap="round"/><text x="32" y="58" font-family="system-ui" font-size="11" font-weight="800" fill="#fff" text-anchor="middle">'+initials+'</text></svg>';
    files["sw.js"]="/* Separate phone app: "+appId+" */\nvar C='"+appId+"-v1';self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','index.html','accessible.txt','manifest.webmanifest','icon.svg']);}).then(function(){return self.skipWaiting();}));});self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});self.addEventListener('fetch',function(e){e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request);}));});\n";
    if(dynamic){
      files["backend-spec.json"]=JSON.stringify({status:"spec only — not deployed",note:"Deploy this API to enable accounts, payments, realtime and shared data. The client app works locally without it.",endpoints:[{method:"GET",path:"/api/items",purpose:"list "+type.sections[0]},{method:"POST",path:"/api/items",purpose:"create entry (auth required)"},{method:"GET",path:"/api/search?q=",purpose:"search"},{method:"POST",path:"/api/ai",purpose:"hosted AI route (server key, never in browser)"}],auth:"session or token, server-side only",storage:"database of your choice; export/import JSON kept"},null,2);
      files["app-state.js"]="/* Non-static client state: local now, API-ready. */\nwindow.WT_STATE={load:function(){try{return JSON.parse(localStorage.getItem('wt-state')||'{}');}catch(e){return{};}},save:function(s){try{localStorage.setItem('wt-state',JSON.stringify(s));}catch(e){}},apiBase:null /* set after backend deploy */};\n";
    }
    /* Code types emitted with every package (Justin 2026-12-27: all software/programs/code types the same) */
    files["code/program.js"]="/* "+name+" — "+type.name+" program (JavaScript). Runs in browser or Node. By Anonymous of Peace, free. */\n"
      +"\"use strict\";\nconst SECTIONS="+JSON.stringify(type.sections)+";\n"
      +"function serve(input){return {service:"+JSON.stringify(type.service)+",sections:SECTIONS,input:input||null,ok:true};}\n"
      +"if(typeof module!==\"undefined\")module.exports={serve,SECTIONS};\n"
      +"if(typeof document!==\"undefined\")console.log(serve(\"ready\"));\n";
    files["code/program.py"]="# "+name+" — "+type.name+" program (Python). Run: python3 program.py\n"
      +"SECTIONS="+JSON.stringify(type.sections)+"\n"
      +"def serve(input_value=None):\n    return {'service': "+JSON.stringify(type.service)+", 'sections': SECTIONS, 'input': input_value, 'ok': True}\n"
      +"if __name__ == '__main__':\n    print(serve('ready'))\n";
    files["code/api-spec.json"]=JSON.stringify({name:name+" API",type:type.id,status:dynamic?"spec only — not deployed":"static, no server needed",
      endpoints:[{method:"GET",path:"/api/items"},{method:"POST",path:"/api/items"},{method:"GET",path:"/api/search?q="},{method:"POST",path:"/api/ai"}],
      codeTypes:["html","css","javascript","python","json","sql-ready","shell-ready"]},null,2);
    files["code/schema.sql"]="-- "+name+" database schema (SQLite/Postgres-ready starter)\n"
      +"CREATE TABLE IF NOT EXISTS records (id TEXT PRIMARY KEY, title TEXT NOT NULL, section TEXT, summary TEXT, status TEXT DEFAULT 'sample', created_at TEXT);\n"
      +"CREATE INDEX IF NOT EXISTS idx_records_section ON records(section);\n";
    files["code/README.txt"]=name+" — code package\nprogram.js: JavaScript program (browser/Node).\nprogram.py: Python program.\napi-spec.json: API contract.\nschema.sql: database schema.\nAll starter code, labeled; extend freely. By Anonymous of Peace. Free to use.\n";
    return files;
  }

  /* stored ZIP (no compression) */
  var CRC=null;
  function crc32(bytes){if(!CRC){CRC=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;CRC[n]=c>>>0;}}var crc=0xFFFFFFFF;for(var i=0;i<bytes.length;i++)crc=CRC[(crc^bytes[i])&0xFF]^(crc>>>8);return (crc^0xFFFFFFFF)>>>0;}
  function zipFiles(files){
    var enc=new TextEncoder(),chunks=[],central=[],offset=0;
    Object.keys(files).forEach(function(name){
      var data=enc.encode(files[name]),nameB=enc.encode(name),crc=crc32(data);
      var h=new DataView(new ArrayBuffer(30));
      h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(8,0,true);
      h.setUint32(14,crc,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,nameB.length,true);
      chunks.push(new Uint8Array(h.buffer),nameB,data);
      var c=new DataView(new ArrayBuffer(46));
      c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);
      c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);
      c.setUint16(28,nameB.length,true);c.setUint32(42,offset,true);
      central.push(new Uint8Array(c.buffer),nameB);
      offset+=30+nameB.length+data.length;
    });
    var centralSize=central.reduce(function(a,b){return a+b.length;},0);
    var end=new DataView(new ArrayBuffer(22));
    end.setUint32(0,0x06054b50,true);end.setUint16(8,Object.keys(files).length,true);
    end.setUint16(10,Object.keys(files).length,true);end.setUint32(12,centralSize,true);end.setUint32(16,offset,true);
    var all=chunks.concat(central,[new Uint8Array(end.buffer)]);
    var total=all.reduce(function(a,b){return a+b.length;},0),out=new Uint8Array(total),p=0;
    all.forEach(function(a){out.set(a,p);p+=a.length;});
    return out;
  }

  function makeType(name,category,service){
    var id=slug(name);
    return {id:id,name:name,category:category||"New Types",kind:"database",
      definition:"A "+name.toLowerCase()+" website: "+(service||"serve its subject completely")+".",
      service:service?service[0].toUpperCase()+service.slice(1):"Serve its subject completely",
      sections:["Overview","Search","Detail","Generator","AI Help"],
      components:["Hero","Search","Cards","Working module","Accessible text","AI route"],
      static:"Static version: pure HTML/CSS/JS, runs anywhere including GitHub Pages.",
      dynamic:"Non-static version: client app + local storage now; backend spec for shared data.",
      example:null,gap:"New type created by universal type maker — hourly queue fills depth.",
      aiRoute:"https://justinahiggins614-cmyk.github.io/technological-singularity-2-0/?q=Build+a+"+id.replace(/-/g,"+")+"+website"};
  }


  /* ALL-DONE BARE-MINIMUM CHECKSUM (Justin 2026-12-27) */
  function fnv(str,seed){var h=seed>>>0;for(var i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return ("0000000"+(h>>>0).toString(16)).slice(-8);}
  function checkType(t){
    var sf=null,df=null;
    try{sf=buildFiles(t,{variant:"static"});df=buildFiles(t,{variant:"dynamic"});}catch(e){}
    var c={
      definition:!!(t.definition&&t.definition.length>10),
      doableService:!!(t.service&&t.service.length>3),
      staticGenerator:!!(sf&&sf["index.html"]&&sf["index.html"].length>400),
      nonStaticGenerator:!!(df&&df["index.html"]&&df["backend-spec.json"]),
      aiRoute:!!(t.aiRoute&&/^https:\/\//.test(t.aiRoute)),
      accessibleVersion:!!(sf&&sf["accessible.txt"]&&sf["accessible.txt"].length>50),
      downloadableArtifact:!!(sf&&zipFiles(sf).length>500),
      honestStatus:!!(t.example||t.gap),
      originalVersion:!!(function(){try{var f=buildFiles(t,{variant:"static",version:"original"});return f["index.html"].includes("Original version");}catch(e){return false;}})(),
      v2Version:!!(function(){try{var f=buildFiles(t,{variant:"dynamic",version:"2.0"});return f["index.html"].includes("2.0 version");}catch(e){return false;}})(),
      singularityNetworked:!!(t.aiRoute&&t.aiRoute.indexOf("technological-singularity-2-0")>-1),
      phoneApp:!!(sf&&sf["manifest.webmanifest"]&&sf["sw.js"]&&sf["icon.svg"]&&sf["index.html"].includes("manifest.webmanifest")),
      ownDatabase:!!(sf&&sf["database.json"]&&sf["database.json"].includes("\"records\"")),
      databaseAI:!!(sf&&sf["database.html"]&&sf["database.html"].includes("Database AI")),
      database2:!!(sf&&sf["database.html"]&&sf["database.html"].includes("Database 2.0")),
      codeTypes:!!(sf&&sf["code/program.js"]&&sf["code/program.py"]&&sf["code/api-spec.json"]&&sf["code/schema.sql"])
    };
    var missing=Object.keys(c).filter(function(k){return !c[k];});
    return {id:t.id,criteria:c,missing:missing,pass:missing.length===0};
  }
  function bareMinimum(types){
    var checks=types.map(checkType);
    var passed=checks.filter(function(c){return c.pass;}).length;
    var canonical="criteria:"+(checks[0]?Object.keys(checks[0].criteria).join(","):"")+"\n"+checks.slice().sort(function(a,b){return a.id<b.id?-1:1;})
      .map(function(c){return c.id+":"+(c.pass?"1":"0")+":"+c.missing.join(",");}).join("\n");
    var checksum=fnv(canonical,2166136261)+fnv(canonical,424242);
    return {total:types.length,passed:passed,remaining:types.length-passed,
      coveragePct:types.length?Math.round(passed/types.length*10000)/100:0,
      allDone:types.length>0&&passed===types.length,
      checksum:checksum,
      missingList:checks.filter(function(c){return !c.pass;}).map(function(c){return {id:c.id,missing:c.missing};}),
      criteria:["definition","doableService","staticGenerator","nonStaticGenerator","aiRoute","accessibleVersion","downloadableArtifact","honestStatus","originalVersion","v2Version","singularityNetworked","phoneApp","ownDatabase","databaseAI","database2","codeTypes"]};
  }
  var api={buildFiles:buildFiles,zipFiles:zipFiles,makeType:makeType,slug:slug,checkType:checkType,bareMinimum:bareMinimum};
  root.WebsiteTypesEngine=api;
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
