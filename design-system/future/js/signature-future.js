
// Signature Future FX — no CDN. Perf: DPR<=1.5, particles cap, pause hidden/offscreen, reduced-motion static.
(function(){
"use strict";
const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function starfield(canvas,opts={}){
 const ctx=canvas.getContext("2d");let raf=0,running=false,pts=[];
 function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);canvas.width=r.width*d;canvas.height=r.height*d;
  const cap=innerWidth<600?45:90,n=Math.min(cap,Math.max(18,Math.floor(r.width*r.height/22000)));
  pts=Array.from({length:n},(_,i)=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:(Math.random()*1.6+.4)*d,v:(Math.random()*.25+.05)*d,g:i%9===0}));draw();}
 function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);for(const p of pts){ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle=p.g?"#FFC94D":"#BFE6FF";ctx.globalAlpha=.85;ctx.fill();}}
 function tick(){for(const p of pts){p.y-=p.v;if(p.y<0)p.y=canvas.height;}draw();if(running)raf=requestAnimationFrame(tick);}
 function start(){if(reduced()){draw();return;}if(!running){running=true;raf=requestAnimationFrame(tick);}}
 function stop(){running=false;cancelAnimationFrame(raf);}
 resize();addEventListener("resize",resize);
 new IntersectionObserver(e=>e[0].isIntersecting?start():stop()).observe(canvas);
 document.addEventListener("visibilitychange",()=>document.hidden?stop():start());
 return{start,stop,draw};
}
function barChart(el,data){ // data [{label,value}] original SVG, values labelled (never color-alone)
 const max=Math.max(...data.map(d=>d.value),1),W=640,H=260,bw=W/data.length;
 el.innerHTML=`<svg viewBox="0 0 ${W} ${H+40}" role="img" aria-label="Bar chart" style="width:100%;height:auto">${data.map((d,i)=>{const h=H*d.value/max;return `<rect x="${i*bw+12}" y="${H-h}" width="${bw-24}" height="${h}" rx="10" fill="url(#g)"/><text x="${i*bw+bw/2}" y="${H-h-8}" fill="#F4F8FF" text-anchor="middle" font-weight="700">${d.value}</text><text x="${i*bw+bw/2}" y="${H+24}" fill="#C7D6F2" text-anchor="middle" font-size="13">${d.label}</text>`}).join("")}<defs><linearGradient id="g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2E7CF6"/><stop offset="1" stop-color="#FFC94D"/></linearGradient></defs></svg>`;}
function nodeMap(el,nodes){ // schematic node map, not geographic claim
 el.innerHTML=`<svg viewBox="0 0 640 320" role="img" aria-label="Schematic node map" style="width:100%;height:auto">${nodes.map((n,i)=>i?`<line x1="${nodes[0].x}" y1="${nodes[0].y}" x2="${n.x}" y2="${n.y}" stroke="#6EE7FF" stroke-opacity=".45"/>`:"").join("")}${nodes.map(n=>`<circle cx="${n.x}" cy="${n.y}" r="10" fill="#FFC94D"/><text x="${n.x+14}" y="${n.y+4}" fill="#F4F8FF" font-size="14">${n.label}</text>`).join("")}</svg>`;}
function transition(fn){if(reduced()||!document.startViewTransition){fn();return;}document.startViewTransition(fn);}
window.SignatureFuture={starfield,barChart,nodeMap,transition,reduced};
document.querySelectorAll("canvas.fx").forEach(c=>starfield(c));
})();
