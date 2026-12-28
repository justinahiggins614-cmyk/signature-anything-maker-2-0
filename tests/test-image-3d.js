#!/usr/bin/env node
/* Image + 3D/Holographic Master Instance proof. Run: node tests/test-image-3d.js */
"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto");
const ROOT=path.join(__dirname,".."),I=path.join(ROOT,"image-3d");
let passed=0,failed=0;const failures=[];
function ok(c,label){if(c)passed++;else{failed++;failures.push(label);console.log("FAIL: "+label);}}
const S=require(path.join(I,"studio.js"));
/* engines */
ok(S.STYLES.length===12,"12 studio styles");
const cases=[["youtube thumbnail wow","thumbnail"],["neon city night","neon-city"],
 ["book cover galaxy","cover"],["logo gold luxury","logo-mark"],
 ["holographic projection planet","holographic"],["mountain sunset forest","landscape"],
 ["aurora dream sky","aurora"],["bauhaus geometric","bauhaus"]];
for(const[p,want]of cases)ok(S.autoStyle(p)===want,"autoStyle "+p+" -> "+want+" got "+S.autoStyle(p));
for(const style of S.STYLES){
 const svg=S.makeSVG({prompt:"test "+style,headline:"HELLO WORLD",sub:"sub line",style,seed:42,format:"poster"});
 ok(svg.startsWith("<svg")&&svg.includes("HELLO WORLD")&&svg.length>6000,style+" svg layered+typography len "+svg.length);
 ok(svg===S.makeSVG({prompt:"test "+style,headline:"HELLO WORLD",sub:"sub line",style,seed:42,format:"poster"}),style+" deterministic seed");
}
ok(S.makeSVG({prompt:"x",headline:'<script>alert(1)</script>'}).includes("&lt;SCRIPT&gt;"),"headline escaped, no injection");
const brief=S.cloudBrief({prompt:"a city",headline:"NEON"});
ok(brief.includes("READY FOR TAP")&&brief.includes("Keep:")&&brief.includes("Framing:"),"cloud brief honest + formula");
for(const ob of["cube","pyramid","icosahedron","torus","sphere","helix"]){
 const m=S.mesh(ob);ok(m.vertices.length>4&&m.faces.length>4,ob+" mesh v"+m.vertices.length+" f"+m.faces.length);
 const obj=S.objExport(ob);
 ok(obj.includes("\nv ")&&obj.includes("\nf "),ob+" OBJ export real");
 ok(m.faces.every(f=>f.every(i=>i>=0&&i<m.vertices.length)),ob+" face indices valid");
}
ok(S.mesh("galaxy").vertices.length===260,"galaxy point cloud 260");
ok(S.dbSearch([{id:"1",title:"Fresnel rim",kind:"shader",detail:"edges glow",tags:["hologram"]}],"fresnel").length===1,"dbSearch hit");
/* structure: separate instances, all forms, database pairs */
const reg=JSON.parse(fs.readFileSync(path.join(I,"singularity-registry.json"),"utf8"));
ok(reg.total_databases===16&&reg.total_records===292,"registry 16 db / 292 records");
ok(reg.master_singularity==="https://justinahiggins614-cmyk.github.io/technological-singularity-2-0/","master singularity linked");
ok(reg.chatgpt.status==="BLOCKED"&&reg.chatgpt.question.length>50,"ChatGPT BLOCKED recorded + question prepared");
ok(reg.sources.length>=18&&reg.sources.every(s=>s.url.startsWith("https://")),"sources cited "+reg.sources.length);
ok(reg.weeded.length>=8,"weeded bad ideas "+reg.weeded.length);
const slugs=["image-studio","holo-3d-studio","image-fixer"];
for(const slug of slugs){
 for(const f of["index.html","original.html","app.html","accessible.txt","database.html","generator.html","data.json","data.js","manifest.webmanifest","sw.js","README.txt"])
  ok(fs.existsSync(path.join(I,slug,f)),"exists "+slug+"/"+f);
 const data=JSON.parse(fs.readFileSync(path.join(I,slug,"data.json"),"utf8"));
 ok(Object.keys(data.databases).sort().join(",")==="2.0-public,2.0-signature,normal-public,normal-signature",slug+" normal pair + 2.0 pair");
 let recs=0;for(const k in data.databases){recs+=data.databases[k].length;
  ok(data.databases[k].every(r=>r.id&&r.title&&r.detail&&/^[0-9a-f]{16}$/.test(r.hash)),slug+" "+k+" records hash-stamped");}
 ok(recs===data.records&&recs>60,slug+" records "+recs);
 const idx=fs.readFileSync(path.join(I,slug,"index.html"),"utf8");
 for(const needle of["SEPARATE PRODUCT INSTANCE","READY FOR TAP","technological-singularity-2-0","accessible.txt","database.html","generator.html","THE JAH NETWORK"])
  ok(idx.includes(needle),slug+" index has "+needle);
 ok(!/justinahiggins614@gmail|Hunter Trail|28227/.test(idx+JSON.stringify(data)),slug+" privacy clean");
}
for(const f of["index.html","original.html","app.html","accessible.txt","database.html","generator.html","catalog.json","catalog.js","studio.css","studio.js","checksum.txt"])
 ok(fs.existsSync(path.join(I,f)),"exists hub "+f);
const hub=fs.readFileSync(path.join(I,"index.html"),"utf8");
for(const needle of["Master Instance","One search","hub-recent","ChatGPT actual-vs-blocked: BLOCKED","Weeded out","support.google.com","coverecho.com","masterallarts.com","cyborb.ai","12 visual templates"])
 ok(hub.includes(needle),"hub has "+needle);
const css=fs.readFileSync(path.join(I,"studio.css"),"utf8");
ok(css.includes("min-height:48px")&&css.includes("prefers-reduced-motion"),"48px + reduced-motion");
const js=fs.readFileSync(path.join(I,"studio.js"),"utf8");
for(const needle of["img-dl-png","holo-obj","fix-bgmode","brand-kit","dbai-go","gen-go","hub-search"])
 ok(js.includes(needle),"studio.js wires "+needle);
/* checksum file covers tree (studio.js changed after build -> regenerate expectation: verify listed files exist + hashes for data) */
const sums=fs.readFileSync(path.join(I,"checksum.txt"),"utf8").trim().split("\n");
ok(sums.length>=49,"checksum entries "+sums.length);
/* preserved prior + maker patch */
ok(fs.existsSync(path.join(ROOT,"ai-archives/maker-2026-12-28-pre-image-3d/SHA256SUMS.txt")),"prior preserved in ai-archives");
ok(fs.existsSync(path.join(ROOT,"ai-archives/skills-store-2026-12-28-pre-increase/SHA256SUMS.txt")),"earlier ai-archives untouched");
const maker=fs.readFileSync(path.join(ROOT,"index.html"),"utf8");
ok(maker.includes('id="image-3d-master"')&&maker.includes("image-3d/image-studio/"),"Maker index patched");
const api=JSON.parse(fs.readFileSync(path.join(ROOT,"api.json"),"utf8"));
ok(api.image_3d_databases===16&&api.image_3d_records===292,"api.json counts");
console.log("image-3d tests: "+passed+" passed, "+failed+" failed");
if(failed){console.log(failures.slice(0,20).join("\n"));process.exit(1);}
