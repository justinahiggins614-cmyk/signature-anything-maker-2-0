/* Wave3 2026-12-28: Future Design System 48 templates live in Maker,
   utilized on create; skills delta 0 (3782), types 513. */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
let pass = 0, fail = 0;
function ok(c, m) { if (c) { pass++; } else { fail++; console.log("FAIL " + m); } }
const T = require(path.join(ROOT, "templates.js"));
const M = require(path.join(ROOT, "maker.js"));
ok(T.VISUAL_TEMPLATES.length === 12, "12 classic visual templates");
ok(T.FUTURE_TEMPLATES.length === 48, "48 future templates recount");
ok(new Set(T.FUTURE_TEMPLATES.map(t => t.id)).size === 48, "48 unique future ids");
ok(new Set(T.FUTURE_TEMPLATES.map(t => t.archetype)).size === 12, "12 archetypes");
ok(new Set(T.FUTURE_TEMPLATES.map(t => t.mode)).size === 4, "4 modes");
const math = T.pickFutureTemplate("signature math calculator", "2.0");
ok(math.template.archetype === "calculator" && math.palette === "math", "router math -> calculator/math " + math.template.id);
const legal = T.pickFutureTemplate("legal case help", "2.0");
ok(legal.template.archetype === "ai-chat" && legal.palette === "legal", "router legal -> ai-chat/legal " + legal.template.id);
const phone = T.pickFutureTemplate("phone app", "phone");
ok(phone.template.archetype === "phone-app", "router phone -> phone-app " + phone.template.id);
const auto = M.generateSite({ name: "Bakery Shop", type: "database", description: "bakery shop product" });
ok(/^T\d\d-/.test(auto.config.futureTemplate), "create auto future template " + auto.config.futureTemplate);
ok(auto.files["README.txt"].includes("Future Design template:"), "generated README records future template");
ok(JSON.parse(auto.files["site-config.json"]).futureTemplate === auto.config.futureTemplate, "generated config records future template");
const over = M.generateSite({ name: "X", type: "tool", description: "general", visualTemplate: "T35-calculator-starfield-orbit" });
ok(over.config.visualTemplate === "T35-calculator-starfield-orbit", "picker override future template applied");
const classic = M.generateSite({ name: "Anything", type: "tool", description: "general", visualTemplate: "studio-canvas" });
ok(classic.config.visualTemplate === "studio-canvas", "classic override still works");
const F = path.join(ROOT, "design-system/future");
for (const rel of ["index.html","original.html","app.html","accessible.txt","template.html","database.html",
  "generator.html","generator-original.html","generator-app.html","data.js","future.js","future.css",
  "css/signature-future.css","js/signature-future.js","router/template-router.js",
  "router/template-router-manifest.json","database/normal-public.json","database/normal-signature.json",
  "database/database-2-0-public.json","database/database-2-0-signature.json","database/database-ai.json",
  "templates/normal/index.html","templates/v2/index.html","templates/phone/index.html",
  "templates/maker-2-0/index.html","templates/singularity-2-0/index.html","manifest.webmanifest","sw.js","checksum.txt"])
  ok(fs.existsSync(path.join(F, rel)), "exists future/" + rel);
ok(fs.readdirSync(path.join(F, "templates/all")).filter(f => f.endsWith(".html")).length === 48, "48 preview demo pages");
let instances = 0, records = 0;
for (const f of ["normal-public","normal-signature","database-2-0-public","database-2-0-signature"]) {
  const d = JSON.parse(fs.readFileSync(path.join(F, "database/" + f + ".json"), "utf8"));
  instances += d.databases.length;
  records += d.databases.reduce((a, x) => a + x.records.length, 0);
  ok(d.databases.every(x => x.records.length === 6), f + " 6 records per database");
}
ok(instances === 192, "192 database instances " + instances);
ok(records === 1152, "1152 records " + records);
const hub = fs.readFileSync(path.join(F, "index.html"), "utf8");
for (const n of ["48", "utilized on create", "Database AI", "accessible.txt", "technological-singularity-2-0"])
  ok(hub.includes(n), "hub contains " + n);
const ui = fs.readFileSync(path.join(ROOT, "maker-ui.js"), "utf8");
ok(ui.includes("Future Design System (48)") && ui.includes("URLSearchParams"), "picker optgroup + deep link wired");
const idx = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
ok(idx.includes("design-system/future/"), "Maker index links future hub");
const patch = JSON.parse(fs.readFileSync(path.join(ROOT, "SINGULARITY-PATCH.json"), "utf8"));
ok(patch.entries[0].templates === 48 && patch.entries[1].sets === 3782, "SINGULARITY-PATCH entries");
const skills = JSON.parse(fs.readFileSync(path.join(ROOT, "skills-store/data/manifest.json"), "utf8"));
ok(skills.sets === 3782 && skills.databases === 15128, "skills unchanged 3782/15128");
const types = JSON.parse(fs.readFileSync(path.join(ROOT, "website-types/checksum.json"), "utf8"));
ok(types.total === 513, "website types 513");
ok(fs.existsSync(path.join(ROOT, "ai-archives/maker-2026-12-28-pre-future-design/SHA256SUMS.txt")), "prior preserved");
console.log("FutureDesign: " + pass + " passed, " + fail + " failed · templates 12+48=60 · databases 192 · records 1152");
process.exit(fail ? 1 : 0);
