
// Template Router / Picker — drop-in for Maker 2.0, Singularity master AI, generators. No CDN.
// Usage: const pick = SignatureTemplateRouter.pick({subject:"signature math calculator", form:"2.0"});
//        SignatureTemplateRouter.apply(pick, document.documentElement);
(function(){
"use strict";
const MANIFEST_URL = (typeof window!=="undefined" && window.SIGNATURE_TEMPLATE_MANIFEST) || "template-router-manifest.json";
let cache=null;
const RULES=[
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
 [/home|hub|portal|front door|network/i,"bento-hub","master"],
];
function score(t,subject,form){
 let s=0;const text=(subject||"").toLowerCase();
 for(const [re,arch,pal] of RULES){ if(re.test(text)){ if(t.archetype===arch)s+=50; if(t.palette===pal)s+=30; } }
 if(form==="phone"&&t.archetype==="phone-app")s+=40;
 if(form==="2.0"&&(t.mode==="aurora-glass"||t.mode==="starfield-orbit"))s+=12; // 2.0 flagship modes
 if(form==="normal"&&t.mode==="gradient-mesh")s+=8;
 // deterministic tie-break by id hash of subject, stable across runs
 let h=0;for(const c of text)h=(h*31+c.charCodeAt(0))>>>0;
 s+= ((h + parseInt(t.id.slice(1,3)))%7)/10;
 return s;
}
async function load(url){ if(cache)return cache; const r=await fetch(url||MANIFEST_URL); if(!r.ok)throw new Error("manifest "+r.status); cache=await r.json(); return cache; }
function pickFrom(manifest,input={}){
 const ranked=manifest.templates.map(t=>({...t,score:score(t,input.subject,input.form)})).sort((a,b)=>b.score-a.score);
 const top=ranked[0];
 let domainPal=null; for(const [re,arch,palId] of RULES){ if(re.test(input.subject||"")){domainPal=palId;break;} }
 const pal=manifest.palettes.find(p=>p.id===(domainPal||top.palette))||manifest.palettes[0]; top.palette=pal.id;
 return {template:top,palette:pal,alternates:ranked.slice(1,4),form:input.form||"2.0",subject:input.subject||"",
   reason:`archetype=${top.archetype} mode=${top.mode} palette=${pal.id} score=${top.score.toFixed(1)}`,
   cssVariables:pal.css, applyTo:["normal","2.0","phone"]};
}
async function pick(input){ return pickFrom(await load(input&&input.manifestUrl), input||{}); }
function apply(pickResult,root){
 const el=root||document.documentElement;
 for(const [k,v] of Object.entries(pickResult.cssVariables)) el.style.setProperty(k,v);
 el.dataset.template=pickResult.template.id; el.dataset.archetype=pickResult.template.archetype;
 el.dataset.mode=pickResult.template.mode; el.dataset.palette=pickResult.palette.id; el.dataset.form=pickResult.form;
 return pickResult;
}
const api={load,pick,pickFrom,apply,RULES: RULES.map(r=>String(r[0]))};
if(typeof window!=="undefined")window.SignatureTemplateRouter=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})();
