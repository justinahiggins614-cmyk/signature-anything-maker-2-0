/* Theme + settings — remembered on this device. No external calls. */
(function(){"use strict";
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
var saved=store("jah2-theme");
if(saved==="light"||saved==="dark")document.documentElement.dataset.theme=saved;
if(store("jah2-motion")==="off")document.documentElement.dataset.motion="off";
var scale=parseFloat(store("jah2-text-scale"));
if(scale>=0.9&&scale<=1.3)document.documentElement.style.setProperty("--text-scale",scale);
window.jahToast=function(msg){var el=document.querySelector(".toast");
 if(!el){el=document.createElement("div");el.className="toast";el.setAttribute("role","status");document.body.appendChild(el);}
 el.textContent=msg;el.classList.add("show");clearTimeout(el._t);
 el._t=setTimeout(function(){el.classList.remove("show");},2400);};
function setTheme(t){document.documentElement.dataset.theme=t;store("jah2-theme",t);
 document.querySelectorAll("[data-theme-toggle]").forEach(function(b){
  b.setAttribute("aria-label",t==="light"?"Switch to dark theme":"Switch to light theme");});
 var sel=document.querySelector("[data-setting-theme]");if(sel)sel.value=t;}
document.querySelectorAll("[data-theme-toggle]").forEach(function(b){
 b.addEventListener("click",function(){
  var next=document.documentElement.dataset.theme==="light"?"dark":"light";
  setTheme(next);window.jahToast(next==="light"?"Light theme (remembered)":"Dark theme (remembered)");});});
var themeSel=document.querySelector("[data-setting-theme]");
if(themeSel)themeSel.addEventListener("change",function(){setTheme(themeSel.value);window.jahToast("Theme saved");});
var motionSel=document.querySelector("[data-setting-motion]");
if(motionSel){motionSel.value=document.documentElement.dataset.motion==="off"?"off":"on";
 motionSel.addEventListener("change",function(){
  if(motionSel.value==="off")document.documentElement.dataset.motion="off";
  else delete document.documentElement.dataset.motion;
  store("jah2-motion",motionSel.value);window.jahToast("Motion setting saved");});}
var sizeSel=document.querySelector("[data-setting-textsize]");
if(sizeSel){sizeSel.value=String(scale>=0.9&&scale<=1.3?scale:1);
 sizeSel.addEventListener("change",function(){
  document.documentElement.style.setProperty("--text-scale",sizeSel.value);
  store("jah2-text-scale",sizeSel.value);window.jahToast("Text size saved");});}
setTheme(document.documentElement.dataset.theme==="light"?"light":"dark");
})();
