(()=>{const {F,V,U}=I18N,VER="1.0.0",KEY="lm3",$=s=>document.querySelector(s);
const D={lang:(navigator.language||"en").slice(0,2),theme:"light",sound:1,anim:1,fav:[],seen:[],rev:[],recent:[],age:0,tab:"home"};
let s;try{s={...D,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch(e){s={...D}}if(!U[s.lang])s.lang="en";
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
const T=k=>U[s.lang][k],pad=n=>String(n).padStart(3,"0");
const txt=n=>{const f=(n-1)%10,v=Math.floor((n-1)/10),L=s.lang;return{name:F[L][f][0]+" · "+V[L][v][0],desc:F[L][f][1],tip:V[L][v][1]}};
let open=null,q="",splash=true,ac;
const beep=()=>{if(!s.sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=660;g.gain.value=.08;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.15)}catch(e){}};
const tog=(a,n)=>{const i=a.indexOf(n);i<0?a.push(n):a.splice(i,1);save()};
function apply(){document.documentElement.dir=U[s.lang].dir;document.documentElement.lang=s.lang;document.body.className=(s.theme=="dark"?"dark ":"")+(s.anim?"anim":"")}
function circles(list){return`<div class="grid">${list.map(n=>`<button class="c ${s.rev.includes(n)?"d":""} ${s.fav.includes(n)?"f":""}" data-n="${n}">${n}</button>`).join("")||`<p>${T("none")}</p>`}</div>`}
function render(){apply();const a=$("#app");
if(splash){a.innerHTML=`<div class="splash"><div><svg class="heart" id="h" viewBox="0 0 100 90"><path d="M50 85C10 55 0 35 0 22 0 8 11 0 24 0c12 0 22 8 26 16C54 8 64 0 76 0c13 0 24 8 24 22 0 13-10 33-50 63z" fill="#e91e63"/></svg><h1>LAYLA MOMTI3A</h1><h1>ليلة ممتعة</h1><p>${T("tap")}</p></div></div>`;$("#h").onclick=()=>{splash=false;render()};return}
if(!s.age){a.innerHTML=`<div class="splash"><div class="box"><h2>${T("ageT")}</h2><p>${T("ageX")}</p><button id="y">${T("yes")}</button> <button class="alt" id="n">${T("no")}</button></div></div>`;$("#y").onclick=()=>{s.age=1;save();render()};$("#n").onclick=()=>{splash=true;render();exit()};return}
let body;if(open)body=detail(open);else if(s.tab=="home"){const f=q.trim().toLowerCase(),l=[...Array(100)].map((_,i)=>i+1).filter(n=>!f||String(n)==f||txt(n).name.toLowerCase().includes(f));
body=`<div class="box"><b>${T("found")}: ${s.rev.length} ${T("of")} 100</b></div><button id="rnd" style="width:100%">🎲 ${T("random")}</button><input id="q" placeholder="${T("search")}" value="${q}" style="margin-top:10px">${circles(l)}`}
else if(s.tab=="fav")body=`<h2>${T("favs")}</h2>${circles(s.fav)}`;
else if(s.tab=="recent")body=`<h2>${T("recent")}</h2>${circles(s.recent)}`;
else body=settings();
a.innerHTML=`<main>${body}</main>${open?"":`<nav>${["home","fav","recent","set"].map(t=>`<button class="${s.tab==t?"on":""}" data-t="${t}">${T({home:"home",fav:"favs",recent:"recent",set:"set"}[t])}</button>`).join("")}</nav>`}`;bind()}
function detail(n){const t=txt(n),f=s.fav.includes(n),v=s.seen.includes(n),r=s.rev.includes(n);
return`<div class="row"><button class="alt" id="bk">←</button><b>${T("pos")} ${n}</b><span></span></div><h2>${t.name}</h2><div class="card" id="card"><img src="svg/${pad(n)}.svg" alt="${t.name}">${r?"":`<canvas id="cv"></canvas>`}</div>
<div class="row"><button class="alt" id="rv" ${r?"hidden":""}>${T("reveal")}</button><span class="note">${r?"":T("scratch")}</span></div>
<div class="box"><p>${t.desc}</p><p><b>${t.tip}</b></p><p class="note">${T("note")}</p></div>
<div class="row"><button class="alt" id="pv">${T("prev")}</button><button class="alt" id="nx">${T("next")}</button></div>
<div class="row"><button id="fv">${T(f?"unfav":"fav")}</button><button class="alt" id="sn">${T(v?"unseen":"seen")}</button></div>`}
function settings(){return`<h2>${T("set")}</h2><div class="box"><label>${T("language")}<select id="sl">${Object.keys(U).map(l=>`<option value="${l}" ${l==s.lang?"selected":""}>${U[l].lang}</option>`).join("")}</select></label></div>
<div class="box"><label>${T("theme")}<select id="st"><option value="light" ${s.theme=="light"?"selected":""}>${T("light")}</option><option value="dark" ${s.theme=="dark"?"selected":""}>${T("dark")}</option></select></label></div>
<div class="box"><label><input type="checkbox" id="ss" ${s.sound?"checked":""} style="width:auto"> ${T("sound")}</label><br><label><input type="checkbox" id="sa" ${s.anim?"checked":""} style="width:auto"> ${T("anim")}</label></div>
<div class="box note">${T("priv")}<br>${T("ver")}: ${VER}</div><button class="alt" id="rs">${T("reset")}</button>`}
function go(n){open=n;if(n){s.recent=[n,...s.recent.filter(x=>x!=n)].slice(0,30);save();history.pushState({n},"")}render()}
function bind(){document.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>go(+b.dataset.n));document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{s.tab=b.dataset.t;save();render()});
const on=(i,f)=>{const e=$(i);if(e)e.onclick=f};
on("#rnd",()=>go(1+Math.floor(Math.random()*100)));const qi=$("#q");if(qi)qi.oninput=e=>{q=e.target.value;const p=e.target.selectionStart;render();const x=$("#q");x.focus();x.setSelectionRange(p,p)};
on("#bk",()=>history.back());on("#pv",()=>nav(-1));on("#nx",()=>nav(1));
on("#fv",()=>{tog(s.fav,open);render()});on("#sn",()=>{tog(s.seen,open);render()});on("#rv",()=>done(open));
const sl=$("#sl");if(sl)sl.onchange=e=>{s.lang=e.target.value;save();render()};const st=$("#st");if(st)st.onchange=e=>{s.theme=e.target.value;save();render()};
const ss=$("#ss");if(ss)ss.onchange=e=>{s.sound=+e.target.checked;save()};const sa=$("#sa");if(sa)sa.onchange=e=>{s.anim=+e.target.checked;save();render()};
on("#rs",()=>{if(confirm(T("sure"))){localStorage.removeItem(KEY);s={...D,age:0};render()}});
if($("#cv"))scratch($("#cv"))}
function nav(d){open=((open-1+d+100)%100)+1;s.recent=[open,...s.recent.filter(x=>x!=open)].slice(0,30);save();render()}
function done(n){if(!s.rev.includes(n))s.rev.push(n);save();beep();render()}
function scratch(c){const box=c.parentElement,w=c.width=box.clientWidth,h=c.height=box.clientHeight,x=c.getContext("2d");
const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"#d4a017");g.addColorStop(.5,"#f5d76e");g.addColorStop(1,"#b8860b");x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle="#fff8";x.font="bold 20px sans-serif";x.textAlign="center";x.fillText("♥ "+T("scratch")+" ♥",w/2,h/2);
let down=0,last=null,k=0,n=open;const pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*w/r.width,(e.clientY-r.top)*h/r.height]};
const cleared=()=>{const d=x.getImageData(0,0,w,h).data;let c0=0,t=0;for(let i=3;i<d.length;i+=64){t++;if(!d[i])c0++}return c0/t};
c.onpointerdown=e=>{down=1;c.setPointerCapture(e.pointerId);last=pt(e);e.preventDefault()};
c.onpointermove=e=>{if(!down)return;const p=pt(e);x.globalCompositeOperation="destination-out";x.lineWidth=h*.14;x.lineCap="round";x.beginPath();x.moveTo(...last);x.lineTo(...p);x.stroke();last=p;if(++k%6==0&&cleared()>=.6){down=0;done(n)}};
c.onpointerup=c.onpointercancel=()=>{down=0}}
function exit(){const A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(A&&A.exitApp)A.exitApp()}
function back(){if(open){history.back();return}if(s.tab!="home"){s.tab="home";render();return}exit()}
window.addEventListener("popstate",()=>{if(open){open=null;render()}});
const A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(A&&A.addListener)A.addListener("backButton",back);
history.replaceState({},"");render();window.__lm={s:()=>s,go,back,txt,render}})();
