/* Website Maker 2.0 — builder UI wiring. Core logic lives in maker.js. */
(function () {
  "use strict";
  var T = window.JAH_TEMPLATES, M = window.JAH_MAKER;
  var $ = function (id) { return document.getElementById(id); };
  var current = null, descDirty = false;

  /* Feature checkboxes */
  var checksBox = $("feature-checks");
  T.ALL_FEATURES.forEach(function (f) {
    var label = document.createElement("label");
    label.className = "check";
    var input = document.createElement("input");
    input.type = "checkbox"; input.value = f; input.checked = true;
    input.setAttribute("data-feature", f);
    label.appendChild(input);
    label.appendChild(document.createTextNode(M.FEATURE_LABELS[f]));
    checksBox.appendChild(label);
  });

  /* Personality swatches */
  var swatches = $("swatches");
  Object.keys(T.PERSONALITIES).forEach(function (key) {
    var p = T.PERSONALITIES[key];
    var b = document.createElement("button");
    b.type = "button"; b.className = "swatch";
    b.title = p.label; b.setAttribute("aria-label", p.label);
    b.setAttribute("aria-pressed", key === "jah-n-boundless" ? "true" : "false");
    b.setAttribute("data-personality", key);
    b.style.background = "linear-gradient(120deg," + p.accent + "," + p.accent2 + " 55%," + p.accent3 + ")";
    b.addEventListener("click", function () { applyPersonality(key); render(); });
    swatches.appendChild(b);
  });
  function applyPersonality(key) {
    var p = T.PERSONALITIES[key]; if (!p) return;
    $("f-personality").value = key;
    $("f-accent").value = p.accent; $("f-accent2").value = p.accent2; $("f-accent3").value = p.accent3;
    document.documentElement.dataset.personality = key;
    Array.prototype.forEach.call(swatches.children, function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-personality") === key ? "true" : "false");
    });
  }

  /* Visual template picker: auto-select per subject/domain, override allowed */
  var vtSel = $("f-visual-template");
  if (vtSel && T.VISUAL_TEMPLATES) {
    var g1 = document.createElement("optgroup"); g1.label = "Classic visual templates (12)";
    T.VISUAL_TEMPLATES.forEach(function (t) {
      var o = document.createElement("option"); o.value = t.id;
      o.textContent = t.name + " — " + t.blurb; g1.appendChild(o);
    });
    vtSel.appendChild(g1);
    if (T.FUTURE_TEMPLATES) {
      var g2 = document.createElement("optgroup"); g2.label = "Future Design System (48) — utilized on create";
      T.FUTURE_TEMPLATES.forEach(function (t) {
        var o = document.createElement("option"); o.value = t.id;
        o.textContent = t.name + " — " + t.blurb; g2.appendChild(o);
      });
      vtSel.appendChild(g2);
    }
  }
  function readForm() {
    var vt = vtSel ? vtSel.value : "auto";
    var form = {
      name: $("f-name").value, type: $("f-type").value, visualTemplate: vt,
      personality: $("f-personality").value,
      accent: $("f-accent").value, accent2: $("f-accent2").value, accent3: $("f-accent3").value,
      description: $("f-desc").value, theme: $("f-theme").value,
      features: Array.prototype.filter.call(
        checksBox.querySelectorAll("[data-feature]"), function (c) { return c.checked; })
        .map(function (c) { return c.value; })
    };
    /* Auto template owns the palette; manual accents only when template chosen */
    if (vt === "auto") { delete form.accent; delete form.accent2; delete form.accent3; }
    return form;
  }
  function writeForm(cfg) {
    $("f-name").value = cfg.name; $("f-type").value = cfg.type;
    $("f-desc").value = cfg.description; $("f-theme").value = cfg.theme;
    applyPersonality(cfg.personality);
    if (vtSel && cfg.visualTemplate) vtSel.value = cfg.visualTemplate;
    $("f-accent").value = cfg.accent; $("f-accent2").value = cfg.accent2; $("f-accent3").value = cfg.accent3;
    Array.prototype.forEach.call(checksBox.querySelectorAll("[data-feature]"), function (c) {
      c.checked = cfg.features.indexOf(c.value) !== -1;
    });
    descDirty = true;
  }

  function download(name, content, type) {
    var blob = content instanceof Uint8Array
      ? new Blob([content], { type: type || "application/zip" })
      : new Blob([content], { type: type || "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }
  function status(msg) { $("maker-status").textContent = msg; }

  function render() {
    var cfg = M.normalizeConfig(readForm());
    current = M.generateSite(cfg);
    $("type-blurb").textContent = T.TYPES[cfg.type].blurb;
    var vtw = $("visual-template-why");
    if (vtw) vtw.textContent = "Template applied: " + cfg.visualTemplateName +
      " (" + cfg.visualTemplateWhy + ") · hero " + cfg.visualHero + " · layout " + cfg.visualLayout +
      " · future: " + (cfg.futureTemplate || "") + " · normal + 2.0 + phone + accessible forms.";
    renderStackDecision(cfg);
    var frame = $("preview");
    frame.srcdoc = current.previewHtml;
    $("totals").textContent =
      current.totals.files + " files · " + (current.totals.bytes / 1024).toFixed(1) + " KB total · " +
      "acceptance " + current.totals.acceptancePassed + "/" + current.totals.acceptanceTotal + " · slug: " + cfg.slug;
    /* File list */
    var list = $("file-list"); list.innerHTML = "";
    current.fileOrder.forEach(function (name) {
      var li = document.createElement("li");
      var left = document.createElement("span");
      left.className = "mono";
      left.textContent = name + "  (" + (M.byteLength(current.files[name]) / 1024).toFixed(1) + " KB)";
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "btn btn-ghost btn-sm"; btn.textContent = "Download";
      btn.setAttribute("aria-label", "Download " + name);
      btn.addEventListener("click", function () {
        download(name, current.files[name],
          name.endsWith(".html") ? "text/html;charset=utf-8"
          : name.endsWith(".css") ? "text/css;charset=utf-8"
          : name.endsWith(".js") ? "text/javascript;charset=utf-8"
          : name.endsWith(".json") ? "application/json;charset=utf-8"
          : name.endsWith(".svg") ? "image/svg+xml;charset=utf-8"
          : "text/plain;charset=utf-8");
        status("Downloaded " + name);
      });
      li.appendChild(left); li.appendChild(btn); list.appendChild(li);
    });
    /* Acceptance */
    var ol = $("acceptance-list"); ol.innerHTML = "";
    current.acceptance.forEach(function (a) {
      var li = document.createElement("li");
      var badge = document.createElement("span");
      badge.className = "badge " + (a.pass ? "ok" : "bad");
      badge.textContent = a.pass ? "PASS" : "FAIL";
      var body = document.createElement("span");
      var strong = document.createElement("b");
      strong.textContent = a.id + ". " + a.label;
      var ev = document.createElement("span");
      ev.className = "evidence"; ev.textContent = a.evidence;
      body.appendChild(strong); body.appendChild(ev);
      li.appendChild(badge); li.appendChild(body); ol.appendChild(li);
    });
    var summary = $("acceptance-summary");
    summary.textContent = current.totals.acceptancePassed + " / " + current.totals.acceptanceTotal + " checks pass";
    summary.className = "badge " +
      (current.totals.acceptancePassed === current.totals.acceptanceTotal ? "ok" : "warn");
    try { localStorage.setItem("jah2-maker-config", JSON.stringify(cfg)); } catch (e) {}
  }

  /* Stack decision panel — JAH-N Web Development Kit, per type */
  function renderStackDecision(cfg) {
    var box = $("stack-decision"); if (!box) return;
    var sd = cfg.stackDecision || T.stackDecision(cfg.type);
    box.innerHTML = "";
    var h = document.createElement("h3");
    h.textContent = "Stack decision — " + sd.kit + " (" + T.TYPES[cfg.type].label + ")";
    box.appendChild(h);
    var chosen = document.createElement("p");
    chosen.innerHTML = "<b>Chosen (smallest set):</b>"; box.appendChild(chosen);
    var ul = document.createElement("ul");
    sd.stack.forEach(function (s) { var li = document.createElement("li"); li.textContent = s; ul.appendChild(li); });
    box.appendChild(ul);
    [["Why: ", sd.why], ["Not yet: ", sd.notYet], ["", sd.rule]].forEach(function (pair) {
      var p = document.createElement("p");
      if (pair[0]) { var b = document.createElement("b"); b.textContent = pair[0]; p.appendChild(b); }
      p.appendChild(document.createTextNode(pair[1])); box.appendChild(p);
    });
  }

  var timer = null;
  function renderSoon() { clearTimeout(timer); timer = setTimeout(render, 180); }
  $("maker-form").addEventListener("input", function (e) {
    if (e.target.id === "f-desc") descDirty = true;
    renderSoon();
  });
  $("f-type").addEventListener("change", function () {
    if (!descDirty) {
      var t = T.TYPES[$("f-type").value];
      $("f-desc").value = t.blurb + " Free to use.";
    }
    render();
  });
  $("f-personality").addEventListener("change", function () {
    applyPersonality($("f-personality").value); render();
  });

  $("btn-zip").addEventListener("click", function () {
    var zip = M.makeZip(current.files, current.fileOrder);
    download(current.config.slug + "-website.zip", zip, "application/zip");
    status("Downloaded " + current.config.slug + "-website.zip (" +
      (zip.length / 1024).toFixed(1) + " KB, " + current.totals.files + " files). Unzip and open index.html.");
    if (window.jahToast) window.jahToast("Website ZIP downloaded");
  });
  $("btn-copy-code").addEventListener("click", function () {
    if (window.jahCopy) window.jahCopy(current.files["index.html"]);
    status("index.html copied. The full site is the ZIP — index.html links its CSS/JS files.");
  });
  $("btn-open-preview").addEventListener("click", function () {
    var url = URL.createObjectURL(new Blob([current.previewHtml], { type: "text/html" }));
    window.open(url, "_blank");
    status("Preview opened in a new tab (single-file inlined version).");
  });
  $("btn-export").addEventListener("click", function () {
    download(current.config.slug + "-config.json",
      JSON.stringify(current.config, null, 2) + "\n", "application/json;charset=utf-8");
    status("Config exported. Import it here any time to rebuild this exact site.");
  });
  $("btn-copy-config").addEventListener("click", function () {
    if (window.jahCopy) window.jahCopy(JSON.stringify(current.config, null, 2));
    status("Config JSON copied.");
  });
  function importConfig(text, source) {
    try {
      var cfg = M.parseConfig(text);
      writeForm(cfg); render();
      status("Imported config from " + source + ": " + cfg.name + " (" + T.TYPES[cfg.type].label + ").");
      if (window.jahToast) window.jahToast("Config imported");
    } catch (e) {
      status("Import failed: " + e.message + " — check the JSON and try again.");
    }
  }
  $("import-file").addEventListener("change", function () {
    var file = $("import-file").files[0]; if (!file) return;
    file.text().then(function (text) { importConfig(text, file.name); });
  });
  $("btn-import-text").addEventListener("click", function () {
    importConfig($("import-text").value, "pasted text");
  });
  $("btn-refresh").addEventListener("click", function () { render(); status("Preview refreshed."); });
  $("btn-width-full").addEventListener("click", function () {
    $("preview-shell").className = "";
    $("btn-width-full").setAttribute("aria-pressed", "true");
    $("btn-width-phone").setAttribute("aria-pressed", "false");
  });
  $("btn-width-phone").addEventListener("click", function () {
    $("preview-shell").className = "preview-phone";
    $("btn-width-phone").setAttribute("aria-pressed", "true");
    $("btn-width-full").setAttribute("aria-pressed", "false");
  });

  /* Template gallery */
  var gallery = $("gallery");
  function applyTemplate(tpl) {
    writeForm(M.normalizeConfig({ name: tpl.name, type: tpl.type,
      personality: tpl.personality, description: tpl.description, features: tpl.features }));
    render();
    status("Template applied: " + tpl.name + ". Make it yours in the builder.");
    document.getElementById("builder").scrollIntoView({ behavior: "smooth" });
  }
  T.TEMPLATES.forEach(function (tpl, tplIndex) {
    var card = document.createElement("article");
    card.className = "card" + (tplIndex % 7 === 0 ? " bento-wide" : tplIndex % 7 === 3 ? " bento-tall" : "");
    card.setAttribute("data-card", "");
    card.setAttribute("data-type", tpl.type);
    var tag = document.createElement("span"); tag.className = "tag";
    tag.textContent = T.TYPES[tpl.type].label + " · " + T.PERSONALITIES[tpl.personality].label.split(" (")[0];
    var h = document.createElement("h3"); h.textContent = tpl.name;
    var p = document.createElement("p"); p.textContent = tpl.description;
    var meta = document.createElement("p"); meta.className = "muted";
    meta.textContent = tpl.features.length + " of " + T.ALL_FEATURES.length + " features on";
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "btn btn-primary btn-sm";
    btn.textContent = "Use this template";
    btn.setAttribute("aria-label", "Use template " + tpl.name);
    btn.addEventListener("click", function () { applyTemplate(tpl); });
    card.appendChild(tag); card.appendChild(h); card.appendChild(p);
    card.appendChild(meta); card.appendChild(btn);
    gallery.appendChild(card);
  });
  function filterGallery() {
    var q = $("gallery-search").value.trim().toLowerCase();
    var type = $("gallery-type").value, shown = 0;
    Array.prototype.forEach.call(gallery.children, function (card) {
      var hit = (!type || card.getAttribute("data-type") === type) &&
        (!q || card.textContent.toLowerCase().indexOf(q) !== -1);
      card.style.display = hit ? "" : "none"; if (hit) shown++;
    });
    $("gallery-empty").hidden = shown !== 0;
  }
  $("gallery-search").addEventListener("input", filterGallery);
  $("gallery-type").addEventListener("change", filterGallery);

  /* Orbit chips: jump to the gallery filtered by type */
  Array.prototype.forEach.call(document.querySelectorAll("[data-orbit-type]"), function (chip) {
    chip.addEventListener("click", function () {
      $("gallery-type").value = chip.getAttribute("data-orbit-type");
      $("gallery-search").value = "";
      filterGallery();
      document.getElementById("templates").scrollIntoView({ behavior: "smooth" });
      status("Showing " + T.TYPES[chip.getAttribute("data-orbit-type")].label + " templates.");
    });
  });

  /* Command palette: search templates + actions (Ctrl/Cmd+K, arrows, Enter) */
  var palette = $("palette-dialog"), paletteInput = $("palette-input"),
      paletteList = $("palette-list"), paletteItems = [], paletteIndex = 0;
  function runCommand(item) {
    if (!item) return;
    if (palette.close) palette.close(); else palette.removeAttribute("open");
    if (item.kind === "template") {
      var tpl = T.TEMPLATES.filter(function (t) { return t.id === item.id; })[0];
      if (tpl) applyTemplate(tpl);
      return;
    }
    var actions = {
      "go-builder": function () { document.getElementById("builder").scrollIntoView({ behavior: "smooth" }); },
      "go-templates": function () { document.getElementById("templates").scrollIntoView({ behavior: "smooth" }); },
      "go-acceptance": function () { document.getElementById("acceptance").scrollIntoView({ behavior: "smooth" }); },
      "download-zip": function () { $("btn-zip").click(); },
      "copy-index": function () { $("btn-copy-code").click(); },
      "export-config": function () { $("btn-export").click(); },
      "copy-config": function () { $("btn-copy-config").click(); },
      "preview-phone": function () { $("btn-width-phone").click(); document.getElementById("builder").scrollIntoView({ behavior: "smooth" }); },
      "preview-full": function () { $("btn-width-full").click(); document.getElementById("builder").scrollIntoView({ behavior: "smooth" }); },
      "toggle-theme": function () {
        var t = document.querySelector("[data-theme-toggle]"); if (t) t.click();
      },
      "open-help": function () {
        var d = $("help-dialog"); if (d.showModal) d.showModal(); else d.setAttribute("open", "");
      }
    };
    if (actions[item.id]) actions[item.id]();
  }
  function renderPalette() {
    paletteItems = T.searchCommands(paletteInput.value);
    if (paletteIndex >= paletteItems.length) paletteIndex = 0;
    paletteList.innerHTML = "";
    paletteItems.forEach(function (item, i) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button"; btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", i === paletteIndex ? "true" : "false");
      var label = document.createElement("span"); label.textContent = item.label;
      var hint = document.createElement("span"); hint.className = "hint"; hint.textContent = item.hint;
      btn.appendChild(label); btn.appendChild(hint);
      btn.addEventListener("click", function () { runCommand(item); });
      li.appendChild(btn); paletteList.appendChild(li);
    });
    $("palette-empty").hidden = paletteItems.length !== 0;
  }
  function openPalette() {
    paletteInput.value = ""; paletteIndex = 0; renderPalette();
    if (palette.showModal) palette.showModal(); else palette.setAttribute("open", "");
    paletteInput.focus();
  }
  $("btn-palette").addEventListener("click", openPalette);
  $("btn-palette-hero").addEventListener("click", openPalette);
  paletteInput.addEventListener("input", function () { paletteIndex = 0; renderPalette(); });
  paletteInput.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      paletteIndex = (paletteIndex + (e.key === "ArrowDown" ? 1 : -1) + paletteItems.length) % Math.max(paletteItems.length, 1);
      renderPalette();
    } else if (e.key === "Enter") {
      e.preventDefault(); runCommand(paletteItems[paletteIndex]);
    }
  });
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === "k") {
      e.preventDefault(); openPalette();
    }
  });

  /* Restore last config, else defaults */
  try {
    var saved = localStorage.getItem("jah2-maker-config");
    if (saved) writeForm(M.parseConfig(saved));
  } catch (e) {}
  /* Deep link from Future Design hub: ?visualTemplate=Txx&subject=... */
  try {
    var qp = new URLSearchParams(window.location.search);
    var qvt = qp.get("visualTemplate"), qsubj = qp.get("subject");
    if (qvt && vtSel) vtSel.value = qvt;
    if (qsubj) { $("f-desc").value = qsubj; descDirty = true; }
  } catch (e) {}
  render();
})();
