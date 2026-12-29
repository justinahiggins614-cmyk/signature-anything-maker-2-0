
// Theme Maker upgrade: live tokens, contrast guard, export. No CDN.
(function(){const $=id=>document.getElementById(id);
function lum(h){const c=h.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2];}
function ratio(a,b){const x=lum(a),y=lum(b);return ((Math.max(x,y)+.05)/(Math.min(x,y)+.05)).toFixed(2);}
function upd(){document.documentElement.style.setProperty('--accent',$('acc').value);document.documentElement.style.setProperty('--cyan',$('acc').value);
document.documentElement.style.setProperty('--gold',$('gold').value);document.documentElement.style.setProperty('--radius',$('rad').value+'px');}
['acc','gold','rad'].forEach(i=>$(i).addEventListener('input',upd));upd();
$('exp').onclick=()=>{const warn=ratio($('gold').value,'#07142E')<3?' WARNING gold-on-navy <3:1':'';$('out').textContent=JSON.stringify({accent:$('acc').value,gold:$('gold').value,radius:$('rad').value+'px',goldOnNavy:ratio($('gold').value,'#07142E')},null,2)+warn;};
window.ThemeMaker={ratio};})();
