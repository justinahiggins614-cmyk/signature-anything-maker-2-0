/* Website Maker 2.0 — core engine.
   Config in -> complete standalone website files out, live-preview HTML,
   13-point acceptance check with evidence, and a pure-JS stored ZIP writer.
   Runs in browser and Node (tests). No external calls, no backend, no secrets.
   Generated sites: relative paths only, free to use, by Anonymous of Peace. */
(function (root) {
  "use strict";
  var T = (typeof module !== "undefined" && module.exports)
    ? require("./templates.js") : root.JAH_TEMPLATES;
  var esc = T.esc;

  var FEATURE_LABELS = {
    search: "Site search", stats: "Live stat cards", charts: "Data chart (sample, labelled)",
    cards: "Feature cards", breadcrumbs: "Breadcrumbs", help: "Help dialog",
    settings: "Settings dialog", animations: "Motion / animation", print: "Print stylesheet",
    keyboard: "Keyboard shortcuts"
  };

  function slugify(s) {
    return String(s || "my-site").toLowerCase().replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "").slice(0, 60) || "my-site";
  }
  function validColor(c, fallback) {
    return /^#[0-9a-fA-F]{6}$/.test(String(c || "")) ? String(c).toLowerCase() : fallback;
  }
  function normalizeConfig(input) {
    input = input || {};
    var type = T.TYPES[input.type] ? input.type : "database";
    var personality = T.PERSONALITIES[input.personality] ? input.personality : "jah-n-boundless";
    var pal = T.PERSONALITIES[personality];
    var features = Array.isArray(input.features)
      ? T.ALL_FEATURES.filter(function (f) { return input.features.indexOf(f) !== -1; })
      : T.ALL_FEATURES.slice();
    var name = String(input.name || "My 2.0 Website").trim().slice(0, 80) || "My 2.0 Website";
    var desc0 = String(input.description || "");
    var picked = null, futurePicked = null;
    if (input.visualTemplate && input.visualTemplate !== "auto") {
      var vt = T.VISUAL_TEMPLATES.filter(function (t) { return t.id === input.visualTemplate; })[0];
      if (vt) picked = { template: vt, score: 99, why: input.visualTemplateWhy || "chosen in template picker" };
      if (!picked && T.FUTURE_TEMPLATES) {
        var ft = T.FUTURE_TEMPLATES.filter(function (t) { return t.id === input.visualTemplate; })[0];
        if (ft) { picked = { template: ft, score: 99, why: input.visualTemplateWhy || "chosen in template picker (Future Design System)" };
          futurePicked = { template: ft, score: 99, palette: ft.palette, why: picked.why }; }
      }
    }
    if (!picked) picked = T.pickVisualTemplate(name + " " + desc0, type);
    if (!futurePicked && input.futureTemplate && T.FUTURE_TEMPLATES) {
      var ft2 = T.FUTURE_TEMPLATES.filter(function (t) { return t.id === input.futureTemplate; })[0];
      if (ft2) futurePicked = { template: ft2, score: 99, palette: input.futurePalette || ft2.palette,
        why: input.futureTemplateWhy || "chosen in template picker (Future Design System)" };
    }
    if (!futurePicked && T.pickFutureTemplate) futurePicked = T.pickFutureTemplate(name + " " + desc0, "2.0");
    var useTemplatePalette = !input.accent && !input.accent2 && !input.accent3 && personality === "jah-n-boundless";
    return {
      name: name, slug: slugify(input.slug || name), type: type, personality: personality,
      visualTemplate: picked.template.id, visualTemplateName: picked.template.name,
      visualTemplateWhy: picked.why, visualHero: picked.template.hero, visualLayout: picked.template.layout,
      futureTemplate: futurePicked ? futurePicked.template.id : null,
      futureTemplateName: futurePicked ? futurePicked.template.name : null,
      futureArchetype: futurePicked ? futurePicked.template.archetype : null,
      futureMode: futurePicked ? futurePicked.template.mode : null,
      futurePalette: futurePicked ? futurePicked.palette : null,
      futureTemplateWhy: futurePicked ? futurePicked.why : null,
      utilizedOnCreate: T.UTILIZED_ON_CREATE.slice(),
      accent: validColor(input.accent, useTemplatePalette ? picked.template.accent : pal.accent),
      accent2: validColor(input.accent2, useTemplatePalette ? picked.template.accent2 : pal.accent2),
      accent3: validColor(input.accent3, useTemplatePalette ? picked.template.accent3 : pal.accent3),
      description: String(input.description ||
        ("A modern " + T.TYPES[type].label.toLowerCase() + " website, built with Website Maker 2.0. Free to use."))
        .trim().slice(0, 300),
      theme: input.theme === "light" ? "light" : "dark",
      features: features,
      identity: "JAH-N Boundless Ecosystem",
      stackDecision: T.stackDecision(type),
      author: "Anonymous of Peace", free: true, generator: "Website Maker 2.0", version: "2.0",
      templateVersion: "2.1-tricks",
      tricksApplied: ["github-pages-ready relative paths","enforced-https host note","sitemap/canonical/robots checklist","prerendered real HTML","structured-data ready","performance budget","transform/opacity animation","lazy media","reduced-motion","accessibility landmarks/focus","seo title/description/OG","pwa manifest ready","mobile-first breakpoints","no secrets in public source","plain-text version","free-stack plan"]
    };
  }
  function has(cfg, f) { return cfg.features.indexOf(f) !== -1; }

  /* ---------------- Generated design-system files ---------------- */
  function tokensCss(cfg) {
    return [
      "/* Design tokens — " + cfg.name + " (personality: " + cfg.personality + ") */",
      ":root{--font:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Inter,Roboto,Arial,sans-serif;",
      "--font-mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;",
      "--s1:4px;--s2:8px;--s3:12px;--s4:16px;--s5:24px;--s6:32px;--s7:48px;--s8:72px;",
      "--r-sm:10px;--r-md:16px;--r-lg:22px;--r-xl:28px;--r-pill:999px;",
      cfg.personality === "jah-n-boundless"
        ? "--bg:#02081c;--bg2:#06122e;--surface:rgba(255,255,255,.06);--surface2:rgba(255,255,255,.10);"
        : "--bg:#070a14;--bg2:#0b1020;--surface:rgba(255,255,255,.06);--surface2:rgba(255,255,255,.10);",
      cfg.personality === "jah-n-boundless"
        ? "--card:#0a1733;--text:#f4f6ff;--muted:#a7b8d8;--line:rgba(140,180,255,.20);"
        : "--card:#10172c;--text:#f4f6ff;--muted:#a7b0cc;--line:rgba(255,255,255,.13);",
      "--accent:" + cfg.accent + ";--accent2:" + cfg.accent2 + ";--accent3:" + cfg.accent3 + ";",
      "--vt-hero:" + cfg.visualHero + ";--vt-layout:" + cfg.visualLayout + ";",
      "--ok:#34d399;--warn:#fbbf24;--bad:#f87171;",
      "--grad:linear-gradient(120deg,var(--accent),var(--accent2) 55%,var(--accent3));",
      "--shadow:0 20px 50px rgba(0,0,0,.45);--shadow-sm:0 8px 24px rgba(0,0,0,.30);",
      "--glass-blur:16px;--max:1180px;--nav-h:64px;--motion:260ms;--ease:cubic-bezier(.22,.8,.28,1);--text-scale:1}",
      "html[data-theme=\"light\"]{--bg:#f6f7fb;--bg2:#e9edf7;--surface:rgba(255,255,255,.72);",
      "--surface2:#fff;--card:#fff;--text:#11162a;--muted:#525d7a;--line:rgba(17,22,42,.13);",
      "--shadow:0 20px 50px rgba(30,40,90,.15);--shadow-sm:0 8px 24px rgba(30,40,90,.10)}"
    ].join("\n") + "\n";
  }
  function systemCss(cfg) {
    var lines = [
      "/* Design system — base, layout, glass surfaces */",
      "*{box-sizing:border-box}html{scroll-behavior:smooth}",
      "body{margin:0;font-family:var(--font);font-size:calc(16px*var(--text-scale,1));color:var(--text);",
      "line-height:1.55;min-height:100vh;-webkit-font-smoothing:antialiased;background:",
      "radial-gradient(900px 520px at 12% -10%,color-mix(in srgb,var(--accent) 34%,transparent),transparent 60%),",
      "radial-gradient(820px 460px at 92% 0%,color-mix(in srgb,var(--accent2) 26%,transparent),transparent 60%),",
      "radial-gradient(720px 520px at 50% 112%,color-mix(in srgb,var(--accent3) 18%,transparent),transparent 60%),",
      "linear-gradient(var(--bg),var(--bg2));background-attachment:fixed}",
      "a{color:inherit}img,svg,canvas{max-width:100%}",
      "h1{font-size:clamp(36px,6.5vw,68px);line-height:1.02;letter-spacing:-.035em;margin:var(--s5) 0 var(--s4)}",
      "h2{font-size:clamp(25px,4vw,38px);letter-spacing:-.03em;margin:var(--s7) 0 var(--s3)}",
      "h3{letter-spacing:-.02em}.wrap{max-width:var(--max);margin:0 auto;padding:0 var(--s5)}",
      ".glass{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);",
      "backdrop-filter:blur(var(--glass-blur));-webkit-backdrop-filter:blur(var(--glass-blur))}",
      ".grad-text{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}",
      ".lede{font-size:clamp(17px,2.4vw,21px);color:var(--muted);max-width:720px}",
      ".eyebrow{display:inline-flex;padding:6px 14px;border:1px solid var(--line);border-radius:var(--r-pill);",
      "background:var(--surface);color:var(--muted);font-size:12.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase}",
      ".muted{color:var(--muted)}.hero{padding:var(--s8) 0 var(--s6)}",
      ".hero-cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:var(--s6)}",
      "section{scroll-margin-top:calc(var(--nav-h) + 16px)}",
      "footer{border-top:1px solid var(--line);margin-top:var(--s8);padding:var(--s6) 0;color:var(--muted);font-size:14px}",
      ".foot-in{display:flex;gap:var(--s5);flex-wrap:wrap;justify-content:space-between}"
    ];
    if (has(cfg, "print")) lines.push(
      "@media print{.nav,.hero-cta,.no-print{display:none!important}",
      "body{background:#fff;color:#000}h1{font-size:32px}",
      ".glass,.card,.stat{border:1px solid #bbb;backdrop-filter:none;box-shadow:none}",
      "a{text-decoration:none;color:#000}}");
    return lines.join("\n") + "\n";
  }
  var COMPONENTS_CSS = [
    "/* Components — nav, buttons, cards, forms, chat, tables, dialogs */",
    ".nav{position:sticky;top:0;z-index:50;backdrop-filter:blur(var(--glass-blur));",
    "background:color-mix(in srgb,var(--bg) 72%,transparent);border-bottom:1px solid var(--line)}",
    ".nav-in{max-width:var(--max);margin:0 auto;padding:0 var(--s5);height:var(--nav-h);display:flex;align-items:center;gap:var(--s4)}",
    ".logo{display:flex;align-items:center;gap:10px;font-weight:800;text-decoration:none;min-width:0}",
    ".logo span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".logo-mark{flex:0 0 auto;width:34px;height:34px;border-radius:11px;background:var(--grad);",
    "display:grid;place-items:center;color:#fff;font-weight:900;box-shadow:var(--shadow-sm)}",
    ".nav-links{display:flex;gap:4px;margin-left:auto}",
    ".nav-links a{text-decoration:none;color:var(--muted);font-weight:600;font-size:14px;padding:8px 12px;border-radius:var(--r-pill)}",
    ".nav-links a:hover,.nav-links a[aria-current=\"page\"]{color:var(--text);background:var(--surface2)}",
    ".icon-btn{flex:0 0 auto;width:40px;height:40px;border-radius:50%;border:1px solid var(--line);",
    "background:var(--surface);color:var(--text);cursor:pointer;display:grid;place-items:center}",
    ".icon-btn svg{width:19px;height:19px}.menu-btn{display:none}",
    ".breadcrumbs{display:flex;gap:8px;flex-wrap:wrap;color:var(--muted);font-size:13.5px;font-weight:600;padding:var(--s4) 0 0}",
    ".breadcrumbs a{text-decoration:none}",
    ".btn{display:inline-flex;align-items:center;gap:8px;border:0;cursor:pointer;text-decoration:none;",
    "font:700 15px var(--font);padding:13px 22px;border-radius:var(--r-pill);transition:transform .18s var(--ease)}",
    ".btn:hover{transform:translateY(-2px)}.btn-primary{background:var(--grad);color:#fff;",
    "box-shadow:0 12px 30px color-mix(in srgb,var(--accent) 45%,transparent)}",
    ".btn-ghost{background:var(--surface);color:var(--text);border:1px solid var(--line)}",
    ".btn-sm{padding:9px 16px;font-size:14px}",
    ".stats{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--s4);margin:var(--s6) 0}",
    ".grid{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--s4);margin:var(--s5) 0}",
    ".grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--s4);margin:var(--s5) 0}",
    ".stat,.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);padding:var(--s5);backdrop-filter:blur(12px)}",
    ".stat b{display:block;font-size:29px;letter-spacing:-.03em}.stat span{color:var(--muted);font-size:13px;font-weight:600}",
    ".card{transition:transform var(--motion) var(--ease),border-color var(--motion)}",
    ".card:hover{transform:translateY(-4px);border-color:color-mix(in srgb,var(--accent) 55%,transparent)}",
    ".card p{color:var(--muted);font-size:15px}",
    ".tag{display:inline-block;font-size:11.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;",
    "color:var(--accent2);border:1px solid var(--line);padding:4px 10px;border-radius:var(--r-pill);margin-bottom:var(--s3)}",
    ".search{display:flex;gap:10px;background:var(--surface);border:1px solid var(--line);border-radius:var(--r-pill);padding:6px}",
    ".search input{flex:1;border:0;background:transparent;color:var(--text);font:500 16px var(--font);padding:8px 14px;min-width:0}",
    ".search input:focus{outline:none}",
    ".field{margin-bottom:var(--s4)}.field label{display:block;font-weight:700;font-size:14px;margin-bottom:6px}",
    ".field input,.field select,.field textarea{width:100%;padding:13px 16px;border-radius:var(--r-md);",
    "border:1px solid var(--line);background:var(--surface);color:var(--text);font:500 16px var(--font)}",
    ".field input[type=\"range\"]{padding:0;accent-color:var(--accent)}",
    ".chat-shell{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-xl);overflow:hidden;box-shadow:var(--shadow)}",
    ".chat-head{display:flex;align-items:center;gap:12px;padding:var(--s4) var(--s5);border-bottom:1px solid var(--line)}",
    ".avatar{width:42px;height:42px;border-radius:50%;background:var(--grad);display:grid;place-items:center;color:#fff;font-weight:900}",
    ".chat-head b{display:block}.chat-head span{color:var(--ok);font-size:13px;font-weight:700}",
    ".chat-log{padding:var(--s5);display:flex;flex-direction:column;gap:12px;min-height:240px;max-height:52vh;overflow:auto}",
    ".msg{max-width:82%;padding:13px 17px;border-radius:20px;overflow-wrap:anywhere}",
    ".msg.ai{background:var(--surface2);border:1px solid var(--line);border-bottom-left-radius:6px;align-self:flex-start}",
    ".msg.me{background:var(--grad);color:#fff;border-bottom-right-radius:6px;align-self:flex-end}",
    ".chips{display:flex;gap:8px;flex-wrap:wrap;padding:0 var(--s5) var(--s3)}",
    ".chip{border:1px solid var(--line);background:transparent;color:var(--muted);border-radius:var(--r-pill);",
    "padding:8px 14px;font:600 13.5px var(--font);cursor:pointer}",
    ".composer{display:flex;gap:10px;padding:var(--s4);border-top:1px solid var(--line)}",
    ".composer input{flex:1;min-width:0;padding:14px 18px;border-radius:var(--r-pill);border:1px solid var(--line);",
    "background:var(--surface);color:var(--text);font:500 16px var(--font)}",
    ".table-wrap{overflow:auto;border:1px solid var(--line);border-radius:var(--r-lg);background:var(--surface)}",
    "table{width:100%;border-collapse:collapse;font-size:15px}",
    "th,td{text-align:left;padding:13px 16px;border-bottom:1px solid var(--line)}",
    "th{color:var(--muted);font-size:12.5px;text-transform:uppercase;letter-spacing:.07em}",
    ".output{background:#0a0f1f;color:#dbe7ff;border:1px solid var(--line);border-radius:var(--r-lg);",
    "padding:var(--s5);font-family:var(--font-mono);font-size:13.5px;white-space:pre-wrap;overflow-wrap:anywhere;min-height:110px}",
    ".progress{height:10px;border-radius:var(--r-pill);background:var(--surface2);overflow:hidden}",
    ".progress i{display:block;height:100%;background:var(--grad)}",
    "dialog{border:1px solid var(--line);border-radius:var(--r-xl);background:var(--card);color:var(--text);",
    "max-width:min(560px,92vw);padding:var(--s6);box-shadow:var(--shadow)}",
    "dialog::backdrop{background:rgba(3,6,16,.6)}",
    ".toast{position:fixed;left:50%;bottom:26px;transform:translate(-50%,90px);background:var(--card);",
    "color:var(--text);border:1px solid var(--line);padding:13px 22px;border-radius:var(--r-pill);",
    "box-shadow:var(--shadow);font-weight:700;transition:transform var(--motion) var(--ease);z-index:99}",
    ".toast.show{transform:translate(-50%,0)}",
    ".filelist{list-style:none;padding:0;margin:0;display:grid;gap:8px}",
    ".filelist li{padding:10px 14px;border:1px solid var(--line);border-radius:var(--r-md);background:var(--surface)}",
    ".logo-mark{background:#02081c;border:1px solid var(--line)}.logo-mark svg{width:26px;height:26px;display:block}",
    ".logo small{display:block;font-size:11px;font-weight:700;color:var(--muted);letter-spacing:.04em}",
    ".hero-compact{padding:var(--s6) 0 var(--s5)}",
    ".hero-grid{display:grid;grid-template-columns:minmax(300px,6fr) 5fr;gap:var(--s5);align-items:center}",
    ".hero-grid h1{font-size:clamp(34px,5.4vw,58px);margin:var(--s4) 0 var(--s3)}",
    ".orbit-wrap{position:relative;border:1px solid var(--line);border-radius:var(--r-xl);overflow:hidden;min-height:300px;background:radial-gradient(420px 300px at 50% 55%,color-mix(in srgb,var(--accent) 26%,transparent),transparent 70%),var(--surface)}",
    ".orbit-wrap canvas{display:block;width:100%;height:320px}",
    ".stats-strip{display:grid;grid-template-columns:repeat(6,1fr);margin:var(--s5) 0;border:1px solid var(--line);border-radius:var(--r-lg);background:var(--surface);overflow:hidden}",
    ".stats-strip .stat{border:0;border-radius:0;background:transparent;backdrop-filter:none;padding:var(--s4)}",
    ".stats-strip .stat+.stat{border-left:1px solid var(--line)}",
    ".stats-strip .stat b{font-size:clamp(17px,2.4vw,25px)}",
    ".snapshot-note{color:var(--muted);font-size:13px;font-weight:700;margin:0 0 var(--s5)}",
    ".bento{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--s4);margin:var(--s5) 0}",
    ".bento .bento-wide{grid-column:span 2}.bento .bento-tall{grid-row:span 2}",
    ".stack-decision{border:1px solid var(--line);border-left:4px solid var(--accent3);border-radius:var(--r-md);background:var(--surface);padding:var(--s4);margin:var(--s4) 0;font-size:14.5px}",
    ".stack-decision h3{margin:0 0 6px;font-size:15px}.stack-decision ul{margin:6px 0;padding-left:20px;color:var(--muted)}",
    ".stack-decision p{color:var(--muted);margin:6px 0}"
  ].join("\n") + "\n";
  var ANIMATIONS_CSS = [
    "/* Motion — subtle, reduced-motion safe */",
    "@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}",
    "@keyframes popIn{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}",
    ".reveal{animation:fadeUp 380ms var(--ease) both}.msg{animation:popIn 180ms var(--ease)}",
    "dialog[open]{animation:popIn var(--motion) var(--ease)}",
    "html[data-motion=\"off\"] *,html[data-motion=\"off\"] *::before,html[data-motion=\"off\"] *::after{",
    "animation:none!important;transition:none!important;scroll-behavior:auto!important}",
    "@media (prefers-reduced-motion:reduce){*,*::before,*::after{",
    "animation:none!important;transition:none!important;scroll-behavior:auto!important}}"
  ].join("\n") + "\n";
  var RESPONSIVE_CSS = [
    "/* Responsive — mobile-first */",
    "@media (max-width:900px){.grid{grid-template-columns:repeat(2,1fr)}}",
    "@media (max-width:760px){.stats{grid-template-columns:repeat(2,1fr)}",
    ".nav-links{display:none;position:absolute;top:var(--nav-h);left:12px;right:12px;flex-direction:column;",
    "padding:12px;border:1px solid var(--line);border-radius:var(--r-lg);background:var(--card);box-shadow:var(--shadow)}",
    ".nav-links.open{display:flex}.nav-links a{padding:13px 16px;font-size:16px}",
    ".menu-btn{display:grid}.nav-in{padding:0 var(--s4)}.grid-2{grid-template-columns:1fr}}",
    "@media (max-width:600px){.wrap{padding:0 var(--s4)}.grid{grid-template-columns:1fr}",
    ".hero{padding:var(--s7) 0 var(--s5)}.msg{max-width:92%}th,td{padding:11px 12px}}",
    "@media (max-width:900px){.hero-grid{grid-template-columns:1fr}.bento{grid-template-columns:repeat(2,1fr)}",
    ".stats-strip{grid-template-columns:repeat(3,1fr)}}",
    "@media (max-width:600px){.bento{grid-template-columns:1fr}.bento .bento-wide{grid-column:span 1}",
    ".stats-strip{grid-template-columns:repeat(2,1fr)}.stats-strip .stat{border-left:0}",
    ".orbit-wrap canvas{height:260px}.hero-compact{padding:var(--s5) 0 var(--s4)}}"
  ].join("\n") + "\n";
  var A11Y_CSS = [
    "/* Accessibility — focus, skip link, screen-reader text */",
    ":focus-visible{outline:3px solid var(--accent2);outline-offset:3px;border-radius:6px}",
    ".skip{position:absolute;left:-9999px;top:0;background:var(--card);color:var(--text);",
    "padding:12px 18px;z-index:200;font-weight:800}.skip:focus{left:0}",
    ".sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
    "button,a,input,select,textarea{min-height:40px}",
    "@media (prefers-contrast:more){:root{--muted:#d5dbf2;--line:rgba(255,255,255,.4)}",
    "html[data-theme=\"light\"]{--muted:#2c3550;--line:rgba(17,22,42,.45)}}"
  ].join("\n") + "\n";

  function themeJs(cfg) {
    return [
      "/* Theme + settings — remembered on this device. No external calls. */",
      "(function(){\"use strict\";",
      "function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}",
      "var saved=store(\"jah2-theme\");",
      "if(saved===\"light\"||saved===\"dark\")document.documentElement.dataset.theme=saved;",
      "if(store(\"jah2-motion\")===\"off\")document.documentElement.dataset.motion=\"off\";",
      "var scale=parseFloat(store(\"jah2-text-scale\"));",
      "if(scale>=0.9&&scale<=1.3)document.documentElement.style.setProperty(\"--text-scale\",scale);",
      "window.jahToast=function(msg){var el=document.querySelector(\".toast\");",
      " if(!el){el=document.createElement(\"div\");el.className=\"toast\";el.setAttribute(\"role\",\"status\");document.body.appendChild(el);}",
      " el.textContent=msg;el.classList.add(\"show\");clearTimeout(el._t);",
      " el._t=setTimeout(function(){el.classList.remove(\"show\");},2400);};",
      "function setTheme(t){document.documentElement.dataset.theme=t;store(\"jah2-theme\",t);",
      " document.querySelectorAll(\"[data-theme-toggle]\").forEach(function(b){",
      "  b.setAttribute(\"aria-label\",t===\"light\"?\"Switch to dark theme\":\"Switch to light theme\");});",
      " var sel=document.querySelector(\"[data-setting-theme]\");if(sel)sel.value=t;}",
      "document.querySelectorAll(\"[data-theme-toggle]\").forEach(function(b){",
      " b.addEventListener(\"click\",function(){",
      "  var next=document.documentElement.dataset.theme===\"light\"?\"dark\":\"light\";",
      "  setTheme(next);window.jahToast(next===\"light\"?\"Light theme (remembered)\":\"Dark theme (remembered)\");});});",
      "var themeSel=document.querySelector(\"[data-setting-theme]\");",
      "if(themeSel)themeSel.addEventListener(\"change\",function(){setTheme(themeSel.value);window.jahToast(\"Theme saved\");});",
      "var motionSel=document.querySelector(\"[data-setting-motion]\");",
      "if(motionSel){motionSel.value=document.documentElement.dataset.motion===\"off\"?\"off\":\"on\";",
      " motionSel.addEventListener(\"change\",function(){",
      "  if(motionSel.value===\"off\")document.documentElement.dataset.motion=\"off\";",
      "  else delete document.documentElement.dataset.motion;",
      "  store(\"jah2-motion\",motionSel.value);window.jahToast(\"Motion setting saved\");});}",
      "var sizeSel=document.querySelector(\"[data-setting-textsize]\");",
      "if(sizeSel){sizeSel.value=String(scale>=0.9&&scale<=1.3?scale:1);",
      " sizeSel.addEventListener(\"change\",function(){",
      "  document.documentElement.style.setProperty(\"--text-scale\",sizeSel.value);",
      "  store(\"jah2-text-scale\",sizeSel.value);window.jahToast(\"Text size saved\");});}",
      "setTheme(document.documentElement.dataset.theme===\"light\"?\"light\":\"dark\");",
      "})();"
    ].join("\n") + "\n";
  }
  function navigationJs(cfg) {
    var lines = [
      "/* Navigation — menu, search, dialogs, copy" + (has(cfg, "keyboard") ? ", keyboard shortcuts" : "") + ". No external calls. */",
      "(function(){\"use strict\";",
      "var $=function(s,c){return (c||document).querySelector(s);};",
      "var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));};",
      "var menuBtn=$(\"[data-menu-btn]\"),links=$(\"[data-nav-links]\");",
      "if(menuBtn&&links)menuBtn.addEventListener(\"click\",function(){",
      " var open=links.classList.toggle(\"open\");",
      " menuBtn.setAttribute(\"aria-expanded\",open?\"true\":\"false\");});",
      "if(links)$$(\"a\",links).forEach(function(a){a.addEventListener(\"click\",function(){",
      " links.classList.remove(\"open\");if(menuBtn)menuBtn.setAttribute(\"aria-expanded\",\"false\");});});",
      "var search=$(\"[data-search]\");",
      "function runSearch(){if(!search)return;var q=search.value.trim().toLowerCase(),shown=0;",
      " $$(\"[data-search-item]\").forEach(function(c){",
      "  var hit=!q||c.textContent.toLowerCase().indexOf(q)!==-1;",
      "  c.style.display=hit?\"\":\"none\";if(hit)shown++;});",
      " var n=$(\"[data-search-count]\");",
      " if(n)n.textContent=q?shown+\" result\"+(shown===1?\"\":\"s\"):\"\";}",
      "if(search)search.addEventListener(\"input\",runSearch);",
      "function openDialog(id){var d=document.getElementById(id);",
      " if(d&&d.showModal)d.showModal();else if(d)d.setAttribute(\"open\",\"\");}",
      "$$(\"[data-open-dialog]\").forEach(function(b){b.addEventListener(\"click\",function(){openDialog(b.dataset.openDialog);});});",
      "$$(\"[data-close-dialog]\").forEach(function(b){b.addEventListener(\"click\",function(){",
      " var d=b.closest(\"dialog\");if(d&&d.close)d.close();else if(d)d.removeAttribute(\"open\");});});",
      "window.jahCopy=function(text){",
      " function done(ok){if(window.jahToast)window.jahToast(ok?\"Copied\":\"Copy blocked by browser\");}",
      " if(navigator.clipboard&&navigator.clipboard.writeText)",
      "  navigator.clipboard.writeText(text).then(function(){done(true);},function(){fallback();});",
      " else fallback();",
      " function fallback(){var ta=document.createElement(\"textarea\");ta.value=text;",
      "  ta.style.position=\"fixed\";ta.style.opacity=\"0\";document.body.appendChild(ta);ta.select();",
      "  var ok=false;try{ok=document.execCommand(\"copy\");}catch(e){}ta.remove();done(ok);}};"
    ];
    if (has(cfg, "keyboard")) lines.push(
      "document.addEventListener(\"keydown\",function(e){",
      " var tag=(e.target&&e.target.tagName)||\"\";",
      " if(tag===\"INPUT\"||tag===\"TEXTAREA\"||tag===\"SELECT\"||e.metaKey||e.ctrlKey||e.altKey)return;",
      " if(e.key===\"/\"&&search){e.preventDefault();search.focus();}",
      " if(e.key===\"?\"){e.preventDefault();openDialog(\"help-dialog\");}});");
    lines.push("})();");
    return lines.join("\n") + "\n" + ORBIT_JS;
  }
  var ORBIT_JS = [
      "/* JAH-N orbit globe \u2014 original canvas art: navy globe, blue/gold orbit rings,",
      "   labelled nodes. Static under reduced-motion / motion-off. No external calls. */",
      "(function () {",
      "  \"use strict\";",
      "  var canvas = document.getElementById(\"orbit-canvas\");",
      "  if (!canvas || !canvas.getContext) return;",
      "  var ctx = canvas.getContext(\"2d\"); if (!ctx) return;",
      "  var reduce = (window.matchMedia && window.matchMedia(\"(prefers-reduced-motion: reduce)\").matches)",
      "    || document.documentElement.dataset.motion === \"off\";",
      "  var nodes = [\"Databases\", \"AI\", \"Generators\", \"Calculators\", \"Developer Tools\"];",
      "  function size() {",
      "    var w = canvas.clientWidth || 640, h = canvas.clientHeight || 320, d = Math.min(window.devicePixelRatio || 1, 2);",
      "    canvas.width = w * d; canvas.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);",
      "    return { w: w, h: h };",
      "  }",
      "  function draw(t) {",
      "    var s = size(), cx = s.w / 2, cy = s.h / 2, R = Math.min(s.w, s.h) * 0.30;",
      "    ctx.clearRect(0, 0, s.w, s.h);",
      "    var i, a, x, y;",
      "    for (i = 0; i < 70; i++) { /* deterministic starfield */",
      "      x = ((i * 137.5) % s.w); y = ((i * 89.3) % s.h);",
      "      ctx.fillStyle = i % 7 === 0 ? \"rgba(246,183,60,.8)\" : \"rgba(160,205,255,.55)\";",
      "      ctx.beginPath(); ctx.arc(x, y, i % 5 === 0 ? 1.6 : 1, 0, 6.283); ctx.fill();",
      "    }",
      "    var g = ctx.createRadialGradient(cx - R * .4, cy - R * .45, R * .1, cx, cy, R * 1.15);",
      "    g.addColorStop(0, \"#2b8cff\"); g.addColorStop(.55, \"#0a2a63\"); g.addColorStop(1, \"#02081c\");",
      "    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fill();",
      "    ctx.strokeStyle = \"rgba(56,225,255,.75)\"; ctx.lineWidth = 1.4; ctx.stroke();",
      "    ctx.strokeStyle = \"rgba(120,190,255,.35)\"; ctx.lineWidth = 1;",
      "    for (i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(cx, cy, R, Math.max(4, R * Math.abs(i) / 2.6), 0, 0, 6.283); ctx.stroke();",
      "      ctx.beginPath(); ctx.ellipse(cx, cy, Math.max(4, R * Math.abs(i) / 2.6), R, 0, 0, 6.283); ctx.stroke(); }",
      "    var rings = [{ rx: 1.75, ry: .52, rot: -.32, c: \"rgba(43,140,255,.85)\" },",
      "                 { rx: 1.95, ry: .42, rot: .18, c: \"rgba(246,183,60,.75)\" },",
      "                 { rx: 1.55, ry: .66, rot: -.08, c: \"rgba(56,225,255,.55)\" }];",
      "    rings.forEach(function (ring, ri) {",
      "      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ring.rot);",
      "      ctx.strokeStyle = ring.c; ctx.lineWidth = 1.6;",
      "      ctx.beginPath(); ctx.ellipse(0, 0, R * ring.rx, R * ring.ry, 0, 0, 6.283); ctx.stroke(); ctx.restore();",
      "      for (var k = 0; k < 2; k++) {",
      "        a = t * (0.00035 + ri * 0.00012) + ri * 2.1 + k * 3.14;",
      "        x = cx + Math.cos(a) * R * ring.rx * Math.cos(ring.rot) - Math.sin(a) * R * ring.ry * Math.sin(ring.rot);",
      "        y = cy + Math.cos(a) * R * ring.rx * Math.sin(ring.rot) + Math.sin(a) * R * ring.ry * Math.cos(ring.rot);",
      "        ctx.fillStyle = ri === 1 ? \"#f6b73c\" : \"#38e1ff\";",
      "        ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 6.283); ctx.fill();",
      "      }",
      "    });",
      "    ctx.font = \"700 11px sans-serif\"; ctx.textAlign = \"center\";",
      "    nodes.forEach(function (label, ni) {",
      "      a = -1.25 + ni * 0.62 + (reduce ? 0 : Math.sin(t * 0.0004 + ni) * 0.03);",
      "      x = cx + Math.cos(a) * R * 1.62; y = cy + Math.sin(a) * R * 1.28;",
      "      ctx.fillStyle = \"rgba(3,12,34,.88)\"; ctx.strokeStyle = ni % 2 ? \"rgba(246,183,60,.8)\" : \"rgba(56,225,255,.8)\";",
      "      var w = ctx.measureText ? ctx.measureText(label).width + 18 : 90;",
      "      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x - w / 2, y - 13, w, 26, 9); else ctx.rect(x - w / 2, y - 13, w, 26);",
      "      ctx.fill(); ctx.stroke(); ctx.fillStyle = \"#eaf3ff\"; ctx.fillText(label, x, y + 4);",
      "    });",
      "  }",
      "  draw(0);",
      "  if (!reduce && window.requestAnimationFrame) {",
      "    var loop = function (t) { draw(t || 0); window.requestAnimationFrame(loop); };",
      "    window.requestAnimationFrame(loop);",
      "  }",
      "  window.addEventListener(\"resize\", function () { draw(0); });",
      "})();"
  ].join("\n") + "\n";

  var INFINITY_PATH = "M14 32c0-6 4-10 9-10 8 0 10 20 18 20 5 0 9-4 9-10s-4-10-9-10c-8 0-10 20-18 20-5 0-9-4-9-10z";
  function infinitySvg(cfg, size) {
    return '<svg viewBox="0 0 64 64" width="' + (size || 26) + '" height="' + (size || 26) +
      '" aria-hidden="true"><defs><linearGradient id="inf-g" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="' + cfg.accent + '"/>' +
      '<stop offset=".55" stop-color="' + cfg.accent2 + '"/>' +
      '<stop offset="1" stop-color="' + cfg.accent3 + '"/></linearGradient></defs>' +
      '<path d="' + INFINITY_PATH + '" fill="none" stroke="url(#inf-g)" stroke-width="5.5" ' +
      'stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function faviconSvg(cfg) {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\">" +
      "<defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">" +
      "<stop offset=\"0\" stop-color=\"" + cfg.accent + "\"/>" +
      "<stop offset=\".55\" stop-color=\"" + cfg.accent2 + "\"/>" +
      "<stop offset=\"1\" stop-color=\"" + cfg.accent3 + "\"/></linearGradient></defs>" +
      "<rect width=\"64\" height=\"64\" rx=\"15\" fill=\"#02081c\"/>" +
      "<path d=\"" + INFINITY_PATH + "\" fill=\"none\" stroke=\"url(#g)\" stroke-width=\"5.5\" " +
      "stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>\n";
  }

  var ICONS = [
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>',
    '<symbol id="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></symbol>',
    '<symbol id="i-help" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></symbol>',
    '<symbol id="i-settings" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></symbol>',
    '<symbol id="i-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>',
    '<symbol id="i-spark" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></symbol>',
    "</defs></svg>"
  ].join("\n");
  function icon(id) { return '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'; }

  function seedOf(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function chartSvg(cfg) {
    var seed = seedOf(cfg.slug), bars = [], labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    for (var i = 0; i < 7; i++) {
      seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
      var v = 18 + (seed % 72), h = Math.round(v * 1.7), x = 24 + i * 74;
      bars.push('<rect x="' + x + '" y="' + (190 - h) + '" width="44" height="' + h + '" rx="9" fill="url(#chart-grad)"/>' +
        '<text x="' + (x + 22) + '" y="212" text-anchor="middle" fill="currentColor" font-size="13">' + labels[i] + "</text>" +
        '<text x="' + (x + 22) + '" y="' + (180 - h) + '" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">' + v + "</text>");
    }
    return '<svg viewBox="0 0 560 224" role="img" aria-label="Sample weekly activity bar chart" style="width:100%;height:auto">' +
      '<defs><linearGradient id="chart-grad" x1="0" y1="1" x2="0" y2="0">' +
      '<stop offset="0" stop-color="' + cfg.accent + '"/><stop offset="1" stop-color="' + cfg.accent2 + '"/></linearGradient></defs>' +
      bars.join("") + "</svg>";
  }

  /* ---------------- Generated index.html ---------------- */
  function buildIndex(cfg, fileCount) {
    var typeLabel = T.TYPES[cfg.type].label;
    var initial = esc((cfg.name.replace(/^[^A-Za-z0-9]+/, "")[0] || "S").toUpperCase());
    var parts = [];
    parts.push("<!DOCTYPE html>");
    parts.push('<html lang="en" data-theme="' + cfg.theme + '" data-personality="' + cfg.personality +
      '" data-visual-template="' + cfg.visualTemplate + '" data-visual-hero="' + cfg.visualHero +
      '" data-visual-layout="' + cfg.visualLayout + '"' +
      (has(cfg, "animations") ? "" : ' data-motion="off"') + ">");
    parts.push("<head>");
    parts.push('<meta charset="utf-8">');
    parts.push('<meta name="viewport" content="width=device-width, initial-scale=1">');
    parts.push("<title>" + esc(cfg.name) + " — " + esc(typeLabel) + "</title>");
    parts.push('<meta name="description" content="' + esc(cfg.description) + '">');
    parts.push('<meta name="theme-color" content="' + cfg.accent + '">');
    parts.push('<meta property="og:title" content="' + esc(cfg.name) + '">');
    parts.push('<meta property="og:description" content="' + esc(cfg.description) + '">');
    parts.push('<meta property="og:type" content="website">');
    parts.push('<meta name="twitter:card" content="summary">');
    parts.push('<meta name="author" content="Anonymous of Peace">');
    parts.push('<link rel="icon" href="favicon.svg" type="image/svg+xml">');
    ["design-tokens.css", "design-system.css", "components.css", "animations.css",
     "responsive.css", "accessibility.css"].forEach(function (f) {
      parts.push('<link rel="stylesheet" href="' + f + '">');
    });
    parts.push("</head><body>");
    parts.push('<a class="skip" href="#main">Skip to main content</a>');
    parts.push(ICONS);
    /* Nav */
    parts.push('<header class="nav"><div class="nav-in">');
    parts.push('<a class="logo" href="#top" aria-label="' + esc(cfg.name) + ' home">' +
      '<span class="logo-mark" aria-hidden="true">' + infinitySvg(cfg, 26) + "</span><span>" + esc(cfg.name) +
      "<small>JAH-N Boundless Ecosystem</small></span></a>");
    parts.push('<nav class="nav-links" data-nav-links aria-label="Main">');
    parts.push('<a href="#top" aria-current="page">Overview</a>');
    parts.push('<a href="#workspace">Workspace</a>');
    if (has(cfg, "cards")) parts.push('<a href="#features">Features</a>');
    if (has(cfg, "charts")) parts.push('<a href="#chart">Chart</a>');
    parts.push('<a href="accessible.txt">Plain text</a>');
    parts.push("</nav>");
    if (has(cfg, "help")) parts.push('<button class="icon-btn" type="button" data-open-dialog="help-dialog" aria-label="Help">' + icon("i-help") + "</button>");
    if (has(cfg, "settings")) parts.push('<button class="icon-btn" type="button" data-open-dialog="settings-dialog" aria-label="Settings">' + icon("i-settings") + "</button>");
    parts.push('<button class="icon-btn" type="button" data-theme-toggle aria-label="Switch theme">' + icon("i-sun") + "</button>");
    parts.push('<button class="icon-btn menu-btn" type="button" data-menu-btn aria-label="Menu" aria-expanded="false">' + icon("i-menu") + "</button>");
    parts.push("</div></header>");
    parts.push('<main id="main" class="wrap">');
    if (has(cfg, "breadcrumbs")) parts.push(
      '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="#top">Home</a><span aria-hidden="true">›</span>' +
      "<span>" + esc(typeLabel) + '</span><span aria-hidden="true">›</span><span aria-current="page">' + esc(cfg.name) + "</span></nav>");
    /* Hero — compact JAH-N identity: copy left, orbit globe right (stacks on phone) */
    parts.push('<section class="hero hero-compact reveal vt-' + cfg.visualTemplate + ' vt-layout-' + cfg.visualLayout + '" id="top"><div class="hero-grid"><div>');
    parts.push('<span class="eyebrow">JAH-N Boundless Ecosystem · ' + esc(typeLabel) + " · 2.0 · " +
      esc(cfg.visualTemplateName) + " template · Free to use</span>");
    parts.push("<h1>" + esc(cfg.name) + ' <span class="grad-text">2.0</span></h1>');
    parts.push('<p class="lede">' + esc(cfg.description) + "</p>");
    parts.push('<div class="hero-cta"><a class="btn btn-primary" href="#workspace">Open the workspace</a>' +
      '<a class="btn btn-ghost" href="accessible.txt">Plain-text version</a></div>');
    parts.push('</div><div class="orbit-wrap"><canvas id="orbit-canvas" role="img" ' +
      'aria-label="Orbit globe with Databases, AI, Generators, Calculators and Developer Tools nodes"></canvas></div></div>');
    if (has(cfg, "search")) {
      parts.push('<div style="margin-top:32px;max-width:640px"><div class="search" role="search">' +
        '<label class="sr-only" for="site-search">Search this site</label>' +
        '<input id="site-search" data-search type="search" placeholder="Search this site…  ( press / )" autocomplete="off"></div>' +
        '<p class="muted" data-search-count aria-live="polite"></p></div>');
      parts.push('<ul class="filelist" aria-label="Quick index">' +
        ["Overview:#top", "Workspace:#workspace", "Plain-text version:accessible.txt", "Readme:README.txt"]
          .map(function (x) { var p = x.split(":"); return '<li data-search-item><a href="' + p[1] + '">' + p[0] + "</a></li>"; }).join("") +
        "</ul>");
    }
    parts.push("</section>");
    if (has(cfg, "stats")) {
      var snap = T.SNAPSHOT;
      parts.push('<section aria-label="Ecosystem snapshot statistics"><div class="stats-strip">');
      parts.push('<div class="stat"><b>' + snap.databasesMain.toLocaleString("en-US") + "</b><span>Databases (main)</span></div>");
      parts.push('<div class="stat"><b>' + snap.databasesLiveShell.toLocaleString("en-US") + "</b><span>Databases (live shell)</span></div>");
      parts.push('<div class="stat"><b>' + snap.websitesMain.toLocaleString("en-US") + "</b><span>Websites (main)</span></div>");
      parts.push('<div class="stat"><b>' + snap.recordsMain.toLocaleString("en-US") + "</b><span>Records (main)</span></div>");
      parts.push('<div class="stat"><b>' + snap.templates + "</b><span>Maker templates</span></div>");
      parts.push('<div class="stat"><b>' + snap.acceptanceChecks + "</b><span>Acceptance checks</span></div>");
      parts.push('</div><p class="snapshot-note">' + esc(snap.label) +
        " — sample/snapshot figures for this site package: " + fileCount + " files, " +
        cfg.features.length + "/" + T.ALL_FEATURES.length + " features on, free to use.</p></section>");
    }
    /* Workspace */
    parts.push('<section id="workspace" aria-labelledby="workspace-h">');
    parts.push('<span class="tag">Workspace</span><h2 id="workspace-h">' + esc(typeLabel) + " workspace</h2>");
    parts.push('<p class="muted">' + esc(T.TYPES[cfg.type].blurb) + "</p>");
    parts.push('<div class="glass" style="padding:24px">' + T.section(cfg.type, cfg) + "</div>");
    parts.push("</section>");
    if (has(cfg, "charts")) {
      parts.push('<section id="chart" aria-labelledby="chart-h"><h2 id="chart-h">Activity chart</h2>');
      parts.push('<p class="muted">Sample data, labelled sample — replace with real numbers in index.html.</p>');
      parts.push('<div class="glass" style="padding:24px">' + chartSvg(cfg) + "</div></section>");
    }
    if (has(cfg, "cards")) {
      parts.push('<section id="features" aria-labelledby="features-h"><h2 id="features-h">Built in</h2><div class="bento">');
      cfg.features.forEach(function (f, i) {
        var span = i === 0 ? " bento-wide" : (i === 3 ? " bento-tall" : "");
        parts.push('<article class="card' + span + '" data-search-item><span class="tag">' + esc(f) + "</span><h3>" +
          esc(FEATURE_LABELS[f]) + '</h3><p>Switched on in site-config.json and working on this page.</p></article>');
      });
      parts.push("</div></section>");
    }
    /* Stack decision — JAH-N Web Development Kit, smallest appropriate set */
    var sd = cfg.stackDecision;
    parts.push('<section id="stack" aria-labelledby="stack-h"><div class="stack-decision" data-search-item>');
    parts.push('<h3 id="stack-h">Stack decision — ' + esc(sd.kit) + "</h3>");
    parts.push("<p><b>Chosen (smallest set):</b></p><ul>" +
      sd.stack.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>");
    parts.push("<p><b>Why:</b> " + esc(sd.why) + "</p>");
    parts.push("<p><b>Not yet:</b> " + esc(sd.notYet) + "</p>");
    parts.push("<p>" + esc(sd.rule) + "</p></div></section>");
    parts.push("</main>");
    /* Dialogs */
    if (has(cfg, "help")) parts.push([
      '<dialog id="help-dialog" aria-labelledby="help-h"><h2 id="help-h" style="margin-top:0">Help</h2>',
      "<p>" + esc(cfg.description) + "</p>",
      "<p><b>Keyboard:</b> press <kbd>/</kbd> to search" + (has(cfg, "keyboard") ? ", <kbd>?</kbd> for this help" : "") +
        ", <kbd>Esc</kbd> to close dialogs. Tab moves through every control.</p>",
      '<p><b>Plain text:</b> <a href="accessible.txt">accessible.txt</a> has the whole site as readable text.</p>',
      "<p><b>Privacy:</b> this static site has no backend and makes no external calls. Settings stay on your device.</p>",
      '<p><button class="btn btn-primary" type="button" data-close-dialog>Close help</button></p></dialog>'
    ].join("\n"));
    if (has(cfg, "settings")) parts.push([
      '<dialog id="settings-dialog" aria-labelledby="settings-h"><h2 id="settings-h" style="margin-top:0">Settings</h2>',
      '<div class="field"><label for="set-theme">Theme (remembered)</label>',
      '<select id="set-theme" data-setting-theme><option value="dark">Dark</option><option value="light">Light</option></select></div>',
      '<div class="field"><label for="set-motion">Motion</label>',
      '<select id="set-motion" data-setting-motion><option value="on">On</option><option value="off">Off</option></select></div>',
      '<div class="field"><label for="set-size">Text size</label>',
      '<select id="set-size" data-setting-textsize><option value="0.95">Small</option>',
      '<option value="1">Normal</option><option value="1.12">Large</option><option value="1.25">Extra large</option></select></div>',
      '<p><button class="btn btn-primary" type="button" data-close-dialog>Done</button></p></dialog>'
    ].join("\n"));
    parts.push('<footer><div class="wrap foot-in"><span>' + esc(cfg.name) +
      " · by Anonymous of Peace · Free to use</span>" +
      '<span><a href="accessible.txt">accessible.txt</a> · <a href="README.txt">README.txt</a> · ' +
      '<a href="site-config.json">site-config.json</a></span></div></footer>');
    ["theme.js", "navigation.js", "app.js"].forEach(function (f) {
      parts.push('<script src="' + f + '"></' + "script>");
    });
    parts.push("</body></html>");
    return parts.join("\n") + "\n";
  }

  function accessibleTxt(cfg) {
    var lines = [
      cfg.name.toUpperCase() + " — PLAIN-TEXT VERSION",
      "=".repeat(Math.min(60, cfg.name.length + 22)), "",
      "Type: " + T.TYPES[cfg.type].label,
      "Description: " + cfg.description, "",
      "WHAT THIS SITE DOES",
      T.TYPES[cfg.type].blurb, "",
      "FEATURES SWITCHED ON",
      cfg.features.map(function (f) { return "- " + FEATURE_LABELS[f]; }).join("\n") || "- (none)",
      "", "HOW TO USE",
      "Open index.html in any browser. Use the workspace section, search,",
      "help and settings. Dark/light is remembered on your device.",
      "Keyboard: / searches, ? opens help, Esc closes dialogs, Tab moves.", "",
      "FILES",
      "index.html, design-tokens.css, design-system.css, components.css,",
      "animations.css, responsive.css, accessibility.css, theme.js,",
      "navigation.js, app.js, favicon.svg, site-config.json, README.txt,",
      "accessible.txt (this file).", "",
      "IDENTITY",
      "JAH-N Boundless Ecosystem identity by default: navy/blue/gold,",
      "infinity logo and favicon, orbit-globe hero, bento cards, and a",
      "stats strip labelled verified snapshot (not live) when stats are on.",
      "Personality: " + cfg.personality + ".",
      "Visual template: " + cfg.visualTemplateName + " (" + cfg.visualTemplate + ") — " + cfg.visualTemplateWhy + ".",
      "Forms: normal + 2.0 + phone; template utilized on create.", "",
      "UTILIZED ON CREATE (intelligence / workability / usability defaults)",
      cfg.utilizedOnCreate.map(function (x) { return "- " + x; }).join("\n"), "",
      "STACK DECISION — " + cfg.stackDecision.kit.toUpperCase(),
      "Chosen (smallest set): " + cfg.stackDecision.stack.join("; "),
      "Why: " + cfg.stackDecision.why,
      "Not yet: " + cfg.stackDecision.notYet,
      cfg.stackDecision.rule, "",
      "PRIVACY AND PRICE",
      "No backend, no external calls, no account. Free to use.",
      "By Anonymous of Peace. Built with Website Maker 2.0."
    ];
    return lines.join("\n") + "\n";
  }
  function readmeTxt(cfg, fileNames) {
    return [
      cfg.name + " — README", "",
      cfg.description, "",
      "OPEN IT", "Open index.html in any browser, or put this whole folder on any",
      "static host (GitHub Pages works as-is). Relative paths only; no build step.", "",
      "FILES", fileNames.map(function (f) { return "- " + f; }).join("\n"), "",
      "CHANGE IT", "Edit site-config.json, then regenerate with Website Maker 2.0,",
      "or edit the CSS variables in design-tokens.css directly.",
      "The workspace module lives in app.js.", "",
      "STACK DECISION — " + cfg.stackDecision.kit,
      "Chosen (smallest appropriate set):",
      cfg.stackDecision.stack.map(function (s) { return "- " + s; }).join("\n"),
      "Why: " + cfg.stackDecision.why,
      "Not yet: " + cfg.stackDecision.notYet,
      cfg.stackDecision.rule,
      "The same decision is recorded in site-config.json (stackDecision).", "",
      "IDENTITY", "JAH-N Boundless Ecosystem by default (navy/blue/gold, infinity",
      "logo/favicon, orbit hero, bento cards, snapshot-labelled stats).",
      "Personality: " + cfg.personality + ". Change it in site-config.json.",
      "Visual template: " + cfg.visualTemplateName + " (" + cfg.visualTemplate + ", hero " +
      cfg.visualHero + ", layout " + cfg.visualLayout + ") — " + cfg.visualTemplateWhy + ".",
      "Auto-selected per subject/domain on create; override with visualTemplate in site-config.json.",
      "Future Design template: " + cfg.futureTemplateName + " (" + cfg.futureTemplate + ", " + cfg.futureArchetype + " / " + cfg.futureMode + " / palette " + cfg.futurePalette + ") — " + cfg.futureTemplateWhy + ".",
      "48 future templates + 12 classic at design-system/future/ in Maker 2.0; normal + 2.0 + phone + accessible forms.", "",
      "UTILIZED ON CREATE (X4 intelligence/workability/usability defaults)",
      cfg.utilizedOnCreate.map(function (x) { return "- " + x; }).join("\n"), "",
      "2.0 UPDATE TEMPLATE v2.1 — WEBSITE TRICKS AUTO-APPLIED",
      cfg.tricksApplied.map(function (s) { return "- " + s; }).join("\n"),
      "Full library (220 tricks, GitHub + free options): tricks/ in Anything Maker 2.0.",
      "Update path: regenerate with Maker to pick up new template tricks; your content/config carry over.", "",
      "HONEST LABELS", "Sample data is labelled sample. Any AI chat here is a local",
      "demo brain unless you connect a cloud backend yourself; nothing here",
      "claims a backend it does not have.", "",
      "By Anonymous of Peace. Free to use. No payment needed, no upsells."
    ].join("\n") + "\n";
  }

  var FILE_ORDER = ["index.html", "design-tokens.css", "design-system.css", "components.css",
    "animations.css", "responsive.css", "accessibility.css", "theme.js", "navigation.js",
    "app.js", "favicon.svg", "accessible.txt", "site-config.json", "README.txt"];

  function generateSite(input) {
    var cfg = normalizeConfig(input);
    var files = {};
    files["design-tokens.css"] = tokensCss(cfg);
    files["design-system.css"] = systemCss(cfg);
    files["components.css"] = COMPONENTS_CSS;
    files["animations.css"] = ANIMATIONS_CSS;
    files["responsive.css"] = RESPONSIVE_CSS;
    files["accessibility.css"] = A11Y_CSS;
    files["theme.js"] = themeJs(cfg);
    files["navigation.js"] = navigationJs(cfg);
    files["app.js"] = "/* " + cfg.name + " — " + T.TYPES[cfg.type].label +
      " workspace module. No external calls. */\n(function(){\"use strict\";\n" +
      T.appJs(cfg.type) + "\n})();\n";
    files["favicon.svg"] = faviconSvg(cfg);
    files["accessible.txt"] = accessibleTxt(cfg);
    files["site-config.json"] = JSON.stringify(cfg, null, 2) + "\n";
    files["README.txt"] = readmeTxt(cfg, FILE_ORDER);
    files["index.html"] = buildIndex(cfg, FILE_ORDER.length);
    var ordered = {};
    FILE_ORDER.forEach(function (f) { ordered[f] = files[f]; });
    /* Preview: same page with CSS/JS inlined so an iframe srcdoc shows it whole. */
    var preview = ordered["index.html"];
    ["design-tokens.css", "design-system.css", "components.css", "animations.css",
     "responsive.css", "accessibility.css"].forEach(function (f) {
      preview = preview.replace('<link rel="stylesheet" href="' + f + '">',
        "<style>\n" + ordered[f] + "</style>");
    });
    ["theme.js", "navigation.js", "app.js"].forEach(function (f) {
      preview = preview.replace('<script src="' + f + '"></' + "script>",
        "<script>\n" + ordered[f] + "</" + "script>");
    });
    preview = preview.replace('<link rel="icon" href="favicon.svg" type="image/svg+xml">',
      '<link rel="icon" href="data:image/svg+xml,' + encodeURIComponent(ordered["favicon.svg"]) + '">');
    var acceptance = acceptanceCheck(cfg, ordered);
    var totalBytes = FILE_ORDER.reduce(function (n, f) { return n + byteLength(ordered[f]); }, 0);
    return { config: cfg, files: ordered, fileOrder: FILE_ORDER.slice(),
      previewHtml: preview, acceptance: acceptance,
      totals: { files: FILE_ORDER.length, bytes: totalBytes,
        acceptancePassed: acceptance.filter(function (a) { return a.pass; }).length,
        acceptanceTotal: acceptance.length } };
  }
  function byteLength(s) {
    return typeof TextEncoder !== "undefined" ? new TextEncoder().encode(s).length : s.length;
  }

  /* ---------------- 13-point acceptance check ---------------- */
  function count(re, s) { var m = s.match(re); return m ? m.length : 0; }
  function acceptanceCheck(cfg, files) {
    var html = files["index.html"] || "";
    var allCss = ["design-tokens.css", "design-system.css", "components.css",
      "animations.css", "responsive.css", "accessibility.css"]
      .map(function (f) { return files[f] || ""; }).join("\n");
    var allJs = ["theme.js", "navigation.js", "app.js"]
      .map(function (f) { return files[f] || ""; }).join("\n");
    var everything = Object.keys(files).map(function (f) { return files[f]; }).join("\n");
    var external = count(/https?:\/\//g, everything.replace(/http:\/\/www\.w3\.org\/2000\/svg/g, ""));
    var configOk = false;
    try { configOk = JSON.parse(files["site-config.json"]).slug === cfg.slug; } catch (e) {}
    function item(id, label, pass, evidence) { return { id: id, label: label, pass: !!pass, evidence: evidence }; }
    return [
      item(1, "Document basics: doctype, lang, charset, viewport",
        /^<!DOCTYPE html>/.test(html) && /<html lang="en"/.test(html) &&
        /charset="utf-8"/.test(html) && /name="viewport"/.test(html),
        "doctype+lang+charset+viewport present in index.html"),
      item(2, "Title, description, Open Graph, theme-color",
        /<title>.+<\/title>/.test(html) && /name="description"/.test(html) &&
        /property="og:title"/.test(html) && /name="theme-color"/.test(html),
        "title=\"" + cfg.name + " — " + T.TYPES[cfg.type].label + "\""),
      item(3, "Favicon (SVG infinity mark, personality colours)",
        /rel="icon" href="favicon\.svg"/.test(html) && (files["favicon.svg"] || "").indexOf(cfg.accent) !== -1 &&
        /stroke="url\(#g\)"/.test(files["favicon.svg"] || "") && html.indexOf("orbit-canvas") !== -1,
        "infinity favicon linked, accent " + cfg.accent + " inside, orbit hero present"),
      item(4, "Skip link, landmarks, aria labels",
        /class="skip" href="#main"/.test(html) && /<main id="main"/.test(html) &&
        /<header/.test(html) && /<footer/.test(html) && count(/aria-label=/g, html) >= 4,
        count(/aria-label=/g, html) + " aria-labels, header/main/footer landmarks"),
      item(5, "Keyboard focus + reduced-motion respected",
        /:focus-visible/.test(allCss) && /prefers-reduced-motion/.test(allCss),
        ":focus-visible ring + prefers-reduced-motion block in CSS"),
      item(6, "Dark/light toggle, remembered",
        /data-theme-toggle/.test(html) && /localStorage/.test(files["theme.js"] || "") &&
        /data-theme="light"/.test(allCss),
        "toggle button + localStorage jah2-theme + light token set"),
      item(7, "Responsive / mobile-first (breakpoints, mobile menu)",
        count(/@media \(max-width:/g, files["responsive.css"] || "") >= 3 &&
        /data-menu-btn/.test(html) && /nav-links\.open/.test(allCss),
        count(/@media \(max-width:/g, files["responsive.css"] || "") + " breakpoints + hamburger menu"),
      item(8, "Search " + (has(cfg, "search") ? "present and wired" : "off by owner choice"),
        has(cfg, "search") ? (/data-search/.test(html) && /runSearch/.test(allJs) &&
          count(/data-search-item/g, html) >= 3) : !/data-search=/.test(html),
        has(cfg, "search") ? count(/data-search-item/g, html) + " searchable items, live count"
          : "search disabled in site-config.json, absent from page"),
      item(9, "Help + settings " + (has(cfg, "help") || has(cfg, "settings") ? "dialogs wired" : "off by owner choice"),
        (has(cfg, "help") ? /id="help-dialog"/.test(html) : true) &&
        (has(cfg, "settings") ? /id="settings-dialog"/.test(html) && /data-setting-theme/.test(html) : true) &&
        /data-open-dialog/.test(allJs),
        "help=" + has(cfg, "help") + " settings=" + has(cfg, "settings") + ", dialog open/close code present"),
      item(10, "Working " + T.TYPES[cfg.type].label + " workspace module",
        html.indexOf('id="workspace"') !== -1 && (files["app.js"] || "").length > 400 &&
        /addEventListener/.test(files["app.js"] || ""),
        "app.js " + byteLength(files["app.js"] || "") + " bytes, " +
          count(/addEventListener/g, files["app.js"] || "") + " event handlers"),
      item(11, "Standalone: relative paths, no external calls, no secrets",
        external === 0 && !/(api[_-]?key|secret|password)\s*[:=]/i.test(everything),
        external + " external URLs (SVG namespace excluded), 0 secret-shaped strings"),
      item(12, "Accessible.txt + README + site-config.json (parses)",
        (files["accessible.txt"] || "").length > 200 && (files["README.txt"] || "").length > 200 && configOk &&
        (files["README.txt"] || "").indexOf("JAH-N Web Development Kit") !== -1,
        "accessible.txt " + byteLength(files["accessible.txt"] || "") + "B, config slug=" + cfg.slug),
      item(13, "Print " + (has(cfg, "print") ? "stylesheet" : "off by owner choice") +
          " + Anonymous of Peace + free footer",
        (has(cfg, "print") ? /@media print/.test(allCss) : !/@media print/.test(allCss)) &&
        /Anonymous of Peace/.test(html) && /Free to use/.test(html),
        "print=" + has(cfg, "print") + ", authorship + free-forever in footer")
    ];
  }

  /* ---------------- Pure-JS stored ZIP writer ---------------- */
  var CRC_TABLE = null;
  function crc32(bytes) {
    if (!CRC_TABLE) {
      CRC_TABLE = [];
      for (var n = 0; n < 256; n++) {
        var c = n;
        for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        CRC_TABLE[n] = c >>> 0;
      }
    }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++)
      crc = CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function makeZip(files, order) {
    var enc = new TextEncoder();
    var names = order || Object.keys(files);
    var chunks = [], central = [], offset = 0;
    var dosDate = ((2026 - 1980) << 9) | (12 << 5) | 20, dosTime = 0;
    names.forEach(function (name) {
      var nameBytes = enc.encode(name);
      var data = typeof files[name] === "string" ? enc.encode(files[name]) : files[name];
      var crc = crc32(data);
      var local = new DataView(new ArrayBuffer(30));
      local.setUint32(0, 0x04034b50, true); local.setUint16(4, 20, true);
      local.setUint16(6, 0x0800, true); local.setUint16(8, 0, true);
      local.setUint16(10, dosTime, true); local.setUint16(12, dosDate, true);
      local.setUint32(14, crc, true);
      local.setUint32(18, data.length, true); local.setUint32(22, data.length, true);
      local.setUint16(26, nameBytes.length, true); local.setUint16(28, 0, true);
      chunks.push(new Uint8Array(local.buffer), nameBytes, data);
      var cen = new DataView(new ArrayBuffer(46));
      cen.setUint32(0, 0x02014b50, true); cen.setUint16(4, 20, true);
      cen.setUint16(6, 20, true); cen.setUint16(8, 0x0800, true);
      cen.setUint16(10, 0, true); cen.setUint16(12, dosTime, true);
      cen.setUint16(14, dosDate, true); cen.setUint32(16, crc, true);
      cen.setUint32(20, data.length, true); cen.setUint32(24, data.length, true);
      cen.setUint16(28, nameBytes.length, true);
      cen.setUint32(42, offset, true);
      central.push(new Uint8Array(cen.buffer), nameBytes);
      offset += 30 + nameBytes.length + data.length;
    });
    var centralSize = central.reduce(function (n, c) { return n + c.length; }, 0);
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, names.length, true); end.setUint16(10, names.length, true);
    end.setUint32(12, centralSize, true); end.setUint32(16, offset, true);
    var all = chunks.concat(central, [new Uint8Array(end.buffer)]);
    var total = all.reduce(function (n, c) { return n + c.length; }, 0);
    var out = new Uint8Array(total), pos = 0;
    all.forEach(function (c) { out.set(c, pos); pos += c.length; });
    return out;
  }

  function parseConfig(text) {
    var raw = JSON.parse(text);
    if (!raw || typeof raw !== "object") throw new Error("Config must be a JSON object");
    return normalizeConfig(raw);
  }

  var api = { normalizeConfig: normalizeConfig, generateSite: generateSite,
    INFINITY_PATH: INFINITY_PATH, infinitySvg: infinitySvg,
    acceptanceCheck: acceptanceCheck, makeZip: makeZip, crc32: crc32,
    parseConfig: parseConfig, slugify: slugify, FEATURE_LABELS: FEATURE_LABELS,
    FILE_ORDER: FILE_ORDER, byteLength: byteLength };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.JAH_MAKER = api;
})(typeof window !== "undefined" ? window : globalThis);
