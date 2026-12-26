"use strict";
const PROJECTS=[
{id:"orwin",cat:"platform",visual:"pv-navy",title:"Örwin Cooperative Platform",meta:["Live product","Platform"],live:true,
summary:"A complete cooperative platform: member portal, rotational Ajo circles, loan workflows, airtime/data/bills with cashback, identity verification, receipts, and an Admin Command Center — with an AI assistant, Ezi, inside.",
detail:["Member portal with Basic KYC, physical verification (PPE) workflow, transfer-deposit funding account and wallet","Rotational Ajo circles with guarantors, charges, payouts and completion certificates","Loan application, underwriting audit and manual Admin approval workflow","Airtime, data, education PINs, cable/electricity and Pro Apps with exact cashback maths","Admin Command Center: revenue truth, supplier prices, member management, notifications","Ezi AI assistant for members and Admin, receipts with unique IDs, responsive PWA with Capacitor Android direction","Money rules locked on the database: unique record before every debit, exactly-once credit and delivery"],
stack:"React · TypeScript · Supabase/PostgreSQL · Edge Functions · Paystack · Vercel",
link:"https://ojoro.site",linkLabel:"Visit ojoro.site"},
{id:"brand",cat:"brand",visual:"pv-mist",title:"Orwin Technology Ltd Identity",meta:["Brand system","Design"],
summary:"The F1 Slash Ö identity for this company: one ownable mark — the signature Ö dots, an emerald code-slash through two arcs — with a full system of logo variants, favicons, letterhead, cards, social, signage and T-shirt print files.",
detail:["Brand strategy first: one mark, one idea; services live in the descriptor line, not drawn into the logo","Logo system: primary, descriptor, stacked, mark-only and monochrome versions in SVG and PNG","Favicon and app-icon set, letterhead, business cards, invoice, social banners and signage","Editable DOCX templates: letterhead, invoice, quotation, receipt, proposal, authorisation, board resolution, company profile","T-shirt front, back, sleeve and left-chest print files for navy and white shirts, with print specifications","Brand guidelines: colours, typography, voice, clear space, minimum sizes, do and don't"],
stack:"Brand strategy · SVG identity · Print & document systems"},
{id:"sentinel",cat:"prototype",visual:"pv-emerald",title:"Sentinel Anti-Theft Module",meta:["Prototype","Phase 0"],
summary:"An open-source trackable sentinel module concept for lawful device tracking and lock — Phase 0 software proof and a two-phone Android test build, designed before any own-phone hardware.",
detail:["Phase 0 software proof of the tracking/lock concept","Two-phone Android test APK built for device testing","Lawful tracking and lock only — harmful variants explicitly rejected by design","Open-source module first, so the idea can be inspected before hardware"],
stack:"Android test build · Software proof of concept"},
{id:"portfolio",cat:"platform",visual:"pv-mist",title:"This Portfolio Website",meta:["Current work","Web"],
summary:"The site you are reading: a fast, build-free static portfolio with filterable work, accessible project modals, a WhatsApp/email contact form and no backend to maintain — hosted as a static site.",
detail:["Vanilla HTML, CSS and JavaScript — no framework, no build step, nothing to break","Responsive from 320px phones to desktop, with reduced-motion support","Accessible modals: focus trap, Escape and backdrop close, bottom-sheet on phones","Contact form that composes a WhatsApp or email message — no server needed","SEO and social meta, favicon and manifest from the F1 brand pack"],
stack:"HTML · CSS · JavaScript · Render Static Site"},
{id:"marketing",cat:"brand",visual:"pv-navy",title:"Marketing & Occasion Design Systems",meta:["Design system","Graphics"],
summary:"Flyer, banner and festive-greeting systems for Örwin: soft-white premium artwork, exact logo and type placed by code, announcement banners with photorealistic scenes, and an occasion calendar that stands each celebration on its own.",
detail:["Flyer and poster packs showing the real product interface, never a redrawn approximation","Festive greeting system: minimalist luxury heroes, exact logo/type overlay, approval gates before any send","Announcement banner rules: one scene, one headline, one call to action, little text","Occasion calendar covering Christian, Muslim, Nigerian, international and carnival days with verified dates"],
stack:"Graphics design · Design rules · Asset systems"}
];
const grid=document.getElementById("projectGrid");
grid.innerHTML=PROJECTS.map(p=>`
<article class="project reveal" data-cat="${p.cat}">
  <div class="project-visual ${p.visual}"><div><img class="pv-mark" src="assets/${p.visual==='pv-mist'?'mark.svg':'mark-on-navy.svg'}" alt="" width="92" height="92"><div class="pv-title">${p.title}</div></div></div>
  <div class="project-body">
    <div class="project-meta">${p.live?'<span class="pill pill-live">Live</span>':""}${p.meta.map(m=>`<span class="pill">${m}</span>`).join("")}</div>
    <p>${p.summary}</p>
    <div class="project-actions">
      <button class="btn btn-primary btn-sm" data-open="${p.id}">View details</button>
      ${p.link?`<a class="btn btn-ghost btn-sm" href="${p.link}" target="_blank" rel="noopener">${p.linkLabel}</a>`:""}
    </div>
  </div>
</article>`).join("");
/* filters */
document.querySelectorAll(".chip").forEach(chip=>chip.addEventListener("click",()=>{
  document.querySelectorAll(".chip").forEach(c=>{c.classList.toggle("is-active",c===chip);c.setAttribute("aria-pressed",c===chip?"true":"false")});
  const f=chip.dataset.filter;
  document.querySelectorAll(".project").forEach(card=>{card.hidden=f!=="all"&&card.dataset.cat!==f});
}));
/* modal */
const backdrop=document.getElementById("modalBackdrop"),modalBody=document.getElementById("modalBody"),closeBtn=document.getElementById("modalClose");
let lastFocus=null;
function openModal(p){
  lastFocus=document.activeElement;
  modalBody.innerHTML=`<div class="project-meta">${p.live?'<span class="pill pill-live">Live</span>':""}${p.meta.map(m=>`<span class="pill">${m}</span>`).join("")}</div>
  <h3 id="modalTitle">${p.title}</h3><p>${p.summary}</p>
  <h4>What was built</h4><ul>${p.detail.map(d=>`<li>${d}</li>`).join("")}</ul>
  <p><strong>Stack:</strong> ${p.stack}</p>
  <div class="modal-actions">${p.link?`<a class="btn btn-primary" href="${p.link}" target="_blank" rel="noopener">${p.linkLabel}</a>`:""}
  <a class="btn btn-ghost" href="#contact" data-close-link>Discuss a similar project</a></div>`;
  backdrop.hidden=false;document.body.classList.add("modal-open");closeBtn.focus();
  modalBody.querySelector("[data-close-link]").addEventListener("click",closeModal);
}
function closeModal(){backdrop.hidden=true;document.body.classList.remove("modal-open");if(lastFocus)lastFocus.focus()}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(b)openModal(PROJECTS.find(p=>p.id===b.dataset.open))});
closeBtn.addEventListener("click",closeModal);
backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeModal()});
document.addEventListener("keydown",e=>{
  if(backdrop.hidden)return;
  if(e.key==="Escape")closeModal();
  if(e.key==="Tab"){
    const f=[...backdrop.querySelectorAll("button,a[href]")].filter(el=>el.offsetParent!==null);
    if(!f.length)return;const first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
});
/* mobile menu */
const menuBtn=document.getElementById("menuBtn"),mobileMenu=document.getElementById("mobileMenu");
menuBtn.addEventListener("click",()=>{
  const open=mobileMenu.hidden;mobileMenu.hidden=!open;
  menuBtn.setAttribute("aria-expanded",String(open));
  menuBtn.setAttribute("aria-label",open?"Close menu":"Open menu");
});
mobileMenu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{mobileMenu.hidden=true;menuBtn.setAttribute("aria-expanded","false")}));
/* reveal + active nav */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.05,rootMargin:"0px 0px 8% 0px"});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
requestAnimationFrame(()=>document.querySelectorAll(".hero .reveal").forEach(el=>el.classList.add("in")));
setTimeout(()=>document.querySelectorAll(".reveal").forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight)el.classList.add("in")}),1500);
const sections=["services","work","process","about","faq"];
const navIO=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting)document.querySelectorAll(".main-nav a").forEach(a=>a.classList.toggle("is-active",a.getAttribute("href")==="#"+e.target.id));
}),{rootMargin:"-40% 0px -55% 0px"});
sections.forEach(id=>{const s=document.getElementById(id);if(s)navIO.observe(s)});
/* ticker duplicate for seamless loop */
const track=document.getElementById("tickerTrack");track.innerHTML+=track.innerHTML;
/* contact form */
let channel="whatsapp";
document.querySelectorAll("#contactForm [data-channel]").forEach(b=>b.addEventListener("click",()=>channel=b.dataset.channel));
document.getElementById("contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  const fd=new FormData(e.target),name=String(fd.get("name")||"").trim(),type=String(fd.get("type")||""),msg=String(fd.get("message")||"").trim();
  const err=document.getElementById("formError");
  if(!name||!msg){err.textContent="Please add your name and describe what you want to build.";err.hidden=false;return}
  err.hidden=true;
  const text=`Hello Keren, my name is ${name}.\nProject type: ${type}\n\n${msg}`;
  if(channel==="email")location.href=`mailto:kerenonen4@gmail.com?subject=${encodeURIComponent("Project enquiry — "+type)}&body=${encodeURIComponent(text)}`;
  else window.open(`https://wa.me/2349015183471?text=${encodeURIComponent(text)}`,"_blank","noopener");
});
document.getElementById("year").textContent=new Date().getFullYear();
