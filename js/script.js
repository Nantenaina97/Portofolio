const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let lang=get("lang")||"fr",cat="all",q="",tw;
const t=k=>T[lang][k];
const ghUrl=p=>p.gh||(CONFIG.github?"https://github.com/"+CONFIG.github:"");
const btn=(href,label,pri)=>href?`<a class="btn${pri?" pri":""}" href="${esc(href)}" target="_blank" rel="noopener">${label}</a>`:`<span class="btn off" title="${t("noLink")}">${label}</span>`;

/* Thème */
const root=document.documentElement;
root.dataset.theme=get("theme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");
$("#theme").onclick=()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";set("theme",root.dataset.theme)};
$("#lang").onclick=()=>{lang=lang==="fr"?"en":"fr";set("lang",lang);render()};
$("#burger").onclick=e=>{const o=$("#menu").classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",o)};
$$("#menu a").forEach(a=>a.onclick=()=>$("#menu").classList.remove("open"));

/* Machine à écrire */
function typing(){clearTimeout(tw);const el=$("#typed"),P=PHRASES[lang];
 if(matchMedia("(prefers-reduced-motion:reduce)").matches){el.textContent=P[0];return}
 let i=0,j=0,del=false;(function step(){const s=P[i];el.textContent=s.slice(0,j);
 if(!del&&j===s.length){del=true;tw=setTimeout(step,1600);return}
 if(del&&j===0){del=false;i=(i+1)%P.length}
 j+=del?-1:1;tw=setTimeout(step,del?25:55)})()}

/* Rendu */
function render(){
 document.documentElement.lang=lang;$("#lang").textContent=lang==="fr"?"EN":"FR";
 $$("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n));
 $$("[data-i18n-ph]").forEach(e=>e.placeholder=t(e.dataset.i18nPh));
 $("#s1").textContent=PROJECTS.length;$("#s2").textContent=new Set(PROJECTS.flatMap(p=>p.stack).concat(SKILLS.flatMap(s=>s[1]))).size;
 $("#quals").innerHTML=t("q").map(x=>`<li>${x}</li>`).join("");$("#hobs").innerHTML=t("h").map(x=>`<li>${x}</li>`).join("");
 $("#skills").innerHTML=SKILLS.map(([n,l])=>`<div><h3>${n}</h3><ul class="tags">${l.map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("");
 $("#filters").innerHTML=["all","web","mobile","data","acad"].map(c=>`<button data-c="${c}" aria-pressed="${c===cat}">${t(c)}</button>`).join("");
 $$("#filters button").forEach(b=>b.onclick=()=>{cat=b.dataset.c;render()});
 projects();
 $("#timeline").innerHTML=PATH.map(p=>`<li><b>${p[lang][0]}</b><span>${p.y} · ${p[lang][1]}</span></li>`).join("");
 $("#svc").innerHTML=SERVICES.map(s=>`<div class="card static"><h3>${s[lang][0]}</h3><p>${s[lang][1]}</p></div>`).join("");
 $("#notesList").innerHTML=NOTES.map(n=>`<div class="card static"><h3>${n[lang][0]}</h3><p>${n[lang][1]}</p></div>`).join("");
 $("#reviews").innerHTML=REVIEWS.map(r=>`<div class="card static"><p>${r[lang]}</p><b>${r.n}</b><br><small>${r.r}</small></div>`).join("");
 typing();github();
}
function projects(){
 const f=PROJECTS.filter(p=>(cat==="all"||p.cat===cat)&&(p.title+p[lang][0]+p.stack.join(" ")).toLowerCase().includes(q));
 $("#grid").innerHTML=f.map(p=>`<article class="card" tabindex="0" role="button" data-id="${p.id}"><h3>${esc(p.title)}</h3><p>${p[lang][0]}</p><ul class="tags">${p.stack.map(s=>`<li>${s}</li>`).join("")}</ul></article>`).join("");
 $("#none").hidden=f.length>0;
 $$("#grid .card").forEach(c=>{const o=()=>open(+c.dataset.id);c.onclick=o;c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();o()}}});
}
$("#search").oninput=e=>{q=e.target.value.toLowerCase().trim();projects()};
function open(id){const p=PROJECTS.find(x=>x.id===id);
 $("#mbody").innerHTML=`<h3 id="mt">${esc(p.title)}</h3><p>${p[lang][1]}</p><ul class="tags">${p.stack.map(s=>`<li>${s}</li>`).join("")}</ul><div class="links">${btn(ghUrl(p),t("code"),true)}${p.demo?btn(p.demo,t("demo")):""}</div>`;
 $("#modal").showModal()}
$("#mclose").onclick=()=>$("#modal").close();
$("#modal").onclick=e=>{if(e.target.id==="modal")e.target.close()};

/* GitHub */
async function github(){const box=$("#gh");
 if(!CONFIG.github){box.innerHTML=`<p>${t("ghnone")}</p>`;return}
 try{const u=CONFIG.github,[a,b]=await Promise.all([fetch(`https://api.github.com/users/${u}`),fetch(`https://api.github.com/users/${u}/repos?per_page=100&sort=updated`)]);
  if(!a.ok||!b.ok)throw 0;const user=await a.json(),repos=await b.json(),n={};
  repos.forEach(r=>r.language&&(n[r.language]=(n[r.language]||0)+1));
  const top=Object.entries(n).sort((x,y)=>y[1]-x[1]).slice(0,6);
  box.innerHTML=`<div class="ghs"><div><b style="font-size:2rem">${user.public_repos}</b><br>${t("repos")}</div><div><h3 style="margin-top:0">${t("langs")}</h3><ul class="tags">${top.map(l=>`<li>${esc(l[0])} · ${l[1]}</li>`).join("")}</ul></div></div>
  <h3>${t("latest")}</h3><div class="grid">${repos.slice(0,4).map(r=>`<a class="card" style="text-decoration:none;color:inherit" href="${esc(r.html_url)}" target="_blank" rel="noopener"><h3>${esc(r.name)}</h3><p>${esc(r.description||"")}</p></a>`).join("")}</div>
  <p><img class="chart" alt="Contributions GitHub" src="https://ghchart.rshah.org/${encodeURIComponent(u)}" onerror="this.remove()"></p>`;
 }catch(e){box.innerHTML=`<p>${t("ghfail")}</p>`}}

/* Contact & liens */
const mail=$("#mail");mail.href="mailto:"+CONFIG.email;mail.textContent=CONFIG.email;
const tel=$("#tel");tel.href="tel:"+CONFIG.phone;tel.textContent=CONFIG.phone.replace(/^\+261(\d{2})(\d{2})(\d{3})(\d{2})$/,"+261 $1 $2 $3 $4");
$("#wa").href="https://wa.me/"+CONFIG.phone.replace(/\D/g,"");
$$("[data-social]").forEach(a=>{const k=a.dataset.social;
 const h=k==="github"&&CONFIG.github?"https://github.com/"+CONFIG.github:k==="linkedin"?CONFIG.linkedin:k==="email"?"mailto:"+CONFIG.email:"";
 if(h){a.href=h;a.hidden=false}});
$("#form").onsubmit=async e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f)),s=$("#fstat");
 if(!d.name.trim()||!d.message.trim()||!/^\S+@\S+\.\S+$/.test(d.email)){s.textContent=t("ferr");return}
 if(!CONFIG.formspree){location.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent("Portfolio — "+d.name)}&body=${encodeURIComponent(d.message+"\n\n"+d.email)}`;return}
 s.textContent=t("sending");
 try{const r=await fetch(CONFIG.formspree,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(d)});if(!r.ok)throw 0;f.reset();s.textContent=t("sent")}catch(x){s.textContent=t("fail")}};
$("#yr").textContent=new Date().getFullYear();
render();
