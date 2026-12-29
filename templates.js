/* Website Maker 2.0 — site types, personalities, template gallery, and the
   working type-specific workspace module baked into every generated site.
   Pure data + string builders: runs in browser and Node. No external calls. */
(function (root) {
  "use strict";
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  var TYPES = {
    database:   { label: "Database",   blurb: "Searchable, filterable record table with counts and sorting." },
    calculator: { label: "Calculator", blurb: "Working calculator with operations and a result history." },
    generator:  { label: "Generator",  blurb: "Deterministic generator: same input, same verified output." },
    ai:         { label: "AI Chat",    blurb: "Conversational chat shell. Local demo replies, honestly labelled." },
    lab:        { label: "Lab",        blurb: "Run a deterministic simulation and chart the results." },
    command:    { label: "Command",    blurb: "Command dashboard: KPI cards, charts, status, activity log." },
    math:       { label: "Math",       blurb: "Plot functions on canvas with live parameters." },
    tool:       { label: "Tool",       blurb: "Text tool: counts, case transforms, copy, clear." },
    docs:       { label: "Docs",       blurb: "Documentation with table of contents and section search." }
  };

  var PERSONALITIES = {
    "jah-n-boundless": { label: "JAH-N Boundless (navy / blue / gold)", accent: "#2b8cff", accent2: "#38e1ff", accent3: "#f6b73c" },
    singularity: { label: "Singularity (violet / cyan / pink)", accent: "#7c6cff", accent2: "#22d3ee", accent3: "#f472b6" },
    elf:         { label: "ELF Legal (navy / teal / gold)",     accent: "#1d4ed8", accent2: "#0ea5a4", accent3: "#d4a017" },
    lab:         { label: "Lab (cyan / green / lime)",          accent: "#0891b2", accent2: "#34d399", accent3: "#a3e635" },
    sunset:      { label: "Sunset (orange / red / purple)",     accent: "#f97316", accent2: "#ef4444", accent3: "#a855f7" },
    forest:      { label: "Forest (green / lime / teal)",       accent: "#16a34a", accent2: "#84cc16", accent3: "#14b8a6" },
    mono:        { label: "Mono (slate / silver)",              accent: "#64748b", accent2: "#94a3b8", accent3: "#cbd5e1" }
  };

  var ALL_FEATURES = ["search", "stats", "charts", "cards", "breadcrumbs", "help", "settings", "animations", "print", "keyboard"];
  function feats(off) { return ALL_FEATURES.filter(function (f) { return (off || []).indexOf(f) === -1; }); }

  var TEMPLATES = [
    { id: "db-archive",   name: "Archive Database",     type: "database",   personality: "singularity", description: "A searchable archive of records with categories, sorting and live counts.", features: feats([]) },
    { id: "db-catalog",   name: "Public Catalog",       type: "database",   personality: "mono",        description: "A clean public catalog anyone can search, filter and read in plain text.", features: feats(["charts"]) },
    { id: "calc-universal", name: "Universal Calculator", type: "calculator", personality: "singularity", description: "A fast calculator with history, built for everyday and scientific work.", features: feats(["charts", "cards"]) },
    { id: "calc-finance", name: "Money Calculator",     type: "calculator", personality: "forest",      description: "Work out amounts, percentages and totals with a clear result history.", features: feats([]) },
    { id: "gen-complete", name: "Complete-Set Generator", type: "generator", personality: "singularity", description: "Type a topic, get a deterministic complete-set plan you can copy.", features: feats([]) },
    { id: "gen-ideas",    name: "Idea Generator",       type: "generator",  personality: "sunset",      description: "Seeded idea generation: same seed, same ideas, every time.", features: feats(["charts"]) },
    { id: "ai-singularity", name: "Singularity Chat",   type: "ai",         personality: "singularity", description: "A conversational AI front door that answers first, then builds on yes.", features: feats(["charts"]) },
    { id: "ai-elf",       name: "Legal Aids Chat",      type: "ai",         personality: "elf",         description: "A calm intake chat that listens, organizes evidence and moves the ball.", features: feats(["charts", "cards"]) },
    { id: "lab-sim",      name: "Simulation Lab",       type: "lab",        personality: "lab",         description: "Run repeatable simulations, chart outcomes, read the statistics.", features: feats([]) },
    { id: "lab-experiment", name: "Experiment Bench",   type: "lab",        personality: "forest",      description: "Design an experiment, run trials, compare mean, min and max.", features: feats(["cards"]) },
    { id: "cmd-center",   name: "Command Center",       type: "command",    personality: "singularity", description: "One dashboard for status, charts, activity and next actions.", features: feats([]) },
    { id: "cmd-ops",      name: "Operations Board",     type: "command",    personality: "elf",         description: "Track work in progress with KPIs, a status board and an activity log.", features: feats(["cards"]) },
    { id: "math-plotter", name: "Function Plotter",     type: "math",       personality: "lab",         description: "Plot sine, parabola and exponential curves with live sliders.", features: feats(["cards"]) },
    { id: "math-explorer", name: "Math Explorer",       type: "math",       personality: "sunset",      description: "Explore how parameters change a curve, with exact readouts.", features: feats([]) },
    { id: "tool-text",    name: "Text Workshop",        type: "tool",       personality: "mono",        description: "Count, transform and copy text without sending it anywhere.", features: feats(["charts", "cards"]) },
    { id: "tool-writer",  name: "Writer's Tool",        type: "tool",       personality: "sunset",      description: "Draft, count words and reading time, fix case, copy clean text.", features: feats([]) },
    { id: "docs-handbook", name: "Handbook",            type: "docs",       personality: "elf",         description: "A readable handbook with contents, search and plain-text version.", features: feats(["charts"]) },
    { id: "docs-guide",   name: "Field Guide",          type: "docs",       personality: "forest",      description: "Step-by-step guide pages that work on any phone, free to use.", features: feats([]) }
  ];

  /* Verified ecosystem snapshot (2026-12-21) — main and live-shell match; labelled snapshot, never live. */
  var SNAPSHOT = { date: "2026-12-21", databasesMain: 88336, databasesLiveShell: 88336,
    websitesMain: 92247, recordsMain: 15215211, templates: 18, acceptanceChecks: 13,
    label: "Verified snapshot 2026-12-21 (not live) — main and live-shell match" };

  /* JAH-N Web Development Kit — resource-kit awareness. For each type: the
     smallest appropriate set chosen, why, and what is deliberately not added
     yet. Principles learned from the kit's library/inspiration lists; no
     library code copied, licensing checked before any adoption. */
  var KIT = "JAH-N Web Development Kit";
  var STACK_DECISIONS = {
    database:   { stack: ["Static HTML/CSS/JS", "JSON records in app.js", "Client search/filter/sort"],
      why: "Records read fast with zero backend and work on any static host; add MiniSearch/Fuse only when record count makes plain filtering slow, a grid library only for spreadsheet-grade editing.",
      notYet: "No database server, no AG Grid, no backend until writes/multi-user are real." },
    calculator: { stack: ["Static HTML/CSS/JS", "Vanilla arithmetic + history"],
      why: "A calculator is pure functions; vanilla JS is the smallest correct set and cannot break from a dependency.",
      notYet: "No math library until symbolic algebra is actually required." },
    generator:  { stack: ["Static HTML/CSS/JS", "Seeded PRNG (deterministic)"],
      why: "Same seed, same output, verifiable anywhere; determinism beats a framework here.",
      notYet: "No server generation until outputs must be stored or shared by URL." },
    ai:         { stack: ["Static chat shell (labelled local demo brain)", "Cloudflare Worker + encrypted server-side key ONLY when a cloud brain is connected"],
      why: "The shell works free and offline today; a real model needs a backend so the key never ships in public source — browser-only is never pretended to be a cloud AI.",
      notYet: "No key in the page, no fake cloud claim, no auth until accounts exist." },
    lab:        { stack: ["Static HTML/CSS/JS", "Canvas 2D chart", "Seeded trials"],
      why: "Canvas draws the simulation with no dependency; repeatable seeds make results checkable.",
      notYet: "No D3/Three.js until the visualisation outgrows 2D canvas." },
    command:    { stack: ["Static HTML/CSS/JS", "SVG/canvas KPI charts", "Local activity log"],
      why: "A dashboard over local/sample data needs no backend; charts are hand-drawn SVG so nothing external loads.",
      notYet: "No FullCalendar/AG Grid/React Flow until scheduling, grid editing or node graphs are the actual job." },
    math:       { stack: ["Static HTML/CSS/JS", "Canvas 2D plotter"],
      why: "Function plotting is canvas math; sliders re-plot instantly with exact readouts.",
      notYet: "No CAS/graphing library until symbolic work is required." },
    tool:       { stack: ["Static HTML/CSS/JS", "Local text processing only"],
      why: "Text never leaves the device — privacy by architecture, smallest possible set.",
      notYet: "No upload service (UploadThing/Uppy) until files must actually move." },
    docs:       { stack: ["Static HTML/CSS/JS", "In-page section search", "accessible.txt plain-text edition"],
      why: "Docs must read on any phone with no build step; plain text guarantees public-AI and screen-reader access.",
      notYet: "No docs framework/search service until page count makes in-page search insufficient (then MiniSearch first)." }
  };
  function stackDecision(type) {
    var d = STACK_DECISIONS[type] || STACK_DECISIONS.database;
    return { kit: KIT, type: type, stack: d.stack.slice(), why: d.why, notYet: d.notYet,
      rule: "Smallest appropriate set; do not install everything. Learn principles, never copy; licensing checked before adopting any library." };
  }

  /* Command palette: searchable templates + maker actions (pure, testable). */
  var COMMAND_ACTIONS = [
    { id: "go-builder", label: "Go to builder", hint: "action" },
    { id: "go-templates", label: "Go to template gallery", hint: "action" },
    { id: "go-acceptance", label: "Go to acceptance checklist", hint: "action" },
    { id: "download-zip", label: "Download site ZIP", hint: "action" },
    { id: "copy-index", label: "Copy index.html", hint: "action" },
    { id: "export-config", label: "Export config JSON", hint: "action" },
    { id: "copy-config", label: "Copy config JSON", hint: "action" },
    { id: "preview-phone", label: "Preview at phone width", hint: "action" },
    { id: "preview-full", label: "Preview at full width", hint: "action" },
    { id: "toggle-theme", label: "Toggle dark / light theme", hint: "action" },
    { id: "open-help", label: "Open help", hint: "action" }
  ];
  function searchCommands(query) {
    var q = String(query || "").trim().toLowerCase();
    var items = TEMPLATES.map(function (t) {
      return { kind: "template", id: t.id, label: "Use template: " + t.name,
        hint: TYPES[t.type].label + " template", keywords: (t.name + " " + t.type + " " + t.description).toLowerCase() };
    }).concat(COMMAND_ACTIONS.map(function (a) {
      return { kind: "action", id: a.id, label: a.label, hint: a.hint, keywords: a.label.toLowerCase() };
    }));
    if (!q) return items;
    return items.filter(function (i) {
      return q.split(/\s+/).every(function (w) { return i.keywords.indexOf(w) !== -1 || i.label.toLowerCase().indexOf(w) !== -1; });
    });
  }

  /* ---------- Workspace module HTML per type (ids prefixed m-) ---------- */
  function section(type, cfg) {
    var name = esc(cfg.name);
    switch (type) {
      case "database": return [
        '<div class="field"><label for="m-db-q">Search records</label>',
        '<input id="m-db-q" type="search" placeholder="Search the sample records…" autocomplete="off"></div>',
        '<div class="grid-2"><div class="field"><label for="m-db-cat">Category</label>',
        '<select id="m-db-cat"><option value="">All categories</option><option>Alpha</option><option>Beta</option><option>Gamma</option></select></div>',
        '<div class="field"><label>Order</label><button class="btn btn-ghost" id="m-db-sort" type="button">Sort by name: A–Z</button></div></div>',
        '<p class="muted" id="m-db-count" aria-live="polite"></p>',
        '<div class="table-wrap"><table><thead><tr><th>ID</th><th>Name</th><th>Category</th><th>Status</th></tr></thead>',
        '<tbody id="m-db-body"></tbody></table></div>',
        '<p class="muted">Sample records shown so the search, filter and sort can be tried at once. Replace them with your real records in app.js.</p>'
      ].join("\n");
      case "calculator": return [
        '<div class="grid-2"><div class="field"><label for="m-calc-a">First number</label>',
        '<input id="m-calc-a" type="number" step="any" value="12"></div>',
        '<div class="field"><label for="m-calc-b">Second number</label>',
        '<input id="m-calc-b" type="number" step="any" value="4"></div></div>',
        '<div class="field"><label for="m-calc-op">Operation</label><select id="m-calc-op">',
        '<option value="+">Add (+)</option><option value="-">Subtract (−)</option>',
        '<option value="*">Multiply (×)</option><option value="/">Divide (÷)</option>',
        '<option value="%">Remainder (%)</option><option value="^">Power (^)</option>',
        '<option value="pct">Percent of (a% of b)</option></select></div>',
        '<p><button class="btn btn-primary" id="m-calc-go" type="button">Calculate</button> ',
        '<button class="btn btn-ghost" id="m-calc-clear" type="button">Clear history</button></p>',
        '<div class="output" id="m-calc-out" aria-live="polite">Result appears here.</div>',
        '<h3 style="margin-top:24px">History</h3><ul id="m-calc-history" class="filelist"></ul>'
      ].join("\n");
      case "generator": return [
        '<div class="field"><label for="m-gen-topic">Topic</label>',
        '<input id="m-gen-topic" type="text" value="' + name + '" autocomplete="off"></div>',
        '<div class="field"><label for="m-gen-kind">Kind</label><select id="m-gen-kind">',
        '<option>Complete set</option><option>Database plan</option><option>Website plan</option><option>Idea list</option></select></div>',
        '<p><button class="btn btn-primary" id="m-gen-go" type="button">Generate</button> ',
        '<button class="btn btn-ghost" id="m-gen-copy" type="button">Copy output</button></p>',
        '<div class="output" id="m-gen-out" aria-live="polite">Press Generate. Same topic + kind always gives the same output.</div>'
      ].join("\n");
      case "ai": return [
        '<div class="chat-shell"><div class="chat-head"><div class="avatar" aria-hidden="true">AI</div>',
        '<div><b>' + name + '</b><span>Local demo brain — honest label, no cloud claim</span></div></div>',
        '<div class="chat-log" id="m-ai-log" aria-live="polite">',
        '<div class="msg ai">Hello. I am the local demo brain for ' + name + '. Ask me what this site does, or tap a chip. A cloud brain can be connected later; this demo never pretends to be one.</div></div>',
        '<div class="chips"><button class="chip" type="button" data-m-chip="What does this site do?">What does this site do?</button>',
        '<button class="chip" type="button" data-m-chip="Is it free?">Is it free?</button>',
        '<button class="chip" type="button" data-m-chip="Help">Help</button></div>',
        '<form class="composer" id="m-ai-form"><label class="sr-only" for="m-ai-input">Message</label>',
        '<input id="m-ai-input" type="text" placeholder="Type a message…" autocomplete="off">',
        '<button class="btn btn-primary" type="submit">Send</button></form></div>'
      ].join("\n");
      case "lab": return [
        '<div class="field"><label for="m-lab-var">Variable under test</label>',
        '<input id="m-lab-var" type="text" value="response time" autocomplete="off"></div>',
        '<div class="field"><label for="m-lab-trials">Trials: <span id="m-lab-trials-n">24</span></label>',
        '<input id="m-lab-trials" type="range" min="6" max="60" step="1" value="24"></div>',
        '<p><button class="btn btn-primary" id="m-lab-go" type="button">Run simulation</button></p>',
        '<canvas id="m-lab-canvas" width="880" height="300" role="img" aria-label="Bar chart of simulation trial results"></canvas>',
        '<div class="output" id="m-lab-out" aria-live="polite">Deterministic simulation: the same variable + trials always produce the same run, so results can be checked.</div>'
      ].join("\n");
      case "command": return [
        '<div class="stats" id="m-cmd-kpis">',
        '<div class="stat"><b id="m-cmd-k1">0</b><span>Tasks done (sample)</span></div>',
        '<div class="stat"><b id="m-cmd-k2">0</b><span>In progress (sample)</span></div>',
        '<div class="stat"><b id="m-cmd-k3">0</b><span>Queued (sample)</span></div>',
        '<div class="stat"><b id="m-cmd-k4">—</b><span>Health (sample)</span></div></div>',
        '<p><button class="btn btn-primary" id="m-cmd-tick" type="button">Advance one tick</button> ',
        '<button class="btn btn-ghost" id="m-cmd-reset" type="button">Reset</button></p>',
        '<div class="progress" role="progressbar" aria-label="Sample completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="m-cmd-bar-wrap"><i id="m-cmd-bar" style="width:0%"></i></div>',
        '<h3 style="margin-top:24px">Activity log</h3><ul id="m-cmd-log" class="filelist"></ul>',
        '<p class="muted">Sample dashboard data, labelled sample. Wire it to real data in app.js.</p>'
      ].join("\n");
      case "math": return [
        '<div class="field"><label for="m-math-fn">Function</label><select id="m-math-fn">',
        '<option value="sin">y = a · sin(b·x)</option><option value="parabola">y = a·x² + b</option>',
        '<option value="exp">y = a · e^(b·x/4)</option><option value="line">y = a·x + b</option></select></div>',
        '<div class="grid-2"><div class="field"><label for="m-math-a">a: <span id="m-math-a-n">1.0</span></label>',
        '<input id="m-math-a" type="range" min="-3" max="3" step="0.1" value="1"></div>',
        '<div class="field"><label for="m-math-b">b: <span id="m-math-b-n">1.0</span></label>',
        '<input id="m-math-b" type="range" min="-3" max="3" step="0.1" value="1"></div></div>',
        '<canvas id="m-math-canvas" width="880" height="380" role="img" aria-label="Graph of the selected function"></canvas>',
        '<div class="output" id="m-math-out" aria-live="polite"></div>'
      ].join("\n");
      case "tool": return [
        '<div class="field"><label for="m-tool-text">Your text (stays on this device)</label>',
        '<textarea id="m-tool-text" rows="7" placeholder="Paste or type text here…">The quick brown fox jumps over the lazy dog.</textarea></div>',
        '<p class="muted" id="m-tool-count" aria-live="polite"></p>',
        '<p><button class="btn btn-ghost btn-sm" type="button" data-m-tool="upper">UPPERCASE</button> ',
        '<button class="btn btn-ghost btn-sm" type="button" data-m-tool="lower">lowercase</button> ',
        '<button class="btn btn-ghost btn-sm" type="button" data-m-tool="title">Title Case</button> ',
        '<button class="btn btn-ghost btn-sm" type="button" data-m-tool="reverse">Reverse</button> ',
        '<button class="btn btn-primary btn-sm" type="button" id="m-tool-copy">Copy</button> ',
        '<button class="btn btn-ghost btn-sm" type="button" id="m-tool-clear">Clear</button></p>'
      ].join("\n");
      case "docs": return [
        '<div class="field"><label for="m-docs-q">Search these docs</label>',
        '<input id="m-docs-q" type="search" placeholder="Search sections…" autocomplete="off"></div>',
        '<p class="muted" id="m-docs-count" aria-live="polite"></p>',
        '<nav aria-label="Contents"><ul class="filelist">',
        '<li><a href="#m-doc-start">Getting started</a></li>',
        '<li><a href="#m-doc-use">How to use ' + name + '</a></li>',
        '<li><a href="#m-doc-access">Accessibility &amp; plain text</a></li>',
        '<li><a href="#m-doc-faq">Questions</a></li></ul></nav>',
        '<article data-m-doc id="m-doc-start"><h3>Getting started</h3><p>' + esc(cfg.description) + '</p><p>Everything runs in your browser. No account, no payment needed, free to use.</p></article>',
        '<article data-m-doc id="m-doc-use"><h3>How to use ' + name + '</h3><p>Use the navigation at the top, search with the search box, and switch dark or light with the theme button. Press / to jump to search.</p></article>',
        '<article data-m-doc id="m-doc-access"><h3>Accessibility &amp; plain text</h3><p>This site works with a keyboard, respects reduced-motion, and ships a plain-text version: <a href="accessible.txt">accessible.txt</a>.</p></article>',
        '<article data-m-doc id="m-doc-faq"><h3>Questions</h3><p>Is it free? Yes, free to use, no payment needed. Does it send my data anywhere? No — this static site has no backend and makes no external calls.</p></article>'
      ].join("\n");
      default: return "<p>Workspace</p>";
    }
  }

  /* ---------- Workspace module JS per type (plain browser JS, guarded) ---------- */
  var APP_JS = {
    database: [
      'var records=[',
      ' {id:"REC-001",name:"Alpha record one",cat:"Alpha",status:"Live"},',
      ' {id:"REC-002",name:"Alpha record two",cat:"Alpha",status:"Live"},',
      ' {id:"REC-003",name:"Beta record one",cat:"Beta",status:"Live"},',
      ' {id:"REC-004",name:"Beta record two",cat:"Beta",status:"Draft"},',
      ' {id:"REC-005",name:"Gamma record one",cat:"Gamma",status:"Live"},',
      ' {id:"REC-006",name:"Gamma record two",cat:"Gamma",status:"Live"},',
      ' {id:"REC-007",name:"Alpha record three",cat:"Alpha",status:"Draft"},',
      ' {id:"REC-008",name:"Beta record three",cat:"Beta",status:"Live"}];',
      'var q=document.getElementById("m-db-q"),cat=document.getElementById("m-db-cat"),',
      ' body=document.getElementById("m-db-body"),count=document.getElementById("m-db-count"),',
      ' sortBtn=document.getElementById("m-db-sort"),asc=true;',
      'function render(){var needle=q.value.trim().toLowerCase();',
      ' var rows=records.filter(function(r){return(!cat.value||r.cat===cat.value)&&',
      '  (!needle||(r.id+" "+r.name+" "+r.cat+" "+r.status).toLowerCase().indexOf(needle)!==-1);});',
      ' rows.sort(function(a,b){return asc?a.name.localeCompare(b.name):b.name.localeCompare(a.name);});',
      ' body.innerHTML=rows.map(function(r){return "<tr><td>"+r.id+"</td><td>"+r.name+"</td><td>"+r.cat+"</td><td>"+r.status+"</td></tr>";}).join("")',
      '  ||"<tr><td colspan=\\"4\\">No records match.</td></tr>";',
      ' count.textContent=rows.length+" of "+records.length+" sample records shown.";}',
      'q.addEventListener("input",render);cat.addEventListener("change",render);',
      'sortBtn.addEventListener("click",function(){asc=!asc;',
      ' sortBtn.textContent="Sort by name: "+(asc?"A–Z":"Z–A");render();});render();'
    ].join("\n"),
    calculator: [
      'var a=document.getElementById("m-calc-a"),b=document.getElementById("m-calc-b"),',
      ' op=document.getElementById("m-calc-op"),out=document.getElementById("m-calc-out"),',
      ' hist=document.getElementById("m-calc-history");',
      'function calc(x,y,o){switch(o){case "+":return x+y;case "-":return x-y;case "*":return x*y;',
      ' case "/":return y===0?NaN:x/y;case "%":return y===0?NaN:x%y;case "^":return Math.pow(x,y);',
      ' case "pct":return x/100*y;default:return NaN;}}',
      'document.getElementById("m-calc-go").addEventListener("click",function(){',
      ' var x=parseFloat(a.value),y=parseFloat(b.value);',
      ' if(isNaN(x)||isNaN(y)){out.textContent="Enter two numbers first.";return;}',
      ' var r=calc(x,y,op.value);',
      ' var line=x+" "+op.value+" "+y+" = "+(isNaN(r)?"undefined (check division by zero)":r);',
      ' out.textContent=line;var li=document.createElement("li");li.textContent=line;',
      ' hist.insertBefore(li,hist.firstChild);});',
      'document.getElementById("m-calc-clear").addEventListener("click",function(){',
      ' hist.innerHTML="";out.textContent="History cleared.";});'
    ].join("\n"),
    generator: [
      'var topic=document.getElementById("m-gen-topic"),kind=document.getElementById("m-gen-kind"),',
      ' out=document.getElementById("m-gen-out");',
      'function seedOf(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);',
      ' h=Math.imul(h,16777619);}return h>>>0;}',
      'document.getElementById("m-gen-go").addEventListener("click",function(){',
      ' var t=topic.value.trim()||"Untitled",seed=seedOf(t+"|"+kind.value);',
      ' out.textContent="GEN  seed="+seed+"  kind="+kind.value+"\\ntopic: "+t+',
      ' "\\n----------------------------------------"+',
      ' "\\n✓ public database      planned"+',
      ' "\\n✓ Signature database   planned"+',
      ' "\\n✓ website + accessible plain version"+',
      ' "\\n✓ AI spec              honest local demo"+',
      ' "\\n✓ generator            deterministic, seed above"+',
      ' "\\n✓ calculator           where one can be made"+',
      ' "\\nproof: same topic + kind = same seed = same output";});',
      'document.getElementById("m-gen-copy").addEventListener("click",function(){',
      ' if(window.jahCopy)window.jahCopy(out.textContent);});'
    ].join("\n"),
    ai: [
      'var log=document.getElementById("m-ai-log"),form=document.getElementById("m-ai-form"),',
      ' input=document.getElementById("m-ai-input");',
      'function add(text,who){var d=document.createElement("div");d.className="msg "+who;',
      ' d.textContent=text;log.appendChild(d);log.scrollTop=log.scrollHeight;}',
      'function reply(q){var s=q.toLowerCase();',
      ' if(s.indexOf("free")!==-1||s.indexOf("cost")!==-1)return "Free to use. No payment needed, no upsells, no account.";',
      ' if(s.indexOf("help")!==-1)return "Try the workspace below, the search box, or the help button (top right). Press / to search.";',
      ' if(s.indexOf("hello")!==-1||s.indexOf("hi")===0)return "Hello. Ask me what this site does, or whether it is free.";',
      ' if(s.indexOf("do")!==-1||s.indexOf("what")!==-1)return document.title+" — "+',
      '  (document.querySelector(".lede")?document.querySelector(".lede").textContent:"");',
      ' return "Understood: \\u201C"+q+"\\u201D. I am a local demo brain with honest limits; a connected cloud brain would answer in full here.";}',
      'form.addEventListener("submit",function(e){e.preventDefault();var v=input.value.trim();',
      ' if(!v)return;add(v,"me");input.value="";setTimeout(function(){add(reply(v),"ai");},300);});',
      'Array.prototype.forEach.call(document.querySelectorAll("[data-m-chip]"),function(c){',
      ' c.addEventListener("click",function(){add(c.getAttribute("data-m-chip"),"me");',
      '  setTimeout(function(){add(reply(c.getAttribute("data-m-chip")),"ai");},300);});});'
    ].join("\n"),
    lab: [
      'var varEl=document.getElementById("m-lab-var"),trials=document.getElementById("m-lab-trials"),',
      ' trialsN=document.getElementById("m-lab-trials-n"),out=document.getElementById("m-lab-out"),',
      ' canvas=document.getElementById("m-lab-canvas");',
      'trials.addEventListener("input",function(){trialsN.textContent=trials.value;});',
      'function seedOf(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);',
      ' h=Math.imul(h,16777619);}return h>>>0;}',
      'document.getElementById("m-lab-go").addEventListener("click",function(){',
      ' var n=parseInt(trials.value,10),seed=seedOf(varEl.value.trim()+"|"+n),vals=[];',
      ' for(var i=0;i<n;i++){seed=(Math.imul(seed,1103515245)+12345)>>>0;',
      '  vals.push(Math.round((seed%1000)/10*10)/10);}',
      ' var sum=vals.reduce(function(x,y){return x+y;},0),mean=sum/n;',
      ' var min=Math.min.apply(null,vals),max=Math.max.apply(null,vals);',
      ' var ctx=canvas.getContext("2d"),W=canvas.width,H=canvas.height;',
      ' ctx.clearRect(0,0,W,H);var bw=W/n;',
      ' vals.forEach(function(v,i){var h=v/100*(H-30);',
      '  ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue("--accent")||"#7c6cff";',
      '  ctx.fillRect(i*bw+2,H-h,bw-4,h);});',
      ' out.textContent="variable: "+varEl.value.trim()+"\\ntrials: "+n+',
      ' "\\nmean: "+mean.toFixed(2)+"  min: "+min.toFixed(1)+"  max: "+max.toFixed(1)+',
      ' "\\nfirst values: "+vals.slice(0,8).join(", ")+',
      ' "\\nproof: same variable + trials = same run";});'
    ].join("\n"),
    command: [
      'var state={done:0,doing:3,queued:9,tick:0};',
      'var log=document.getElementById("m-cmd-log");',
      'function render(msg){document.getElementById("m-cmd-k1").textContent=state.done;',
      ' document.getElementById("m-cmd-k2").textContent=state.doing;',
      ' document.getElementById("m-cmd-k3").textContent=state.queued;',
      ' var total=state.done+state.doing+state.queued;',
      ' var pct=total?Math.round(state.done/total*100):100;',
      ' document.getElementById("m-cmd-k4").textContent=pct+"% done";',
      ' document.getElementById("m-cmd-bar").style.width=pct+"%";',
      ' document.getElementById("m-cmd-bar-wrap").setAttribute("aria-valuenow",pct);',
      ' if(msg){var li=document.createElement("li");li.textContent=msg;',
      '  log.insertBefore(li,log.firstChild);}}',
      'document.getElementById("m-cmd-tick").addEventListener("click",function(){',
      ' state.tick++;',
      ' if(state.doing>0){state.doing--;state.done++;}',
      ' if(state.queued>0&&state.doing<3){state.queued--;state.doing++;}',
      ' render("Tick "+state.tick+": done="+state.done+" doing="+state.doing+" queued="+state.queued);});',
      'document.getElementById("m-cmd-reset").addEventListener("click",function(){',
      ' state={done:0,doing:3,queued:9,tick:0};log.innerHTML="";render("Reset to sample start.");});',
      'render("Dashboard ready (sample data).");'
    ].join("\n"),
    math: [
      'var fn=document.getElementById("m-math-fn"),a=document.getElementById("m-math-a"),',
      ' b=document.getElementById("m-math-b"),out=document.getElementById("m-math-out"),',
      ' canvas=document.getElementById("m-math-canvas");',
      'function f(x,av,bv){switch(fn.value){case "sin":return av*Math.sin(bv*x);',
      ' case "parabola":return av*x*x/4+bv;case "exp":return av*Math.exp(bv*x/4);',
      ' default:return av*x+bv;}}',
      'function draw(){var av=parseFloat(a.value),bv=parseFloat(b.value);',
      ' document.getElementById("m-math-a-n").textContent=av.toFixed(1);',
      ' document.getElementById("m-math-b-n").textContent=bv.toFixed(1);',
      ' var ctx=canvas.getContext("2d"),W=canvas.width,H=canvas.height;',
      ' ctx.clearRect(0,0,W,H);',
      ' ctx.strokeStyle="rgba(140,150,190,.45)";ctx.lineWidth=1;',
      ' ctx.beginPath();ctx.moveTo(0,H/2);ctx.lineTo(W,H/2);',
      ' ctx.moveTo(W/2,0);ctx.lineTo(W/2,H);ctx.stroke();',
      ' ctx.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue("--accent2")||"#22d3ee";',
      ' ctx.lineWidth=3;ctx.beginPath();',
      ' for(var px=0;px<=W;px++){var x=(px/W-0.5)*10,y=f(x,av,bv);',
      '  var py=H/2-y*(H/8);if(px===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);}',
      ' ctx.stroke();',
      ' out.textContent="f(0)="+f(0,av,bv).toFixed(3)+"  f(1)="+f(1,av,bv).toFixed(3)+',
      ' "  f(2)="+f(2,av,bv).toFixed(3)+"   (a="+av.toFixed(1)+", b="+bv.toFixed(1)+")";}',
      '[fn,a,b].forEach(function(el){el.addEventListener("input",draw);',
      ' el.addEventListener("change",draw);});draw();'
    ].join("\n"),
    tool: [
      'var text=document.getElementById("m-tool-text"),count=document.getElementById("m-tool-count");',
      'function render(){var v=text.value;',
      ' var words=v.trim()?v.trim().split(/\\s+/).length:0;',
      ' var mins=Math.max(1,Math.round(words/200));',
      ' count.textContent=words+" words · "+v.length+" characters · about "+mins+" min read";}',
      'text.addEventListener("input",render);render();',
      'Array.prototype.forEach.call(document.querySelectorAll("[data-m-tool]"),function(btn){',
      ' btn.addEventListener("click",function(){var mode=btn.getAttribute("data-m-tool");',
      '  if(mode==="upper")text.value=text.value.toUpperCase();',
      '  if(mode==="lower")text.value=text.value.toLowerCase();',
      '  if(mode==="title")text.value=text.value.toLowerCase().replace(/\\b\\w/g,',
      '   function(c){return c.toUpperCase();});',
      '  if(mode==="reverse")text.value=text.value.split("").reverse().join("");',
      '  render();});});',
      'document.getElementById("m-tool-copy").addEventListener("click",function(){',
      ' if(window.jahCopy)window.jahCopy(text.value);});',
      'document.getElementById("m-tool-clear").addEventListener("click",function(){',
      ' text.value="";render();text.focus();});'
    ].join("\n"),
    docs: [
      'var q=document.getElementById("m-docs-q"),count=document.getElementById("m-docs-count");',
      'q.addEventListener("input",function(){var needle=q.value.trim().toLowerCase(),shown=0;',
      ' Array.prototype.forEach.call(document.querySelectorAll("[data-m-doc]"),function(s){',
      '  var hit=!needle||s.textContent.toLowerCase().indexOf(needle)!==-1;',
      '  s.style.display=hit?"":"none";if(hit)shown++;});',
      ' count.textContent=needle?shown+" section(s) match.":"";});'
    ].join("\n")
  };


  /* Visual templates for the Maker 2.0 design system (all 2.0 sites; normal +
     phone forms too). Router auto-selects per subject/domain on create —
     utilized on create, never just listed. Navy/blue/gold family throughout. */
  var VISUAL_TEMPLATES = [
    { id:"aurora-glass", name:"Aurora Glass", hero:"aurora", layout:"bento",
      accent:"#2b8cff", accent2:"#38e1ff", accent3:"#f6b73c",
      domains:["general","website","platform","ecosystem","anything"], types:["database","ai","docs","tool"],
      blurb:"Glass bento over aurora navy/blue/gold — the flagship default." },
    { id:"neon-grid", name:"Neon Grid", hero:"grid", layout:"dashboard",
      accent:"#2563eb", accent2:"#22d3ee", accent3:"#f5c542",
      domains:["tech","software","code","developer","command","ops","security","data","dashboard","system"], types:["command","tool","database"],
      blurb:"Neon grid dashboard for technical and command subjects." },
    { id:"orbit-mission", name:"Orbit Mission", hero:"orbit", layout:"dashboard",
      accent:"#1d4ed8", accent2:"#38bdf8", accent3:"#fbbf24",
      domains:["space","mission","aerospace","satellite","orbit","astronomy","rocket","nasa"], types:["lab","command","database"],
      blurb:"Orbit rings and mission telemetry for space subjects." },
    { id:"ledger-gold", name:"Ledger Gold", hero:"rings", layout:"editorial",
      accent:"#123a7a", accent2:"#0ea5a4", accent3:"#d4a017",
      domains:["legal","law","finance","money","bank","tax","court","contract","insurance","accounting"], types:["docs","calculator","ai"],
      blurb:"Calm editorial ledger with gold rules for legal/finance." },
    { id:"lab-spectrum", name:"Lab Spectrum", hero:"waves", layout:"lab",
      accent:"#0891b2", accent2:"#34d399", accent3:"#f6b73c",
      domains:["science","lab","math","physics","chemistry","biology","experiment","research","engineering"], types:["lab","math","calculator"],
      blurb:"Spectrum waves and instrument panels for science/math." },
    { id:"market-bento", name:"Market Bento", hero:"aurora", layout:"bento",
      accent:"#2563eb", accent2:"#f59e0b", accent3:"#38bdf8",
      domains:["shop","store","market","commerce","product","restaurant","food","booking","travel","hotel"], types:["database","tool","generator"],
      blurb:"Warm bento shelves for commerce and hospitality." },
    { id:"clinic-calm", name:"Clinic Calm", hero:"waves", layout:"editorial",
      accent:"#0e7490", accent2:"#38bdf8", accent3:"#f5c542",
      domains:["health","clinic","care","wellness","nursing","therapy","medical"], types:["docs","ai","tool"],
      blurb:"Calm waves, large type, gentle contrast for care subjects." },
    { id:"studio-canvas", name:"Studio Canvas", hero:"aurora", layout:"bento",
      accent:"#7c6cff", accent2:"#38e1ff", accent3:"#f6b73c",
      domains:["art","design","music","story","creative","photo","video","game","studio"], types:["generator","tool","docs"],
      blurb:"Canvas aurora and studio bento for creative subjects." },
    { id:"archive-ledger", name:"Archive Ledger", hero:"grid", layout:"editorial",
      accent:"#1e40af", accent2:"#93c5fd", accent3:"#f5c542",
      domains:["archive","history","library","catalog","records","dictionary","wiki","patent","museum"], types:["database","docs"],
      blurb:"Archive grid and ledger rows for records and history." },
    { id:"chat-nebula", name:"Chat Nebula", hero:"orbit", layout:"chat",
      accent:"#2b8cff", accent2:"#a78bfa", accent3:"#f6b73c",
      domains:["ai","chat","assistant","agent","singularity","brain","intelligence"], types:["ai"],
      blurb:"Nebula chat front door for AI subjects." },
    { id:"field-guide", name:"Field Guide", hero:"waves", layout:"editorial",
      accent:"#166534", accent2:"#38bdf8", accent3:"#f5c542",
      domains:["education","learn","school","guide","nature","garden","farm","kids","lesson"], types:["docs","tool","lab"],
      blurb:"Field-guide editorial for learning and nature." },
    { id:"maker-forge", name:"Maker Forge", hero:"grid", layout:"bento",
      accent:"#b45309", accent2:"#38bdf8", accent3:"#f6b73c",
      domains:["maker","build","generator","calculator","workshop","craft","repair","forge"], types:["generator","calculator","tool"],
      blurb:"Forge grid and tool bento for makers and generators." }
  ];
  function pickVisualTemplate(subject, type) {
    var hay = String(subject || "").toLowerCase();
    var best = VISUAL_TEMPLATES[0], bestScore = 0, why = "default flagship (no domain match)";
    VISUAL_TEMPLATES.forEach(function (t) {
      var score = 0, hits = [];
      t.domains.forEach(function (d) { if (hay.indexOf(d) !== -1) { score += 3; hits.push(d); } });
      if (type && t.types.indexOf(type) !== -1) score += 1;
      if (score > bestScore) { best = t; bestScore = score;
        why = hits.length ? "domain match: " + hits.join(", ") : "type match: " + type; }
    });
    return { template: best, score: bestScore, why: why,
      rule: "auto-selected per subject/domain on create; picker can override; normal + 2.0 + phone forms" };
  }

  /* Future Design System: 48 templates (12 archetypes x 4 modes), live at
     design-system/future/. Router auto-selects per subject on create;
     picker can override any of the 48 (plus 12 classic = 60 selectable). */
  var FUTURE_TEMPLATES = [
    { id:"T01-hero-service-aurora-glass", name:"Hero Service \u2014 Aurora Glass", archetype:"hero-service", mode:"aurora-glass", palette:"jobs", hero:"aurora-glass", layout:"hero-service", accent:"#22C55E", accent2:"#86EFAC", accent3:"#FFC94D", blurb:"Give -> Get hero, one action, proof strip; aurora mesh + glass panels" },
    { id:"T02-hero-service-neon-grid", name:"Hero Service \u2014 Neon Grid", archetype:"hero-service", mode:"neon-grid", palette:"jobs", hero:"neon-grid", layout:"hero-service", accent:"#22C55E", accent2:"#86EFAC", accent3:"#FFC94D", blurb:"Give -> Get hero, one action, proof strip; grid floor + neon edges" },
    { id:"T03-hero-service-starfield-orbit", name:"Hero Service \u2014 Starfield Orbit", archetype:"hero-service", mode:"starfield-orbit", palette:"jobs", hero:"starfield-orbit", layout:"hero-service", accent:"#22C55E", accent2:"#86EFAC", accent3:"#FFC94D", blurb:"Give -> Get hero, one action, proof strip; canvas stars + orbit rings SVG" },
    { id:"T04-hero-service-gradient-mesh", name:"Hero Service \u2014 Gradient Mesh", archetype:"hero-service", mode:"gradient-mesh", palette:"jobs", hero:"gradient-mesh", layout:"hero-service", accent:"#22C55E", accent2:"#86EFAC", accent3:"#FFC94D", blurb:"Give -> Get hero, one action, proof strip; 5-blob mesh, clay-soft cards" },
    { id:"T05-bento-hub-aurora-glass", name:"Bento Hub \u2014 Aurora Glass", archetype:"bento-hub", mode:"aurora-glass", palette:"master", hero:"aurora-glass", layout:"bento-hub", accent:"#2E7CF6", accent2:"#6EE7FF", accent3:"#FFC94D", blurb:"Bento grid hierarchy, size=importance; aurora mesh + glass panels" },
    { id:"T06-bento-hub-neon-grid", name:"Bento Hub \u2014 Neon Grid", archetype:"bento-hub", mode:"neon-grid", palette:"master", hero:"neon-grid", layout:"bento-hub", accent:"#2E7CF6", accent2:"#6EE7FF", accent3:"#FFC94D", blurb:"Bento grid hierarchy, size=importance; grid floor + neon edges" },
    { id:"T07-bento-hub-starfield-orbit", name:"Bento Hub \u2014 Starfield Orbit", archetype:"bento-hub", mode:"starfield-orbit", palette:"master", hero:"starfield-orbit", layout:"bento-hub", accent:"#2E7CF6", accent2:"#6EE7FF", accent3:"#FFC94D", blurb:"Bento grid hierarchy, size=importance; canvas stars + orbit rings SVG" },
    { id:"T08-bento-hub-gradient-mesh", name:"Bento Hub \u2014 Gradient Mesh", archetype:"bento-hub", mode:"gradient-mesh", palette:"master", hero:"gradient-mesh", layout:"bento-hub", accent:"#2E7CF6", accent2:"#6EE7FF", accent3:"#FFC94D", blurb:"Bento grid hierarchy, size=importance; 5-blob mesh, clay-soft cards" },
    { id:"T09-catalog-archive-aurora-glass", name:"Catalog Archive \u2014 Aurora Glass", archetype:"catalog-archive", mode:"aurora-glass", palette:"databases", hero:"aurora-glass", layout:"catalog-archive", accent:"#14B8A6", accent2:"#5EEAD4", accent3:"#FFC94D", blurb:"Collapsible A-Z catalog last, search first; aurora mesh + glass panels" },
    { id:"T10-catalog-archive-neon-grid", name:"Catalog Archive \u2014 Neon Grid", archetype:"catalog-archive", mode:"neon-grid", palette:"databases", hero:"neon-grid", layout:"catalog-archive", accent:"#14B8A6", accent2:"#5EEAD4", accent3:"#FFC94D", blurb:"Collapsible A-Z catalog last, search first; grid floor + neon edges" },
    { id:"T11-catalog-archive-starfield-orbit", name:"Catalog Archive \u2014 Starfield Orbit", archetype:"catalog-archive", mode:"starfield-orbit", palette:"databases", hero:"starfield-orbit", layout:"catalog-archive", accent:"#14B8A6", accent2:"#5EEAD4", accent3:"#FFC94D", blurb:"Collapsible A-Z catalog last, search first; canvas stars + orbit rings SVG" },
    { id:"T12-catalog-archive-gradient-mesh", name:"Catalog Archive \u2014 Gradient Mesh", archetype:"catalog-archive", mode:"gradient-mesh", palette:"databases", hero:"gradient-mesh", layout:"catalog-archive", accent:"#14B8A6", accent2:"#5EEAD4", accent3:"#FFC94D", blurb:"Collapsible A-Z catalog last, search first; 5-blob mesh, clay-soft cards" },
    { id:"T13-generator-studio-aurora-glass", name:"Generator Studio \u2014 Aurora Glass", archetype:"generator-studio", mode:"aurora-glass", palette:"maker", hero:"aurora-glass", layout:"generator-studio", accent:"#3B82F6", accent2:"#A78BFA", accent3:"#FFC94D", blurb:"Controls left, live preview, export; aurora mesh + glass panels" },
    { id:"T14-generator-studio-neon-grid", name:"Generator Studio \u2014 Neon Grid", archetype:"generator-studio", mode:"neon-grid", palette:"maker", hero:"neon-grid", layout:"generator-studio", accent:"#3B82F6", accent2:"#A78BFA", accent3:"#FFC94D", blurb:"Controls left, live preview, export; grid floor + neon edges" },
    { id:"T15-generator-studio-starfield-orbit", name:"Generator Studio \u2014 Starfield Orbit", archetype:"generator-studio", mode:"starfield-orbit", palette:"maker", hero:"starfield-orbit", layout:"generator-studio", accent:"#3B82F6", accent2:"#A78BFA", accent3:"#FFC94D", blurb:"Controls left, live preview, export; canvas stars + orbit rings SVG" },
    { id:"T16-generator-studio-gradient-mesh", name:"Generator Studio \u2014 Gradient Mesh", archetype:"generator-studio", mode:"gradient-mesh", palette:"maker", hero:"gradient-mesh", layout:"generator-studio", accent:"#3B82F6", accent2:"#A78BFA", accent3:"#FFC94D", blurb:"Controls left, live preview, export; 5-blob mesh, clay-soft cards" },
    { id:"T17-ai-chat-aurora-glass", name:"AI Chat Console \u2014 Aurora Glass", archetype:"ai-chat", mode:"aurora-glass", palette:"singularity", hero:"aurora-glass", layout:"ai-chat", accent:"#2563EB", accent2:"#22D3EE", accent3:"#FFD166", blurb:"Chat-first, solver panel, sources drawer; aurora mesh + glass panels" },
    { id:"T18-ai-chat-neon-grid", name:"AI Chat Console \u2014 Neon Grid", archetype:"ai-chat", mode:"neon-grid", palette:"singularity", hero:"neon-grid", layout:"ai-chat", accent:"#2563EB", accent2:"#22D3EE", accent3:"#FFD166", blurb:"Chat-first, solver panel, sources drawer; grid floor + neon edges" },
    { id:"T19-ai-chat-starfield-orbit", name:"AI Chat Console \u2014 Starfield Orbit", archetype:"ai-chat", mode:"starfield-orbit", palette:"singularity", hero:"starfield-orbit", layout:"ai-chat", accent:"#2563EB", accent2:"#22D3EE", accent3:"#FFD166", blurb:"Chat-first, solver panel, sources drawer; canvas stars + orbit rings SVG" },
    { id:"T20-ai-chat-gradient-mesh", name:"AI Chat Console \u2014 Gradient Mesh", archetype:"ai-chat", mode:"gradient-mesh", palette:"singularity", hero:"gradient-mesh", layout:"ai-chat", accent:"#2563EB", accent2:"#22D3EE", accent3:"#FFD166", blurb:"Chat-first, solver panel, sources drawer; 5-blob mesh, clay-soft cards" },
    { id:"T21-dashboard-aurora-glass", name:"Data Dashboard \u2014 Aurora Glass", archetype:"dashboard", mode:"aurora-glass", palette:"databases", hero:"aurora-glass", layout:"dashboard", accent:"#14B8A6", accent2:"#5EEAD4", accent3:"#FFC94D", blurb:"KPI bento, charts, map, timeline; aurora mesh + glass panels" },
    { id:"T22-dashboard-neon-grid", name:"Data Dashboard \u2014 Neon Grid", archetype:"dashboard", mode:"neon-grid", palette:"databases", hero:"neon-grid", layout:"dashboard", accent:"#14B8A6", accent2:"#5EEAD4", accent3:"#FFC94D", blurb:"KPI bento, charts, map, timeline; grid floor + neon edges" },
    { id:"T23-dashboard-starfield-orbit", name:"Data Dashboard \u2014 Starfield Orbit", archetype:"dashboard", mode:"starfield-orbit", palette:"databases", hero:"starfield-orbit", layout:"dashboard", accent:"#14B8A6", accent2:"#5EEAD4", accent3:"#FFC94D", blurb:"KPI bento, charts, map, timeline; canvas stars + orbit rings SVG" },
    { id:"T24-dashboard-gradient-mesh", name:"Data Dashboard \u2014 Gradient Mesh", archetype:"dashboard", mode:"gradient-mesh", palette:"databases", hero:"gradient-mesh", layout:"dashboard", accent:"#14B8A6", accent2:"#5EEAD4", accent3:"#FFC94D", blurb:"KPI bento, charts, map, timeline; 5-blob mesh, clay-soft cards" },
    { id:"T25-editorial-aurora-glass", name:"Editorial Article \u2014 Aurora Glass", archetype:"editorial", mode:"aurora-glass", palette:"dictionary", hero:"aurora-glass", layout:"editorial", accent:"#E8C476", accent2:"#FDE68A", accent3:"#6EE7FF", blurb:"Kinetic type, pull-quote, timeline; aurora mesh + glass panels" },
    { id:"T26-editorial-neon-grid", name:"Editorial Article \u2014 Neon Grid", archetype:"editorial", mode:"neon-grid", palette:"dictionary", hero:"neon-grid", layout:"editorial", accent:"#E8C476", accent2:"#FDE68A", accent3:"#6EE7FF", blurb:"Kinetic type, pull-quote, timeline; grid floor + neon edges" },
    { id:"T27-editorial-starfield-orbit", name:"Editorial Article \u2014 Starfield Orbit", archetype:"editorial", mode:"starfield-orbit", palette:"dictionary", hero:"starfield-orbit", layout:"editorial", accent:"#E8C476", accent2:"#FDE68A", accent3:"#6EE7FF", blurb:"Kinetic type, pull-quote, timeline; canvas stars + orbit rings SVG" },
    { id:"T28-editorial-gradient-mesh", name:"Editorial Article \u2014 Gradient Mesh", archetype:"editorial", mode:"gradient-mesh", palette:"dictionary", hero:"gradient-mesh", layout:"editorial", accent:"#E8C476", accent2:"#FDE68A", accent3:"#6EE7FF", blurb:"Kinetic type, pull-quote, timeline; 5-blob mesh, clay-soft cards" },
    { id:"T29-product-aurora-glass", name:"Product / Store \u2014 Aurora Glass", archetype:"product", mode:"aurora-glass", palette:"commerce", hero:"aurora-glass", layout:"product", accent:"#EC4899", accent2:"#F9A8D4", accent3:"#FFC94D", blurb:"Cover poster, specs, free-use CTA; aurora mesh + glass panels" },
    { id:"T30-product-neon-grid", name:"Product / Store \u2014 Neon Grid", archetype:"product", mode:"neon-grid", palette:"commerce", hero:"neon-grid", layout:"product", accent:"#EC4899", accent2:"#F9A8D4", accent3:"#FFC94D", blurb:"Cover poster, specs, free-use CTA; grid floor + neon edges" },
    { id:"T31-product-starfield-orbit", name:"Product / Store \u2014 Starfield Orbit", archetype:"product", mode:"starfield-orbit", palette:"commerce", hero:"starfield-orbit", layout:"product", accent:"#EC4899", accent2:"#F9A8D4", accent3:"#FFC94D", blurb:"Cover poster, specs, free-use CTA; canvas stars + orbit rings SVG" },
    { id:"T32-product-gradient-mesh", name:"Product / Store \u2014 Gradient Mesh", archetype:"product", mode:"gradient-mesh", palette:"commerce", hero:"gradient-mesh", layout:"product", accent:"#EC4899", accent2:"#F9A8D4", accent3:"#FFC94D", blurb:"Cover poster, specs, free-use CTA; 5-blob mesh, clay-soft cards" },
    { id:"T33-calculator-aurora-glass", name:"Calculator Tool \u2014 Aurora Glass", archetype:"calculator", mode:"aurora-glass", palette:"math", hero:"aurora-glass", layout:"calculator", accent:"#38BDF8", accent2:"#A5F3FC", accent3:"#FFC94D", blurb:"Inputs, live result, worked steps; aurora mesh + glass panels" },
    { id:"T34-calculator-neon-grid", name:"Calculator Tool \u2014 Neon Grid", archetype:"calculator", mode:"neon-grid", palette:"math", hero:"neon-grid", layout:"calculator", accent:"#38BDF8", accent2:"#A5F3FC", accent3:"#FFC94D", blurb:"Inputs, live result, worked steps; grid floor + neon edges" },
    { id:"T35-calculator-starfield-orbit", name:"Calculator Tool \u2014 Starfield Orbit", archetype:"calculator", mode:"starfield-orbit", palette:"math", hero:"starfield-orbit", layout:"calculator", accent:"#38BDF8", accent2:"#A5F3FC", accent3:"#FFC94D", blurb:"Inputs, live result, worked steps; canvas stars + orbit rings SVG" },
    { id:"T36-calculator-gradient-mesh", name:"Calculator Tool \u2014 Gradient Mesh", archetype:"calculator", mode:"gradient-mesh", palette:"math", hero:"gradient-mesh", layout:"calculator", accent:"#38BDF8", accent2:"#A5F3FC", accent3:"#FFC94D", blurb:"Inputs, live result, worked steps; 5-blob mesh, clay-soft cards" },
    { id:"T37-map-explorer-aurora-glass", name:"Map Explorer \u2014 Aurora Glass", archetype:"map-explorer", mode:"aurora-glass", palette:"space", hero:"aurora-glass", layout:"map-explorer", accent:"#6366F1", accent2:"#C4B5FD", accent3:"#FFD166", blurb:"Schematic node map + list sync; aurora mesh + glass panels" },
    { id:"T38-map-explorer-neon-grid", name:"Map Explorer \u2014 Neon Grid", archetype:"map-explorer", mode:"neon-grid", palette:"space", hero:"neon-grid", layout:"map-explorer", accent:"#6366F1", accent2:"#C4B5FD", accent3:"#FFD166", blurb:"Schematic node map + list sync; grid floor + neon edges" },
    { id:"T39-map-explorer-starfield-orbit", name:"Map Explorer \u2014 Starfield Orbit", archetype:"map-explorer", mode:"starfield-orbit", palette:"space", hero:"starfield-orbit", layout:"map-explorer", accent:"#6366F1", accent2:"#C4B5FD", accent3:"#FFD166", blurb:"Schematic node map + list sync; canvas stars + orbit rings SVG" },
    { id:"T40-map-explorer-gradient-mesh", name:"Map Explorer \u2014 Gradient Mesh", archetype:"map-explorer", mode:"gradient-mesh", palette:"space", hero:"gradient-mesh", layout:"map-explorer", accent:"#6366F1", accent2:"#C4B5FD", accent3:"#FFD166", blurb:"Schematic node map + list sync; 5-blob mesh, clay-soft cards" },
    { id:"T41-timeline-story-aurora-glass", name:"Timeline Story \u2014 Aurora Glass", archetype:"timeline-story", mode:"aurora-glass", palette:"history", hero:"aurora-glass", layout:"timeline-story", accent:"#D97706", accent2:"#FCD34D", accent3:"#6EE7FF", blurb:"Scroll scenes, dated milestones; aurora mesh + glass panels" },
    { id:"T42-timeline-story-neon-grid", name:"Timeline Story \u2014 Neon Grid", archetype:"timeline-story", mode:"neon-grid", palette:"history", hero:"neon-grid", layout:"timeline-story", accent:"#D97706", accent2:"#FCD34D", accent3:"#6EE7FF", blurb:"Scroll scenes, dated milestones; grid floor + neon edges" },
    { id:"T43-timeline-story-starfield-orbit", name:"Timeline Story \u2014 Starfield Orbit", archetype:"timeline-story", mode:"starfield-orbit", palette:"history", hero:"starfield-orbit", layout:"timeline-story", accent:"#D97706", accent2:"#FCD34D", accent3:"#6EE7FF", blurb:"Scroll scenes, dated milestones; canvas stars + orbit rings SVG" },
    { id:"T44-timeline-story-gradient-mesh", name:"Timeline Story \u2014 Gradient Mesh", archetype:"timeline-story", mode:"gradient-mesh", palette:"history", hero:"gradient-mesh", layout:"timeline-story", accent:"#D97706", accent2:"#FCD34D", accent3:"#6EE7FF", blurb:"Scroll scenes, dated milestones; 5-blob mesh, clay-soft cards" },
    { id:"T45-phone-app-aurora-glass", name:"Phone App Shell \u2014 Aurora Glass", archetype:"phone-app", mode:"aurora-glass", palette:"master", hero:"aurora-glass", layout:"phone-app", accent:"#2E7CF6", accent2:"#6EE7FF", accent3:"#FFC94D", blurb:"Bottom nav, 48px targets, cards stack; aurora mesh + glass panels" },
    { id:"T46-phone-app-neon-grid", name:"Phone App Shell \u2014 Neon Grid", archetype:"phone-app", mode:"neon-grid", palette:"master", hero:"neon-grid", layout:"phone-app", accent:"#2E7CF6", accent2:"#6EE7FF", accent3:"#FFC94D", blurb:"Bottom nav, 48px targets, cards stack; grid floor + neon edges" },
    { id:"T47-phone-app-starfield-orbit", name:"Phone App Shell \u2014 Starfield Orbit", archetype:"phone-app", mode:"starfield-orbit", palette:"master", hero:"starfield-orbit", layout:"phone-app", accent:"#2E7CF6", accent2:"#6EE7FF", accent3:"#FFC94D", blurb:"Bottom nav, 48px targets, cards stack; canvas stars + orbit rings SVG" },
    { id:"T48-phone-app-gradient-mesh", name:"Phone App Shell \u2014 Gradient Mesh", archetype:"phone-app", mode:"gradient-mesh", palette:"master", hero:"gradient-mesh", layout:"phone-app", accent:"#2E7CF6", accent2:"#6EE7FF", accent3:"#FFC94D", blurb:"Bottom nav, 48px targets, cards stack; 5-blob mesh, clay-soft cards" }
  ];
  var FUTURE_RULES = [
    [/math|calculat|algebra|geometry|proof|equation/i,"calculator","math"],
    [/legal|law|court|elf|case|attorney/i,"ai-chat","legal"],
    [/patent|spec|invention/i,"catalog-archive","patents"],
    [/dictionar|wiki|encycloped|definition|word/i,"editorial","dictionary"],
    [/database|archive|records|library|catalog/i,"catalog-archive","databases"],
    [/maker|build|create|design|theme|template/i,"generator-studio","maker"],
    [/singularity|brain|ai model|agent|router/i,"ai-chat","singularity"],
    [/job|service|hire|profession|nurse|plumber/i,"hero-service","jobs"],
    [/health|medical|clinic|care/i,"hero-service","health"],
    [/space|star|orbit|planet|astronom/i,"map-explorer","space"],
    [/science|lab|physics|chem|biolog/i,"dashboard","science"],
    [/school|learn|course|education|teach/i,"bento-hub","education"],
    [/shop|store|product|commerce|buy/i,"product","commerce"],
    [/music|song|audio/i,"product","music"],
    [/history|timeline|story|chronicle/i,"timeline-story","history"],
    [/map|place|city|travel|geo/i,"map-explorer","space"],
    [/chart|data|statistic|dashboard|analytics/i,"dashboard","databases"],
    [/phone|mobile|app/i,"phone-app","master"],
    [/generat|speck|spec maker/i,"generator-studio","maker"],
    [/home|hub|portal|front door|network/i,"bento-hub","master"]
  ];
  function pickFutureTemplate(subject, form) {
    var text = String(subject || "").toLowerCase(), best = FUTURE_TEMPLATES[0], bestScore = -1;
    FUTURE_TEMPLATES.forEach(function (t) {
      var s = 0;
      FUTURE_RULES.forEach(function (r) {
        if (r[0].test(text)) { if (t.archetype === r[1]) s += 50; if (t.palette === r[2]) s += 30; }
      });
      if (form === "phone" && t.archetype === "phone-app") s += 40;
      if (form === "2.0" && (t.mode === "aurora-glass" || t.mode === "starfield-orbit")) s += 12;
      if (form === "normal" && t.mode === "gradient-mesh") s += 8;
      var h = 0; for (var i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
      s += ((h + parseInt(t.id.slice(1, 3), 10)) % 7) / 10;
      if (s > bestScore) { bestScore = s; best = t; }
    });
    var palId = best.palette;
    FUTURE_RULES.forEach(function (r) { if (r[0].test(text)) palId = r[2]; });
    return { template: best, score: bestScore, palette: palId,
      why: "future router: archetype=" + best.archetype + " mode=" + best.mode + " palette=" + palId,
      rule: "auto-selected per subject/domain on create; picker can override; normal + 2.0 + phone + accessible forms" };
  }
  /* X4 intelligence/workability/usability — utilized-on-create defaults.
     Every created site/skill ships these checks on, not as a list to admire. */
  var UTILIZED_ON_CREATE = [
    "visual template auto-selected per subject/domain (router, override in picker; 12 classic + 48 future = 60)",
    "future design template auto-selected per subject (48 templates, design-system/future/, picker override)",
    "skill router picks top skills for the subject (never loads all)",
    "service-first first screen: Give -> Get + one action, plain language",
    "normal + 2.0 + phone app forms; accessible plain text beside every page",
    "own normal database pair (public+Signature) + 2.0 database pair + DB AI + database website",
    "generator independent but linked (own normal+2.0+phone+database forms)",
    "linked to master Singularity AI; registry entry for coordinator patch",
    "usability checks: 48px targets, keyboard, focus ring, reduced-motion, contrast, screen-reader labels",
    "intelligence checks: intent routing, retrieval with citations, fact labels, confidence honesty, error recovery",
    "workability checks: executed tests, acceptance evidence, offline/PWA, export/import, undo where state changes",
    "privacy: on-device by default, no secrets in public source, export and erase",
    "honest labels: sample/generated/measured/simulator kept apart; targets not claims"
  ];

  var api = { esc: esc, TYPES: TYPES, PERSONALITIES: PERSONALITIES, TEMPLATES: TEMPLATES,
    ALL_FEATURES: ALL_FEATURES, SNAPSHOT: SNAPSHOT, KIT: KIT,
    STACK_DECISIONS: STACK_DECISIONS, stackDecision: stackDecision,
    COMMAND_ACTIONS: COMMAND_ACTIONS, searchCommands: searchCommands,
    VISUAL_TEMPLATES: VISUAL_TEMPLATES, pickVisualTemplate: pickVisualTemplate,
    FUTURE_TEMPLATES: FUTURE_TEMPLATES, pickFutureTemplate: pickFutureTemplate,
    UTILIZED_ON_CREATE: UTILIZED_ON_CREATE,
    section: section, appJs: function (t) { return APP_JS[t] || ""; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.JAH_TEMPLATES = api;
})(typeof window !== "undefined" ? window : globalThis);
