/* Cover-all 2026-12-29 design rollout proof. Run: node tests/test-cover-all-1229.js */
const fs=require("fs"),path=require("path");
const ROOT=path.join(__dirname,"..");let p=0,f=0;
const ok=(c,m)=>{c?p++:(f++,console.log("FAIL",m))};
for(const rel of ["kit/index.html","blueprint-maker/index.html","skills-store/index.html"]){
  const s=fs.readFileSync(path.join(ROOT,rel),"utf8");
  ok(s.includes("../flagship.css"),rel+" flagship.css linked");
  ok(s.includes("Design rollout 2026-12-29"),rel+" strip present");
  ok(s.includes("studio-visual")&&s.includes("<svg"),rel+" original SVG visual");
  ok(s.includes("technological-singularity-2-0"),rel+" master Singularity linked");
  ok(!/free forever/i.test(s),rel+" no free-forever");
}
const flag=fs.readFileSync(path.join(ROOT,"flagship.css"),"utf8");
ok(flag.includes("prefers-reduced-motion"),"flagship reduced-motion");
ok(fs.readFileSync(path.join(ROOT,"skills-store/index.html"),"utf8").includes("3,782"),"skills real count");
const sw=fs.readFileSync(path.join(ROOT,"sw.js"),"utf8");
ok(sw.includes("maker-v2-wave10manifests1229")&&sw.includes("design-system/manifest.webmanifest")&&sw.includes("website-types/manifest.webmanifest")&&sw.includes("kit/manifest.webmanifest")&&sw.includes("blueprint-maker/manifest.webmanifest")&&sw.includes("flagship.css"),"sw cache bumped + flagship precached");
for(const d of ["website-types","kit","blueprint-maker","skills-store","design-system"]){const m=JSON.parse(fs.readFileSync(path.join(ROOT,d,"manifest.webmanifest"),"utf8"));ok(m.display==="standalone"&&m.start_url==="."&&fs.readFileSync(path.join(ROOT,d,"index.html"),"utf8").includes('rel="manifest"'),d+" manifest file+link");}
const patch=JSON.parse(fs.readFileSync(path.join(ROOT,"SINGULARITY-PATCH.json"),"utf8"));
ok(patch.entries.some(e=>e.id==="design-rollout-coverall-1229"),"singularity patch entry");
ok(fs.existsSync(path.join(ROOT,"ai-archives/cover-all-2026-12-29-pre-design/SHA256SUMS.txt")),"prior preserved");
console.log(`cover-all-1229 tests: ${p} passed, ${f} failed`);
process.exit(f?1:0);
