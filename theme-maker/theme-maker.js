/* Theme maker — design a theme, preview live, download tokens package. */
(function (root) {
  "use strict";
  function valid(c,f){return /^#[0-9a-fA-F]{6}$/.test(c||"")?c:f;}
  function makeTheme(opts){
    opts=opts||{};
    var t={name:opts.name||"My Theme",bg:valid(opts.bg,"#02081c"),card:valid(opts.card,"#0a1733"),
      accent:valid(opts.accent,"#2b8cff"),accent2:valid(opts.accent2,"#38e1ff"),gold:valid(opts.gold,"#f6b73c"),
      text:valid(opts.text,"#f4f6ff"),muted:valid(opts.muted,"#a7b0cc"),radius:Math.max(0,Math.min(36,+opts.radius||18))};
    var css="/* "+t.name+" — by Anonymous of Peace, free to use */\n:root{\n"
      +"--bg:"+t.bg+";--card:"+t.card+";--text:"+t.text+";--muted:"+t.muted+";\n"
      +"--accent:"+t.accent+";--accent2:"+t.accent2+";--gold:"+t.gold+";\n"
      +"--grad:linear-gradient(120deg,"+t.accent+","+t.accent2+" 55%,"+t.gold+");\n"
      +"--radius:"+t.radius+"px;--glass:rgba(255,255,255,.055);--glass-line:rgba(140,190,255,.22);\n"
      +"--font:system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;--tap:44px;\n}\n"
      +"@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\n";
    return {theme:t,css:css,files:{"theme.css":css,
      "theme.json":JSON.stringify({name:t.name,tokens:t,author:"Anonymous of Peace",free:true},null,2),
      "README.txt":t.name+"\nDrop theme.css into any Signature site, or pull tokens.json from the Maker design system.\nBy Anonymous of Peace. Free to use.\n"}};
  }
  var api={makeTheme:makeTheme};
  root.ThemeMaker=api;
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
