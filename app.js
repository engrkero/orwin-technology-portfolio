"use strict";
/* Selected work — plain status text only: Active / Finished / Prototype /
   In progress. Previews are screenshots of actual webpages, or the actual
   files delivered. Nothing invented. */
const S=(src,caption,cls)=>({src,caption,cls:cls||""});
const BRAND_DOWNLOADS=[
["Full brand pack (ZIP, everything)","assets/downloads/orwin-technology-limited-brand-pack.zip"],
["Letterhead (PDF)","assets/downloads/letterhead-a4.pdf"],
["Invoice (PDF)","assets/downloads/invoice-a4.pdf"],
["Brand sheet (PDF)","assets/downloads/brand-sheet.pdf"],
["Primary logo (SVG)","assets/downloads/orwin-technology-limited-primary-navy.svg"],
["Primary logo on navy (SVG)","assets/downloads/orwin-technology-limited-primary-white.svg"],
["Stacked logo (SVG)","assets/downloads/orwin-technology-limited-stacked-navy.svg"],
["Mark (SVG)","assets/downloads/orwin-technology-limited-mark-navy.svg"],
["Favicon (SVG)","assets/downloads/favicon.svg"],
["App icon (SVG)","assets/downloads/app-icon-1024.svg"],
["Letterhead template (DOCX)","assets/downloads/letterhead.docx"],
["Invoice template (DOCX)","assets/downloads/invoice.docx"],
["Quotation template (DOCX)","assets/downloads/quotation.docx"],
["Receipt template (DOCX)","assets/downloads/receipt.docx"],
["Proposal template (DOCX)","assets/downloads/proposal.docx"],
["Letter of authorisation (DOCX)","assets/downloads/letter-of-authorisation.docx"],
["Board resolution (DOCX)","assets/downloads/board-resolution.docx"],
["Company profile (DOCX)","assets/downloads/company-profile.docx"],
["Service agreement (DOCX)","assets/downloads/service-agreement.docx"],
["NDA template (DOCX)","assets/downloads/nda.docx"],
["Project brief template (DOCX)","assets/downloads/project-brief.docx"],
["Handover note template (DOCX)","assets/downloads/handover-note.docx"],
["Support request template (DOCX)","assets/downloads/support-request.docx"]
].map(([label,href])=>({label,href}));
const PROJECTS=[
{id:"orwin",cat:"platform",status:"Active",
title:"Örwin Multipurpose Cooperative Society LTD",
meta:["Cooperative platform","ojoro.site"],
summary:"A complete cooperative platform: member portal, rotational Ajo circles, loan workflows, airtime/data/bills with cashback, identity verification, receipts, and an Admin Command Center — with an AI assistant, Ezi, inside. Previews are screenshots of the actual public pages — the Direction 3 homepage redesign and the sign-in page — captured 27 December 2026.",
note:"Legal truth until incorporation and transfer complete: the current registered technical partner remains Kero Graphics Studio Code (KGSC), CAC BN 8007907. Orwin Technology Limited is not claimed as registered yet.",
slides:[
S("assets/work/web/orwin-home-desktop.webp","Örwin homepage redesign — desktop screenshot"),
S("assets/work/web/orwin-home-phone.webp","Örwin homepage redesign — phone screenshot"),
S("assets/work/web/orwin-signin-desktop.webp","Örwin sign-in page — desktop screenshot (the dashboard route sends signed-out visitors here)"),
S("assets/work/web/orwin-signin-phone.webp","Örwin sign-in page — phone screenshot")],
detail:["Member portal with Basic KYC, physical verification (PPE) workflow, transfer-deposit funding account and wallet","Rotational Ajo circles with guarantors, charges, payouts and completion certificates","Loan application, underwriting audit and manual Admin approval workflow","Airtime, data, education PINs, cable and electricity with exact cashback maths","Admin Command Center: revenue truth, supplier prices, member management, notifications","Ezi AI assistant for members and Admin, receipts with unique IDs, responsive PWA","Money rules locked on the database: unique record before every debit, exactly-once credit and delivery"],
deliverables:["Member portal + Admin Command Center","Ajo, loans, bill payments, cashback","Identity verification + PPE workflow","Ezi AI assistant","Receipts, records, audit trails"],
stack:"React · TypeScript · Supabase/PostgreSQL · Edge Functions · Paystack · Vercel",
link:"https://ojoro.site",linkLabel:"Visit ojoro.site"},
{id:"portfolio",cat:"platform",status:"Active",
title:"This Portfolio Website",meta:["Web","rivug.store"],
summary:"The site you are reading: a fast, build-free static portfolio with real webpage screenshots, light and dark themes, and WhatsApp-only contact. Previews are screenshots of this actual site.",
slides:[
S("assets/work/web/portfolio-home-desktop.webp","rivug.store homepage — desktop screenshot"),
S("assets/work/web/portfolio-home-phone.webp","rivug.store homepage — phone screenshot"),
S("assets/work/web/portfolio-work-desktop.webp","rivug.store selected work — desktop screenshot")],
detail:["Vanilla HTML, CSS and JavaScript — no framework, no build step","Real screenshots of actual webpages, plain status words","Light and dark themes, readable contrast in both","Responsive from 360px phones to desktop, reduced-motion support","Accessible project dialog: focus trap, Escape and backdrop close, bottom sheet on phones","WhatsApp-only contact: one tap opens a prefilled chat"],
deliverables:["Static site, no build step","Project previews and downloads","Light and dark themes","WhatsApp contact"],
stack:"HTML · CSS · JavaScript · Render Static Site",
link:"https://rivug.store",linkLabel:"Visit rivug.store"},
{id:"brand",cat:"brand",status:"Finished",
title:"Orwin Technology Limited Identity & Brand Pack",meta:["Brand system","Design"],
summary:"The F1 Slash Ö identity: one ownable mark — the signature Ö dots, an emerald code-slash through two arcs — with logo variants, favicons, letterhead, cards, social, signage, T-shirt print files and editable DOCX templates. Previews are the actual logo files; download the real files below.",
slides:[
S("assets/downloads/orwin-technology-limited-primary-navy.svg","Primary logo file — actual SVG","contain"),
S("assets/downloads/orwin-technology-limited-primary-white.svg","Primary logo on navy — actual SVG","contain dark-slide"),
S("assets/downloads/orwin-technology-limited-stacked-navy.svg","Stacked logo file — actual SVG","contain"),
S("assets/downloads/orwin-technology-limited-mark-navy.svg","Mark file — actual SVG","contain")],
detail:["Brand strategy first: one mark, one idea; services sit in the descriptor line, not drawn into the logo","Logo system: primary, descriptor, stacked, mark-only and monochrome versions in SVG and PNG","Favicon and app-icon set, letterhead, business cards, invoice, social banners and signage","Editable DOCX templates: letterhead, invoice, quotation, receipt, proposal, authorisation, board resolution, company profile, service agreement, NDA, project brief, handover note, support request","T-shirt front, back, sleeve and left-chest print files for navy and white shirts, with print specifications","Brand guidelines: colours, typography, voice, clear space, minimum sizes, do and don't"],
deliverables:["Logo system (SVG + PNG)","Favicon + app icons","Letterhead, invoice, cards, signage","Social banners and posts","T-shirt print files + spec","DOCX templates","Brand guidelines + sheet PDF"],
stack:"Brand strategy · SVG identity · Print & document systems",
downloads:BRAND_DOWNLOADS,downloadLabel:"Download brand pack"},
{id:"sentinel",cat:"prototype",status:"Prototype",
title:"Sentinel Anti-Theft Module",meta:["Prototype","Phase 0"],
summary:"A trackable sentinel module concept for lawful device tracking and lock — Phase 0 software proof and a two-phone Android test build, designed before any own-phone hardware. Diagrams below are labelled prototype; no fake device photo.",
slides:[
S("assets/work/sentinel/architecture.svg","Architecture diagram — module, relay phones, owner-only location","contain"),
S("assets/work/sentinel/phase0.svg","Phase 0 plan — protocol, two-phone test, module next","contain")],
detail:["Phase 0 software proof of the tracking/lock concept","Two-phone Android test build for device testing","Lawful tracking and lock only — harmful variants explicitly rejected by design","Open-source module first, so the idea can be inspected before hardware"],
deliverables:["Product plan + protocol","Phase 0 software proof","Two-phone Android test build"],
stack:"Android test build · Software proof of concept"},
{id:"greendeck",cat:"prototype",status:"In progress",
title:"GreenDeck",meta:["In progress"],
summary:"A project currently in progress. Details and visuals will be published here when they are ready — nothing is shown before it is real.",
slides:[],detail:["Status: in progress","Details and visuals coming when ready"],
deliverables:["In progress — not yet published"],stack:"In progress"}
];

function carouselHTML(p,large){
  if(!p.slides.length)return `<div class="carousel"><div class="empty-panel"><span class="status-line"><span class="status">${p.status}</span></span><strong>${p.title}</strong><span>Visuals coming when ready — nothing invented.</span></div></div>`;
  return `<div class="carousel" data-carousel tabindex="0" role="region" aria-roledescription="carousel" aria-label="${p.title} preview">
    ${p.slides.map((sl,i)=>`<figure class="slide ${sl.cls}${i===0?" is-active":""}"><img src="${sl.src}" alt="${sl.caption}" loading="${large||i===0?"eager":"lazy"}" decoding="async"></figure>`).join("")}
    <div class="car-bar">
      <button class="car-btn" type="button" data-prev aria-label="Previous preview">Prev</button>
      <span class="car-count">1 / ${p.slides.length}</span>
      <span class="car-caption">${p.slides[0].caption}</span>
      <button class="car-btn" type="button" data-next aria-label="Next preview">Next</button>
    </div>
  </div>${large?`<div class="thumbs">${p.slides.map((sl,i)=>`<button type="button" class="thumb${i===0?" is-active":""}" data-thumb="${i}" aria-label="Preview ${i+1}: ${sl.caption}"><img src="${sl.src}" alt="" loading="lazy"></button>`).join("")}</div>`:""}`;
}
function initCarousel(root,p){
  const el=root.querySelector("[data-carousel]");if(!el)return;
  const slides=[...el.querySelectorAll(".slide")],thumbs=[...root.querySelectorAll("[data-thumb]")];
  const caption=el.querySelector(".car-caption"),count=el.querySelector(".car-count");
  let idx=0;
  function show(n){
    idx=(n+slides.length)%slides.length;
    slides.forEach((sl,i)=>sl.classList.toggle("is-active",i===idx));
    thumbs.forEach((t,i)=>t.classList.toggle("is-active",i===idx));
    caption.textContent=p.slides[idx].caption;
    count.textContent=(idx+1)+" / "+slides.length;
  }
  el.querySelector("[data-prev]").addEventListener("click",e=>{e.stopPropagation();show(idx-1)});
  el.querySelector("[data-next]").addEventListener("click",e=>{e.stopPropagation();show(idx+1)});
  thumbs.forEach(t=>t.addEventListener("click",()=>show(+t.dataset.thumb)));
  el.addEventListener("keydown",e=>{
    if(e.key==="ArrowLeft"){e.preventDefault();show(idx-1)}
    if(e.key==="ArrowRight"){e.preventDefault();show(idx+1)}});
  let startX=null;
  el.addEventListener("pointerdown",e=>startX=e.clientX);
  el.addEventListener("pointerup",e=>{
    if(startX===null)return;const dx=e.clientX-startX;startX=null;
    if(Math.abs(dx)>42)show(idx+(dx<0?1:-1))});
}

const grid=document.getElementById("projectGrid");
grid.innerHTML=PROJECTS.map(p=>`
<article class="project" data-cat="${p.cat}">
  ${carouselHTML(p,false)}
  <div class="project-body">
    <p class="status-line"><span class="status">${p.status}</span> · ${p.meta.join(" · ")}</p>
    <h3>${p.title}</h3>
    <p>${p.summary}</p>
    <div class="project-actions">
      <button class="btn" type="button" data-open="${p.id}">Preview &amp; details</button>
      ${p.link?`<a class="quiet" href="${p.link}" target="_blank" rel="noopener">${p.linkLabel}</a>`:""}
      ${p.downloads?`<a class="quiet" href="${p.downloads[0].href}" download>${p.downloadLabel}</a>`:""}
    </div>
  </div>
</article>`).join("");
PROJECTS.forEach((p,i)=>initCarousel(grid.children[i],p));

document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>{
    b.classList.toggle("is-active",b===btn);
    b.setAttribute("aria-pressed",b===btn?"true":"false")});
  const f=btn.dataset.filter;
  document.querySelectorAll(".project").forEach(card=>{
    card.hidden=!(f==="all"||card.dataset.cat===f)});
}));

/* Project dialog */
const backdrop=document.getElementById("modalBackdrop"),
      modalBody=document.getElementById("modalBody"),
      closeBtn=document.getElementById("modalClose");
let lastFocus=null;
function openModal(p){
  lastFocus=document.activeElement;
  document.getElementById("modalHead").innerHTML=
    `<p class="status-line"><span class="status">${p.status}</span> · ${p.meta.join(" · ")}</p>
     <h3 id="modalTitle">${p.title}</h3>`;
  modalBody.innerHTML=`
    ${carouselHTML(p,true)}
    <p class="modal-summary">${p.summary}</p>
    ${p.note?`<p class="legal-note">${p.note}</p>`:""}
    <p class="modal-eyebrow">What was built</p>
    <ul class="modal-detail">${p.detail.map(d=>`<li>${d}</li>`).join("")}</ul>
    <p class="modal-eyebrow">Deliverables</p>
    <ul class="modal-detail">${p.deliverables.map(d=>`<li>${d}</li>`).join("")}</ul>
    <p class="modal-eyebrow">Stack</p><p class="modal-summary">${p.stack}</p>
    ${p.downloads?`<p class="modal-eyebrow">Downloads — real files</p>
      <div class="download-grid">${p.downloads.map(d=>`<a class="download-item" href="${d.href}" download>${d.label}<span>Download</span></a>`).join("")}</div>`:""}`;
  document.getElementById("modalFoot").innerHTML=`
    ${p.link?`<a class="btn" href="${p.link}" target="_blank" rel="noopener">${p.linkLabel}</a>`:""}
    ${p.downloads?`<a class="btn btn-plain" href="${p.downloads[0].href}" download>Download pack</a>`:""}
    <a class="btn btn-plain" href="https://wa.me/2349015183471?text=${encodeURIComponent("Hello Orwin Technology Limited, I want a project like "+p.title)}" target="_blank" rel="noopener">WhatsApp</a>`;
  backdrop.hidden=false;
  document.body.classList.add("modal-open");
  modalBody.scrollTop=0;
  initCarousel(modalBody,p);
  closeBtn.focus();
}
function closeModal(){
  backdrop.hidden=true;
  document.body.classList.remove("modal-open");
  if(lastFocus)lastFocus.focus();
}
grid.addEventListener("click",e=>{
  const b=e.target.closest("[data-open]");
  if(b)openModal(PROJECTS.find(p=>p.id===b.dataset.open))});
closeBtn.addEventListener("click",closeModal);
backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeModal()});
document.addEventListener("keydown",e=>{
  if(backdrop.hidden)return;
  if(e.key==="Escape")closeModal();
  if(e.key==="Tab"){
    const f=[...backdrop.querySelectorAll("button,a[href]")].filter(el=>el.offsetParent!==null);
    if(!f.length)return;
    const first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
});

/* Menu */
const menuBtn=document.getElementById("menuBtn"),mobileMenu=document.getElementById("mobileMenu");
menuBtn.addEventListener("click",()=>{
  const open=mobileMenu.hidden;mobileMenu.hidden=!open;
  menuBtn.setAttribute("aria-expanded",String(open));
  menuBtn.setAttribute("aria-label",open?"Close menu":"Open menu")});
mobileMenu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  mobileMenu.hidden=true;menuBtn.setAttribute("aria-expanded","false");
  menuBtn.setAttribute("aria-label","Open menu")}));

/* Theme */
const themeBtn=document.getElementById("themeBtn");
function paintThemeBtn(){
  themeBtn.textContent=document.documentElement.dataset.theme==="dark"?"Light":"Dark";
  themeBtn.setAttribute("aria-label","Switch to "+themeBtn.textContent.toLowerCase()+" theme");}
paintThemeBtn();
themeBtn.addEventListener("click",()=>{
  const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
  document.documentElement.dataset.theme=next;
  try{localStorage.setItem("orwin-theme",next)}catch(e){}
  paintThemeBtn()});

document.getElementById("year").textContent=new Date().getFullYear();
