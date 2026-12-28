/* Skills Store engine: index search, router, DB AI (local retrieval), shard loader.
   Honest label: local retrieval over published records; no cloud backend claimed. */
"use strict";
const SK={manifest:null,index:null,shardCache:{},
 async loadManifest(){if(!this.manifest)this.manifest=await(await fetch("data/manifest.json")).json();return this.manifest;},
 async loadIndex(){if(this.index)return this.index;const m=await this.loadManifest();
   const parts=await Promise.all(m.index_files.map(f=>fetch("data/"+f.file).then(r=>r.json())));
   this.index=parts.flatMap(p=>p.entries);return this.index;},
 async loadSet(slug){const idx=await this.loadIndex();const e=idx.find(x=>x[0]===slug);
   if(!e)throw new Error("Unknown skill slug: "+slug);const sh=e[5];
   if(!this.shardCache[sh]){const m=await this.loadManifest();
     this.shardCache[sh]=await(await fetch("data/"+m.shards[sh].file)).json();}
   const set=this.shardCache[sh].sets.find(s=>s.slug===slug);
   if(!set)throw new Error("Set not in shard: "+slug);return set;},
 score(entry,words){const hay=(entry[1]+" "+entry[3]+" "+entry[6]).toLowerCase();
   let s=0;for(const w of words){if(hay.includes(w))s+=entry[1].toLowerCase().includes(w)?3:1;}return s;},
 words(q){return [...new Set((q||"").toLowerCase().match(/[a-z]{3,}/g)||[])];},
 async route(task,budget=12){const idx=await this.loadIndex();const w=this.words(task);
   const ranked=idx.map(e=>[this.score(e,w),e]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]||a[1][0].localeCompare(b[1][0]));
   const sel=ranked.slice(0,budget).map(x=>x[1]);
   for(const lib of["technical","ux","mission"]){if(!sel.some(e=>e[2]===lib)){
     const c=ranked.find(x=>x[1][2]===lib);if(c)sel.push(c[1]);}}
   return sel;},
 esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));},
 formsNav(slug,current){const L=[["normal","skill.html?slug="+slug+"&form=normal","Normal"],
   ["2.0","skill.html?slug="+slug+"&form=2.0","2.0"],["app","skill.html?slug="+slug+"&form=app","Phone app"],
   ["accessible","skill.html?slug="+slug+"&form=accessible","Accessible"],
   ["database","database.html?slug="+slug+"&form=normal","Database"],
   ["database-2.0","database.html?slug="+slug+"&form=2.0","Database 2.0"],
   ["generator","generator.html?slug="+slug+"&form=normal","Generator"],
   ["generator-2.0","generator.html?slug="+slug+"&form=2.0","Generator 2.0"],
   ["generator-app","generator.html?slug="+slug+"&form=app","Generator app"]];
   return '<nav class="tabs" aria-label="Forms">'+L.map(x=>'<a href="'+x[1]+'"'+(x[0]===current?' aria-current="page"':'')+">"+x[2]+"</a>").join("")+"</nav>";},
 applyForm(form){document.body.className=form==="normal"?"normal":form==="app"?"app":"";},
 recordsTable(recs,kind,form){return "<table><thead><tr><th>Field</th><th>Record ("+kind+", "+form+")</th><th>Hash</th></tr></thead><tbody>"+
   recs.map(r=>"<tr><td><b>"+this.esc(r[0])+"</b></td><td>"+this.esc(r[1])+"</td><td><code>"+this.esc(r[2])+"</code></td></tr>").join("")+"</tbody></table>";},
 async dbAI(slug,question){const set=await this.loadSet(slug);const w=this.words(question);
   const all=[];for(const form of["normal","2.0"])for(const kind of["public","signature"])
     for(const r of set.db[form][kind])all.push({form,kind,field:r[0],text:r[1],hash:r[2],
       s:w.reduce((a,x)=>a+(r[1].toLowerCase().includes(x)?1:0)+(r[0].includes(x)?2:0),0)});
   all.sort((a,b)=>b.s-a.s);const top=all.filter(r=>r.s>0).slice(0,4);
   if(!top.length)return{set,answer:"No record in this skill's databases matches that yet. Try words from the skill name or techniques — or expand the database below and download the expanded copy.",cites:[]};
   return{set,answer:top.map(r=>r.text).join(" "),cites:top};},
 download(name,text,type="application/json"){const a=document.createElement("a");
   a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();
   setTimeout(()=>URL.revokeObjectURL(a.href),4000);},
 heroArt(){const c=document.getElementById("hero-art");if(!c)return;const x=c.getContext("2d");
   const draw=t=>{const W=c.width=c.clientWidth*2,H=c.height=380;x.clearRect(0,0,W,H);
     for(let i=0;i<70;i++){const px=(i*137.5)%W,py=(i*89.3)%H,r=2+(i%5);
       x.beginPath();x.arc(px,py+Math.sin(t/900+i)*8,r,0,7);
       x.fillStyle=i%4?"rgba(125,180,255,.85)":"rgba(245,197,66,.95)";x.fill();
       if(i%3===0){x.beginPath();x.moveTo(px,py);x.lineTo((px+180)%W,(py+90)%H);
         x.strokeStyle="rgba(56,189,248,.28)";x.stroke();}}
     const g=x.createLinearGradient(0,H,W,0);g.addColorStop(0,"rgba(56,189,248,.0)");
     g.addColorStop(.5,"rgba(245,197,66,.55)");g.addColorStop(1,"rgba(56,189,248,0)");
     x.fillStyle=g;x.fillRect(0,H-26,W,4);};
   if(matchMedia("(prefers-reduced-motion: reduce)").matches){draw(0);return;}
   let t0=performance.now();const loop=t=>{draw(t-t0);if(t-t0<9000)requestAnimationFrame(loop);};requestAnimationFrame(loop);}
};
window.SK=SK;
