/* JAH 2.0 Theme — dark/light remembered, motion + text-size settings remembered.
   No external calls. Works on file:// and GitHub Pages. */
(function () {
  "use strict";
  var KEY = "jah2-theme", MKEY = "jah2-motion", SKEY = "jah2-text-scale";
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var saved = store(KEY);
  if (saved === "light" || saved === "dark") document.documentElement.dataset.theme = saved;
  else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches)
    document.documentElement.dataset.theme = "light";
  if (store(MKEY) === "off") document.documentElement.dataset.motion = "off";
  var scale = parseFloat(store(SKEY));
  if (scale >= 0.9 && scale <= 1.3) document.documentElement.style.setProperty("--text-scale", scale);

  function toast(msg) {
    var el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("show");
    clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove("show"); }, 2400);
  }
  window.jahToast = toast;

  function setTheme(t) {
    document.documentElement.dataset.theme = t; store(KEY, t);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.setAttribute("aria-label", t === "light" ? "Switch to dark theme" : "Switch to light theme");
      b.setAttribute("aria-pressed", t === "light" ? "true" : "false");
    });
    var sel = document.querySelector("[data-setting-theme]"); if (sel) sel.value = t;
  }
  document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      setTheme(next); toast(next === "light" ? "Light theme (remembered)" : "Dark theme (remembered)");
    });
  });
  var themeSel = document.querySelector("[data-setting-theme]");
  if (themeSel) themeSel.addEventListener("change", function () { setTheme(themeSel.value); toast("Theme saved"); });
  var motionSel = document.querySelector("[data-setting-motion]");
  if (motionSel) {
    motionSel.value = document.documentElement.dataset.motion === "off" ? "off" : "on";
    motionSel.addEventListener("change", function () {
      if (motionSel.value === "off") document.documentElement.dataset.motion = "off";
      else delete document.documentElement.dataset.motion;
      store(MKEY, motionSel.value); toast("Motion setting saved");
    });
  }
  var sizeSel = document.querySelector("[data-setting-textsize]");
  if (sizeSel) {
    sizeSel.value = String(scale >= 0.9 && scale <= 1.3 ? scale : 1);
    sizeSel.addEventListener("change", function () {
      document.documentElement.style.setProperty("--text-scale", sizeSel.value);
      store(SKEY, sizeSel.value); toast("Text size saved");
    });
  }
  setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
})();
