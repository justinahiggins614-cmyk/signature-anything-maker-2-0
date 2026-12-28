#!/usr/bin/env node
/* Skills Store 2.0 + visual templates proof. Run: node tests/test-skills-store.js */
"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto");
const ROOT=path.join(__dirname,".."),SS=path.join(ROOT,"skills-store");
let passed=0,failed=0;const failures=[];
function ok(c,label){if(c)passed++;else{failed++;failures.push(label);console.log("FAIL: "+label);}}
const manifest=JSON.parse(fs.readFileSync(path.join(SS,"data/manifest.json"),"utf8"));
ok(manifest.sets===3782,"manifest sets 3782");
ok(manifest.sets_before===3482&&manifest.increase===300,"increase 3482+300");
ok(manifest.databases===15128&&manifest.databases_before===6964,"databases 6964 -> 15128");
ok(manifest.records===181536,"records 181536");
ok(manifest.shards.every(s=>s.bytes<2000000),"every shard <2MB");
const totalBytes=manifest.shards.reduce((a,s)=>a+s.bytes,0)+
 manifest.index_files.reduce((a,s)=>a+s.bytes,0);
ok(totalBytes<52000000,"shards+index bytes "+totalBytes+" <52MB");
let index=[];for(const f of manifest.index_files)
 index=index.concat(JSON.parse(fs.readFileSync(path.join(SS,"data",f.file),"utf8")).entries);
ok(index.length===3782,"index entries 3782");
ok(new Set(index.map(e=>e[0])).size===3782,"unique slugs 3782");
const libs={};index.forEach(e=>libs[e[2]]=(libs[e[2]]||0)+1);
ok(libs.technical===1000&&libs.ux===1140&&libs.mission===1600,"libraries 1000/1140/1600 "+JSON.stringify(libs));
let sets=0,records=0,pairs=0;
for(const sh of manifest.shards){
 const raw=fs.readFileSync(path.join(SS,"data",sh.file));
 ok(crypto.createHash("sha256").update(raw).digest("hex")===sh.sha256,"sha256 "+sh.file);
 const data=JSON.parse(raw.toString());
 for(const s of data.sets){sets++;
  for(const form of["normal","2.0"])for(const kind of["public","signature"]){
   const recs=s.db[form][kind];pairs++;
   ok(recs.length===12,s.slug+" "+form+" "+kind+" 12 records");
   records+=recs.length;
   ok(recs.every(r=>r[0]&&r[1]&&/^[0-9a-f]{16}$/.test(r[2])),s.slug+" records field/text/hash");
  }
 }
}
ok(sets===3782,"shard sets 3782");ok(pairs===15128,"database pairs counted 15128");
ok(records===181536,"shard records 181536");
/* pages + forms coverage */
for(const f of["index.html","original.html","skill.html","database.html","generator.html",
 "accessible.txt","skills.css","skills.js","manifest.webmanifest","sw.js","checksum.txt"])
 ok(fs.existsSync(path.join(SS,f)),"exists skills-store/"+f);
const idx=fs.readFileSync(path.join(SS,"index.html"),"utf8");
for(const needle of["3,782","15,128","Skill Router","Database AI","technological-singularity-2-0","original.html"])
 ok(idx.includes(needle),"store index has "+needle);
const skill=fs.readFileSync(path.join(SS,"skill.html"),"utf8");
ok(skill.includes("Calculator")&&skill.includes("Database AI"),"skill page calculator + DB AI");
const db=fs.readFileSync(path.join(SS,"database.html"),"utf8");
ok(db.includes("Expand this database")&&db.includes("Signature database"),"database page expandable pair");
const gen=fs.readFileSync(path.join(SS,"generator.html"),"utf8");
ok(gen.includes("independent but linked"),"generator independent but linked");
ok(fs.existsSync(path.join(ROOT,"ai-archives/skills-store-2026-12-28-pre-increase/SHA256SUMS.txt")),"prior preserved in ai-archives");
/* privacy: no personal identifiers in new pages/data manifest */
const blob=idx+skill+db+gen+JSON.stringify(manifest);
ok(!/justinahiggins614@gmail|Hunter Trail|28227/.test(blob),"privacy clean pages/manifest");
/* visual templates utilized on create */
const T=require(path.join(ROOT,"templates.js")),M=require(path.join(ROOT,"maker.js"));
ok(T.VISUAL_TEMPLATES.length===12,"12 visual templates");
ok(T.UTILIZED_ON_CREATE.length>=10,"utilized-on-create defaults present");
const cases=[["Orbital Mission Control","command","Satellite mission dashboard","orbit-mission"],
 ["Legal Aid Handbook","docs","law court contract guide","ledger-gold"],
 ["Bakery Shop","database","restaurant food store products","market-bento"],
 ["Physics Lab","lab","science experiment research","lab-spectrum"],
 ["Singularity Chat","ai","ai assistant agent brain","chat-nebula"]];
for(const[name,type,desc,want]of cases){
 const site=M.generateSite({name,type,description:desc});
 ok(site.config.visualTemplate===want,name+" auto-template "+want+" got "+site.config.visualTemplate);
 ok(site.files["index.html"].includes('data-visual-template="'+want+'"'),name+" template applied in index.html");
 ok(site.files["index.html"].includes("vt-"+want),name+" template class applied");
 ok(site.files["design-tokens.css"].includes("--vt-hero:"),name+" template tokens applied");
 ok(site.files["README.txt"].includes("UTILIZED ON CREATE"),name+" utilized defaults in README");
 ok(site.totals.acceptancePassed===13,name+" acceptance 13/13");
}
const override=M.generateSite({name:"Anything",type:"tool",description:"general",visualTemplate:"studio-canvas"});
ok(override.config.visualTemplate==="studio-canvas","picker override respected");
const gallery=fs.readFileSync(path.join(ROOT,"design-system/templates.html"),"utf8");
ok(gallery.includes("utilized on create")&&gallery.includes("VISUAL_TEMPLATES"),"template gallery live page");
const makerIndex=fs.readFileSync(path.join(ROOT,"index.html"),"utf8");
ok(makerIndex.includes('id="f-visual-template"'),"Maker creation flow has template picker");
ok(makerIndex.includes("3,782 skill sets"),"Maker index skills count updated");
console.log("skills-store tests: "+passed+" passed, "+failed+" failed");
if(failed){console.log(failures.slice(0,20).join("\n"));process.exit(1);}
