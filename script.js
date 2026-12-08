const WA="919820012345"; // change to your WhatsApp number
const $=s=>document.querySelector(s),inr=n=>"₹"+n.toLocaleString("en-IN");
const P={indigo:["#1B2A5C","#EFA620"],madder:["#A63A2B","#F6E3B4"],teal:["#1F5C57","#F0D58A"],saffron:["#E9962B","#7A2E1C"],rose:["#C95C7A","#FBE8D8"],olive:["#5E6B34","#F2E6C4"],ivory:["#EFE5CE","#1B2A5C"],plum:["#5B2A4E","#F0C063"]};
const art=(t,[a,b])=>({
dots:`radial-gradient(circle,${b} 0 3px,transparent 4px) 0 0/18px 18px,${a}`,
stripes:`repeating-linear-gradient(90deg,${a} 0 16px,${b} 16px 20px)`,
check:`conic-gradient(${b} 25%,${a} 0 50%,${b} 0 75%,${a} 0) 0 0/40px 40px`,
zigzag:`linear-gradient(135deg,${b} 25%,transparent 25%) -14px 0/28px 28px,linear-gradient(225deg,${b} 25%,transparent 25%) -14px 0/28px 28px,linear-gradient(315deg,${b} 25%,transparent 25%) 0 0/28px 28px,linear-gradient(45deg,${b} 25%,transparent 25%) 0 0/28px 28px,${a}`,
border:`linear-gradient(${b},${b}) 0 12%/100% 7px no-repeat,linear-gradient(${b},${b}) 0 88%/100% 7px no-repeat,radial-gradient(circle,${b} 0 2px,transparent 3px) 0 0/22px 22px,${a}`,
floral:`radial-gradient(circle,${b} 0 6px,transparent 7px) 0 0/34px 34px,radial-gradient(circle at 0 0,${b} 0 4px,transparent 5px) 0 0/34px 34px,${a}`}[t]);
const S=["S","M","L","XL"],F=["Free size"];
const prods=[
{n:"Banarasi Katan Silk Saree",c:"Sarees",p:14500,t:"border",v:["madder","indigo","plum"],f:"Pure katan silk with zari",d:"Hand-woven in Varanasi with a real zari border and woven butis. Comes with an unstitched blouse piece.",s:F,tag:"Bestseller"},
{n:"Chanderi Cotton Saree",c:"Sarees",p:3800,t:"stripes",v:["rose","olive","teal"],f:"Silk-cotton",d:"Featherlight Chanderi with a soft sheen. Easy to drape for summer weddings and office days.",s:F},
{n:"Kota Doria Saree",c:"Sarees",p:4200,t:"check",v:["ivory","saffron","rose"],f:"Cotton-silk",d:"The classic Kota check. Airy, breathable and perfect for humid Mumbai weather.",s:F,tag:"New"},
{n:"Bandhani Dupatta",c:"Dupattas",p:1650,t:"dots",v:["madder","teal","plum"],f:"Gajji silk",d:"Hand-tied in Kutch, thousands of tiny knots forming each dot. A festive staple.",s:F},
{n:"Ikat Cotton Dupatta",c:"Dupattas",p:1450,t:"zigzag",v:["indigo","olive","madder"],f:"Handloom cotton",d:"Double-ikat patterns woven from pre-dyed yarn. Pairs well with plain kurtas.",s:F},
{n:"Ajrakh Block Print Kurta Set",c:"Kurtas",p:2900,t:"floral",v:["indigo","madder","olive"],f:"Mulmul cotton",d:"Printed by hand with wooden blocks and natural dyes. Kurta, pyjama and dupatta set.",s:S,tag:"Handloom"},
{n:"Lucknowi Chikankari Kurta",c:"Kurtas",p:3400,t:"floral",v:["ivory","rose","teal"],f:"Georgette",d:"Delicate shadow-work embroidery by artisans from Lucknow. Lined and ready to wear.",s:S},
{n:"Mulmul Anarkali",c:"Kurtas",p:2750,t:"stripes",v:["saffron","teal","plum"],f:"Mulmul cotton",d:"Floor-grazing flare with a soft, breathable feel. Great for haldi and mehendi functions.",s:S},
{n:"Khadi Nehru Jacket",c:"Menswear",p:3100,t:"check",v:["ivory","indigo","olive"],f:"Hand-spun khadi",d:"Structured, lightly textured khadi that looks sharp over any kurta.",s:S},
{n:"Linen Kurta",c:"Menswear",p:2200,t:"stripes",v:["ivory","teal","saffron"],f:"Pure linen",d:"Relaxed fit with a mandarin collar. Cool and easy to style.",s:S},
{n:"Zardozi Festive Lehenga",c:"Festive",p:28000,t:"border",v:["plum","madder","teal"],f:"Raw silk with zardozi",d:"Heavy zardozi work on raw silk, with a matching blouse and net dupatta. Made to order in 3 weeks.",s:["XS","S","M","L"],tag:"Made to order"},
{n:"Kids Kurta Pyjama",c:"Festive",p:1350,t:"dots",v:["saffron","indigo","olive"],f:"Soft cotton",d:"Comfortable festive wear for ages 2 to 10. Easy to wash, soft on skin.",s:["2-4y","5-7y","8-10y"]}];
prods.forEach((p,i)=>p.i=i);
const cats=["All",...new Set(prods.map(p=>p.c))];
let cat="All",saved=new Set(),onlySaved=false,cur=null,vi=0,sz="";
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("on"),1800)};
$("#a1").style.background=art("dots",P.madder);$("#a2").style.background=art("border",P.indigo);$("#a3").style.background=art("floral",P.teal);

/* collections */
$("#cols").innerHTML=[["Sarees","Banarasi, Chanderi, Kota"],["Kurtas","Block print, chikankari"],["Dupattas","Bandhani and ikat"],["Menswear","Khadi and linen"]].map(c=>`<button class="col" data-c="${c[0]}"><b>${c[0]}</b><small>${c[1]}</small><em>→</em></button>`).join("");
$("#cols").onclick=e=>{const b=e.target.closest(".col");if(b){cat=b.dataset.c;onlySaved=false;draw();$("#shop").scrollIntoView()}};

/* shop */
function draw(){
 const q=$("#q").value.trim().toLowerCase(),s=$("#sort").value;
 $("#tabs").innerHTML=cats.map(c=>`<button class="tab ${c===cat&&!onlySaved?"on":""}" data-c="${c}">${c}</button>`).join("");
 let l=prods.filter(p=>(cat==="All"||p.c===cat)&&(!onlySaved||saved.has(p.i))&&(!q||(p.n+p.f+p.c).toLowerCase().includes(q)));
 if(s==="a")l.sort((a,b)=>a.p-b.p);if(s==="d")l.sort((a,b)=>b.p-a.p);
 $("#count").textContent=l.length+(l.length===1?" piece":" pieces");
 $("#pg").innerHTML=l.length?l.map((p,k)=>`<article class="pc" data-i="${p.i}" style="animation-delay:${k*45}ms" tabindex="0">${p.tag?`<span class="tag">${p.tag.toUpperCase()}</span>`:""}<button class="heart ${saved.has(p.i)?"on":""}" data-h="${p.i}" aria-label="Save ${p.n}">${saved.has(p.i)?"♥":"♡"}</button><div class="sw" style="background:${art(p.t,P[p.v[0]])}"></div><div class="pi"><small>${p.c}, ${p.f}</small><h3>${p.n}</h3><b>${inr(p.p)}</b></div></article>`).join(""):`<p class="none">Nothing here yet. Try another category or clear the search.</p>`;
 $("#wc").textContent=saved.size;$("#wishBtn").classList.toggle("on",onlySaved);
}
$("#tabs").onclick=e=>{if(e.target.dataset.c){cat=e.target.dataset.c;onlySaved=false;draw()}};
$("#q").oninput=$("#sort").onchange=draw;
$("#wishBtn").onclick=()=>{onlySaved=!onlySaved;if(onlySaved&&!saved.size)toast("Tap the heart on any piece to save it");draw();$("#shop").scrollIntoView()};
function toggleSave(i){saved.has(i)?saved.delete(i):saved.add(i);toast(saved.has(i)?"Saved to your list":"Removed from saved");draw();if(cur&&cur.i===i)modal(cur)}
$("#pg").onclick=e=>{const h=e.target.closest(".heart");if(h){e.stopPropagation();return toggleSave(+h.dataset.h)}const c=e.target.closest(".pc");if(c){vi=0;sz="";modal(prods[c.dataset.i])}};
$("#pg").onkeydown=e=>{if(e.key==="Enter"&&e.target.classList.contains("pc")){vi=0;sz="";modal(prods[e.target.dataset.i])}};

/* quick view */
function modal(p){
 cur=p;if(!sz)sz=p.s[0];
 $("#msw").style.background=art(p.t,P[p.v[vi]]);
 $("#mi").innerHTML=`<span class="eyebrow">${p.c}</span><h3>${p.n}</h3><p style="opacity:.8">${p.d}</p><p style="margin-top:.6rem"><b>Fabric:</b> ${p.f}</p><div class="mp">${inr(p.p)}</div>
 <b style="font-size:.85rem">Colour: ${p.v[vi]}</b><div class="opt">${p.v.map((c,k)=>`<button class="cd ${k===vi?"on":""}" data-v="${k}" title="${c}" aria-label="${c}" style="background:${P[c][0]}"></button>`).join("")}</div>
 <b style="font-size:.85rem">Size</b><div class="opt">${p.s.map(s=>`<button class="sz ${s===sz?"on":""}" data-s="${s}">${s}</button>`).join("")}</div>
 <a class="btn wa" id="enq" target="_blank" rel="noopener">Enquire on WhatsApp</a><button class="btn out" id="sv">${saved.has(p.i)?"♥ Saved":"♡ Save"}</button>`;
 setEnq();$("#md").classList.add("on");
}
function setEnq(){const m=`Hello Dhaaga Vastralaya! I'm interested in the ${cur.n} (${cur.v[vi]}, size ${sz}) priced at ${inr(cur.p)}. Is it available?`;$("#enq").href="https://wa.me/"+WA+"?text="+encodeURIComponent(m)}
$("#mi").onclick=e=>{const c=e.target.closest(".cd"),s=e.target.closest(".sz");if(c){vi=+c.dataset.v;modal(cur)}else if(s){sz=s.dataset.s;modal(cur)}else if(e.target.id==="sv")toggleSave(cur.i)};
const closeModal=()=>{$("#md").classList.remove("on");cur=null};
$("#mx").onclick=closeModal;$("#md").onclick=e=>{if(e.target.id==="md")closeModal()};document.onkeydown=e=>{if(e.key==="Escape")closeModal()};

/* misc */
$("#burger").onclick=()=>$("#nav").classList.toggle("open");$("#nav").onclick=()=>$("#nav").classList.remove("open");
$("#date").min=new Date().toISOString().slice(0,10);
$("#form").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),d=new Date(f.get("d")+"T00:00");
 if(d.getDay()===0&&![9,10].includes(d.getMonth())){$("#ok").hidden=false;$("#ok").textContent="We're closed on Sundays (except Oct and Nov). Please pick another day.";return}
 $("#ok").hidden=false;$("#ok").textContent=`Thank you, ${f.get("n")}! We have noted ${d.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"})} for your ${f.get("t").toLowerCase()} shopping. We'll confirm on ${f.get("p")}.`;e.target.reset()};
draw();
