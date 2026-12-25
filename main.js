const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],W="5516988734176";
const liga=(a,t)=>{a.href=`https://wa.me/${W}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da MA Fitness e quero treinar aí. Como funciona?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.72);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// complete a palavra
const Q={massa:["SSA","ganhar massa"],forca:["IS FORÇA","ganhar mais força"],folego:["IS FÔLEGO","ter mais fôlego"],pique:["IS PIQUE","ter mais pique"]},T={manha:["NHÃ","de manhã"],tarde:["IS TARDE","à tarde ou à noite"]};let q="massa",h="manha";
const escreve=(e,t)=>{if(e.dataset.t==t)return;e.dataset.t=t;e.replaceChildren(...[...t].map((c,i)=>{const x=document.createElement("i");x.style.setProperty("--n",i);x.textContent=c;return x}))};
const monta=()=>{escreve($("[data-l1]"),Q[q][0]);escreve($("[data-l2]"),T[h][0]);$$("[data-q]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.q==q));$$("[data-h]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.h==h));
$("[data-frase]").textContent=`Quero ${Q[q][1]} e treinar ${T[h][1]}.`;liga($("[data-envia]"),`Olá! Vi o site da MA Fitness. Quero ${Q[q][1]} e treinar ${T[h][1]}. Como funciona?`)};
$$("[data-q]").forEach(b=>b.onclick=()=>{q=b.dataset.q;monta()});$$("[data-h]").forEach(b=>b.onclick=()=>{h=b.dataset.h;monta()});monta();
// horário de Sertãozinho
const H={0:null,1:[5,21],2:[5,21],3:[5,21],4:[5,21],5:[5,21],6:[8,12]},ND=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),t=+p.hour+p.minute/60,o=H[d],on=!!o&&t>=o[0]&&t<o[1];
let s;if(on)s=`até as ${o[1]}h de hoje`;else if(o&&t<o[0])s=`abre hoje às ${o[0]}h`;else{let k=1;while(!H[(d+k)%7])k++;s=`abre ${k==1?"amanhã":ND[(d+k)%7]} às ${H[(d+k)%7][0]}h`}
$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s[0].toUpperCase()+s.slice(1);$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;$$(".luz").forEach(l=>l.classList.toggle("sim",on));
$$(".dias li").forEach(l=>{const e=l.dataset.d.split(",").includes(""+d);l.classList.toggle("hoje",e);l.classList.toggle("aberta",e&&on);let j=$(".ja",l);if(e&&on){if(!j){j=document.createElement("i");j.className="ja";$(".trilho",l).append(j)}j.style.left=(t-5)/16*100+"%"}else j?.remove()})};hora();setInterval(hora,30000);
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vi");io.unobserve(e.target)}}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});$$("[data-v],.pal").forEach(e=>io.observe(e));
