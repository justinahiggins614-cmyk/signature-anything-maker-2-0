/* Cover-all daily 2026-12-28: +60 website types / 5 categories (513/40).
   Accessibility-first, language/region, emerging formats, nothing/void depth,
   repair/resilience. Honest: generator starters, example gap, backend spec. */
"use strict";
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
let pass = 0, fail = 0;
function ok(cond, name){ if(cond){pass++;} else {fail++; console.log("FAIL:", name);} }
const read = f => fs.readFileSync(path.join(root, f), "utf8");
const {TYPES, CATEGORIES} = require(path.join(root, "website-types/types-data.js"));
const engine = require(path.join(root, "website-types/types-engine.js"));

ok(TYPES.length === 513, "513 types: " + TYPES.length);
ok(CATEGORIES.length === 40, "40 categories: " + CATEGORIES.length);
const NEW = ["Accessibility-First Websites","Language and Region Websites","Emerging Formats",
  "Nothing and Void Depth","Repair and Resilience Websites"];
for (const c of NEW) {
  const rows = TYPES.filter(t => t.category === c);
  ok(CATEGORIES.includes(c) && rows.length === 12, "12 types in " + c + ": " + rows.length);
}
const fresh = TYPES.filter(t => NEW.includes(t.category));
ok(fresh.length === 60, "60 new types");
ok(new Set(TYPES.map(t => t.id)).size === 513, "unique ids");
ok(fresh.every(t => t.definition && t.service && t.sections.length >= 3 && t.aiRoute.includes("technological-singularity-2-0")), "new types complete + AI route");
ok(fresh.every(t => t.example === null && /gap|queue/i.test(t.gap)), "example gap honestly labeled");
ok(fresh.every(t => /needs backend deploy/.test(t.dynamic)), "backend spec-only labeled");
/* every new type builds all 4 combos with code + database + app */
let built = 0;
for (const t of fresh) {
  const combos = [["static","2.0"],["dynamic","2.0"],["static","original"],["dynamic","original"]];
  if (combos.every(([v,ver]) => { const f = engine.buildFiles(t, {variant:v, version:ver});
    return f["index.html"].length > 400 && f["accessible.txt"] && f["database.json"]
      && f["manifest.webmanifest"] && f["code/program.js"] && f["code/program.py"]
      && f["code/api-spec.json"] && f["code/schema.sql"] && engine.zipFiles(f).length > 500; })) built++;
}
ok(built === 60, "all 60 build original/2.0 static/non-static: " + built);
const r = engine.bareMinimum(TYPES);
ok(r.allDone && r.passed === 513 && r.coveragePct === 100, "checksum ALL DONE 513/513 " + r.checksum);
const cs = JSON.parse(read("website-types/checksum.json"));
ok(cs.total === 513 && cs.checksum === r.checksum, "checksum.json matches");
const reg = JSON.parse(read("website-types/singularity-registry.json"));
ok(reg.entries.length === 513, "registry 513 entries");
ok(fresh.every(t => reg.entries.some(e => e.id === "website-type:" + t.id)), "every new type in Singularity registry");
for (const [f, s] of [["index.html","513"],["website-types/index.html","513 website types across 40"],
  ["llms.txt","513 types, 40 categories"],["accessible.txt","513 types in 40 categories"],
  ["website-types/accessible.txt","513/513"],["sw.js","maker-v2-coverall1229"]]) /* cache name advances each cover-all wave; 1228 asserted future1228, superseded 2026-12-29 */
  ok(read(f).includes(s), f + " updated: " + s);
const api = JSON.parse(read("api.json"));
ok(api.website_types_count === 513 && api.website_type_categories === 40, "api.json counts");
const blob = JSON.stringify(fresh).toLowerCase();
ok(!["shopify","wordpress","wix","squarespace","amazon","netflix","spotify"].some(b => blob.includes(b)), "no brands in new types");
console.log("CoverAll1228: " + pass + " passed, " + fail + " failed · types 513 · categories 40 · checksum " + r.checksum);
process.exit(fail ? 1 : 0);
