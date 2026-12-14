window.__i7="/img/nilson-goncalves-cliente-ruivo-acobreado-jardins.webp";
const IMG={"n1":"/img/ruivo-auburn-ondulado.webp","n2":"/img/ruivo-acobreado-liso-longo.webp","n3":"/img/cobre-intenso-em-camadas.webp","n4":"/img/cacheado-cobre-volumoso.webp","n5":"/img/ruivo-mel-avermelhado-ondulado.webp","i1": "/img/fachada-salao-jardins-sao-paulo.webp", "i2": "/img/nilson-goncalves-retrato.webp", "i3": "/img/cabelo-vermelho-mecha-loira-franja.webp", "i4": "/img/ruivo-acobreado-sem-descoloracao.webp", "i6": "/img/nilson-goncalves-mago-dos-ruivos.webp", "i5": "/img/cobre-longo-em-camadas.webp", "i7": window.__i7};
hp.src=IMG.i7;bgp.src=IMG.i6;fim1.src=IMG.i6;pt.src=IMG.i6;fc.src=IMG.i1;document.querySelector(".review-portrait").src=IMG.i6;
// CONFIGURAÇÃO — preencha com os dados oficiais confirmados
const CONFIG={whatsapp:"5519982743452",instagram:"https://www.instagram.com/nilsongoncalvezz",facebook:"",tiktok:"https://www.tiktok.com/@nilsongoncalvezz",googleMapsRoute:"https://www.google.com/maps/dir/?api=1&destination=Mago+dos+Ruivos%2C+Rua+Estados+Unidos+273%2C+Jardins%2C+S%C3%A3o+Paulo+SP+01427-000",googleReviews:"https://maps.app.goo.gl/u9P8gbdnPLaYWDs36"};
const WA_MSG="Olá, Nilson! Vim pelo site do Mago dos Ruivos e gostaria de agendar uma avaliação para o meu cabelo. Pode me ajudar? 😊";
const wa=CONFIG.whatsapp?"https://wa.me/"+CONFIG.whatsapp.replace(/\D/g,"")+"?text="+encodeURIComponent(WA_MSG):"";
const set=(sel,url)=>document.querySelectorAll(sel).forEach(a=>{if(url){a.href=url;a.target="_blank";a.rel="noopener"}else{a.setAttribute("aria-disabled","true");a.title="Link oficial ainda não configurado";a.addEventListener("click",e=>e.preventDefault())}});
set("[data-wa]",wa);set("[data-ig]",CONFIG.instagram);set("[data-fb]",CONFIG.facebook);if(!CONFIG.facebook)document.querySelectorAll("[data-fb]").forEach(a=>{a.style.display="none"});set("[data-tt]",CONFIG.tiktok);
document.querySelectorAll("[data-gmaps]").forEach(a=>{const u=a.textContent.includes("avaliações")?CONFIG.googleReviews:CONFIG.googleMapsRoute;if(u){a.href=u;a.target="_blank";a.rel="noopener"}else{a.setAttribute("aria-disabled","true");a.title="Link oficial ainda não configurado";a.addEventListener("click",e=>e.preventDefault())}});
const NS="http://www.w3.org/2000/svg",hair=document.getElementById("hair");
// fios de cabelo
for(let i=0;i<70;i++){const p=document.createElementNS(NS,"path"),y=-50+i*13,a=60+Math.random()*160,c=["#B86A42","#A95135","#713D32","#E8D8C6","#c97c4c"][i%5];
p.setAttribute("d",`M-100 ${y} C 250 ${y+a}, 500 ${y-a*1.4}, 800 ${y+a*.6} S 1200 ${y-a} 1400 ${y+a*.5}`);
p.setAttribute("fill","none");p.setAttribute("stroke",c);p.setAttribute("stroke-width",(.6+Math.random()*2.2).toFixed(1));p.setAttribute("opacity",(.25+Math.random()*.6).toFixed(2));hair.appendChild(p)}
const tones=[["Acobreado","#B86A42","n2"],["Cherry blonde","#C9795F"],["Cacheado cobre","#9C4A2A","n4"],["Cobre intenso","#A95135","n3"],["Auburn","#713D32","n1"],["Mel avermelhado","#C98A52","n5"]];
document.getElementById("tonsrow").innerHTML=tones.map(t=>`<div class="ton" tabindex="0" style="background:${t[2]?`linear-gradient(180deg,rgba(41,34,31,.1),rgba(41,34,31,.8)),url(${IMG[t[2]]}) center/cover`:`linear-gradient(180deg,${t[1]},#29221F 160%)`}"><b>${t[0]}</b></div>`).join("");
const sv=[["Coloração de cabelo","Cor pensada para a sua base e o seu tom."],["Especialização em ruivos","Do acobreado ao auburn, com avaliação individual."],["Corte de cabelo","Corte que valoriza a cor e o caimento."],["Aparar a franja","Ajuste rápido para manter o formato."],["Cabelos cacheados","Atenção à textura e ao desenho dos cachos."],["Luzes","Iluminação e reflexos com naturalidade."]];
const tc=["#B86A42","#A95135","#9C4A2A","#C9795F","#713D32","#E8C2A0"];
document.getElementById("serv").innerHTML=sv.map((s,i)=>`<details class="sv" name="sv" style="--c:${tc[i]}"><summary><h3>${s[0]}</h3></summary><div class="b"><p>${s[1]}</p><a class="btn" href="#cta">Consultar disponibilidade</a></div></details>`).join("");
// galeria infinita
const tr=document.getElementById("track"),g=["#B86A42","#713D32","#A95135","#E8D8C6","#9C4A2A","#C9795F"];
const alts={i3:"Cabelo vermelho com mecha loira e franja",i5:"Cabelo ruivo intenso longo com corte em camadas",i7:"Nilson Gonçalves e cliente com cabelo ruivo acobreado no salão",n1:"Cabelo ruivo auburn ondulado na altura dos ombros",n2:"Cabelo ruivo acobreado liso e longo com repicado",n3:"Cabelo cobre intenso em camadas, com sorriso",n4:"Cabelo cacheado e volumoso em tom cobre",n5:"Cabelo ruivo mel avermelhado, longo e ondulado"};
const lab={i3:"Vermelho com mecha loira",i5:"Cobre longo em camadas",i7:"No salão dos Jardins",n1:"Auburn ondulado",n2:"Acobreado liso",n3:"Cobre intenso",n4:"Cacheado cobre",n5:"Mel avermelhado"};
const cards=["i7","n2","n4","n3","n5","n1","i3","i5"].map(k=>`<div class="ph"><img src="${IMG[k]}" alt="${alts[k]}" draggable="false" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 24%;display:block"><small>${lab[k]}</small></div>`).join("");
tr.innerHTML=cards+cards;
let boost=0,x=0,drag=false,sx=0,s0=0;const half=()=>tr.scrollWidth/2+9;
const reduce=false;
gsap.ticker.add(()=>{boost*=.92;if(!drag&&!reduce)x-=.6+boost;const h=half();x=((x%h)-h)%h;tr.style.transform=`translate3d(${x}px,0,0)`});
tr.addEventListener("pointerdown",e=>{drag=true;sx=e.clientX;s0=x;tr.setPointerCapture(e.pointerId);tr.style.cursor="grabbing"});
tr.addEventListener("pointermove",e=>{if(drag)x=s0+e.clientX-sx});
["pointerup","pointercancel"].forEach(n=>tr.addEventListener(n,()=>{drag=false;tr.style.cursor="grab"}));
// menu
const nv=document.getElementById("nv"),mb=document.getElementById("mb");
const hd0=document.getElementById("hd");
nv.querySelectorAll("a").forEach((a,i)=>{a.style.setProperty("--i",i);a.innerHTML='<em>0'+(i+1)+'</em><span><b>'+a.textContent+'</b></span>'});
{const sv=document.createElementNS(NS,"svg");sv.setAttribute("viewBox","0 0 400 800");sv.setAttribute("preserveAspectRatio","xMidYMid slice");sv.setAttribute("aria-hidden","true");sv.classList.add("nvh");
const cols=["#29221F","#F8F5EF","#8F3A12","#FFC48A"];
for(let i=0;i<16;i++){const p=document.createElementNS(NS,"path"),y=-40+i*56,a=50+Math.random()*120;p.setAttribute("d","M-60 "+y+" C 90 "+(y+a)+", 200 "+(y-a*1.3)+", 460 "+(y+a*.5));p.setAttribute("pathLength","1");p.setAttribute("fill","none");p.setAttribute("stroke",cols[i%4]);p.setAttribute("stroke-width",(.6+Math.random()*1.6).toFixed(1));p.setAttribute("opacity",(.18+Math.random()*.4).toFixed(2));p.style.setProperty("--d",(i*.045).toFixed(2)+"s");sv.appendChild(p)}
nv.insertBefore(sv,nv.firstChild);
const f=document.createElement("p");f.className="nvf";f.innerHTML="Nilson Gonçalves<br>Rua Estados Unidos, 273 · Jardins, São Paulo";nv.appendChild(f)}
const setMenu=o=>{nv.classList.toggle("open",o);hd0.classList.toggle("menu-open",o);mb.setAttribute("aria-expanded",o);mb.textContent=o?"Fechar":"Menu"};
mb.onclick=()=>setMenu(!nv.classList.contains("open"));
nv.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
// GSAP
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ignoreMobileResize:true});
try{history.scrollRestoration="manual";if(location.hash)history.replaceState(null,"",location.pathname+location.search)}catch(e){}
scrollTo(0,0);
ScrollTrigger.create({onUpdate:s=>boost=Math.min(Math.abs(s.getVelocity())/90,18)});
ScrollTrigger.create({start:60,onUpdate:s=>document.getElementById("hd").classList.toggle("solid",s.scroll()>60)});
if(!reduce){
gsap.from(".hc .h1 span",{yPercent:110,duration:1.4,stagger:.18,ease:"power4.out"});
gsap.from(".hc p,.hc .row,.hc .proof,.sig",{opacity:0,y:20,duration:1,delay:.9,stagger:.12});
gsap.from("#hair,#hp",{opacity:0,duration:2.2});
// cenas 1-3: a câmera se aproxima dos fios conforme a rolagem

gsap.from(".ton",{scrollTrigger:{trigger:".tons",start:"top 80%"},yPercent:30,opacity:0,stagger:.1,duration:1.1,ease:"power3.out"});
gsap.from("#dif .big",{scrollTrigger:{trigger:"#dif .big",start:"top 85%",end:"top 35%",scrub:true},scale:.8,opacity:.2,transformOrigin:"left center"});
}

const fx=document.documentElement.classList.contains("fx");
if(fx){
s1.src=IMG.i7;c1.src=IMG.n2;c2.src=IMG.n3;c3.src=IMG.n5;rv1.src=IMG.n4;pr1.src=IMG.i6;
const bg=t=>t[2]?`linear-gradient(180deg,rgba(41,34,31,.1),rgba(41,34,31,.8)),url(${IMG[t[2]]}) center/cover`:`linear-gradient(180deg,${t[1]},#29221F 160%)`;
document.getElementById("tn").innerHTML=tones.map(t=>`<div class="tb" style="background:${bg(t)}"><b>${t[0]}</b></div>`).join("");
// WebGL: fios 3D que a câmera atravessa
let glOk=false,cam,scn,ren,on=true,prog=0;
try{
ren=new THREE.WebGLRenderer({canvas:document.getElementById("gl"),alpha:true,antialias:false,powerPreference:"low-power"});
ren.setPixelRatio(Math.min(devicePixelRatio,1.5));scn=new THREE.Scene();cam=new THREE.PerspectiveCamera(60,1,.1,200);
const N=innerWidth<800?70:130,cols=[0xB86A42,0xA95135,0xE8D8C6,0x713D32,0xc97c4c];
for(let i=0;i<N;i++){const pts=[],ph=Math.random()*6,ax=(Math.random()-.5)*34,ay=(Math.random()-.5)*20;
for(let k=0;k<=24;k++)pts.push(new THREE.Vector3(ax+Math.sin(k*.35+ph)*4,ay+Math.cos(k*.28+ph)*3,10-k*4));
const g=new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3(pts).getPoints(120));
scn.add(new THREE.Line(g,new THREE.LineBasicMaterial({color:cols[i%5],transparent:true,opacity:.35+Math.random()*.5})))}
let lw=0,lh=0;const rs=()=>{if(lw&&innerWidth===lw&&Math.abs(innerHeight-lh)<150)return;lw=innerWidth;lh=innerHeight;ren.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};rs();addEventListener("resize",rs);glOk=true;
}catch(e){document.getElementById("gl").style.display="none"}
const tl=gsap.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:"#story",start:"top top",end:"+=520%",pin:true,scrub:.6,anticipatePin:1,invalidateOnRefresh:true,onLeave:()=>on=false,onEnterBack:()=>on=true}});
const idleOff=false;
gsap.ticker.add(()=>{if(glOk&&on){prog=tl.progress();const t=idleOff?0:performance.now()/1000;
// movimento contínuo: os fios ondulam sozinhos, mesmo sem rolagem ou toque
cam.position.set(Math.sin(prog*6)*2+Math.sin(t*.55)*1.8,Math.cos(prog*4)*1.2+Math.cos(t*.42)*1.1,12-prog*80+Math.sin(t*.38)*6);
cam.rotation.z=prog*.5+Math.sin(t*.27)*.14;
scn.rotation.z=Math.sin(t*.21)*.08;
ren.render(scn,cam)}});
gsap.set(".card",{xPercent:-50,yPercent:-50,z:-2600,opacity:0});
gsap.set(".t2,.t3,.t4",{opacity:0});
gsap.from(".t1 .h,.t1 p,.t1 .row",{opacity:0,y:30,duration:1,stagger:.15,delay:.3});
tl.to("#pg",{scaleX:1,duration:10},0)
.to("#s1",{scale:1.4,duration:3.4},0)                       // CENA 1: aproximação
.to("#gl",{opacity:1,duration:2},0)
.to(".t1",{yPercent:-40,opacity:0,duration:1.2},.5)
.to(".t2",{opacity:1,duration:.4},1.4).to(".t2",{opacity:0,duration:.4},3.1);   // CENA 2: profundidade
[["#c1",-28],["#c2",0],["#c3",28]].forEach(([c,x],i)=>{const t=1.3+i*.55;
tl.to(c,{opacity:1,duration:.3},t).to(c,{z:700,x:x+"vw",rotationY:-x*.8,duration:1.8,ease:"power1.in"},t).to(c,{opacity:0,duration:.3},t+1.5)});
tl.to("#s1",{xPercent:-120,rotationY:35,duration:1.4,ease:"power2.in"},3.3)             // CENA 3: transformação
.fromTo("#rv",{opacity:0,clipPath:"inset(0% 0% 0% 100%)"},{opacity:1,clipPath:"inset(0% 0% 0% 0%)",duration:1.4,ease:"power2.inOut"},3.3)
.fromTo("#rv img",{scale:1.4},{scale:1,duration:1.6},3.3)
.to(".t3",{opacity:1,duration:.3},3.9).to(".t3",{opacity:0,duration:.3},4.7)
.to("#rv",{opacity:0,scale:1.15,duration:.9},4.8)                                        // CENA 4: tonalidades
.fromTo(".tb",{yPercent:i=>i%2?-120:120,opacity:0},{yPercent:0,opacity:1,duration:1,stagger:.12},5)
.to(".t4",{opacity:1,duration:.4},5.2)
.to(".tb",{xPercent:i=>i%2?-140:140,opacity:0,duration:.9,stagger:.06},7.1)
.to(".t4",{opacity:0,duration:.4},7.2)
.to("#gl",{opacity:.35,duration:1},7.8)                                                  // CENA 5: especialista
.fromTo("#pr",{opacity:0,rotationY:-70,x:"30vw"},{opacity:1,rotationY:0,x:0,duration:1.2,ease:"power2.out"},7.9);
document.addEventListener("click",e=>{const a=e.target.closest('a[href="#tons"],a[href="#sobre"],a[href="#hero"]');if(!a)return;e.preventDefault();
const P={"#hero":0,"#tons":.55,"#sobre":.85}[a.getAttribute("href")],st=tl.scrollTrigger;scrollTo({top:st.start+(st.end-st.start)*P,behavior:"smooth"})});
// CENA 6: galeria reage à rolagem
gsap.fromTo(".ph",{scale:.8},{scale:1,ease:"none",scrollTrigger:{trigger:"#gal",start:"top 90%",end:"top 30%",scrub:true}});
gsap.from("#gal h2",{xPercent:-25,ease:"none",scrollTrigger:{trigger:"#gal",start:"top 95%",end:"top 40%",scrub:true}});
addEventListener("load",()=>ScrollTrigger.refresh());
// PORTAO: o site so abre depois que a animacao de rolagem termina por completo
{const de=document.documentElement,st=tl.scrollTrigger;let entered=false,timer=null;
const unlock=()=>{if(entered)return;entered=true;clearTimeout(timer);de.classList.remove("gate");gsap.ticker.remove(watch)};
const watch=()=>{if(entered)return;const maxY=st.end-2;if(scrollY>maxY)scrollTo(0,maxY);
if(tl.progress()>=.93)unlock();
else if(st.progress>=.995){if(!timer)timer=setTimeout(unlock,1500)}else if(timer){clearTimeout(timer);timer=null}};
de.classList.add("gate");gsap.ticker.add(watch);
const cue=document.createElement("div");cue.className="cue";cue.setAttribute("aria-hidden","true");cue.innerHTML="<span>Role para entrar</span><i></i>";document.getElementById("story").appendChild(cue);
addEventListener("scroll",()=>cue.classList.toggle("gone",scrollY>30),{passive:true});
// links do menu: descem suave ate a secao (so depois que o site abre)
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute("href");if(h.length<2||/^#(hero|tons|sobre)$/.test(h))return;const t=document.querySelector(h);if(!t)return;e.preventDefault();if(de.classList.contains("gate"))return;scrollTo({top:Math.max(0,t.getBoundingClientRect().top+scrollY-70),behavior:"smooth"})})}
}
// FIO DE COBRE: um único fio que se desenha ao longo da página
(()=>{
const dif=document.getElementById("dif"),w=document.createElement("div");w.id="wrap";dif.before(w);
let e=dif;const arr=[];while(e){arr.push(e);if(e.id==="cta")break;e=e.nextElementSibling}
arr.forEach(x=>w.appendChild(x));
const n=document.querySelector(".nota");
if(n&&!reduce)ScrollTrigger.create({trigger:n,start:"top 85%",once:true,onEnter:()=>{const c={v:0};gsap.to(c,{v:5,duration:1.8,ease:"power2.out",onUpdate:()=>n.textContent=c.v.toFixed(1).replace(".",",")})}});
ScrollTrigger.refresh();
})();

(()=>{const e=document.getElementById("prova");if(!e)return;if(!("IntersectionObserver" in window)){e.classList.add("go");return}new IntersectionObserver((a,o)=>{if(a[0].isIntersecting){e.classList.add("go");o.disconnect()}},{threshold:.35}).observe(e)})();

(()=>{const s=document.getElementById("prova"),o=s&&s.querySelector(".orb"),nt=s&&s.querySelector(".nota"),c=document.getElementById("c26");if(!o||!nt)return;
const N=27,rm=false,NS="http://www.w3.org/2000/svg",P="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.8 5.6 21.4 7 14.3 1.7 9.3l7.2-.9z",glow=o.querySelector(".pglow");
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,st=[];
for(let i=0;i<N;i++){const e=document.createElementNS(NS,"svg"),sz=12+rnd()*10;e.setAttribute("viewBox","0 0 24 24");e.setAttribute("width",sz);e.setAttribute("height",sz);e.innerHTML='<path d="'+P+'" fill="'+(i%5?"#FBBC04":"#FFD76A")+'"/>';o.appendChild(e);st.push({e,sz,a0:i/N*6.2832,j:.88+rnd()*.28,sa:rnd()*6.2832,sr:1.1+rnd()*.5,spin:(rnd()<.5?-1:1)*(180+rnd()*360)})}
let W,H,cx,cy,rx,ry,vis=false;
const lay=()=>{W=s.clientWidth;H=s.clientHeight;cx=W/2;cy=nt.offsetTop+nt.offsetHeight/2;rx=Math.min(W*.46,300);ry=Math.max(90,rx*.55)};
const cl=(v,a,b)=>Math.min(b,Math.max(a,v)),bk=t=>1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2);
const frame=t=>{const q=s.getBoundingClientRect(),p=rm?1:cl((innerHeight-q.top)/(q.height*.85),0,1);let n=0;
st.forEach((k,i)=>{const lp=cl((p-i*.014)/.6,0,1),e=bk(lp);if(lp>=1)n++;
const a=k.a0+(rm?0:t*.00018),tx=cx+Math.cos(a)*rx*k.j,ty=cy+Math.sin(a)*ry*k.j+(rm?0:Math.sin(t*.0012+k.sa)*4),
ox=cx+Math.cos(k.sa)*W*k.sr,oy=cy+Math.sin(k.sa)*Math.max(H,600)*.6*k.sr,x=ox+(tx-ox)*e,y=oy+(ty-oy)*e;
k.e.style.transform='translate3d('+(x-k.sz/2)+'px,'+(y-k.sz/2)+'px,0) rotate('+(1-lp)*k.spin+'deg) scale('+(.3+.7*Math.min(lp*1.4,1))+')';
k.e.style.opacity=lp>0?Math.min(1,lp*3)*(.55+.45*Math.min(1,k.sz/18)):0});
if(c)c.textContent=n;
glow.style.cssText='left:'+(cx-rx)+'px;top:'+(cy-ry*1.4)+'px;width:'+rx*2+'px;height:'+ry*2.8+'px;opacity:'+p;
if(vis&&!rm)requestAnimationFrame(frame)};
lay();frame(0);
addEventListener("resize",()=>{lay();frame(0)});addEventListener("load",()=>{lay();frame(0)});
if("IntersectionObserver" in window)new IntersectionObserver(a=>{const v=a[0].isIntersecting;if(v&&!vis){vis=true;lay();requestAnimationFrame(frame)}else if(!v)vis=false}).observe(s);
})();

(()=> {
  const header=document.getElementById("hd");
  const scene=document.getElementById("story");
  if(!header||!scene||!("IntersectionObserver" in window)) return;
  const hero=document.getElementById("hero");
  let storyIn=false,heroIn=false;
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.target===hero){heroIn=entry.isIntersecting;}
      else{
        storyIn=entry.isIntersecting;
        header.classList.toggle("story-active",entry.isIntersecting && entry.intersectionRatio>0.08);
      }
    }
    header.classList.toggle("logo-ready",!storyIn && !heroIn);
  },{threshold:[0,0.08,0.2]});
  observer.observe(scene);
  if(hero)observer.observe(hero);
})();

(function(){var box=document.querySelector("#historia .hist-txt");if(!box)return;var tk=false;function upd(){tk=false;var r=box.getBoundingClientRect(),vh=window.innerHeight||document.documentElement.clientHeight;var p=(vh*.62-r.top)/(r.height+vh*.1);p=Math.max(0,Math.min(1,p));box.style.setProperty("--p",p.toFixed(4))}function req(){if(!tk){tk=true;requestAnimationFrame(upd)}}window.addEventListener("scroll",req,{passive:true});window.addEventListener("resize",req);upd()})();

(()=>{const sec=document.getElementById("kit"),row=document.getElementById("kitrow");if(!sec||!row)return;
const K=[["Acobreado","#B86A42","n2","Fundo quente e metálico, com brilho de cobre."],["Cacheado cobre","#9C4A2A","n4","Cor que acende o cacho e valoriza a textura."],["Cobre intenso","#A95135","n3","Vermelho vivo e profundo, para quem quer presença."],["Auburn","#713D32","n1","Castanho avermelhado, mais firme e discreto."],["Mel avermelhado","#C98A52","n5","Dourado quente com reflexo avermelhado."]];
const wl=n=>CONFIG.whatsapp?"https://wa.me/"+CONFIG.whatsapp.replace(/\D/g,"")+"?text="+encodeURIComponent("Olá, Nilson! Vi o tom "+n+" no site e gostaria de agendar uma avaliação para o meu cabelo."):"";
row.innerHTML=K.map((k,i)=>`<article class="kc" data-k="${k[2]}" tabindex="0" style="--c:${k[1]};--i:${i}"><img src="${IMG[k[2]]}" alt="Cabelo ruivo no tom ${k[0]}" loading="lazy" draggable="false"><b class="kv">${k[0]}</b><div class="kx"><h3>${k[0]}</h3><p>${k[3]}</p><a class="btn fill" ${wl(k[0])?`href="${wl(k[0])}" target="_blank" rel="noopener"`:`aria-disabled="true" href="#kit"`}>Quero este tom</a></div></article>`).join("");
const cs=[...row.children],act=i=>{cs.forEach((c,j)=>c.classList.toggle("on",j===i));sec.style.setProperty("--kc",K[i][1])};act(0);
const setAw=()=>{const g=parseFloat(getComputedStyle(row).columnGap)||0,w=row.clientWidth-g*(cs.length-1);if(w>0)row.style.setProperty("--aw",(w*3/(3+cs.length-1)).toFixed(1)+"px")};setAw();addEventListener("resize",setAw);addEventListener("load",setAw);
cs.forEach((c,i)=>{c.addEventListener("focusin",()=>act(i));c.addEventListener("click",()=>act(i));if(matchMedia("(hover:hover)").matches)c.addEventListener("pointerenter",()=>act(i))});
if("IntersectionObserver" in window){
new IntersectionObserver((a,o)=>{if(a[0].isIntersecting){sec.classList.add("in");o.disconnect()}},{threshold:.25}).observe(sec);

}else sec.classList.add("in");
const hd=document.getElementById("hd"),chk=()=>{if(!hd)return;const r=sec.getBoundingClientRect();hd.classList.toggle("onlight",r.top<50&&r.bottom>50)};addEventListener("scroll",chk,{passive:true});chk();
})();
