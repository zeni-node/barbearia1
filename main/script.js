/* Mattias Barber Shop - JavaScript original preservado, separado do HTML. */
document.documentElement.classList.add("js");

document.documentElement.classList.add("js")


var SV=[["Corte",40],["Barba",30],["Corte + barba",65],["Corte infantil",35],["Risco ou desenho",10]];
var NUM="5592993292298",KEY="mattias_agenda";
var sel={s:null,d:null,h:null};
function load(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){return[]}}
function save(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
var mem=load();
function $(i){return document.getElementById(i)}
function pad(n){return String(n).padStart(2,"0")}
function iso(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
function nice(s){var p=s.split("-"),d=new Date(+p[0],p[1]-1,+p[2]);return d.toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})}
function closeAll(f){[].forEach.call(document.querySelectorAll(".ddl"),function(l){l.hidden=true;l.previousSibling.setAttribute("aria-expanded","false")})}
document.addEventListener("click",function(){closeAll()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeAll()});
function dd(box,ph,items,val,pick,off){box.innerHTML="";var w=document.createElement("div");w.className="dd";var b=document.createElement("button");b.type="button";b.className="ddb";b.setAttribute("aria-haspopup","listbox");b.setAttribute("aria-expanded","false");b.disabled=!!off;
 var cur=items.filter(function(x){return x.v===val})[0],s=document.createElement("span");s.textContent=cur?cur.l:ph;if(!cur)s.className="ph";b.appendChild(s);var ca=document.createElement("i");ca.className="ca";b.appendChild(ca);
 var l=document.createElement("ul");l.className="ddl";l.setAttribute("role","listbox");l.hidden=true;
 items.forEach(function(x){var li=document.createElement("li");li.setAttribute("role","option");li.tabIndex=-1;li.textContent=x.l;if(x.v===val)li.setAttribute("aria-selected","true");
  if(x.dis)li.setAttribute("aria-disabled","true");else{li.onclick=function(e){e.stopPropagation();pick(x.v)};li.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();pick(x.v)}}}
  l.appendChild(li)});
 l.onkeydown=function(e){var o=[].filter.call(l.children,function(c){return c.getAttribute("aria-disabled")!=="true"}),i=o.indexOf(document.activeElement);if(e.key==="ArrowDown"){e.preventDefault();(o[i+1]||o[0]).focus()}if(e.key==="ArrowUp"){e.preventDefault();(o[i-1]||o[o.length-1]).focus()}if(e.key==="Escape"){closeAll();b.focus()}};
 b.onclick=function(e){e.stopPropagation();var open=l.hidden;closeAll();if(open){l.hidden=false;b.setAttribute("aria-expanded","true");var t=l.querySelector("[aria-selected=true]")||l.querySelector("li:not([aria-disabled])");if(t){t.focus();t.scrollIntoView({block:"nearest"})}}};
 w.appendChild(b);w.appendChild(l);box.appendChild(w)}
function rs(){dd($("cs"),"Escolha o serviço",SV.map(function(v){return{l:v[0],v:v[0]}}),sel.s,function(v){sel.s=v;rs()})}
function rd(){var it=[],d=new Date();while(it.length<12){if(d.getDay()!==0){var k=iso(d);it.push({l:nice(k),v:k})}d.setDate(d.getDate()+1)}dd($("cd"),"Escolha o dia",it,sel.d,function(v){sel.d=v;sel.h=null;rd();rh()})}
function rh(){$("hint").hidden=true;if(!sel.d){dd($("ch"),"Escolha um dia primeiro",[],null,null,true);return}
 var now=new Date(),today=iso(now)===sel.d,taken=mem.filter(function(a){return a.d===sel.d}).map(function(a){return a.h}),it=[];
 for(var m=540;m<1140;m+=30){var h=pad(Math.floor(m/60))+":"+pad(m%60);var past=today&&m<=now.getHours()*60+now.getMinutes();it.push({l:h,v:h,dis:past||taken.indexOf(h)>-1})}
 dd($("ch"),"Escolha o horário",it,sel.h,function(v){sel.h=v;rh()})}
function sumv(r){var l=$("dtxt");l.innerHTML="";r.forEach(function(x){var d=document.createElement("div"),a=document.createElement("dt"),b=document.createElement("dd");a.textContent=x[0];b.textContent=x[1];d.appendChild(a);d.appendChild(b);l.appendChild(d)})}
function rm(){var l=$("my");l.innerHTML="";var f=mem.slice().sort(function(a,b){return(a.d+a.h).localeCompare(b.d+b.h)});$("mybox").hidden=!f.length;
 f.forEach(function(a){var li=document.createElement("li"),t=document.createElement("span");t.textContent=nice(a.d)+", "+a.h+" · "+a.s;var b=document.createElement("button");b.type="button";b.textContent="Cancelar";b.onclick=function(){mem=mem.filter(function(x){return x!==a&&!(x.d===a.d&&x.h===a.h)});save(mem);rh();rm()};li.appendChild(t);li.appendChild(b);l.appendChild(li)})}
var pend=null,tm=null;
function openM(){clearTimeout(tm);$("ov").hidden=false;$("ld").hidden=false;$("rv").hidden=true;document.body.style.overflow="hidden"}
function closeM(){clearTimeout(tm);pend=null;$("ov").hidden=true;document.body.style.overflow="";$("go").focus()}
$("cx").onclick=closeM;
$("ov").onclick=function(e){if(e.target===this)closeM()};
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!$("ov").hidden)closeM()});
$("go").onclick=function(){var nm=$("nm").value.trim(),e=$("err");e.textContent="";
 if(!sel.s)return e.textContent="Escolha o serviço.";
 if(!sel.d)return e.textContent="Escolha o dia.";
 if(!sel.h)return e.textContent="Escolha o horário.";
 if(nm.length<2)return e.textContent="Digite seu nome.";
 pend={s:sel.s,d:sel.d,h:sel.h,n:nm};openM();
 tm=setTimeout(function(){
  sumv([["Serviço",pend.s],["Dia",nice(pend.d)],["Horário",pend.h],["Valor","A definir"],["Nome",pend.n]]);
  var txt="Olá! Quero confirmar meu horário na Mattias Barber Shop:\n"+pend.s+"\n"+nice(pend.d)+" às "+pend.h+"\nNome: "+pend.n+"\nValor: a definir";
  $("wa").href="https://wa.me/"+NUM+"?text="+encodeURIComponent(txt);
  $("ld").hidden=true;$("rv").hidden=false;$("wa").focus()},900)};
$("wa").onclick=function(){if(!pend)return;mem.push(pend);save(mem);pend=null;sel.h=null;$("ov").hidden=true;document.body.style.overflow="";rh();rm()};
/* ===== CARROSSEL =====
   Usa TODAS as imagens que estiverem em assets/carrosel (jpg, png, webp, gif, avif...).
   - No GitHub Pages: descobre as imagens sozinho pela API do GitHub. Basta enviar/apagar fotos na pasta.
   - Rodando local com servidor (ex.: Live Server): lê a pasta direto.
   - Abrindo o index.html com dois cliques: usa a lista de assets/carrosel/fotos.js (atualizar-fotos.bat).
   Ajustes opcionais (legenda, posicao, zoom) por foto continuam em fotos.js. */
var PASTA="assets/carrosel/",EXT=/\.(jpe?g|jfif|png|webp|gif|avif|bmp|svg)$/i;
var AJ={};(window.FOTOS||[]).forEach(function(f){if(f&&f.arquivo)AJ[f.arquivo]=f});
function doGitHub(ok,falha){
 var h=location.hostname,m=h.match(/^([^.]+)\.github\.io$/i);if(!m)return falha();
 var seg=location.pathname.split("/").filter(Boolean),dono=m[1],repo=seg.length&&!/\.html?$/i.test(seg[0])?seg[0]:h;
 var url="https://api.github.com/repos/"+dono+"/"+repo+"/contents/"+PASTA.replace(/\/$/,""),ck="car_"+url;
 try{var c=JSON.parse(sessionStorage.getItem(ck)||"null");if(c&&Date.now()-c.t<300000)return ok(c.n)}catch(e){}
 fetch(url,{headers:{Accept:"application/vnd.github+json"}}).then(function(r){if(!r.ok)throw r.status;return r.json()}).then(function(a){
  var n=a.filter(function(f){return f.type==="file"&&EXT.test(f.name)}).map(function(f){return f.name});
  try{sessionStorage.setItem(ck,JSON.stringify({t:Date.now(),n:n}))}catch(e){}ok(n)}).catch(falha)}
function doServidor(ok,falha){
 if(!/^https?:$/.test(location.protocol))return falha();
 fetch(PASTA,{cache:"no-store"}).then(function(r){if(!r.ok)throw r.status;return r.text()}).then(function(t){
  var n=[],re=/href=["']([^"'?#]+)["']/gi,x;while((x=re.exec(t))){var f=decodeURIComponent(x[1].split("/").pop());if(EXT.test(f)&&n.indexOf(f)<0)n.push(f)}
  if(!n.length)throw 0;ok(n)}).catch(falha)}
function doLista(ok){ok(Object.keys(AJ))}
function listarFotos(ok){doGitHub(ok,function(){doServidor(ok,function(){doLista(ok)})})}

rs();rd();rh();rm();
var car=$("car"),dots=$("dots"),cur=0,N=0,sls=[],tmr=null,auto=!matchMedia("(prefers-reduced-motion:reduce)").matches;
function off(i){var o=((i-cur)%N+N)%N;return o>N/2?o-N:o}
function paint(){sls.forEach(function(s,i){var o=off(i);s.className="sl "+(o===0?"c":o===-1?"p":o===1?"n":o<0?"hl":"hr")});[].forEach.call(dots.children,function(d,i){d.className=i===cur?"on":""})}
function go(i){if(!N)return;cur=(i%N+N)%N;paint()}
function play(){clearInterval(tmr);if(auto&&N>1&&!document.hidden)tmr=setInterval(function(){go(cur+1)},3500)}
function refazDots(){N=sls.length;dots.innerHTML="";sls.forEach(function(s,j){var d=document.createElement("button");d.type="button";d.setAttribute("aria-label","Ver foto "+(j+1)+" de "+N);d.onclick=function(){go(j);play()};dots.appendChild(d)});
 $("trabalhos").hidden=!N;if(cur>=N)cur=0;paint();play()}
function montar(nomes){
 /* ordem: primeiro as que estao em fotos.js (na ordem de la), depois as novas em ordem alfabetica */
 var ord=Object.keys(AJ).filter(function(n){return nomes.indexOf(n)>-1}).concat(nomes.filter(function(n){return !AJ[n]}).sort());
 car.innerHTML="";sls=[];
 ord.forEach(function(nome,i){var p=AJ[nome]||{},b=document.createElement("div");b.className="sl";var im=document.createElement("img");
  im.src=PASTA+encodeURIComponent(nome);im.alt=p.legenda||"Trabalho da Mattias Barber Shop";im.loading=i<3?"eager":"lazy";im.decoding="async";
  if(p.posicao)im.style.objectPosition=p.posicao;if(p.zoom&&p.zoom!==1){im.style.transform="scale("+p.zoom+")";im.style.transformOrigin=p.posicao||"center"}
  im.onerror=function(){var k=sls.indexOf(b);if(k<0)return;sls.splice(k,1);b.remove();refazDots()};
  b.appendChild(im);car.appendChild(b);sls.push(b)});
 refazDots()}
document.addEventListener("visibilitychange",play);
listarFotos(montar);


(function(){
 var G=[[".hero img","zl",0,0],[".hero p","",.15,0],[".hero .btns","",.3,0],[".pole","",.45,0],["section h2","rl",0,0],["section > .sub","",.08,0],["#car","zl",0,0],[".cnav","",.1,0],[".svc li","",0,.09],["#form","",0,0],["#mybox","",0,0],[".soc a","",0,.1],["footer","",0,0]],els=[];
 G.forEach(function(g){[].forEach.call(document.querySelectorAll(g[0]),function(el,i){el.classList.add("rv");if(g[1])el.classList.add(g[1]);el.style.setProperty("--d",(g[2]+i*g[3])+"s");els.push(el)})});
 if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion:reduce)").matches){els.forEach(function(e){e.classList.add("in")})}
 else{var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});els.forEach(function(e){io.observe(e)})}
 var bar=document.createElement("div");bar.id="bar";bar.setAttribute("aria-hidden","true");document.body.appendChild(bar);var tk=false;
 function pg(){tk=false;var h=document.documentElement.scrollHeight-innerHeight;bar.style.transform="scaleX("+(h>0?Math.min(1,scrollY/h):0)+")"}
 addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(pg)}},{passive:true});pg();
})();
