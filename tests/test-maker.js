#!/usr/bin/env node
/* Website Maker 2.0 — proof tests. Run: node tests/test-maker.js
   Generates a real sample site into sample-generated/, checks every type,
   every link, every button, ZIP structure, escaping, config roundtrip,
   and the maker pages themselves. Exits non-zero on any failure. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const { execFileSync } = require("child_process");
const ROOT = path.join(__dirname, "..");
const M = require(path.join(ROOT, "maker.js"));
const T = require(path.join(ROOT, "templates.js"));

let passed = 0, failed = 0; const failures = [];
function ok(cond, label) {
  if (cond) passed++;
  else { failed++; failures.push(label); console.log("FAIL: " + label); }
}
function ids(html) {
  const set = new Set(); let m;
  const re = / id="([^"]+)"/g;
  while ((m = re.exec(html))) set.add(m[1]);
  return set;
}
function checkLinks(html, fileSet, where) {
  const idSet = ids(html); let m, n = 0;
  const re = / href="([^"]+)"/g;
  while ((m = re.exec(html))) {
    const href = m[1]; n++;
    if (href.startsWith("#")) ok(idSet.has(href.slice(1)), where + " anchor " + href + " has target");
    else if (/^https:\/\/justinahiggins614-cmyk\.github\.io\//.test(href)) ok(true, where + " own-network href " + href);
    else if (/^https?:\/\//.test(href)) ok(false, where + " external href " + href);
    else ok(fileSet.has(href.split("#")[0]), where + " link " + href + " resolves to a file");
  }
  return n;
}
function checkButtons(html, js, where) {
  let m, n = 0;
  const re = /<button([^>]*)>/g;
  while ((m = re.exec(html))) {
    const attrs = m[1]; n++;
    const id = (attrs.match(/ id="([^"]+)"/) || [])[1];
    const wired = /data-open-dialog|data-close-dialog|data-theme-toggle|data-menu-btn|data-m-chip|data-m-tool|data-personality-btn|data-copy|data-orbit-type|class="tab"/.test(attrs)
      || /type="submit"/.test(attrs)
      || (id && js.includes('"' + id + '"'));
    ok(wired, where + " button wired: <button" + attrs.slice(0, 70) + ">");
  }
  return n;
}
function checkJsIds(html, js, where) {
  const idSet = ids(html); let m;
  const re = /getElementById\("([^"]+)"\)/g;
  while ((m = re.exec(js))) ok(idSet.has(m[1]), where + " getElementById " + m[1] + " exists");
  const re2 = /\$\("([a-z0-9-]+)"\)/g;
  while ((m = re2.exec(js))) ok(idSet.has(m[1]), where + " $() id " + m[1] + " exists");
}

/* 1. Syntax: every JS file in the package */
["theme.js", "navigation.js", "templates.js", "maker.js", "maker-ui.js"].forEach((f) => {
  try { new vm.Script(fs.readFileSync(path.join(ROOT, f), "utf8")); ok(true, "syntax " + f); }
  catch (e) { ok(false, "syntax " + f + ": " + e.message); }
});
ok(Object.keys(T.TYPES).length === 9, "9 site types");
ok(T.TEMPLATES.length === 18, "18 templates");
Object.keys(T.TYPES).forEach((t) =>
  ok(T.TEMPLATES.filter((x) => x.type === t).length === 2, "2 templates for " + t));

/* 2. Every type generates a complete, accepted, wired site */
let totalLinks = 0, totalButtons = 0;
Object.keys(T.TYPES).forEach((type) => {
  const s = M.generateSite({ name: "Test " + type, type });
  ok(s.totals.files === 14, type + " 14 files");
  ok(s.totals.acceptancePassed === 13, type + " acceptance 13/13 (" +
    s.acceptance.filter((a) => !a.pass).map((a) => a.id).join(",") + ")");
  const html = s.files["index.html"];
  const js = s.files["theme.js"] + s.files["navigation.js"] + s.files["app.js"];
  totalLinks += checkLinks(html, new Set(s.fileOrder), type);
  totalButtons += checkButtons(html, js, type);
  checkJsIds(html, s.files["app.js"], type);
  ["theme.js", "navigation.js", "app.js"].forEach((f) => {
    try { new vm.Script(s.files[f]); ok(true, type + " generated " + f + " syntax"); }
    catch (e) { ok(false, type + " generated " + f + " syntax: " + e.message); }
  });
  ok(!/https?:\/\//.test(html.replace(/http:\/\/www\.w3\.org\/2000\/svg/g, "")),
    type + " no external URLs in index.html");
  ok(s.previewHtml.includes("<style>") && !s.previewHtml.includes('rel="stylesheet"')
    && !/<script src=/.test(s.previewHtml), type + " preview fully inlined for srcdoc");
});

/* 3. Features off: checked as off, not silently present */
const off = M.generateSite({ name: "Bare Site", type: "tool",
  features: ["stats", "cards"] });
ok(off.totals.acceptancePassed === 13, "features-off acceptance 13/13 (" +
  off.acceptance.filter((a) => !a.pass).map((a) => a.id + " " + a.evidence).join("; ") + ")");
ok(!off.files["index.html"].includes("data-search="), "search absent when off");
ok(!off.files["index.html"].includes('id="help-dialog"'), "help absent when off");

/* 4. Escaping: hostile name/description cannot inject markup */
const evil = M.generateSite({ name: '<script>alert(1)</script>"x', type: "docs",
  description: '"><img src=x onerror=alert(2)>' });
ok(!evil.files["index.html"].includes("<script>alert(1)"), "name escaped, no script injection");
ok(!evil.files["index.html"].includes("<img src=x"), "description escaped, no raw img tag injected");
ok(evil.files["index.html"].includes("&lt;img"), "description present as inert escaped text");
ok(/^[a-z0-9-]+$/.test(evil.config.slug), "slug safe: " + evil.config.slug);

/* 5. Config export/import roundtrip = identical site */
const a = M.generateSite({ name: "Round Trip", type: "lab", personality: "forest",
  features: ["search", "help", "settings", "keyboard", "print"] });
const b = M.generateSite(M.parseConfig(a.files["site-config.json"]));
ok(JSON.stringify(a.files) === JSON.stringify(b.files), "config roundtrip identical files");

/* 6. ZIP: structure, CRCs, and system unzip agrees */
const sample = M.generateSite({ name: "Singularity 2.0", type: "ai",
  description: "A conversational AI front door that answers first, then builds on yes. Free to use." });
const zip = M.makeZip(sample.files, sample.fileOrder);
ok(zip[0] === 0x50 && zip[1] === 0x4b, "zip PK signature");
const eocd = new DataView(zip.buffer, zip.byteOffset + zip.length - 22);
ok(eocd.getUint32(0, true) === 0x06054b50, "zip end-of-central-directory signature");
ok(eocd.getUint16(10, true) === 14, "zip declares 14 entries");
let pos = 0, entries = 0;
while (pos + 30 <= zip.length && new DataView(zip.buffer, zip.byteOffset + pos).getUint32(0, true) === 0x04034b50) {
  const dv = new DataView(zip.buffer, zip.byteOffset + pos);
  const crc = dv.getUint32(14, true), size = dv.getUint32(18, true);
  const nameLen = dv.getUint16(26, true), extraLen = dv.getUint16(28, true);
  const name = new TextDecoder().decode(zip.slice(pos + 30, pos + 30 + nameLen));
  const data = zip.slice(pos + 30 + nameLen + extraLen, pos + 30 + nameLen + extraLen + size);
  ok(M.crc32(data) === crc, "zip CRC ok: " + name);
  ok(new TextDecoder().decode(data) === sample.files[name], "zip content matches: " + name);
  entries++; pos += 30 + nameLen + extraLen + size;
}
ok(entries === 14, "zip local entries = 14");
const sampleDir = path.join(ROOT, "sample-generated");
fs.mkdirSync(sampleDir, { recursive: true });
sample.fileOrder.forEach((f) => fs.writeFileSync(path.join(sampleDir, f), sample.files[f]));
fs.writeFileSync(path.join(sampleDir, "singularity-2-0-website.zip"), zip);
try {
  const out = execFileSync("unzip", ["-t", path.join(sampleDir, "singularity-2-0-website.zip")],
    { encoding: "utf8" });
  ok(/No errors detected/.test(out), "system unzip -t: no errors");
} catch (e) { ok(false, "system unzip -t failed: " + e.message); }

/* 7. Maker pages themselves: links, buttons, ids */
const pkgFiles = new Set();
(function walk(dir, rel) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
    if (e.name === ".git" || e.name === "sample-generated") return;
    const r = rel ? rel + "/" + e.name : e.name;
    if (e.isDirectory()) { pkgFiles.add(r + "/"); walk(path.join(dir, e.name), r); }
    else pkgFiles.add(r);
  });
})(ROOT, "");
["index.html", "design-preview.html"].forEach((page) => {
  const html = fs.readFileSync(path.join(ROOT, page), "utf8");
  totalLinks += checkLinks(html, pkgFiles, page);
  const js = ["theme.js", "navigation.js", "maker-ui.js"]
    .map((f) => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n") + html;
  totalButtons += checkButtons(html, js, page);
  ok(html.includes("Anonymous of Peace"), page + " authorship");
  ok(!/https?:\/\//.test(html.replace(/http:\/\/www\.w3\.org\/2000\/svg/g, "")
      .replace(/https:\/\/justinahiggins614-cmyk\.github\.io\/[^"\s]*/g, "")),
    page + " no third-party external URLs (own network allowed)");
});
checkJsIds(fs.readFileSync(path.join(ROOT, "index.html"), "utf8"),
  fs.readFileSync(path.join(ROOT, "maker-ui.js"), "utf8"), "maker-ui");

/* 8. Privacy / honesty grep over the package */
const textFiles = fs.readdirSync(ROOT).filter((f) => /\.(html|js|css|json|txt|py|svg)$/.test(f));
let privacyHits = 0;
textFiles.forEach((f) => {
  const body = fs.readFileSync(path.join(ROOT, f), "utf8");
  if (/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(body)) { privacyHits++; console.log("email in " + f); }
  if (/(api[_-]?key|secret|password)\s*[:=]\s*["'][^"']{8,}/i.test(body)) { privacyHits++; console.log("secret-shaped in " + f); }
});
ok(privacyHits === 0, "privacy grep: 0 emails / secret-shaped strings in " + textFiles.length + " files");
const records = JSON.parse(fs.readFileSync(path.join(ROOT, "records.json"), "utf8"));
ok(records.counts.total === records.public.length + records.signature.length,
  "records.json counts honest: " + records.counts.total);

/* 9. Python complete-set pieces execute */
try {
  const plan = JSON.parse(execFileSync("python3",
    [path.join(ROOT, "generator.py"), "--name", "Singularity 2.0", "--type", "ai"], { encoding: "utf8" }));
  ok(plan.fileCount === 14 && plan.seed === 1100918676, "generator.py executed, deterministic seed");
  const est = JSON.parse(execFileSync("python3",
    [path.join(ROOT, "calculator.py"), "--bytes", String(sample.totals.bytes)], { encoding: "utf8" }));
  ok(/ESTIMATE/.test(est.label) && est.requests === 14, "calculator.py executed, labelled estimate");
} catch (e) { ok(false, "python pieces failed: " + e.message); }

/* 10. Runtime simulation: execute each generated app.js against a DOM stub
   and drive its real handlers (no headless browser in this VM). */
function fakeDom() {
  const els = {};
  const ctxStub = { clearRect() {}, beginPath() {}, moveTo() {}, lineTo() {},
    stroke() {}, fillRect() {} };
  function el() {
    return { value: "", textContent: "", innerHTML: "", style: {}, children: [],
      firstChild: null, scrollTop: 0, scrollHeight: 0, width: 880, height: 380,
      classList: { add() {}, remove() {}, toggle() { return false; } },
      setAttribute() {}, getAttribute() { return ""; },
      addEventListener(ev, fn) { (this._h = this._h || {})[ev] = fn; },
      appendChild(c) { this.children.push(c); return c; },
      insertBefore(c) { this.children.unshift(c); return c; },
      focus() {}, select() {}, remove() {}, closest() { return null; },
      querySelector() { return null; }, querySelectorAll() { return []; },
      getContext() { return ctxStub; } };
  }
  const document = {
    getElementById(id) { return els[id] || (els[id] = el()); },
    createElement() { return el(); },
    querySelector() { return null; }, querySelectorAll() { return []; },
    documentElement: el(), title: "Test", body: el()
  };
  document.documentElement.style = { setProperty() {} };
  return { els, document };
}
function runModule(type, drive) {
  const s = M.generateSite({ name: "Runtime " + type, type });
  const { els, document } = fakeDom();
  const sandbox = { document, window: {}, console, setTimeout,
    getComputedStyle: () => ({ getPropertyValue: () => "#7c6cff" }) };
  vm.createContext(sandbox);
  vm.runInContext(s.files["app.js"], sandbox);
  drive(els, document);
}
runModule("calculator", (els, doc) => {
  doc.getElementById("m-calc-a").value = "12";
  doc.getElementById("m-calc-b").value = "4";
  doc.getElementById("m-calc-op").value = "*";
  els["m-calc-go"]._h.click();
  ok(els["m-calc-out"].textContent === "12 * 4 = 48",
    "runtime calculator: 12*4=48 (" + els["m-calc-out"].textContent + ")");
  doc.getElementById("m-calc-op").value = "/";
  doc.getElementById("m-calc-b").value = "0";
  els["m-calc-go"]._h.click();
  ok(/undefined/.test(els["m-calc-out"].textContent), "runtime calculator: divide-by-zero handled");
});
runModule("database", (els, doc) => {
  ok(els["m-db-body"].innerHTML.includes("REC-001"), "runtime database: rows rendered");
  doc.getElementById("m-db-q").value = "gamma";
  els["m-db-q"]._h.input();
  ok(els["m-db-body"].innerHTML.includes("REC-005") &&
     !els["m-db-body"].innerHTML.includes("REC-001"), "runtime database: search filters");
  ok(/2 of 8/.test(els["m-db-count"].textContent), "runtime database: live count");
});
runModule("generator", (els, doc) => {
  doc.getElementById("m-gen-topic").value = "Cat";
  doc.getElementById("m-gen-kind").value = "Complete set";
  els["m-gen-go"]._h.click();
  const first = els["m-gen-out"].textContent;
  els["m-gen-go"]._h.click();
  ok(first.includes("seed=") && first === els["m-gen-out"].textContent,
    "runtime generator: deterministic output");
});
runModule("command", (els) => {
  els["m-cmd-tick"]._h.click();
  ok(String(els["m-cmd-k1"].textContent) === "1", "runtime command: tick advances done count");
});
runModule("tool", (els, doc) => {
  doc.getElementById("m-tool-text").value = "one two three";
  els["m-tool-text"]._h.input();
  ok(/3 words/.test(els["m-tool-count"].textContent), "runtime tool: word count");
});
runModule("math", (els) => {
  ok(/f\(0\)=/.test(els["m-math-out"].textContent),
    "runtime math: plot readout " + els["m-math-out"].textContent);
});
runModule("lab", (els, doc) => {
  doc.getElementById("m-lab-var").value = "response time";
  doc.getElementById("m-lab-trials").value = "24";
  els["m-lab-go"]._h.click();
  ok(/mean:/.test(els["m-lab-out"].textContent), "runtime lab: simulation stats");
});
runModule("ai", (els, doc) => {
  doc.getElementById("m-ai-input").value = "Is it free?";
  els["m-ai-form"]._h.submit({ preventDefault() {} });
  ok(els["m-ai-log"].children.length === 1 &&
     els["m-ai-log"].children[0].textContent === "Is it free?",
    "runtime ai: message accepted (reply is timed)");
});
runModule("docs", (els, doc) => {
  doc.getElementById("m-docs-q").value = "accessibility";
  els["m-docs-q"]._h.input();
  ok(/section/.test(els["m-docs-count"].textContent), "runtime docs: section search runs");
});


/* 11. Phase 2 identity: JAH-N Boundless default, orbit hero, bento,
   snapshot stats, command palette, stack decisions (resource kit). */
const defCfg = M.normalizeConfig({ name: "Default Identity", type: "database" });
ok(defCfg.personality === "jah-n-boundless", "default personality is jah-n-boundless");
ok(defCfg.accent === "#2b8cff" && defCfg.accent2 === "#38e1ff" && defCfg.accent3 === "#f6b73c",
  "default colours navy/blue/gold accents");
ok(T.PERSONALITIES["jah-n-boundless"].label.includes("navy / blue / gold"), "boundless personality labelled");
ok(Object.keys(T.PERSONALITIES).length === 7, "7 personalities (boundless + 6 kept)");
ok(T.SNAPSHOT.databasesMain === 88336 && T.SNAPSHOT.databasesLiveShell === 88336 && T.SNAPSHOT.date === "2026-12-21" &&
   T.SNAPSHOT.websitesMain === 92247 && T.SNAPSHOT.recordsMain === 15215211 &&
   T.SNAPSHOT.templates === 18 && T.SNAPSHOT.acceptanceChecks === 13 &&
   /snapshot/i.test(T.SNAPSHOT.label) && /not live/i.test(T.SNAPSHOT.label),
  "snapshot numbers exact + labelled not-live");

Object.keys(T.TYPES).forEach((type) => {
  const s = M.generateSite({ name: "Identity " + type, type });
  const html = s.files["index.html"];
  ok(s.config.personality === "jah-n-boundless", type + " inherits boundless identity by default");
  ok(html.includes('data-personality="jah-n-boundless"'), type + " html personality attr");
  ok(html.includes('id="orbit-canvas"') && html.includes("orbit-wrap"), type + " orbit hero canvas");
  ok(html.includes("JAH-N Boundless Ecosystem"), type + " boundless identity text");
  ok(html.includes(M.INFINITY_PATH), type + " infinity logo path in page");
  ok(s.files["favicon.svg"].includes(M.INFINITY_PATH) &&
     s.files["favicon.svg"].includes("#02081c") &&
     s.files["favicon.svg"].includes('stroke="url(#g)"'), type + " infinity favicon on navy");
  ok(html.includes('class="bento"') && html.includes("bento-wide"), type + " bento feature cards");
  ok(html.includes("88,336") && !html.includes("88,154") && html.includes("92,247") &&
     html.includes("15,215,211") && /Verified snapshot 2026-12-21 \(not live\)/.test(html) &&
     html.includes("main and live-shell match"),
    type + " stats strip exact snapshot, labelled");
  ok(s.files["navigation.js"].includes("orbit-canvas") &&
     s.files["navigation.js"].includes("prefers-reduced-motion"),
    type + " orbit code + reduced-motion guard in navigation.js");
  ok(s.files["design-tokens.css"].includes("--bg:#02081c"), type + " navy tokens");
  const sd = s.config.stackDecision;
  ok(sd && sd.kit === "JAH-N Web Development Kit" && sd.stack.length >= 2 &&
     sd.why.length > 40 && sd.notYet.length > 20 && /Smallest appropriate set/.test(sd.rule),
    type + " stack decision in config (kit, smallest set, why, not-yet)");
  ok(s.files["README.txt"].includes("STACK DECISION — JAH-N Web Development Kit") &&
     s.files["README.txt"].includes(sd.stack[0]),
    type + " stack decision in generated README");
  ok(s.files["accessible.txt"].includes("STACK DECISION"), type + " stack decision in accessible.txt");
  ok(html.includes("Stack decision — JAH-N Web Development Kit"), type + " stack panel on page");
  ok(s.totals.acceptancePassed === 13, type + " acceptance still 13/13 with identity");
});
/* Stack decisions are genuinely per-type, not one boilerplate */
const whys = new Set(Object.keys(T.TYPES).map((t) => T.stackDecision(t).why));
ok(whys.size === 9, "9 distinct stack-decision rationales");
ok(/Cloudflare Worker/.test(T.stackDecision("ai").stack.join(" ")) &&
   /never ships in public source/.test(T.stackDecision("ai").why),
  "ai stack decision: backend key never in public source");
ok(/MiniSearch/.test(T.stackDecision("database").why), "database stack decision names escalation path");

/* Stats off by choice: no snapshot strip, still accepted */
const noStats = M.generateSite({ name: "No Stats", type: "tool",
  features: ["search", "cards", "help", "settings", "keyboard", "print"] });
ok(!noStats.files["index.html"].includes("stats-strip"), "stats strip absent when stats off");
ok(noStats.totals.acceptancePassed === 13, "stats-off acceptance 13/13");

/* Other personalities still distinct + working */
["singularity", "elf", "lab", "sunset", "forest", "mono"].forEach((p) => {
  const s = M.generateSite({ name: "P " + p, type: "command", personality: p });
  ok(s.config.personality === p && s.totals.acceptancePassed === 13,
    "personality " + p + " still generates 13/13");
  ok(s.files["favicon.svg"].includes(T.PERSONALITIES[p].accent),
    "personality " + p + " favicon uses its accent");
});

/* Hostile input under the new default identity */
const evil2 = M.generateSite({ name: '"><svg onload=alert(3)>', type: "ai",
  description: "<script>alert(4)</script>" });
ok(!evil2.files["index.html"].includes("<svg onload"), "boundless hostile name escaped");
ok(!evil2.files["index.html"].includes("<script>alert(4)"), "boundless hostile description escaped");
ok(evil2.totals.acceptancePassed === 13, "boundless hostile acceptance 13/13");

/* Config roundtrip under boundless default */
const rt = M.generateSite({ name: "Boundless Round Trip", type: "generator" });
const rt2 = M.generateSite(M.parseConfig(rt.files["site-config.json"]));
ok(JSON.stringify(rt.files) === JSON.stringify(rt2.files), "boundless config roundtrip identical");

/* Command palette search (pure logic the UI runs) */
ok(T.searchCommands("").length === 18 + T.COMMAND_ACTIONS.length,
  "palette empty query lists 18 templates + " + T.COMMAND_ACTIONS.length + " actions");
ok(T.searchCommands("command center").some((i) => i.kind === "template" && i.id === "cmd-center"),
  "palette finds Command Center template");
ok(T.searchCommands("zip").some((i) => i.kind === "action" && i.id === "download-zip"),
  "palette finds ZIP action");
ok(T.searchCommands("database").filter((i) => i.kind === "template").length === 2,
  "palette database query finds both database templates");
ok(T.searchCommands("zzzz-no-match").length === 0, "palette no-match is empty, not everything");
ok(T.COMMAND_ACTIONS.every((a) => a.id && a.label), "every palette action has id + label");

/* Maker page identity surface */
const makerHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const makerUi = fs.readFileSync(path.join(ROOT, "maker-ui.js"), "utf8");
ok(makerHtml.includes('data-personality="jah-n-boundless"'), "maker defaults to boundless");
ok(makerHtml.includes('id="orbit-canvas"') && makerHtml.includes("data-orbit-type="),
  "maker orbit hero + working type chips");
ok(makerHtml.includes("88,336") && !makerHtml.includes("88,154") &&
   makerHtml.includes("92,247") && makerHtml.includes("15,215,211") &&
   makerHtml.includes("Verified snapshot 2026-12-21 (not live)") &&
   makerHtml.includes("main and live-shell match") &&
   makerHtml.includes('href="llms.txt"') && makerHtml.includes('href="api.json"'),
  "maker stats strip exact snapshot labelled");
ok(makerHtml.includes('class="bento" id="gallery"'), "maker bento template gallery");
ok(makerHtml.includes('id="palette-dialog"') && makerHtml.includes('id="palette-input"') &&
   makerHtml.includes('id="btn-palette"'), "maker command palette dialog + button");
ok(makerUi.includes("searchCommands") && makerUi.includes("ctrlKey") &&
   makerUi.includes("ArrowDown") && makerUi.includes("renderStackDecision"),
  "maker-ui wires palette search, Ctrl/Cmd+K, arrows, stack panel");
ok(makerHtml.includes('id="stack-decision"'), "maker stack-decision panel present");
ok(makerHtml.includes("jah-n-boundless") && makerHtml.includes("JAH-N Boundless (navy / blue / gold) — default"),
  "maker personality select defaults boundless");
const tokens = fs.readFileSync(path.join(ROOT, "design-tokens.css"), "utf8");
ok(tokens.includes('data-personality="jah-n-boundless"') && tokens.includes("#f6b73c"),
  "design tokens carry boundless identity");
const fav = fs.readFileSync(path.join(ROOT, "favicon.svg"), "utf8");
ok(fav.includes(M.INFINITY_PATH) && fav.includes("#02081c"), "maker favicon is infinity on navy");
const acc = fs.readFileSync(path.join(ROOT, "accessible.txt"), "utf8");
ok(acc.includes("COMMAND PALETTE") && acc.includes("88,336") && !acc.includes("88,154") &&
   acc.includes("2026-12-21") && acc.includes("main and live-shell match") &&
   acc.includes("JAH-N Web Development Kit") &&
   acc.includes("https://justinahiggins614-cmyk.github.io/signature-anything-maker-2-0/llms.txt") &&
   acc.includes("https://justinahiggins614-cmyk.github.io/signature-anything-maker-2-0/api.json"),
  "accessible.txt updated: palette, snapshot 2026-12-21, kit, AI-readable URLs");
/* AI-readable trio: llms.txt + api.json (checker 2026-12-21 19:12 gap 2) */
const llms = fs.readFileSync(path.join(ROOT, "llms.txt"), "utf8");
ok(llms.includes("Anonymous of Peace") && /free to use/i.test(llms) &&
   llms.includes("88,336") && !llms.includes("88,154") && llms.includes("2026-12-21") &&
   llms.includes("https://justinahiggins614-cmyk.github.io/signature-anything-maker-2-0/skills-store/") &&
   llms.includes("https://justinahiggins614-cmyk.github.io/signature-anything-maker-2-0/kit/") &&
   llms.includes("https://justinahiggins614-cmyk.github.io/signature-anything-maker-2-0/blueprint-maker/") &&
   /separate/i.test(llms) && /not ELF/i.test(llms),
  "llms.txt: author, free to use, corrected counts, plain URLs, Maker separate not ELF");
/* checker 2026-12-21 21:12 gaps 5+7: kit/blueprint wording + accessible.html mirror */
const kitHtml = fs.readFileSync(path.join(ROOT, "kit/index.html"), "utf8");
const kitTxt = fs.readFileSync(path.join(ROOT, "kit/accessible.txt"), "utf8");
const bpHtml = fs.readFileSync(path.join(ROOT, "blueprint-maker/index.html"), "utf8");
ok(!/free forever/i.test(kitHtml + kitTxt + bpHtml) && /free to use/i.test(kitHtml) && /free to use/i.test(bpHtml),
  "kit + blueprint-maker: free to use, no free-forever");
const accHtml = fs.readFileSync(path.join(ROOT, "accessible.html"), "utf8");
ok(accHtml.includes("Anonymous of Peace") && accHtml.includes("88,336") && accHtml.includes("Free to use") &&
   accHtml.includes("accessible.html") && llms.includes("accessible.html"),
  "accessible.html mirrors accessible.txt truth; llms links it");
const api = JSON.parse(fs.readFileSync(path.join(ROOT, "api.json"), "utf8"));
ok(api.author === "Anonymous of Peace" && api.free === true &&
   api.snapshot.databases_main === 88336 && api.snapshot.databases_live_shell === 88336 &&
   api.snapshot.date === "2026-12-21" && api.templates === 18 && api.acceptance_checks === 13 &&
   /builder/i.test(api.subject_profile.subject) && /not ELF/i.test(api.subject_profile.separation),
  "api.json: author, free, corrected snapshot, builder subject, Maker separate not ELF");
const ownCfg = JSON.parse(fs.readFileSync(path.join(ROOT, "site-config.json"), "utf8"));
ok(ownCfg.personality === "jah-n-boundless" && ownCfg.stackDecision &&
   ownCfg.snapshot.databasesMain === 88336, "maker site-config: boundless + stack + snapshot");

/* Runtime: generated navigation.js (incl. orbit) executes against a DOM stub */
(function () {
  const s = M.generateSite({ name: "Orbit Runtime", type: "database" });
  let ctxCalls = 0;
  const grad = { addColorStop() {} };
  const ctx = new Proxy({}, { get: (o, k) => {
    if (k === "measureText") return () => ({ width: 60 });
    if (k === "createRadialGradient") return () => grad;
    return () => { ctxCalls++; };
  }, set: () => true });
  const els = {};
  const mkEl = () => ({ value: "", textContent: "", innerHTML: "", style: {}, dataset: {},
    children: [], classList: { add() {}, remove() {}, toggle() { return false; } },
    setAttribute() {}, getAttribute() { return ""; }, addEventListener() {},
    appendChild(c) { return c; }, closest() { return null; },
    querySelector() { return null; }, querySelectorAll() { return []; },
    clientWidth: 640, clientHeight: 320, getContext() { return ctx; } });
  const document = { getElementById(id) { return els[id] || (els[id] = mkEl()); },
    createElement() { return mkEl(); }, querySelector() { return null; },
    querySelectorAll() { return []; }, addEventListener() {},
    documentElement: mkEl(), body: mkEl() };
  document.documentElement.dataset = {};
  const sandbox = { document, console, setTimeout,
    window: { matchMedia: () => ({ matches: true }), devicePixelRatio: 1,
      addEventListener() {}, requestAnimationFrame: null } };
  sandbox.window.document = document;
  vm.createContext(sandbox);
  let threw = null;
  try { vm.runInContext(s.files["navigation.js"], sandbox); } catch (e) { threw = e; }
  ok(!threw, "runtime navigation.js + orbit executes" + (threw ? ": " + threw.message : ""));
  ok(ctxCalls > 50, "runtime orbit actually drew (" + ctxCalls + " canvas calls, reduced-motion static)");
})();

console.log("\nLinks checked: " + totalLinks + " · Buttons checked: " + totalButtons);
console.log("Sample site: sample-generated/ (" + sample.totals.files + " files, " +
  sample.totals.bytes + " bytes, acceptance " + sample.totals.acceptancePassed + "/13, zip " + zip.length + " bytes)");
console.log("RESULT: " + passed + " passed, " + failed + " failed");
if (failed) { console.log("Failures:\n- " + failures.join("\n- ")); process.exit(1); }
