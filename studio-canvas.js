/* Studio canvas builder + gallery mini-previews — visual wave 2026-12-27.
   Drag/arrange sections, live preview, export layout JSON. Original SVG only.
   Pure logic exported for tests; DOM wiring only in browser. */
(function (root) {
  "use strict";
  var BLOCKS = [
    { id: "hero", name: "Hero", kind: "ai", blurb: "Give → Get headline + one action", hue: 212 },
    { id: "database", name: "Database", kind: "database", blurb: "Searchable records + own AI", hue: 199 },
    { id: "calculator", name: "Calculator", kind: "calculator", blurb: "Working math with history", hue: 160 },
    { id: "ai-chat", name: "AI Chat", kind: "ai", blurb: "Chat-first front door", hue: 262 },
    { id: "generator", name: "Generator", kind: "generator", blurb: "Deterministic output maker", hue: 38 },
    { id: "chart", name: "Chart Lab", kind: "lab", blurb: "Simulation + live chart", hue: 187 },
    { id: "gallery", name: "Gallery", kind: "tool", blurb: "Visual cards + filters", hue: 322 },
    { id: "form", name: "Intake Form", kind: "tool", blurb: "Guided questions → plan", hue: 24 },
    { id: "market", name: "Market Board", kind: "command", blurb: "Sector / market dashboard", hue: 46 },
    { id: "story", name: "Story", kind: "docs", blurb: "Chapters + chapter map", hue: 280 },
    { id: "docs", name: "Docs", kind: "docs", blurb: "Handbook with search", hue: 220 },
    { id: "nothing", name: "Nothing", kind: "generator", blurb: "Void, zero, silence — covered", hue: 230 }
  ];
  function blockById(id) { for (var i = 0; i < BLOCKS.length; i++) if (BLOCKS[i].id === id) return BLOCKS[i]; return null; }
  function createLayout(ids) {
    return (ids || ["hero", "ai-chat", "database", "chart"]).filter(blockById)
      .map(function (id, i) { return { uid: id + "-" + (i + 1), block: id }; });
  }
  function addBlock(layout, id) {
    if (!blockById(id)) return layout.slice();
    var n = layout.filter(function (x) { return x.block === id; }).length + 1;
    return layout.concat([{ uid: id + "-" + Date.now().toString(36) + n, block: id }]);
  }
  function moveBlock(layout, uid, dir) {
    var a = layout.slice(), i = -1;
    for (var j = 0; j < a.length; j++) if (a[j].uid === uid) i = j;
    var k = i + dir;
    if (i < 0 || k < 0 || k >= a.length) return a;
    var t = a[i]; a[i] = a[k]; a[k] = t; return a;
  }
  function moveTo(layout, uid, targetUid) {
    var a = layout.slice(), from = -1, to = -1;
    a.forEach(function (x, i) { if (x.uid === uid) from = i; if (x.uid === targetUid) to = i; });
    if (from < 0 || to < 0 || from === to) return a;
    var item = a.splice(from, 1)[0]; a.splice(to, 0, item); return a;
  }
  function removeBlock(layout, uid) { return layout.filter(function (x) { return x.uid !== uid; }); }
  function exportLayout(layout, name) {
    return JSON.stringify({
      name: (name || "My Canvas Site") + " — layout", version: "2.0", author: "Anonymous of Peace", free: true,
      sections: layout.map(function (x, i) { var b = blockById(x.block); return { order: i + 1, block: b.id, name: b.name, kind: b.kind, service: b.blurb }; }),
      note: "Arrange in the Maker studio canvas, then build each section with the builder below or the website-types generators."
    }, null, 2);
  }
  /* Original mini visual per block/kind — bars, orbit, wave, grid, void. */
  function miniSvg(seed, hue) {
    var h = hue == null ? 212 : hue, bars = "", nodes = "", i, v;
    var s = 7; for (i = 0; i < String(seed).length; i++) s = (s * 31 + String(seed).charCodeAt(i)) % 997;
    for (i = 0; i < 6; i++) { v = 18 + ((s >> i) % 46); bars += '<rect x="' + (18 + i * 30) + '" y="' + (78 - v) + '" width="18" height="' + v + '" rx="4" fill="hsl(' + ((h + i * 14) % 360) + ' 90% 62%)" opacity=".9"/>'; }
    for (i = 0; i < 4; i++) nodes += '<circle class="viz-node" cx="' + (232 + i * 34) + '" cy="' + (30 + ((s >> (i + 2)) % 34)) + '" r="' + (5 + i) + '" fill="hsl(' + ((h + 40 + i * 30) % 360) + ' 95% 68%)"/>';
    return '<svg viewBox="0 0 360 92" preserveAspectRatio="none" aria-hidden="true">'
      + '<defs><linearGradient id="mg' + s + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="hsl(' + h + ' 95% 60%)"/><stop offset="1" stop-color="#f6b73c"/></linearGradient></defs>'
      + '<rect width="360" height="92" fill="rgba(2,8,28,.35)"/>' + bars
      + '<path class="mp-flow" d="M205 66 C 245 20, 285 78, 348 26" fill="none" stroke="url(#mg' + s + ')" stroke-width="3.5" stroke-linecap="round"/>'
      + nodes + '</svg>';
  }
  var api = { BLOCKS: BLOCKS, blockById: blockById, createLayout: createLayout, addBlock: addBlock,
    moveBlock: moveBlock, moveTo: moveTo, removeBlock: removeBlock, exportLayout: exportLayout, miniSvg: miniSvg };
  root.StudioCanvas = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  /* Gallery live mini-previews */
  function paintGallery() {
    document.querySelectorAll("#gallery .card:not([data-viz])").forEach(function (card) {
      card.setAttribute("data-viz", "1");
      var type = card.getAttribute("data-type") || "site";
      var hues = { database: 199, calculator: 160, generator: 38, ai: 262, lab: 187, command: 46, math: 212, tool: 24, docs: 220 };
      var d = document.createElement("div"); d.className = "mini-preview";
      d.setAttribute("role", "img"); d.setAttribute("aria-label", "Animated mini preview of a " + type + " website");
      d.innerHTML = miniSvg(card.textContent.slice(0, 40) + type, hues[type]);
      card.insertBefore(d, card.firstChild);
    });
  }
  paintGallery();
  var gal = document.getElementById("gallery");
  if (gal && window.MutationObserver) new MutationObserver(paintGallery).observe(gal, { childList: true });

  /* Canvas builder */
  var palette = document.getElementById("block-palette"), stage = document.getElementById("canvas-stage");
  if (!palette || !stage) return;
  var layout = createLayout();
  try { var saved = JSON.parse(localStorage.getItem("maker-canvas-layout") || "null");
    if (saved && saved.length) layout = saved.filter(function (x) { return blockById(x.block); }); } catch (e) {}
  palette.innerHTML = BLOCKS.map(function (b) {
    return '<button class="block-btn" type="button" data-add="' + b.id + '" aria-label="Add ' + esc(b.name) + ' section">'
      + '<span class="b-ic">' + miniSvg(b.id, b.hue) + '</span>' + esc(b.name) + '<small>' + esc(b.blurb) + '</small></button>';
  }).join("");
  function status(msg) { var el = document.getElementById("canvas-status"); if (el) el.textContent = msg; }
  function render() {
    try { localStorage.setItem("maker-canvas-layout", JSON.stringify(layout)); } catch (e) {}
    if (!layout.length) { stage.innerHTML = '<p class="canvas-empty">Empty canvas — even nothing is a starting point. Tap a block to add your first section.</p>'; }
    else stage.innerHTML = layout.map(function (x, i) {
      var b = blockById(x.block);
      return '<article class="canvas-block" draggable="true" data-uid="' + x.uid + '" aria-label="' + esc(b.name) + ' section, position ' + (i + 1) + ' of ' + layout.length + '">'
        + '<div class="cb-visual">' + miniSvg(x.uid, b.hue) + '</div>'
        + '<h4>' + (i + 1) + '. ' + esc(b.name) + '</h4><p>' + esc(b.blurb) + ' · builds as a ' + esc(b.kind) + ' site section</p>'
        + '<div class="cb-tools"><button type="button" data-up="' + x.uid + '" aria-label="Move ' + esc(b.name) + ' up">↑</button>'
        + '<button type="button" data-down="' + x.uid + '" aria-label="Move ' + esc(b.name) + ' down">↓</button>'
        + '<button type="button" data-build="' + b.kind + '">Build this ↓</button>'
        + '<button type="button" data-del="' + x.uid + '" aria-label="Remove ' + esc(b.name) + '">Remove</button></div></article>';
    }).join("");
    stage.querySelectorAll("[data-up]").forEach(function (b) { b.onclick = function () { layout = moveBlock(layout, b.dataset.up, -1); render(); }; });
    stage.querySelectorAll("[data-down]").forEach(function (b) { b.onclick = function () { layout = moveBlock(layout, b.dataset.down, 1); render(); }; });
    stage.querySelectorAll("[data-del]").forEach(function (b) { b.onclick = function () { layout = removeBlock(layout, b.dataset.del); render(); status("Section removed. " + layout.length + " sections on canvas."); }; });
    stage.querySelectorAll("[data-build]").forEach(function (b) { b.onclick = function () {
      var sel = document.getElementById("f-type");
      if (sel) { sel.value = b.dataset.build; sel.dispatchEvent(new Event("change", { bubbles: true })); }
      var target = document.getElementById("builder"); if (target) target.scrollIntoView({ behavior: "smooth" });
      status("Builder set to " + b.dataset.build + " — name it and download below.");
    }; });
    var dragUid = null;
    stage.querySelectorAll(".canvas-block").forEach(function (el) {
      el.addEventListener("dragstart", function () { dragUid = el.dataset.uid; el.classList.add("dragging"); });
      el.addEventListener("dragend", function () { el.classList.remove("dragging"); });
      el.addEventListener("dragover", function (e) { e.preventDefault(); el.classList.add("drop-above"); });
      el.addEventListener("dragleave", function () { el.classList.remove("drop-above"); });
      el.addEventListener("drop", function (e) { e.preventDefault(); el.classList.remove("drop-above");
        if (dragUid) { layout = moveTo(layout, dragUid, el.dataset.uid); render(); status("Sections rearranged."); } });
    });
    status(layout.length + " sections on canvas. Drag to arrange, or use ↑ ↓ on your phone.");
  }
  palette.querySelectorAll("[data-add]").forEach(function (b) {
    b.onclick = function () { layout = addBlock(layout, b.dataset.add); render(); };
  });
  var dl = document.getElementById("canvas-download"), cp = document.getElementById("canvas-copy"), clr = document.getElementById("canvas-clear");
  if (dl) dl.onclick = function () {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([exportLayout(layout)], { type: "application/json" }));
    a.download = "canvas-layout.json"; document.body.appendChild(a); a.click(); a.remove();
  };
  if (cp) cp.onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText(exportLayout(layout)); status("Layout JSON copied."); };
  if (clr) clr.onclick = function () { layout = []; render(); };
  render();
})(typeof window !== "undefined" ? window : globalThis);
