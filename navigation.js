/* JAH 2.0 Navigation — mobile menu, card search, tabs, help/settings dialogs,
   keyboard shortcuts (/ search, ? help, Esc close), copy buttons. No external calls. */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Mobile menu */
  var menuBtn = $("[data-menu-btn]"), links = $("[data-nav-links]");
  if (menuBtn && links) menuBtn.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  if (links) $$("a", links).forEach(function (a) { a.addEventListener("click", function () {
    links.classList.remove("open"); if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  }); });

  /* Search filter over [data-search-item] / [data-card] */
  var search = $("[data-search]");
  function runSearch() {
    if (!search) return;
    var q = search.value.trim().toLowerCase(), shown = 0;
    $$("[data-search-item],[data-card]").forEach(function (c) {
      var hit = !q || c.textContent.toLowerCase().indexOf(q) !== -1;
      c.style.display = hit ? "" : "none"; if (hit) shown++;
    });
    var n = $("[data-search-count]");
    if (n) n.textContent = q ? shown + " result" + (shown === 1 ? "" : "s") + " for “" + search.value.trim() + "”" : "";
  }
  if (search) search.addEventListener("input", runSearch);
  window.jahRunSearch = runSearch;

  /* Tabs */
  $$("[data-tabs]").forEach(function (group) {
    var tabs = $$(".tab", group);
    tabs.forEach(function (tab) { tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.setAttribute("aria-selected", "false"); });
      tab.setAttribute("aria-selected", "true");
      $$(".panel").forEach(function (p) { p.classList.toggle("active", p.id === tab.dataset.panel); });
    }); });
  });

  /* Dialogs: [data-open-dialog="id"], [data-close-dialog] */
  function openDialog(id) { var d = document.getElementById(id); if (d && d.showModal) d.showModal(); else if (d) d.setAttribute("open", ""); }
  $$("[data-open-dialog]").forEach(function (b) { b.addEventListener("click", function () { openDialog(b.dataset.openDialog); }); });
  $$("[data-close-dialog]").forEach(function (b) { b.addEventListener("click", function () {
    var d = b.closest("dialog"); if (d && d.close) d.close(); else if (d) d.removeAttribute("open");
  }); });

  /* Copy buttons: data-copy="element-id" or literal via data-copy-text */
  $$("[data-copy],[data-copy-text]").forEach(function (b) { b.addEventListener("click", function () {
    var el = b.dataset.copy ? document.getElementById(b.dataset.copy) : null;
    var text = el ? (el.value !== undefined && el.tagName !== "DIV" ? el.value : el.textContent) : (b.dataset.copyText || "");
    copyText(text);
  }); });
  function copyText(text) {
    function done(ok) { if (window.jahToast) window.jahToast(ok ? "Copied" : "Copy blocked by browser — select and copy manually"); }
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallback(); });
    else fallback();
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = text;
      ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta);
      ta.select(); var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
      ta.remove(); done(ok);
    }
  }
  window.jahCopy = copyText;

  /* Keyboard: / focuses search, ? opens help (not while typing) */
  document.addEventListener("keydown", function (e) {
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "/" && search) { e.preventDefault(); search.focus(); }
    if (e.key === "?") { e.preventDefault(); openDialog("help-dialog"); }
  });
})();

/* JAH-N orbit globe — original canvas art: navy globe, blue/gold orbit rings,
   labelled nodes. Static under reduced-motion / motion-off. No external calls. */
(function () {
  "use strict";
  var canvas = document.getElementById("orbit-canvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d"); if (!ctx) return;
  var reduce = (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    || document.documentElement.dataset.motion === "off";
  var nodes = ["Databases", "AI", "Generators", "Calculators", "Developer Tools"];
  function size() {
    var w = canvas.clientWidth || 640, h = canvas.clientHeight || 320, d = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * d; canvas.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    return { w: w, h: h };
  }
  function draw(t) {
    var s = size(), cx = s.w / 2, cy = s.h / 2, R = Math.min(s.w, s.h) * 0.30;
    ctx.clearRect(0, 0, s.w, s.h);
    var i, a, x, y;
    for (i = 0; i < 70; i++) { /* deterministic starfield */
      x = ((i * 137.5) % s.w); y = ((i * 89.3) % s.h);
      ctx.fillStyle = i % 7 === 0 ? "rgba(246,183,60,.8)" : "rgba(160,205,255,.55)";
      ctx.beginPath(); ctx.arc(x, y, i % 5 === 0 ? 1.6 : 1, 0, 6.283); ctx.fill();
    }
    var g = ctx.createRadialGradient(cx - R * .4, cy - R * .45, R * .1, cx, cy, R * 1.15);
    g.addColorStop(0, "#2b8cff"); g.addColorStop(.55, "#0a2a63"); g.addColorStop(1, "#02081c");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "rgba(56,225,255,.75)"; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.strokeStyle = "rgba(120,190,255,.35)"; ctx.lineWidth = 1;
    for (i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(cx, cy, R, Math.max(4, R * Math.abs(i) / 2.6), 0, 0, 6.283); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, cy, Math.max(4, R * Math.abs(i) / 2.6), R, 0, 0, 6.283); ctx.stroke(); }
    var rings = [{ rx: 1.75, ry: .52, rot: -.32, c: "rgba(43,140,255,.85)" },
                 { rx: 1.95, ry: .42, rot: .18, c: "rgba(246,183,60,.75)" },
                 { rx: 1.55, ry: .66, rot: -.08, c: "rgba(56,225,255,.55)" }];
    rings.forEach(function (ring, ri) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ring.rot);
      ctx.strokeStyle = ring.c; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(0, 0, R * ring.rx, R * ring.ry, 0, 0, 6.283); ctx.stroke(); ctx.restore();
      for (var k = 0; k < 2; k++) {
        a = t * (0.00035 + ri * 0.00012) + ri * 2.1 + k * 3.14;
        x = cx + Math.cos(a) * R * ring.rx * Math.cos(ring.rot) - Math.sin(a) * R * ring.ry * Math.sin(ring.rot);
        y = cy + Math.cos(a) * R * ring.rx * Math.sin(ring.rot) + Math.sin(a) * R * ring.ry * Math.cos(ring.rot);
        ctx.fillStyle = ri === 1 ? "#f6b73c" : "#38e1ff";
        ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 6.283); ctx.fill();
      }
    });
    ctx.font = "700 11px sans-serif"; ctx.textAlign = "center";
    nodes.forEach(function (label, ni) {
      a = -1.25 + ni * 0.62 + (reduce ? 0 : Math.sin(t * 0.0004 + ni) * 0.03);
      x = cx + Math.cos(a) * R * 1.62; y = cy + Math.sin(a) * R * 1.28;
      ctx.fillStyle = "rgba(3,12,34,.88)"; ctx.strokeStyle = ni % 2 ? "rgba(246,183,60,.8)" : "rgba(56,225,255,.8)";
      var w = ctx.measureText ? ctx.measureText(label).width + 18 : 90;
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x - w / 2, y - 13, w, 26, 9); else ctx.rect(x - w / 2, y - 13, w, 26);
      ctx.fill(); ctx.stroke(); ctx.fillStyle = "#eaf3ff"; ctx.fillText(label, x, y + 4);
    });
  }
  draw(0);
  if (!reduce && window.requestAnimationFrame) {
    var loop = function (t) { draw(t || 0); window.requestAnimationFrame(loop); };
    window.requestAnimationFrame(loop);
  }
  window.addEventListener("resize", function () { draw(0); });
})();
