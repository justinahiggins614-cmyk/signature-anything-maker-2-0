/* Singularity 2.0 — AI Chat workspace module. No external calls. */
(function(){"use strict";
var log=document.getElementById("m-ai-log"),form=document.getElementById("m-ai-form"),
 input=document.getElementById("m-ai-input");
function add(text,who){var d=document.createElement("div");d.className="msg "+who;
 d.textContent=text;log.appendChild(d);log.scrollTop=log.scrollHeight;}
function reply(q){var s=q.toLowerCase();
 if(s.indexOf("free")!==-1||s.indexOf("cost")!==-1)return "Free to use. No payment needed, no upsells, no account.";
 if(s.indexOf("help")!==-1)return "Try the workspace below, the search box, or the help button (top right). Press / to search.";
 if(s.indexOf("hello")!==-1||s.indexOf("hi")===0)return "Hello. Ask me what this site does, or whether it is free.";
 if(s.indexOf("do")!==-1||s.indexOf("what")!==-1)return document.title+" — "+
  (document.querySelector(".lede")?document.querySelector(".lede").textContent:"");
 return "Understood: \u201C"+q+"\u201D. I am a local demo brain with honest limits; a connected cloud brain would answer in full here.";}
form.addEventListener("submit",function(e){e.preventDefault();var v=input.value.trim();
 if(!v)return;add(v,"me");input.value="";setTimeout(function(){add(reply(v),"ai");},300);});
Array.prototype.forEach.call(document.querySelectorAll("[data-m-chip]"),function(c){
 c.addEventListener("click",function(){add(c.getAttribute("data-m-chip"),"me");
  setTimeout(function(){add(reply(c.getAttribute("data-m-chip")),"ai");},300);});});
})();
