/* Visual wave 2026-12-27: canvas builder, gallery previews, explorer charts,
   token playground, chapter map, theme phone preview, sectors/markets/economies,
   technologies/AI-use/website-use, software/programs/code types + code emission. */
"use strict";
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
let pass = 0, fail = 0;
function ok(cond, name){ if(cond){pass++;} else {fail++; console.log("FAIL:", name);} }
const read = f => fs.readFileSync(path.join(root, f), "utf8");

const {TYPES, CATEGORIES} = require(path.join(root, "website-types/types-data.js"));
const engine = require(path.join(root, "website-types/types-engine.js"));
const canvas = require(path.join(root, "studio-canvas.js"));

ok(TYPES.length === 513, "513 types: " + TYPES.length);
ok(CATEGORIES.length === 40, "40 categories: " + CATEGORIES.length);
for (const c of ["Sectors & Industries","Markets & Economies","Past Economies & Industries",
  "Future Economies & Industries","Technologies","Ways To Use AI","Ways To Use Websites",
  "Software & Programs","Code Types & Languages"])
  ok(CATEGORIES.includes(c) && TYPES.some(t => t.category === c), "category covered: " + c);
ok(new Set(TYPES.map(t => t.id)).size === TYPES.length, "unique ids after expansion");
ok(TYPES.every(t => t.definition && t.service && t.sections.length && t.aiRoute), "every type complete");

/* generators emit code types, all 4 version/variant combos */
let codeOk = 0;
for (const t of TYPES) {
  const combos = [["static","2.0"],["dynamic","2.0"],["static","original"],["dynamic","original"]];
  if (combos.every(([v,ver]) => { const f = engine.buildFiles(t, {variant:v, version:ver});
    return f["code/program.js"].includes("serve") && f["code/program.py"].includes("def serve")
      && f["code/api-spec.json"].includes("codeTypes") && f["code/schema.sql"].includes("CREATE TABLE")
      && f["index.html"].length > 400 && f["database.json"] && f["manifest.webmanifest"]; })) codeOk++;
}
ok(codeOk === TYPES.length, "code emitted original/2.0 static/non-static all types: " + codeOk);
const sample = engine.buildFiles(TYPES[0], {});
ok(sample["code/program.py"].includes("SECTIONS="), "python program has sections");
ok(engine.zipFiles(sample).length > 500, "zip with code non-trivial");

/* checksum recount, 16 criteria incl codeTypes */
const r = engine.bareMinimum(TYPES);
ok(r.allDone && r.passed === 513 && r.coveragePct === 100, "checksum ALL DONE 513/513");
ok(r.criteria.length === 16 && r.criteria.includes("codeTypes"), "16 criteria incl codeTypes");
const cs = JSON.parse(read("website-types/checksum.json"));
ok(cs.total === 513 && cs.passed === 513 && cs.checksum === r.checksum, "checksum.json matches recomputed: " + cs.checksum);
const reg = JSON.parse(read("website-types/singularity-registry.json"));
ok(reg.entries.length === 513, "singularity registry 513 entries");

/* canvas logic */
let layout = canvas.createLayout();
ok(layout.length === 4 && canvas.BLOCKS.length >= 12, "canvas default layout + blocks");
layout = canvas.addBlock(layout, "market");
ok(layout.length === 5 && layout[4].block === "market", "canvas add block");
const uid = layout[4].uid;
layout = canvas.moveBlock(layout, uid, -1);
ok(layout[3].uid === uid, "canvas move up");
layout = canvas.moveTo(layout, uid, layout[0].uid);
ok(layout[0].uid === uid, "canvas drag moveTo");
layout = canvas.removeBlock(layout, uid);
ok(layout.length === 4, "canvas remove");
ok(canvas.addBlock(layout, "bogus").length === 4, "canvas rejects unknown block");
const exp = JSON.parse(canvas.exportLayout(layout, "Test"));
ok(exp.sections.length === 4 && exp.sections[0].order === 1, "canvas export layout JSON");
ok(canvas.miniSvg("hero", 212).includes("<svg") && canvas.miniSvg("x", 1) !== canvas.miniSvg("y", 2), "mini svg varies");

/* pages: visuals first-class, no text-only sections */
const home = read("index.html");
for (const s of ["visual.css","studio-canvas.js","block-palette","canvas-stage","dogfood","dog-db-out","dog-gen","dog-ai-go","513","40"])
  ok(home.includes(s), "home has " + s);
ok(home.includes('id="builder"') && home.includes('id="btn-zip"') && home.includes('id="gallery"'), "builder/gallery preserved");
const wt = read("website-types/index.html");
for (const s of ["visual.css","cat-bars","cat-chips","typeVisual","sort","513","checksum"])
  ok(wt.includes(s), "website-types has " + s);
const ds = read("design-system/index.html");
for (const s of ["visual.css","p-accent","p-preview","p-dl-css","p-dl-json","Token playground"])
  ok(ds.includes(s), "design-system has " + s);
const sw = read("story-writer/index.html");
for (const s of ["visual.css","chapter-map","story-progress","ch-node"])
  ok(sw.includes(s), "story-writer has " + s);
const tm = read("theme-maker/index.html");
for (const s of ["visual.css","presets","phone-preview","contrast","PRESETS"])
  ok(tm.includes(s), "theme-maker has " + s);
const viz = read("visual.css");
ok(viz.includes("prefers-reduced-motion") && viz.includes("canvas-block") && viz.includes("mini-preview"), "visual.css reduced-motion + components");
for (const f of ["accessible.txt","website-types/accessible.txt","design-system/accessible.txt","story-writer/accessible.txt","theme-maker/accessible.txt"])
  ok(read(f).length > 100, "accessible updated " + f);
const brands = ["shopify","wordpress","wix","squarespace","amazon","netflix","spotify"];
const allNew = [home, wt, ds, sw, tm].join(" ").toLowerCase();
ok(!brands.some(b => allNew.includes(b)), "no brand names in visual wave pages");

console.log("VisualWave: " + pass + " passed, " + fail + " failed · types " + TYPES.length + " · categories " + CATEGORIES.length + " · checksum " + r.checksum);
process.exit(fail ? 1 : 0);
