/* Signature Image + 3D/Holographic Studios — on-device engines.
   Honest label: procedural SVG/canvas art + software 3D on this device.
   Cloud AI image (nano-banana-grade target) is READY FOR TAP, not connected.
   No fake generation claim. By Anonymous of Peace. Free to use. */
"use strict";
(function(root){
function hashStr(s){var h=2166136261;s=String(s||"boundless");for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function rng(seed){var a=hashStr(seed)||1;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
var PALETTES={
 "boundless":{name:"Boundless navy/blue/gold",bg:["#02081c","#0a2a6b","#123a8f"],a:"#38e1ff",b:"#2b8cff",c:"#f6b73c",d:"#9b6bff",ink:"#f4f6ff"},
 "aurora":{name:"Aurora neon",bg:["#03121f","#063a4a","#0b6b5a"],a:"#4dffc3",b:"#38e1ff",c:"#c6ff6b",d:"#9b6bff",ink:"#effff8"},
 "sunset":{name:"Sunset poster",bg:["#1a0533","#6b1145","#c73e5a"],a:"#ffb35c",b:"#ff5ea8",c:"#ffe29a",d:"#7b2ff7",ink:"#fff6ec"},
 "gold-noir":{name:"Gold noir luxury",bg:["#070707","#1c1608","#3a2c0d"],a:"#f6b73c",b:"#ffe29a",c:"#c98f1b",d:"#fff3d6",ink:"#fff8e7"},
 "candy":{name:"Candy pop",bg:["#2b0a4a","#7b2ff7","#ff5ea8"],a:"#ffe29a",b:"#4dffc3",c:"#ffffff",d:"#38e1ff",ink:"#ffffff"},
 "forest":{name:"Deep forest",bg:["#04150d","#0b3a24","#14663f"],a:"#9fe870",b:"#4dffc3",c:"#f6e27a",d:"#38e1ff",ink:"#f2fff4"},
 "ice":{name:"Ice holographic",bg:["#02101f","#063a5a","#0a6b8f"],a:"#b8f4ff",b:"#38e1ff",c:"#ffffff",d:"#9b6bff",ink:"#f0fbff"},
 "ember":{name:"Ember forge",bg:["#170402","#4a0f04","#8f2a0a"],a:"#ffb35c",b:"#ff6b35",c:"#ffe29a",d:"#c73e5a",ink:"#fff4e8"},
 "mono":{name:"Mono ink",bg:["#0a0a0a","#222222","#444444"],a:"#ffffff",b:"#bbbbbb",c:"#f6b73c",d:"#777777",ink:"#ffffff"},
 "paper":{name:"Paper risograph",bg:["#f4ead8","#efe0c3","#e8d3a8"],a:"#c73e5a",b:"#1c4a8f",c:"#e07b2a",d:"#14663f",ink:"#1a1a2e"}
};
var STYLES=["aurora","cosmic","neon-city","landscape","poster","cover","thumbnail","logo-mark","bauhaus","risograph","holographic","abstract"];
var FORMATS={"square":[1080,1080],"poster":[1080,1620],"cover":[1600,2400],"thumbnail":[1280,720],"story":[1080,1920],"banner":[1920,640],"wide":[1920,1080]};
function autoStyle(prompt){
 var p=String(prompt||"").toLowerCase();
 var rules=[[/thumb|youtube|video|click/,"thumbnail"],[/book|novel|cover|album|music/,"cover"],
 [/logo|brand|icon|mark|emblem/,"logo-mark"],[/city|neon|street|tokyo|cyber/,"neon-city"],
 [/hologram|holographic|projection/,"holographic"],[/space|star|galaxy|cosmic|planet|orbit|moon/,"cosmic"],[/mountain|forest|sea|ocean|sunset|nature|landscape/,"landscape"],
 [/bauhaus|geometric|swiss|grid/,"bauhaus"],
 [/riso|print|zine|retro|vintage/,"risograph"],[/poster|event|concert|festival|flyer/,"poster"],
 [/aurora|northern|sky|dream|magic/,"aurora"]];
 for(var i=0;i<rules.length;i++)if(rules[i][0].test(p))return rules[i][1];
 return "abstract";
}
function autoPalette(prompt,style){
 var p=String(prompt||"").toLowerCase();
 if(/gold|luxury|royal|premium/.test(p))return"gold-noir";
 if(/sunset|warm|love|romance/.test(p))return"sunset";
 if(/forest|nature|green|garden/.test(p))return"forest";
 if(/ice|winter|hologram|crystal/.test(p))return"ice";
 if(/fire|ember|forge|dragon/.test(p))return"ember";
 if(style==="risograph")return"paper";
 if(style==="aurora")return"aurora";
 if(style==="thumbnail")return"candy";
 return"boundless";
}
function wrapText(text,max){var words=String(text||"").trim().split(/\s+/).filter(Boolean),lines=[],cur="";
 words.forEach(function(w){if((cur+" "+w).trim().length>max&&cur){lines.push(cur);cur=w;}else cur=(cur+" "+w).trim();});
 if(cur)lines.push(cur);return lines.slice(0,4);}
function makeSVG(o){
 o=o||{};var prompt=o.prompt||"Boundless light over a new world";
 var style=o.style&&o.style!=="auto"?o.style:autoStyle(prompt);
 var pal=PALETTES[o.palette&&o.palette!=="auto"?o.palette:autoPalette(prompt,style)]||PALETTES.boundless;
 var fmt=FORMATS[o.format]||FORMATS.square,W=fmt[0],H=fmt[1];
 var seed=(o.seed!=null?o.seed:hashStr(prompt+style));
 var R=rng(prompt+"|"+style+"|"+seed);
 var headline=(o.headline||"").trim()||wrapText(prompt,18).slice(0,2).join(" ")||"BOUNDLESS";
 var sub=(o.sub||"").trim();
 var cx=W/2,cy=H*0.42,uid="g"+(hashStr(prompt+seed)%99999);
 var s=[];
 s.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+" "+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+esc(headline)+'">');
 s.push("<title>"+esc(headline)+"</title><desc>Procedural on-device artwork. Prompt: "+esc(prompt)+". Style "+style+".</desc>");
 s.push("<defs>");
 s.push('<linearGradient id="'+uid+'bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+pal.bg[0]+'"/><stop offset=".55" stop-color="'+pal.bg[1]+'"/><stop offset="1" stop-color="'+pal.bg[2]+'"/></linearGradient>');
 s.push('<radialGradient id="'+uid+'glow"><stop offset="0" stop-color="'+pal.a+'" stop-opacity=".95"/><stop offset=".45" stop-color="'+pal.b+'" stop-opacity=".45"/><stop offset="1" stop-color="'+pal.b+'" stop-opacity="0"/></radialGradient>');
 s.push('<linearGradient id="'+uid+'txt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="'+pal.ink+'"/><stop offset=".6" stop-color="'+pal.a+'"/><stop offset="1" stop-color="'+pal.c+'"/></linearGradient>');
 s.push('<filter id="'+uid+'soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="'+Math.round(W*0.045)+'"/></filter>');
 s.push("</defs>");
 s.push('<rect width="'+W+'" height="'+H+'" fill="url(#'+uid+'bg)"/>');
 /* aurora ribbons / nebula blobs */
 for(var i=0;i<5;i++){var bx=W*(0.12+R()*0.76),by=H*(0.08+R()*0.5),br=W*(0.22+R()*0.3);
  s.push('<circle cx="'+bx.toFixed(0)+'" cy="'+by.toFixed(0)+'" r="'+br.toFixed(0)+'" fill="url(#'+uid+'glow)" opacity="'+(0.35+R()*0.4).toFixed(2)+'" filter="url(#'+uid+'soft)"/>');}
 for(var rI=0;rI<3;rI++){var y0=H*(0.14+rI*0.09),amp=H*(0.05+R()*0.05),col=[pal.a,pal.d,pal.c][rI];
  var d="M -50 "+y0.toFixed(0);
  for(var x=0;x<=4;x++){d+=" Q "+(W*(x/4+0.12)).toFixed(0)+" "+(y0+(x%2?-amp:amp)).toFixed(0)+" "+(W*((x+1)/4)).toFixed(0)+" "+(y0+(R()-0.5)*amp).toFixed(0);}
  s.push('<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+Math.round(W*0.035)+'" stroke-linecap="round" opacity=".28" filter="url(#'+uid+'soft)"/>');}
 /* stars / grain */
 var stars=Math.round(90*(o.complexity||1));
 for(var st=0;st<stars;st++){s.push('<circle cx="'+(R()*W).toFixed(0)+'" cy="'+(R()*H*0.85).toFixed(0)+'" r="'+(0.8+R()*2.6).toFixed(1)+'" fill="'+pal.ink+'" opacity="'+(0.25+R()*0.7).toFixed(2)+'"/>');}
 /* main motif per style */
 if(style==="cosmic"||style==="holographic"||style==="abstract"||style==="aurora"){
  var pr=W*0.21;
  s.push('<circle cx="'+cx+'" cy="'+cy+'" r="'+(pr*1.9).toFixed(0)+'" fill="url(#'+uid+'glow)" opacity=".8"/>');
  s.push('<circle cx="'+cx+'" cy="'+cy+'" r="'+pr.toFixed(0)+'" fill="'+pal.bg[1]+'" stroke="'+pal.a+'" stroke-width="'+Math.max(3,W*0.006)+'"/>');
  s.push('<ellipse cx="'+(cx-pr*0.35).toFixed(0)+'" cy="'+(cy-pr*0.4).toFixed(0)+'" rx="'+(pr*0.55).toFixed(0)+'" ry="'+(pr*0.32).toFixed(0)+'" fill="'+pal.a+'" opacity=".35"/>');
  for(var ring=0;ring<3;ring++){s.push('<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+(pr*(1.35+ring*0.32)).toFixed(0)+'" ry="'+(pr*(0.42+ring*0.13)).toFixed(0)+'" fill="none" stroke="'+[pal.c,pal.a,pal.d][ring]+'" stroke-width="'+Math.max(3,W*0.007)+'" opacity="'+(0.95-ring*0.22)+'" transform="rotate(-18 '+cx+" "+cy+')"/>');}
  if(style==="holographic"){for(var scan=0;scan<14;scan++){var sy=cy-pr+scan*(2*pr/13);
    s.push('<line x1="'+(cx-pr*1.5).toFixed(0)+'" y1="'+sy.toFixed(0)+'" x2="'+(cx+pr*1.5).toFixed(0)+'" y2="'+sy.toFixed(0)+'" stroke="'+pal.a+'" stroke-width="2" opacity=".35"/>');}
   s.push('<path d="M '+(cx-pr*0.7).toFixed(0)+" "+(H*0.92)+" L "+cx+" "+(cy+pr*1.1).toFixed(0)+" L "+(cx+pr*0.7).toFixed(0)+" "+(H*0.92)+'" fill="'+pal.a+'" opacity=".14"/>');}
 }
 if(style==="neon-city"){
  s.push('<circle cx="'+(W*0.78)+'" cy="'+(H*0.2)+'" r="'+(W*0.09)+'" fill="'+pal.c+'" opacity=".95"/>');
  for(var layer=0;layer<2;layer++){var base=H*(0.86-layer*0.05),x2=-20;
   while(x2<W){var bw=W*(0.05+R()*0.07),bh=H*(0.18+R()*0.38)*(layer?0.75:1);
    s.push('<rect x="'+x2.toFixed(0)+'" y="'+(base-bh).toFixed(0)+'" width="'+bw.toFixed(0)+'" height="'+bh.toFixed(0)+'" fill="'+(layer?pal.bg[0]:"#050a1e")+'" stroke="'+(layer?pal.d:pal.a)+'" stroke-width="2" opacity="'+(layer?0.85:1)+'"/>');
    for(var wn=0;wn<14;wn++){if(R()>0.45)s.push('<rect x="'+(x2+6+R()*(bw-16)).toFixed(0)+'" y="'+(base-bh+8+R()*(bh-20)).toFixed(0)+'" width="7" height="10" fill="'+(R()>0.5?pal.c:pal.a)+'" opacity=".9"/>');}
    x2+=bw+6;}}
  s.push('<rect y="'+(H*0.86)+'" width="'+W+'" height="'+(H*0.14)+'" fill="#02040f" opacity=".85"/>');
  for(var rf=0;rf<26;rf++){s.push('<rect x="'+(R()*W).toFixed(0)+'" y="'+(H*0.87+R()*H*0.11).toFixed(0)+'" width="'+(20+R()*70).toFixed(0)+'" height="4" fill="'+(R()>0.5?pal.a:pal.c)+'" opacity=".5"/>');}
 }
 if(style==="landscape"){
  s.push('<circle cx="'+(W*0.72)+'" cy="'+(H*0.26)+'" r="'+(W*0.11)+'" fill="'+pal.c+'"/>');
  s.push('<circle cx="'+(W*0.72)+'" cy="'+(H*0.26)+'" r="'+(W*0.2)+'" fill="url(#'+uid+'glow)"/>');
  for(var m=0;m<3;m++){var mb=H*(0.58+m*0.13),pts="0,"+H+" 0,"+mb.toFixed(0);
   for(var px=0;px<=8;px++){pts+=" "+(W*px/8).toFixed(0)+","+(mb-(R()*H*0.16+H*0.03)*(m===2?0.5:1)).toFixed(0);}
   pts+=" "+W+","+H;
   s.push('<polygon points="'+pts+'" fill="'+[pal.bg[2],pal.bg[1],pal.bg[0]][m]+'" opacity="'+(0.75+m*0.12)+'"/>');
   s.push('<polyline points="'+pts.split(" ").slice(1,-1).join(" ")+'" fill="none" stroke="'+pal.a+'" stroke-width="3" opacity=".55"/>');}
 }
 if(style==="bauhaus"||style==="risograph"||style==="poster"||style==="cover"||style==="thumbnail"){
  var cols=[pal.a,pal.b,pal.c,pal.d,pal.ink];
  for(var sh=0;sh<9;sh++){var sx=W*(0.08+R()*0.84),sy2=H*(0.1+R()*0.55),sr=W*(0.05+R()*0.13),kind=sh%3;
   if(kind===0)s.push('<circle cx="'+sx.toFixed(0)+'" cy="'+sy2.toFixed(0)+'" r="'+sr.toFixed(0)+'" fill="'+cols[sh%5]+'" opacity=".88"/>');
   else if(kind===1)s.push('<rect x="'+(sx-sr).toFixed(0)+'" y="'+(sy2-sr*0.7).toFixed(0)+'" width="'+(sr*2).toFixed(0)+'" height="'+(sr*1.4).toFixed(0)+'" fill="'+cols[sh%5]+'" opacity=".82" transform="rotate('+(R()*50-25).toFixed(0)+" "+sx.toFixed(0)+" "+sy2.toFixed(0)+')"/>');
   else s.push('<polygon points="'+sx.toFixed(0)+","+(sy2-sr).toFixed(0)+" "+(sx+sr).toFixed(0)+","+(sy2+sr).toFixed(0)+" "+(sx-sr).toFixed(0)+","+(sy2+sr).toFixed(0)+'" fill="'+cols[sh%5]+'" opacity=".85"/>');}
  s.push('<circle cx="'+cx+'" cy="'+cy+'" r="'+(W*0.16)+'" fill="none" stroke="'+pal.ink+'" stroke-width="'+Math.max(6,W*0.012)+'"/>');
  s.push('<circle cx="'+cx+'" cy="'+cy+'" r="'+(W*0.055)+'" fill="'+pal.c+'"/>');
 }
 if(style==="logo-mark"){
  var lr=W*0.24;
  s.push('<circle cx="'+cx+'" cy="'+cy+'" r="'+(lr*1.25).toFixed(0)+'" fill="none" stroke="url(#'+uid+'txt)" stroke-width="'+Math.max(8,W*0.016)+'"/>');
  s.push('<path d="M '+(cx-lr*0.75).toFixed(0)+" "+cy+" C "+(cx-lr*0.4).toFixed(0)+" "+(cy-lr*0.85).toFixed(0)+", "+(cx-lr*0.05).toFixed(0)+" "+(cy+lr*0.85).toFixed(0)+", "+(cx+lr*0.35).toFixed(0)+" "+(cy+lr*0.55).toFixed(0)+" C "+(cx+lr*0.75).toFixed(0)+" "+(cy+lr*0.25).toFixed(0)+", "+(cx+lr*0.75).toFixed(0)+" "+(cy-lr*0.55).toFixed(0)+", "+(cx+lr*0.35).toFixed(0)+" "+(cy-lr*0.55).toFixed(0)+" C "+(cx-lr*0.05).toFixed(0)+" "+(cy-lr*0.55).toFixed(0)+", "+(cx-lr*0.4).toFixed(0)+" "+(cy+lr*0.85).toFixed(0)+", "+(cx-lr*0.75).toFixed(0)+" "+cy+'" fill="none" stroke="url(#'+uid+'txt)" stroke-width="'+Math.max(10,W*0.022)+'" stroke-linecap="round"/>');
 }
 /* vignette + frame */
 s.push('<rect width="'+W+'" height="'+H+'" fill="none" stroke="'+pal.a+'" stroke-opacity=".45" stroke-width="'+Math.max(3,W*0.005)+'"/>');
 s.push('<rect x="'+(W*0.035)+'" y="'+(H*0.03)+'" width="'+(W*0.93)+'" height="'+(H*0.94)+'" fill="none" stroke="'+pal.ink+'" stroke-opacity=".22" stroke-width="2"/>');
 /* typography */
 var lines=wrapText(headline.toUpperCase(),style==="thumbnail"?12:16);
 var fs=Math.min(W*0.115,(W*0.92)/(Math.max.apply(null,lines.map(function(l){return l.length;}))*0.62))*(o.textScale||1);
 fs=Math.max(34,fs);
 var ty=H*(style==="thumbnail"?0.78:0.8);
 s.push('<rect x="'+(W*0.06)+'" y="'+(ty-fs*1.15)+'" width="'+(W*0.88)+'" height="'+(fs*lines.length*1.12+ (sub?fs*0.75:fs*0.3))+'" rx="24" fill="#01040f" opacity="'+(style==="paper"||pal===PALETTES.paper?0.12:0.42)+'"/>');
 lines.forEach(function(l,i){
  s.push('<text x="'+cx+'" y="'+(ty+i*fs*1.08).toFixed(0)+'" text-anchor="middle" font-family="system-ui,Arial,sans-serif" font-weight="900" letter-spacing="1" font-size="'+fs.toFixed(0)+'" fill="url(#'+uid+'txt)">'+esc(l)+"</text>");});
 if(sub)s.push('<text x="'+cx+'" y="'+(ty+lines.length*fs*1.08+fs*0.42).toFixed(0)+'" text-anchor="middle" font-family="system-ui,Arial,sans-serif" font-weight="600" font-size="'+(fs*0.34).toFixed(0)+'" fill="'+pal.ink+'" opacity=".92">'+esc(sub)+"</text>");
 s.push('<text x="'+(W*0.07)+'" y="'+(H*0.065)+'" font-family="system-ui,Arial,sans-serif" font-weight="800" font-size="'+Math.max(20,W*0.024)+'" letter-spacing="4" fill="'+pal.ink+'" opacity=".85">SIGNATURE</text>');
 s.push('<text x="'+(W*0.93)+'" y="'+(H*0.065)+'" text-anchor="end" font-family="system-ui,Arial,sans-serif" font-weight="700" font-size="'+Math.max(18,W*0.02)+'" fill="'+pal.c+'">'+esc(style.toUpperCase())+"</text>");
 s.push("</svg>");
 return s.join("\n");
}
function cloudBrief(o){
 o=o||{};var style=o.style&&o.style!=="auto"?o.style:autoStyle(o.prompt);
 return ["CLOUD AI IMAGE BRIEF — READY FOR TAP (not connected yet; nothing was sent anywhere)",
 "Target quality: nano-banana-grade editing/generation when the owner connects a provider backend.",
 "Keep: subject identity, exact headline text in quotes, palette, composition.",
 "Change: "+(o.prompt||""),
 'Title (exact text): "'+(o.headline||"")+'"',
 "Framing: "+(o.format||"square")+" format, safe margins, one dominant subject, readable at phone size.",
 "Style: "+style+" · Palette: "+(o.palette||"auto")+" · Seed: "+(o.seed==null?"auto":o.seed),
 "Edit rules: change only what is named; preserve the rest; transparent-background version too; export PNG + layered SVG if the provider supports it.",
 "Honest label: on-device procedural art works now. Cloud generation needs the owner's provider tap/key in a backend — never a key in this page."].join("\n");
}
/* ---- 3D meshes ---- */
function mesh(name){
 var V=[],F=[];
 function quad(a,b,c,d){F.push([a,b,c]);F.push([a,c,d]);}
 if(name==="cube"){V=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
  quad(0,1,2,3);quad(5,4,7,6);quad(4,0,3,7);quad(1,5,6,2);quad(3,2,6,7);quad(4,5,1,0);}
 else if(name==="pyramid"){V=[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1],[0,1.2,0]];
  quad(3,2,1,0);F.push([0,1,4],[1,2,4],[2,3,4],[3,0,4]);}
 else if(name==="icosahedron"){var t=(1+Math.sqrt(5))/2;
  V=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]]
   .map(function(v){var l=Math.hypot(v[0],v[1],v[2])*0.72;return[v[0]/l,v[1]/l,v[2]/l];});
  F=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];}
 else if(name==="torus"||name==="sphere"){
  var nu=name==="torus"?28:24,nv=name==="torus"?16:16;
  for(var i=0;i<=nu;i++)for(var j=0;j<=nv;j++){var u=i/nu*Math.PI*2,v=j/nv*Math.PI*2;
   if(name==="torus"){var Rr=1.05,rr=0.42;V.push([(Rr+rr*Math.cos(v))*Math.cos(u),(Rr+rr*Math.cos(v))*Math.sin(u),rr*Math.sin(v)]);}
   else{var ph=j/nv*Math.PI;V.push([1.25*Math.sin(ph)*Math.cos(u),1.25*Math.cos(ph),1.25*Math.sin(ph)*Math.sin(u)]);}}
  for(var a=0;a<nu;a++)for(var b=0;b<nv;b++){var p=a*(nv+1)+b,q=(a+1)*(nv+1)+b;quad(p,q,q+1,p+1);}}
 else if(name==="helix"){ /* DNA-ish double helix as small octahedra chain */
  var base=mesh("icosahedron");
  for(var k=0;k<22;k++){var ang=k*0.55,y=-1.25+k*0.12;
   [[Math.cos(ang)*0.75,y,Math.sin(ang)*0.75],[-Math.cos(ang)*0.75,y,-Math.sin(ang)*0.75]].forEach(function(c){
    var off=V.length;base.vertices.forEach(function(v){V.push([c[0]+v[0]*0.16,c[1]+v[1]*0.16,c[2]+v[2]*0.16]);});
    base.faces.forEach(function(f){F.push([f[0]+off,f[1]+off,f[2]+off]);});});}}
 else if(name==="galaxy"){var R=rng("galaxy");
  for(var g=0;g<260;g++){var arm=g%3,dist=Math.pow(R(),0.6)*1.5,ang2=arm*2.09+dist*2.4+(R()-0.5)*0.5;
   V.push([Math.cos(ang2)*dist,(R()-0.5)*0.22*(1.6-dist),Math.sin(ang2)*dist]);}
  F=[];}
 else return mesh("icosahedron");
 return{vertices:V,faces:F};
}
function objExport(name){
 var m=mesh(name),out=["# Signature 3D/Holographic Studio — "+name,"# On-device procedural mesh. Free to use. Format guide: GLB web/AR, OBJ widest support, STL printing."];
 m.vertices.forEach(function(v){out.push("v "+v.map(function(n){return n.toFixed(6);}).join(" "));});
 m.faces.forEach(function(f){out.push("f "+f.map(function(n){return n+1;}).join(" "));});
 return out.join("\n")+"\n";
}
function rotate(v,rx,ry){
 var x=v[0],y=v[1],z=v[2];
 var y1=y*Math.cos(rx)-z*Math.sin(rx),z1=y*Math.sin(rx)+z*Math.cos(rx);
 var x2=x*Math.cos(ry)+z1*Math.sin(ry),z2=-x*Math.sin(ry)+z1*Math.cos(ry);
 return[x2,y1,z2];
}
function draw3D(canvas,state){
 var ctx=canvas.getContext("2d"),W=canvas.width,H=canvas.height;
 ctx.clearRect(0,0,W,H);
 var grd=ctx.createRadialGradient(W/2,H*0.42,40,W/2,H/2,W*0.65);
 grd.addColorStop(0,"rgba(56,225,255,.20)");grd.addColorStop(0.55,"rgba(155,107,255,.10)");grd.addColorStop(1,"rgba(1,4,15,0)");
 ctx.fillStyle=grd;ctx.fillRect(0,0,W,H);
 /* projector base + cone */
 ctx.save();ctx.globalAlpha=0.16;ctx.fillStyle=state.color;
 ctx.beginPath();ctx.moveTo(W/2,H*0.96);ctx.lineTo(W*0.24,H*0.72);ctx.lineTo(W*0.76,H*0.72);ctx.closePath();ctx.fill();ctx.restore();
 ctx.strokeStyle=state.color;ctx.globalAlpha=0.8;ctx.lineWidth=3;
 ctx.beginPath();ctx.ellipse(W/2,H*0.95,W*0.2,H*0.035,0,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1;
 var m=mesh(state.object),scale=Math.min(W,H)*0.3*state.zoom;
 var pts=m.vertices.map(function(v){var r=rotate(v,state.rx,state.ry);
   var persp=3.4/(3.4-r[2]*0.55);
   return{x:W/2+r[0]*scale*persp,y:H*0.46-r[1]*scale*persp,z:r[2]};});
 var glitch=state.mode==="holo"&&state.glitch>0?Math.sin(state.time*40)*state.glitch*10:0;
 function strokeFace(f,dx,col,alpha,lw){ctx.beginPath();f.forEach(function(idx,i){var p=pts[idx];
   if(i===0)ctx.moveTo(p.x+dx,p.y);else ctx.lineTo(p.x+dx,p.y);});ctx.closePath();
  ctx.strokeStyle=col;ctx.globalAlpha=alpha;ctx.lineWidth=lw;ctx.stroke();ctx.globalAlpha=1;}
 if(state.object==="galaxy"||!m.faces.length){
  pts.forEach(function(p,i){var r=1+((i*7)%3);ctx.beginPath();ctx.arc(p.x+glitch*(i%5===0?1:0),p.y,r,0,Math.PI*2);
   ctx.fillStyle=i%9===0?"#f6b73c":state.color;ctx.globalAlpha=0.45+((i*13)%50)/100;ctx.fill();});
  ctx.globalAlpha=1;
 }else{
  var faces=m.faces.map(function(f){return{f:f,z:(pts[f[0]].z+pts[f[1]].z+pts[f[2]].z)/3};})
   .sort(function(a,b){return a.z-b.z;});
  faces.forEach(function(item){
   var f=item.f,a=pts[f[0]],b=pts[f[1]],c=pts[f[2]];
   var nz=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
   var light=Math.min(1,Math.abs(nz)/(scale*scale*0.55));
   if(state.mode==="solid"||state.mode==="holo"){
    ctx.beginPath();ctx.moveTo(a.x+glitch,a.y);ctx.lineTo(b.x+glitch,b.y);ctx.lineTo(c.x+glitch,c.y);ctx.closePath();
    ctx.fillStyle=state.color;ctx.globalAlpha=state.mode==="holo"?0.10+light*0.30:0.25+light*0.65;ctx.fill();ctx.globalAlpha=1;}
   if(state.mode==="wire"||state.mode==="holo"){
    if(state.mode==="holo"){strokeFace(f,-3+glitch,"#ff5ea8",0.35,1.4);strokeFace(f,3+glitch,"#38e1ff",0.35,1.4);}
    strokeFace(f,glitch,state.color,state.mode==="holo"?0.55+light*0.45:0.9,state.mode==="holo"?1.6:2);}
  });
 }
 if(state.mode==="holo"){
  ctx.fillStyle=state.color;
  for(var y=0;y<H;y+=6){ctx.globalAlpha=0.055;ctx.fillRect(0,y,W,2);}
  var barY=((state.time*90)%(H+160))-80;
  var bg2=ctx.createLinearGradient(0,barY-50,0,barY+50);
  bg2.addColorStop(0,"rgba(56,225,255,0)");bg2.addColorStop(0.5,"rgba(56,225,255,.22)");bg2.addColorStop(1,"rgba(56,225,255,0)");
  ctx.globalAlpha=1;ctx.fillStyle=bg2;ctx.fillRect(0,barY-50,W,100);
  ctx.globalAlpha=0.9;ctx.font="800 "+Math.max(15,W*0.022)+"px system-ui";ctx.fillStyle=state.color;
  ctx.fillText("HOLO ▸ "+state.object.toUpperCase(),22,36);
  ctx.globalAlpha=1;
 }
 return pts.length;
}
function dbSearch(records,q,limit){
 var words=String(q||"").toLowerCase().split(/\W+/).filter(function(w){return w.length>2;});
 if(!words.length)return records.slice(0,limit||8);
 return records.map(function(r){var hay=(r.id+" "+r.title+" "+r.kind+" "+r.detail+" "+(r.tags||[]).join(" ")).toLowerCase();
   return{r:r,s:words.filter(function(w){return hay.indexOf(w)>-1;}).length};})
  .filter(function(x){return x.s>0;}).sort(function(a,b){return b.s-a.s;})
  .slice(0,limit||8).map(function(x){return x.r;});
}
function download(name,content,type){
 var blob=content instanceof Blob?content:new Blob([content],{type:type||"text/plain"});
 var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;
 document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},400);
}
function remember(kind,label){
 try{var k="sig-image3d-recent",list=JSON.parse(localStorage.getItem(k)||"[]");
  list.unshift({kind:kind,label:String(label).slice(0,90),at:new Date().toISOString()});
  localStorage.setItem(k,JSON.stringify(list.slice(0,12)));}catch(e){}
}
var api={hashStr:hashStr,rng:rng,esc:esc,PALETTES:PALETTES,STYLES:STYLES,FORMATS:FORMATS,
 autoStyle:autoStyle,autoPalette:autoPalette,makeSVG:makeSVG,cloudBrief:cloudBrief,
 mesh:mesh,objExport:objExport,draw3D:draw3D,dbSearch:dbSearch,download:download,remember:remember};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.SigStudio=api;
if(typeof document==="undefined")return;

/* ---------- browser UI ---------- */
function $(id){return document.getElementById(id);}
function val(id,d){var e=$(id);return e?e.value:d;}
document.addEventListener("DOMContentLoaded",function(){
 var product=document.body.getAttribute("data-product");
 /* Image Studio */
 if($("img-stage")){
  var seed=7;
  function opts(){return{prompt:val("img-prompt",""),headline:val("img-headline",""),sub:val("img-sub",""),
   style:val("img-style","auto"),palette:val("img-palette","auto"),format:val("img-format","square"),
   seed:seed,complexity:parseFloat(val("img-complexity","1")),textScale:parseFloat(val("img-textscale","1"))};}
  function render(){
   var o=opts(),svg=makeSVG(o);
   $("img-stage").innerHTML=svg;
   var st=o.style==="auto"?autoStyle(o.prompt):o.style;
   $("img-meta").textContent="Style auto-selected: "+st+" · seed "+seed+" · on-device procedural SVG (layered gradients, motif, typography). Cloud AI: ready for tap, not connected.";
   var v=$("img-variants");v.innerHTML="";
   for(var i=0;i<4;i++){(function(i){var b=document.createElement("button");b.type="button";
     b.setAttribute("aria-label","Use variant "+(i+1));
     var oo=Object.assign({},o,{seed:seed+i*101});b.innerHTML=makeSVG(oo);
     b.onclick=function(){seed=seed+i*101;render();};v.appendChild(b);})(i);}
  }
  ["img-prompt","img-headline","img-sub","img-style","img-palette","img-format","img-complexity","img-textscale"]
   .forEach(function(id){var e=$(id);if(e)e.addEventListener("input",render);});
  $("img-shuffle").onclick=function(){seed=Math.floor(Math.random()*999999);render();remember("image",val("img-prompt",""));};
  $("img-dl-svg").onclick=function(){download("signature-image.svg",makeSVG(opts()),"image/svg+xml");remember("image-download",val("img-headline",""));};
  $("img-dl-png").onclick=function(){
   var o=opts(),fmt=FORMATS[o.format]||FORMATS.square;
   var img=new Image();var url=URL.createObjectURL(new Blob([makeSVG(o)],{type:"image/svg+xml"}));
   img.onload=function(){var c=document.createElement("canvas");c.width=fmt[0];c.height=fmt[1];
    c.getContext("2d").drawImage(img,0,0,fmt[0],fmt[1]);URL.revokeObjectURL(url);
    c.toBlob(function(b){download("signature-image.png",b);});};
   img.src=url;};
  $("img-brief").onclick=function(){download("cloud-image-brief.txt",cloudBrief(opts()));};
  document.querySelectorAll("[data-template]").forEach(function(b){b.onclick=function(){
   $("img-prompt").value=b.getAttribute("data-template");
   $("img-headline").value=b.getAttribute("data-headline")||"";
   $("img-sub").value=b.getAttribute("data-sub")||"";
   if(b.getAttribute("data-format"))$("img-format").value=b.getAttribute("data-format");
   render();};});
  render();
 }
 /* 3D / Holographic Studio */
 if($("holo-canvas")){
  var canvas=$("holo-canvas");
  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var state={object:"icosahedron",mode:"holo",color:"#38e1ff",rx:0.5,ry:0.6,zoom:1,time:0,glitch:0,spin:!reduced};
  function draw(){draw3D(canvas,state);
   $("holo-meta").textContent=state.object+" · "+state.mode+" · drag to rotate, buttons/wheel to zoom. Fresnel-style rim + scanlines + chromatic split + glitch slice (shader-style, canvas).";}
  var last=null;
  canvas.addEventListener("pointerdown",function(e){last=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener("pointermove",function(e){if(!last)return;
   state.ry+=(e.clientX-last[0])*0.01;state.rx+=(e.clientY-last[1])*0.01;
   state.rx=Math.max(-1.5,Math.min(1.5,state.rx));last=[e.clientX,e.clientY];draw();});
  canvas.addEventListener("pointerup",function(){last=null;});
  canvas.addEventListener("wheel",function(e){e.preventDefault();
   state.zoom=Math.max(0.45,Math.min(2.4,state.zoom*(e.deltaY<0?1.08:0.93)));draw();},{passive:false});
  $("holo-object").onchange=function(){state.object=this.value;draw();remember("3d",state.object);};
  $("holo-mode").onchange=function(){state.mode=this.value;draw();};
  $("holo-color").oninput=function(){state.color=this.value;draw();};
  $("holo-zoom-in").onclick=function(){state.zoom=Math.min(2.4,state.zoom*1.18);draw();};
  $("holo-zoom-out").onclick=function(){state.zoom=Math.max(0.45,state.zoom*0.85);draw();};
  $("holo-spin").onclick=function(){state.spin=!state.spin;this.textContent=state.spin?"Pause spin":"Resume spin";};
  if(reduced)$("holo-spin").textContent="Resume spin (reduced motion respected)";
  $("holo-glitch").onclick=function(){state.glitch=1;draw();setTimeout(function(){state.glitch=0;draw();},650);};
  $("holo-png").onclick=function(){canvas.toBlob(function(b){download("signature-holo-"+state.object+".png",b);});};
  $("holo-obj").onclick=function(){download("signature-"+state.object+".obj",objExport(state.object));};
  $("holo-spec").onclick=function(){download("signature-3d-spec.json",JSON.stringify(
   {object:state.object,mode:state.mode,color:state.color,export_guide:"GLB web/Android AR · USDZ iPhone AR · FBX game engines · OBJ widest · STL/3MF printing",
    cloud_3d:"READY FOR TAP — text/image-to-3D cloud not connected; on-device mesh + OBJ works now.",
    master_singularity:"https://justinahiggins614-cmyk.github.io/technological-singularity-2-0/"},null,2),"application/json");};
  (function loop(ts){state.time=ts/1000;if(state.spin){state.ry+=0.008;draw();}
   else if(state.mode==="holo"&&!reduced&&Math.floor(ts/90)!==loop._l){loop._l=Math.floor(ts/90);draw();}
   requestAnimationFrame(loop);})(0);
  draw();
 }
 /* Image Fixer / Brand Kit */
 if($("fix-canvas")){
  var fc=$("fix-canvas"),fctx=fc.getContext("2d"),src=null,origURL=null;
  function placeholder(){fc.width=960;fc.height=640;var g=fctx.createLinearGradient(0,0,960,640);
   g.addColorStop(0,"#0a2a6b");g.addColorStop(0.6,"#7b2ff7");g.addColorStop(1,"#f6b73c");
   fctx.fillStyle=g;fctx.fillRect(0,0,960,640);fctx.fillStyle="#fff";
   fctx.font="900 64px system-ui";fctx.textAlign="center";
   fctx.fillText("DROP AN IMAGE",480,300);fctx.font="600 30px system-ui";
   fctx.fillText("or use this sample — everything stays on your device",480,355);
   src=document.createElement("canvas");src.width=fc.width;src.height=fc.height;
   src.getContext("2d").drawImage(fc,0,0);}
  function apply(){
   if(!src)return;
   var scale=parseFloat(val("fix-scale","1"));
   fc.width=Math.min(4096,Math.round(src.width*scale));fc.height=Math.min(4096,Math.round(src.height*scale));
   fctx.filter="brightness("+val("fix-bright","1")+") contrast("+val("fix-contrast","1")+") saturate("+val("fix-sat","1")+")";
   fctx.imageSmoothingEnabled=true;fctx.imageSmoothingQuality="high";
   if(val("fix-bgmode","keep")==="color"){fctx.fillStyle=val("fix-bgcolor","#0a2a6b");fctx.fillRect(0,0,fc.width,fc.height);}
   fctx.drawImage(src,0,0,fc.width,fc.height);fctx.filter="none";
   if(val("fix-bgmode","keep")==="key"||val("fix-bgmode","keep")==="transparent"){
    var tol=parseFloat(val("fix-tol","42")),img=fctx.getImageData(0,0,fc.width,fc.height),d=img.data;
    var kr=d[0],kg=d[1],kb=d[2];
    for(var i=0;i<d.length;i+=4){var dist=Math.hypot(d[i]-kr,d[i+1]-kg,d[i+2]-kb);
     if(dist<tol)d[i+3]=0;else if(dist<tol*1.7)d[i+3]=Math.round(255*(dist-tol)/(tol*0.7));}
    fctx.putImageData(img,0,0);
    if(val("fix-bgmode","keep")==="key"){var tmp=document.createElement("canvas");
     tmp.width=fc.width;tmp.height=fc.height;tmp.getContext("2d").drawImage(fc,0,0);
     fctx.clearRect(0,0,fc.width,fc.height);fctx.fillStyle=val("fix-bgcolor","#0a2a6b");
     fctx.fillRect(0,0,fc.width,fc.height);fctx.drawImage(tmp,0,0);}}
   $("fix-meta").textContent=fc.width+"×"+fc.height+" · on-device only, nothing uploaded. Upscale here is high-quality resampling + sharpen guidance — true AI upscale is ready-for-tap cloud, not claimed.";
  }
  $("fix-file").addEventListener("change",function(){
   var f=this.files&&this.files[0];if(!f)return;
   var img=new Image();origURL=URL.createObjectURL(f);
   img.onload=function(){src=document.createElement("canvas");
    var s=Math.min(1,2048/Math.max(img.width,img.height));
    src.width=Math.round(img.width*s);src.height=Math.round(img.height*s);
    src.getContext("2d").drawImage(img,0,0,src.width,src.height);apply();extractColors();};
   img.src=origURL;remember("fixer",f.name);});
  ["fix-bright","fix-contrast","fix-sat","fix-scale","fix-bgmode","fix-bgcolor","fix-tol"]
   .forEach(function(id){var e=$(id);if(e)e.addEventListener("input",apply);});
  $("fix-rotate").onclick=function(){if(!src)return;var t=document.createElement("canvas");
   t.width=src.height;t.height=src.width;var c=t.getContext("2d");
   c.translate(t.width/2,t.height/2);c.rotate(Math.PI/2);c.drawImage(src,-src.width/2,-src.height/2);
   src=t;apply();};
  $("fix-flip").onclick=function(){if(!src)return;var t=document.createElement("canvas");
   t.width=src.width;t.height=src.height;var c=t.getContext("2d");
   c.translate(t.width,0);c.scale(-1,1);c.drawImage(src,0,0);src=t;apply();};
  $("fix-square").onclick=function(){if(!src)return;var m=Math.min(src.width,src.height);
   var t=document.createElement("canvas");t.width=m;t.height=m;
   t.getContext("2d").drawImage(src,(src.width-m)/2,(src.height-m)/2,m,m,0,0,m,m);src=t;apply();};
  $("fix-download").onclick=function(){fc.toBlob(function(b){download("signature-fixed.png",b);});};
  function extractColors(){
   if(!src)return;var c=document.createElement("canvas");c.width=64;c.height=64;
   var x=c.getContext("2d");x.drawImage(src,0,0,64,64);
   var d=x.getImageData(0,0,64,64).data,buckets={};
   for(var i=0;i<d.length;i+=16){if(d[i+3]<128)continue;
    var key=[d[i]>>5,d[i+1]>>5,d[i+2]>>5].join(",");
    buckets[key]=(buckets[key]||0)+1;}
   var top=Object.keys(buckets).sort(function(a,b){return buckets[b]-buckets[a];}).slice(0,6)
    .map(function(k){var p=k.split(",").map(function(n){return (+n*32+16).toString(16).padStart(2,"0");});
     return"#"+p.join("");});
   $("brand-swatches").innerHTML=top.map(function(hex){
    return'<div class="sw"><i style="background:'+hex+'"></i>'+hex+"</div>";}).join("");
   $("brand-out").textContent="Brand palette extracted on-device: "+top.join("  ");
   window._brandColors=top;
  }
  $("brand-extract").onclick=extractColors;
  $("brand-kit").onclick=function(){
   var name=val("brand-name","SIGNATURE"),cols=window._brandColors||["#0a2a6b","#38e1ff","#f6b73c"];
   var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="'+cols[0]+'"/>'+
    cols.map(function(c,i){return'<rect x="'+(80+i*150)+'" y="430" width="120" height="90" rx="16" fill="'+c+'"/>';}).join("")+
    '<circle cx="180" cy="190" r="90" fill="none" stroke="'+(cols[1]||"#38e1ff")+'" stroke-width="18"/>'+
    '<text x="320" y="220" font-family="system-ui,Arial" font-weight="900" font-size="92" fill="#ffffff">'+esc(name.toUpperCase())+"</text>"+
    '<text x="324" y="290" font-family="system-ui,Arial" font-size="34" fill="'+(cols[2]||"#f6b73c")+'">Brand kit · '+cols.join(" ")+"</text></svg>";
   download("signature-brand-kit.svg",svg,"image/svg+xml");};
  $("brand-guide").onclick=function(){download("upscale-guide.txt",
   ["IMAGE FIXER / UPSCALE GUIDE (honest)","On-device now: resample 1x/2x/4x high-quality smoothing, brightness/contrast/saturation, corner-color background key with feather, rotate/flip/square crop, palette extraction, brand-kit SVG.",
    "Not claimed: true AI detail invention, hair-perfect cutouts, face restoration. Those are cloud ready-for-tap.",
    "Best practice from research: fix at largest source size; export PNG for transparency, SVG for logos; keep headline text exact; one dominant subject; check at phone size.",
    "Master Singularity: https://justinahiggins614-cmyk.github.io/technological-singularity-2-0/"].join("\n"));};
  placeholder();apply();extractColors();
 }
 /* Database AI + records (any page with data) */
 if($("dbai-go")&&root.PRODUCT_DATA){
  var all=[];
  Object.keys(root.PRODUCT_DATA.databases).forEach(function(k){
   root.PRODUCT_DATA.databases[k].forEach(function(r){all.push(r);});});
  function ask(){
   var q=val("dbai-q",""),hits=dbSearch(all,q,6);
   $("dbai-out").innerHTML=hits.length?hits.map(function(r){
    return"<p><b>"+esc(r.title)+"</b> <span class='muted'>["+esc(r.id)+" · "+esc(r.kind)+"]</span><br>"+esc(r.detail)+"</p>";}).join("")
    :"<p>No record matches yet — expand this database below, or ask the Master Singularity AI.</p>";
  }
  $("dbai-go").onclick=ask;
  $("dbai-q").addEventListener("keydown",function(e){if(e.key==="Enter")ask();});
 }
 if($("db-records")&&root.PRODUCT_DATA){
  var sel=$("db-select");
  function showDb(){
   var recs=root.PRODUCT_DATA.databases[sel.value]||[];
   var q=val("db-filter","");var shown=q?dbSearch(recs,q,60):recs;
   $("db-records").innerHTML="<p class='muted'>"+esc(sel.value)+" · "+recs.length+" records · showing "+shown.length+"</p>"+
    shown.map(function(r){return"<article class='card'><h3>"+esc(r.title)+"</h3><p class='muted small'>"+esc(r.id)+" · "+esc(r.kind)+" · hash "+esc(r.hash)+"</p><p>"+esc(r.detail)+"</p><p class='small muted'>"+esc((r.tags||[]).join(" · "))+"</p></article>";}).join("");
  }
  sel.onchange=showDb;$("db-filter").addEventListener("input",showDb);showDb();
  $("db-expand").onclick=function(){
   var title=val("db-new-title","").trim(),detail=val("db-new-detail","").trim();
   if(!title||!detail){$("db-expand-out").textContent="Give a title and detail first.";return;}
   var rec={id:"USER-"+hashStr(title+detail).toString(16).slice(0,8),title:title,kind:"user-expanded",
    detail:detail,tags:["expanded","on-device"],hash:hashStr(detail).toString(16).padStart(8,"0")};
   root.PRODUCT_DATA.databases[sel.value].push(rec);showDb();
   $("db-expand-out").textContent="Added on this device as "+rec.id+". Download the expanded database to keep/share it.";
  };
  $("db-download").onclick=function(){download("expanded-database.json",
   JSON.stringify(root.PRODUCT_DATA,null,2),"application/json");};
 }
 /* Generator (independent but linked) */
 if($("gen-go")){
  $("gen-go").onclick=function(){
   var seedText=val("gen-seed","boundless"),count=Math.max(1,Math.min(24,parseInt(val("gen-count","6"),10)||6));
   var kind=document.body.getAttribute("data-product")||"hub",out=[];
   var html="";
   for(var i=0;i<count;i++){
    var prompt=seedText+" variant "+(i+1);
    if(kind==="image-studio"||kind==="hub"){
     var svg=makeSVG({prompt:prompt,headline:seedText.toUpperCase().slice(0,22),style:"auto",palette:"auto",format:"square",seed:hashStr(prompt)});
     html+='<div class="card">'+svg+"<p class='small muted'>"+esc(prompt)+" · "+autoStyle(prompt)+"</p></div>";
     out.push({prompt:prompt,style:autoStyle(prompt),seed:hashStr(prompt)});
    }else if(kind==="holo-3d-studio"){
     var objs=["icosahedron","torus","cube","sphere","pyramid","helix","galaxy"];
     var ob=objs[hashStr(prompt)%objs.length];
     html+='<div class="card"><h3>'+esc(ob)+"</h3><p>"+esc(prompt)+"</p><p class='small muted'>Export OBJ from the studio. Cloud text-to-3D ready for tap.</p></div>";
     out.push({prompt:prompt,object:ob});
    }else{
     var recipes=["2x upscale + contrast 1.08","corner-key background + brand palette","square crop + saturation 1.15","4x resample + export PNG","brand-kit SVG from palette","rotate/flip + brightness fix"];
     var rec=recipes[hashStr(prompt)%recipes.length];
     html+='<div class="card"><h3>'+esc(rec)+"</h3><p>"+esc(prompt)+"</p></div>";
     out.push({prompt:prompt,recipe:rec});
    }
   }
   $("gen-out").innerHTML=html;window._genPack={seed:seedText,kind:kind,items:out,
    linked:"independent but linked to its database, website, DB AI and Master Singularity",
    master_singularity:"https://justinahiggins614-cmyk.github.io/technological-singularity-2-0/"};
   remember("generator",seedText);
  };
  $("gen-download").onclick=function(){
   if(!window._genPack)$("gen-go").click();
   download("signature-generator-pack.json",JSON.stringify(window._genPack,null,2),"application/json");};
 }
 /* Hub search + recent + auto-select */
 if($("hub-search")&&root.CATALOG){
  var items=root.CATALOG.items;
  function search(){
   var q=val("hub-search","").toLowerCase();
   var hits=items.filter(function(it){return!q||(it.title+" "+it.kind+" "+it.detail).toLowerCase().indexOf(q)>-1;}).slice(0,18);
   $("hub-results").innerHTML=hits.map(function(it){
    return'<article class="card"><h3><a href="'+esc(it.url)+'">'+esc(it.title)+"</a></h3><p class='muted small'>"+esc(it.kind)+"</p><p>"+esc(it.detail)+"</p></article>";}).join("")
    ||"<p>No match — try poster, hologram, upscale, logo, thumbnail.</p>";
   if(q){
    var st=autoStyle(q);
    var route=/upscale|background|fix|brand|logo kit|remove/.test(q)?"image-fixer/":
      /3d|hologram|mesh|obj|model/.test(q)?"holo-3d-studio/":"image-studio/";
    $("hub-route").innerHTML="Auto-selected template: <b>"+esc(st)+"</b> → <a href='"+route+"'>open the right studio</a> · Master AI: <a href='https://justinahiggins614-cmyk.github.io/technological-singularity-2-0/'>Singularity</a>";
   }
  }
  $("hub-search").addEventListener("input",search);search();
  try{var recent=JSON.parse(localStorage.getItem("sig-image3d-recent")||"[]");
   $("hub-recent").innerHTML=recent.length?recent.map(function(r){
    return"<li>"+esc(r.kind)+": "+esc(r.label)+" <span class='muted small'>"+esc(String(r.at).slice(0,10))+"</span></li>";}).join("")
    :"<li class='muted'>Nothing yet — make an image, spin a hologram, fix a photo. Recent work shows here, on this device only.</li>";
  }catch(e){}
 }
 if("serviceWorker" in navigator&&document.body.getAttribute("data-sw")){
  navigator.serviceWorker.register(document.body.getAttribute("data-sw")).catch(function(){});
 }
});
})(typeof window!=="undefined"?window:globalThis);
