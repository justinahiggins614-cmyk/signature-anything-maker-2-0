/* Wave 1 2026-12-27: design system, website-types static+non-static, story, theme. */
"use strict";
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
let pass = 0, fail = 0;
function ok(cond, name){ if(cond){pass++;} else {fail++; console.log("FAIL:", name);} }

const {TYPES, CATEGORIES} = require(path.join(root,"website-types/types-data.js"));
const engine = require(path.join(root,"website-types/types-engine.js"));
const story = require(path.join(root,"story-writer/story.js"));
const theme = require(path.join(root,"theme-maker/theme-maker.js"));

ok(TYPES.length >= 200, "200+ types: " + TYPES.length);
ok(CATEGORIES.length >= 20, "20+ categories");
ok(new Set(TYPES.map(t=>t.id)).size === TYPES.length, "unique type ids");
ok(TYPES.some(t=>t.category==="Data Websites"), "data websites category");
ok(TYPES.some(t=>t.category==="Nothing & Void"), "nothing category");
ok(TYPES.some(t=>t.id==="nothing-website"), "nothing website type");
ok(TYPES.every(t=>t.definition && t.service && t.sections.length && t.static && t.dynamic && t.aiRoute), "every type complete fields");
ok(TYPES.every(t=>t.example || t.gap), "example or gap labeled");

let staticOk=0, dynamicOk=0;
for(const t of TYPES){
  const sf = engine.buildFiles(t,{variant:"static"});
  if(sf["index.html"].length>400 && sf["accessible.txt"] && sf["site-config.json"] && !sf["backend-spec.json"]) staticOk++;
  const df = engine.buildFiles(t,{variant:"dynamic"});
  if(df["index.html"].includes("Non-static") && df["backend-spec.json"].includes("not deployed") && df["app-state.js"]) dynamicOk++;
}
ok(staticOk===TYPES.length, "static generates for all: "+staticOk);
ok(dynamicOk===TYPES.length, "non-static generates for all: "+dynamicOk);

const zip = engine.zipFiles(engine.buildFiles(TYPES[0],{variant:"dynamic"}));
ok(zip[0]===0x50 && zip[1]===0x4b, "zip magic PK");
ok(zip.length > 500, "zip non-trivial");

const nt = engine.makeType("Moon Garden Planner","New Types","plan gardens by moon phase");
ok(nt.id==="moon-garden-planner" && engine.buildFiles(nt,{variant:"static"})["index.html"].length>200, "universal type maker");

const s1 = story.writeStory({seed:"boundless",genre:"adventure"});
const s2 = story.writeStory({seed:"boundless",genre:"adventure"});
ok(s1.text===s2.text && s1.chapters.length===5 && s1.files["story.txt"].length>500, "story deterministic 5 chapters");
ok(story.writeStory({seed:"x",genre:"mystery"}).text !== s1.text, "story varies");

const th = theme.makeTheme({name:"Test",accent:"#ff0000",radius:99});
ok(th.css.includes("--accent:#ff0000") && th.theme.radius===36 && th.files["theme.json"], "theme maker clamps + tokens");
ok(theme.makeTheme({accent:"bad"}).theme.accent==="#2b8cff", "theme invalid color fallback");

const tokens = JSON.parse(fs.readFileSync(path.join(root,"design-system/tokens.json"),"utf8"));
ok(tokens.color.accent==="#2b8cff" && tokens.mobile.tapTargetMin==="44px", "design tokens json");
for(const f of ["design-system/index.html","design-system/tokens.css","design-system/icons.svg","design-system/accessible.txt",
  "website-types/index.html","website-types/accessible.txt","story-writer/index.html","story-writer/accessible.txt",
  "theme-maker/index.html","theme-maker/accessible.txt","flagship.css"]){
  ok(fs.existsSync(path.join(root,f)) && fs.statSync(path.join(root,f)).size>100, "exists "+f);
}
const home = fs.readFileSync(path.join(root,"index.html"),"utf8");
ok(home.includes("flagship.css") && home.includes("website-types/") && home.includes("story-writer/") && home.includes("theme-maker/") && home.includes("design-system/"), "homepage flagship links");
ok(home.includes('id="builder"') && home.includes('id="btn-zip"'), "builder preserved");
const brands = ["shopify","wordpress","wix","squarespace","amazon","netflix","spotify"];
const allNew = ["website-types/index.html","design-system/index.html","story-writer/index.html","theme-maker/index.html"]
  .map(f=>fs.readFileSync(path.join(root,f),"utf8").toLowerCase()).join(" ");
ok(!brands.some(b=>allNew.includes(b)), "no brand assets/names in new pages");


const bm = engine.bareMinimum(TYPES);
ok(bm.total===TYPES.length && bm.coveragePct===100 && bm.allDone===true && bm.remaining===0, "bare-minimum 100% all done");
ok(/^[0-9a-f]{16}$/.test(bm.checksum), "checksum format "+bm.checksum);
const broken = TYPES.map((t,i)=> i===0 ? Object.assign({},t,{definition:"",aiRoute:""}) : t);
const bm2 = engine.bareMinimum(broken);
ok(bm2.allDone===false && bm2.remaining===1 && bm2.missingList[0].missing.includes("definition"), "all-done gate blocks on missing");
ok(bm2.checksum !== bm.checksum, "checksum changes when state changes");
const added = engine.bareMinimum(TYPES.concat([engine.makeType("Test Type","New","do a thing")]));
ok(added.total===TYPES.length+1 && added.checksum!==bm.checksum, "checksum changes when type added");
const cj = JSON.parse(fs.readFileSync(path.join(root,"website-types/checksum.json"),"utf8"));
ok(cj.checksum===bm.checksum && cj.allDone===true, "checksum.json matches computed");

for(const ver of ["original","2.0"]) for(const va of ["static","dynamic"]){
  const f=engine.buildFiles(TYPES[0],{variant:va,version:ver});
  ok(f["index.html"].includes(ver==="original"?"Original version":"2.0 version"), ver+" "+va+" version");
}
const reg=JSON.parse(fs.readFileSync(path.join(root,"website-types/singularity-registry.json"),"utf8"));
ok(reg.entries.length===TYPES.length && reg.entries.every(e=>e.id&&e.invocation.aiRoute&&e.versions.length===4), "singularity registry entries");
ok(bm.criteria.includes("originalVersion")&&bm.criteria.includes("singularityNetworked"), "checksum criteria include original+networked");

const pf=engine.buildFiles(TYPES[0],{variant:"static",version:"original"});
ok(pf["manifest.webmanifest"]&&pf["sw.js"]&&pf["icon.svg"]&&pf["index.html"].includes("manifest.webmanifest"),"phone app in generated package");
const pm=JSON.parse(pf["manifest.webmanifest"]);
ok(pm.id===TYPES[0].id+"-original-static"&&pm.display==="standalone","separate app identity per type/version");
const pf2=engine.buildFiles(TYPES[1],{variant:"static",version:"original"});
ok(JSON.parse(pf2["manifest.webmanifest"]).id!==pm.id&&pf2["icon.svg"]!==pf["icon.svg"],"separate icon/identity across types");
ok(fs.existsSync(path.join(root,"manifest.webmanifest"))&&fs.existsSync(path.join(root,"sw.js")),"maker own phone app separate");
ok(bm.criteria.includes("phoneApp"),"checksum criteria phoneApp");

ok(pf["database.json"]&&pf["database.html"].includes("Database AI")&&pf["database.html"].includes("Database 2.0"),"own database + db AI + db 2.0 in package");
ok(JSON.parse(pf["database.json"]).records.length>0,"database records present");
ok(bm.criteria.includes("ownDatabase")&&bm.criteria.includes("databaseAI")&&bm.criteria.includes("database2"),"checksum criteria db");
ok(fs.existsSync(path.join(root,"database/index.html")),"maker own database page");
console.log(`Wave1: ${pass} passed, ${fail} failed · types ${TYPES.length} · categories ${CATEGORIES.length}`);
process.exit(fail?1:0);
