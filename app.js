"use strict";
/* Selected Work — evidence-backed projects only.
   status: Live / Finished / Prototype / In progress. Nothing forged:
   previews are real assets; in-progress work is labelled as such. */
const S=(src,caption,tab)=>({src,caption,tab:tab||""});
const BRAND_DOWNLOADS=[
["Full brand pack (ZIP, everything)","assets/downloads/orwin-technology-ltd-brand-pack.zip"],
["Letterhead (PDF)","assets/downloads/letterhead-a4.pdf"],
["Invoice (PDF)","assets/downloads/invoice-a4.pdf"],
["Brand sheet (PDF)","assets/downloads/brand-sheet.pdf"],
["Primary logo (SVG)","assets/downloads/orwin-technology-ltd-primary-navy.svg"],
["Descriptor logo (SVG)","assets/downloads/orwin-technology-ltd-descriptor-navy.svg"],
["Stacked logo (SVG)","assets/downloads/orwin-technology-ltd-stacked-navy.svg"],
["Mono logo (SVG)","assets/downloads/orwin-technology-ltd-mono-navy-transparent.svg"],
["Mark on navy (SVG)","assets/downloads/orwin-technology-ltd-mark-on-navy.svg"],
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
["NDA template (DOCX)","assets/downloads/nda.docx"]
].map(([label,href])=>({label,href}));
const PROJECTS=[
{id:"orwin",cat:"platform",status:"Live",aspect:"portrait",logo:"assets/work/orwin/orwin-cooperative-logo.png",
title:"Örwin Multipurpose Cooperative Society LTD",
meta:["Live product","Cooperative platform"],
summary:"A complete cooperative platform built by Orwin Technology Limited: member portal, rotational Ajo circles, loan workflows, airtime/data/bills with cashback, identity verification, receipts, and an Admin Command Center — with an AI assistant, Ezi, inside.",
note:"Technology partner: Orwin Technology Limited. Legal truth until incorporation and transfer complete: the current registered technical partner remains Kero Graphics Studio Code (KGSC), CAC BN 8007907. Orwin Technology Limited is not claimed as registered yet.",
slides:[
S("assets/work/orwin/app-home-v2.webp","Member home — save together, top up, earn cashback"),
S("assets/work/orwin/app-ajo-v2.webp","Ajo circles — your money, growing together"),
S("assets/work/orwin/app-vtu-v2.webp","Airtime and data for every network, cashback shown before you pay"),
S("assets/work/orwin/app-ezi-v2.webp","Ezi AI assistant — guidance in plain language"),
S("assets/work/orwin/app-kyc-v2.webp","Basic KYC — verified in minutes, identity masked and locked")],
detail:["Member portal with Basic KYC, physical verification (PPE) workflow, transfer-deposit funding account and wallet","Rotational Ajo circles with guarantors, charges, payouts and completion certificates","Loan application, underwriting audit and manual Admin approval workflow","Airtime, data, education PINs, cable/electricity and Pro Apps with exact cashback maths","Admin Command Center: revenue truth, supplier prices, member management, notifications","Ezi AI assistant for members and Admin, receipts with unique IDs, responsive PWA with Capacitor Android direction","Money rules locked on the database: unique record before every debit, exactly-once credit and delivery"],
deliverables:["Member portal + Admin Command Center","Ajo, loans, VTU, Pro Apps, cashback","Identity verification + PPE workflow","Ezi AI assistant","Receipts, records, audit trails"],
stack:"React · TypeScript · Supabase/PostgreSQL · Edge Functions · Paystack · Vercel",
link:"https://ojoro.site",linkLabel:"Visit ojoro.site"},
{id:"brand",cat:"brand",status:"Finished",
title:"Orwin Technology Limited Identity & Brand Pack",meta:["Brand system","Design"],
summary:"The F1 Slash Ö identity: one ownable mark — the signature Ö dots, an emerald code-slash through two arcs — with logo variants, favicons, letterhead, cards, social, signage, T-shirt print files and 10 editable DOCX templates. Browse it below; download the real files.",
slides:[
S("assets/work/brand/logo-primary.webp","Primary logo — navy","Logos"),
S("assets/work/brand/logo-descriptor.webp","Descriptor lockup — ICT · Software · Web · UI/UX · Graphics","Logos"),
S("assets/work/brand/logo-stacked.webp","Stacked logo","Logos"),
S("assets/work/brand/logo-mono.webp","Mono white on navy","Logos"),
S("assets/work/brand/app-icon.webp","App icon","Logos"),
S("assets/work/brand/letterhead.webp","A4 letterhead","Documents"),
S("assets/work/brand/invoice.webp","A4 invoice","Documents"),
S("assets/work/brand/brand-sheet.webp","Brand sheet — colours, type, rules","Documents"),
S("assets/work/brand/card-front.webp","Business card — front","Print"),
S("assets/work/brand/card-back.webp","Business card — back","Print"),
S("assets/work/brand/signage.webp","Signage — horizontal navy","Print"),
S("assets/work/brand/tshirt.webp","T-shirt preview — navy and white","Print"),
S("assets/work/brand/social-banner.webp","Social banner","Social"),
S("assets/work/brand/social-post.webp","Social post","Social")],
tabs:["Logos","Documents","Print","Social"],
detail:["Brand strategy first: one mark, one idea; services live in the descriptor line, not drawn into the logo","Logo system: primary, descriptor, stacked, mark-only and monochrome versions in SVG and PNG","Favicon and app-icon set, letterhead, business cards, invoice, social banners and signage","Editable DOCX templates: letterhead, invoice, quotation, receipt, proposal, authorisation, board resolution, company profile, service agreement, NDA","T-shirt front, back, sleeve and left-chest print files for navy and white shirts, with print specifications","Brand guidelines: colours, typography, voice, clear space, minimum sizes, do and don't"],
deliverables:["Logo system (SVG + PNG)","Favicon + app icons","Letterhead, invoice, cards, signage","Social banners and posts","T-shirt print files + spec","10 DOCX templates","Brand guidelines + sheet PDF"],
stack:"Brand strategy · SVG identity · Print & document systems",
downloads:BRAND_DOWNLOADS,downloadLabel:"Download brand pack"},
{id:"portfolio",cat:"platform",status:"Live",
title:"This Portfolio Website",meta:["Current work","Web"],
summary:"The site you are reading: a fast, build-free static portfolio with an interactive project showcase, accessible modals, motion that responds as you move, and a contact form with WhatsApp/email fallback — hosted as a static site.",
slides:[
S("assets/work/portfolio/desktop.webp","Desktop home — portrait hero, services, work"),
S("assets/work/portfolio/hero-motion.webp","Interactive hero — orbit, glow and parallax"),
S("assets/work/portfolio/phone.webp","Phone layout — responsive first"),
S("assets/work/portfolio/contact-phone.webp","Contact form on phone — email, phone, project type")],
detail:["Vanilla HTML, CSS and JavaScript — no framework, no build step, nothing to break","Interactive showcase: carousels, galleries, downloads, filter animation","Responsive from 320px phones to desktop, with reduced-motion support","Accessible modals: focus trap, Escape and backdrop close, bottom-sheet on phones","Contact form via FormSubmit with confirmation auto-reply; WhatsApp/email fallback always available","SEO and social meta, favicon and manifest from the F1 brand pack"],
deliverables:["Static site, no build step","Interactive showcase + galleries","Motion system, reduced-motion safe","Contact form + email templates"],
stack:"HTML · CSS · JavaScript · Render Static Site"},
{id:"marketing",cat:"brand",status:"Finished",aspect:"portrait",
title:"Marketing & Occasion Design Systems",meta:["Design system","Graphics"],
summary:"Flyer, banner and festive-greeting systems for Örwin: soft-white premium artwork, exact logo and type placed by code, and an occasion calendar that stands each celebration on its own.",
slides:[
S("assets/work/marketing/cashback-v2.webp","Cashback flyer — every top-up pays you back"),
S("assets/work/marketing/loans-v2.webp","Member loans flyer — borrow with a record"),
S("assets/work/marketing/pro-apps-v2.webp","Pro Apps flyer — Canva Pro, the cooperative way"),
S("assets/work/marketing/christmas.webp","Christmas greeting hero — minimalist luxury"),
S("assets/work/marketing/new-year.webp","New Year greeting hero"),
S("assets/work/marketing/celebration.webp","Celebration greeting hero")],
detail:["Flyer and poster packs showing the real product interface, never a redrawn approximation","Festive greeting system: minimalist luxury heroes, exact logo/type overlay, approval gates before any send","Announcement banner rules: one scene, one headline, one call to action, little text","Occasion calendar covering Christian, Muslim, Nigerian, international and carnival days with verified dates"],
deliverables:["Flyer pack (14 designs + formats)","Festive greeting heroes","Announcement banner rules","Occasion calendar system"],
stack:"Graphics design · Design rules · Asset systems"},
{id:"sentinel",cat:"prototype",status:"Prototype",
title:"Sentinel Anti-Theft Module",meta:["Prototype","Phase 0"],
summary:"A trackable sentinel module concept for lawful device tracking and lock — Phase 0 software proof and a two-phone Android test build, designed before any own-phone hardware. Diagrams below are labelled prototype; no fake device photo.",
slides:[
S("assets/work/sentinel/architecture.svg","Architecture diagram — module, relay phones, owner-only location"),
S("assets/work/sentinel/phase0.svg","Phase 0 plan — protocol, two-phone test, module next")],
detail:["Phase 0 software proof of the tracking/lock concept","Two-phone Android test build for device testing","Lawful tracking and lock only — harmful variants explicitly rejected by design","Open-source module first, so the idea can be inspected before hardware"],
deliverables:["Product plan + protocol","Phase 0 software proof","Two-phone Android test build"],
stack:"Android test build · Software proof of concept"},
{id:"greendeck",cat:"prototype",status:"In progress",
title:"GreenDeck",meta:["In progress"],
summary:"A project currently in progress. Details and visuals will be published here when they are ready — nothing is shown before it is real.",
slides:[],
detail:["Status: in progress","Details and visuals coming when ready"],
deliverables:["In progress — not yet published"],
stack:"In progress"}
];
/* ---- interactive carousel (card + modal gallery share this) ---- */
function carouselHTML(p,large){
  if(!p.slides.length)return `<div class="carousel carousel-empty" role="img" aria-label="${p.title} — in progress, visuals coming when ready"><div class="car-stage"><div class="empty-panel"><span class="pill pill-progress">${p.status}</span><strong>${p.title}</strong><span>Visuals coming when ready — nothing forged.</span></div></div><div class="car-bar"><span class="car-count">In progress</span><span class="car-caption">Details published when ready</span></div></div>`;
  return `<div class="carousel${large?" carousel-large":""}${p.aspect?" carousel-"+p.aspect:""}" data-carousel tabindex="0" role="region" aria-roledescription="carousel" aria-label="${p.title} preview">
    <div class="car-stage">
      <div class="carousel-track">${p.slides.map((sl,i)=>`<figure class="slide${i===0?" is-active":""}" data-tab="${sl.tab}"><div class="slide-frame"><div class="frame-bar" aria-hidden="true"><i></i><i></i><i></i><span>${p.title}</span></div><img src="${sl.src}" alt="${sl.caption}" loading="${large||i<2?"eager":"lazy"}"${i===0?' fetchpriority="high"':""} decoding="async"></div></figure>`).join("")}</div>
      ${p.logo?`<img class="carousel-logo" src="${p.logo}" alt="Örwin Multipurpose Cooperative Society LTD logo" width="46" height="46">`:""}
      <span class="pill status-pill status-${p.status.toLowerCase().replace(" ","-")}">${p.status}</span>
      <button class="car-btn car-prev" type="button" aria-label="Previous preview">‹</button>
      <button class="car-btn car-next" type="button" aria-label="Next preview">›</button>
    </div>
    <div class="car-bar">
      <span class="car-count" aria-label="Slide 1 of ${p.slides.length}">1 / ${p.slides.length}</span>
      <span class="car-caption" aria-live="polite">${p.slides[0].caption}</span>
      <span class="car-dots" role="tablist" aria-label="Preview slides">${p.slides.map((sl,i)=>`<button type="button" class="car-dot${i===0?" is-active":""}" data-dot="${i}" aria-label="Show preview ${i+1}: ${sl.caption}"></button>`).join("")}</span>
      <span class="car-progress" aria-hidden="true"><i style="width:${100/p.slides.length}%"></i></span>
    </div>
  </div>${large?`<div class="car-thumbs">${p.slides.map((sl,i)=>`<button type="button" class="car-thumb${i===0?" is-active":""}" data-thumb="${i}" aria-label="Preview ${i+1}: ${sl.caption}"><img src="${sl.src}" alt="" loading="lazy"><span>${i+1}</span></button>`).join("")}</div>`:""}`;
}
function initCarousel(root,p){
  const el=root.querySelector("[data-carousel]");if(!el)return null;
  const slides=[...el.querySelectorAll(".slide")],dots=[...el.querySelectorAll(".car-dot")],
        thumbs=[...root.querySelectorAll(".car-thumb")],caption=el.querySelector(".car-caption"),count=el.querySelector(".car-count"),progress=el.querySelector(".car-progress i");
  let idx=0,timer=null,visible=false,paused=false;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  function show(n){
    idx=(n+slides.length)%slides.length;
    slides.forEach((sl,i)=>sl.classList.toggle("is-active",i===idx));
    dots.forEach((d,i)=>d.classList.toggle("is-active",i===idx));
    thumbs.forEach((t,i)=>t.classList.toggle("is-active",i===idx));
    if(caption)caption.textContent=p.slides[idx].caption;
    if(count){count.textContent=(idx+1)+" / "+slides.length;count.setAttribute("aria-label","Slide "+(idx+1)+" of "+slides.length)}
    if(progress)progress.style.width=((idx+1)/slides.length*100)+"%";
    const activeThumb=thumbs[idx];if(activeThumb)activeThumb.scrollIntoView({block:"nearest",inline:"nearest",behavior:reduced?"auto":"smooth"});
  }
  function play(){stop();if(reduced||slides.length<2)return;
    timer=setInterval(()=>{if(visible&&!paused&&!document.hidden)show(idx+1)},4200)}
  function stop(){if(timer)clearInterval(timer);timer=null}
  el.querySelector(".car-prev").addEventListener("click",e=>{e.stopPropagation();show(idx-1);play()});
  el.querySelector(".car-next").addEventListener("click",e=>{e.stopPropagation();show(idx+1);play()});
  dots.forEach(d=>d.addEventListener("click",e=>{e.stopPropagation();show(+d.dataset.dot);play()}));
  thumbs.forEach(t=>t.addEventListener("click",()=>{show(+t.dataset.thumb);play()}));
  el.addEventListener("keydown",e=>{
    if(e.key==="ArrowLeft"){e.preventDefault();show(idx-1)}
    if(e.key==="ArrowRight"){e.preventDefault();show(idx+1)}});
  ["pointerenter","focusin","pointerdown","touchstart"].forEach(ev=>el.addEventListener(ev,()=>paused=true,{passive:true}));
  ["pointerleave","focusout"].forEach(ev=>el.addEventListener(ev,()=>paused=false));
  el.addEventListener("pointerup",()=>setTimeout(()=>paused=false,2500));
  let startX=null;
  el.addEventListener("pointerdown",e=>startX=e.clientX);
  el.addEventListener("pointerup",e=>{
    if(startX===null)return;const dx=e.clientX-startX;startX=null;
    if(Math.abs(dx)>42)show(idx+(dx<0?1:-1))});
  new IntersectionObserver(es=>es.forEach(en=>visible=en.isIntersecting),{threshold:.35}).observe(el);
  play();
  return {show,stop,goToTab(tab){
    const i=p.slides.findIndex(sl=>sl.tab===tab);if(i>=0)show(i)}};
}
const grid=document.getElementById("projectGrid");
grid.innerHTML=PROJECTS.map(p=>`
<article class="project reveal" data-cat="${p.cat}">
  ${carouselHTML(p,false)}
  <div class="project-body">
    <div class="project-meta"><span class="pill status-${p.status.toLowerCase().replace(" ","-")}">${p.status}</span>${p.meta.map(m=>`<span class="pill">${m}</span>`).join("")}</div>
    <h3 class="project-title">${p.logo?`<img src="${p.logo}" alt="" width="34" height="34">`:""}${p.title}</h3>
    <p>${p.summary}</p>
    <div class="project-actions">
      <button class="btn btn-primary btn-sm" data-open="${p.id}">Preview &amp; details</button>
      ${p.link?`<a class="btn btn-ghost btn-sm" href="${p.link}" target="_blank" rel="noopener">${p.linkLabel}</a>`:""}
      ${p.downloads?`<a class="btn btn-ghost btn-sm" href="${p.downloads[0].href}" download>${p.downloadLabel}</a>`:""}
    </div>
  </div>
</article>`).join("");
PROJECTS.forEach((p,i)=>initCarousel(grid.children[i],p));
/* ============================================================
   Motion engine — pill glide, FLIP filters, origin-aware modal,
   scroll progress/process, hero pointer parallax, spotlight.
   Transform/opacity only, rAF-throttled, reduced-motion safe.
   ============================================================ */
const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer=matchMedia("(hover: hover) and (pointer: fine)").matches;
/* stagger index for grid children */
document.querySelectorAll(".grid").forEach(g=>[...g.children].forEach((el,i)=>el.style.setProperty("--d",i%3)));
/* pill glide helper (nav + filter chips) */
function glidePill(pill,container,target){
  if(!pill||!target){if(pill)pill.style.opacity="0";return}
  const c=container.getBoundingClientRect(),t=target.getBoundingClientRect();
  pill.style.width=t.width+"px";
  pill.style.transform=`translate(${t.left-c.left}px,-50%)`;
  pill.style.opacity="1";
}
const mainNav=document.getElementById("mainNav"),navPill=document.getElementById("navPill");
function moveNavPill(target){
  if(!navPill)return;
  const active=target||mainNav.querySelector("a.is-active");
  if(!active){navPill.style.opacity="0";return}
  const c=mainNav.getBoundingClientRect(),t=active.getBoundingClientRect();
  navPill.style.width=t.width+"px";
  navPill.style.transform=`translate(${t.left-c.left}px,-50%)`;
  navPill.style.opacity="1";
}
if(mainNav){
  mainNav.querySelectorAll("a").forEach(a=>{
    a.addEventListener("pointerenter",()=>moveNavPill(a));
    a.addEventListener("focus",()=>moveNavPill(a));
  });
  mainNav.addEventListener("pointerleave",()=>moveNavPill());
  mainNav.addEventListener("focusout",()=>setTimeout(()=>moveNavPill(),0));
}
/* filters with FLIP reposition + entering fade/scale */
const filtersEl=document.getElementById("filters"),chipPill=document.getElementById("chipPill");
function moveChipPill(){
  const active=filtersEl.querySelector(".chip.is-active");
  if(!active||!chipPill)return;
  const c=filtersEl.getBoundingClientRect(),t=active.getBoundingClientRect();
  chipPill.style.width=t.width+"px";
  chipPill.style.height=t.height+"px";
  chipPill.style.transform=`translate(${t.left-c.left}px,${t.top-c.top}px)`;
  chipPill.style.opacity="1";
}
document.querySelectorAll(".chip").forEach(chip=>chip.addEventListener("click",()=>{
  document.querySelectorAll(".chip").forEach(c=>{c.classList.toggle("is-active",c===chip);c.setAttribute("aria-pressed",c===chip?"true":"false")});
  moveChipPill();
  const f=chip.dataset.filter,cards=[...document.querySelectorAll(".project")];
  const first=new Map(cards.filter(c=>!c.hidden).map(c=>[c,c.getBoundingClientRect()]));
  const entering=[];
  cards.forEach(card=>{
    const show=f==="all"||card.dataset.cat===f;
    if(show&&card.hidden){card.hidden=false;entering.push(card)}
    else if(!show)card.hidden=true;
  });
  if(reducedMotion)return;
  cards.filter(c=>!c.hidden&&first.has(c)).forEach(card=>{
    const a=first.get(card),b=card.getBoundingClientRect(),dx=a.left-b.left,dy=a.top-b.top;
    if(dx||dy){
      card.style.transition="none";
      card.style.transform=`translate(${dx}px,${dy}px)`;
      requestAnimationFrame(()=>{card.style.transition="";card.style.transform=""});
    }
  });
  entering.forEach((card,i)=>{
    card.classList.add("is-entering");
    card.style.transitionDelay=(i*60)+"ms";
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      card.classList.remove("is-entering");
      setTimeout(()=>card.style.transitionDelay="",600);
    }));
  });
}));
/* modal — origin-aware spring open, smooth close, focus trap */
const backdrop=document.getElementById("modalBackdrop"),modalBody=document.getElementById("modalBody"),closeBtn=document.getElementById("modalClose");
let lastFocus=null,modalClosing=false;
let modalCarousel=null;
function openModal(p,trigger){
  lastFocus=document.activeElement;modalClosing=false;
  document.getElementById("modalHead").innerHTML=`
  <div class="modal-head-in">
    <span class="pill status-${p.status.toLowerCase().replace(" ","-")}">${p.status}</span>
    <h3 id="modalTitle">${p.logo?`<img class="modal-logo" src="${p.logo}" alt="" width="36" height="36">`:""}<span>${p.title}</span></h3>
  </div>`;
  modalBody.innerHTML=`
  <div class="modal-hero">${carouselHTML(p,true)}</div>
  ${p.tabs?`<div class="gallery-tabs" role="tablist" aria-label="Gallery sections">${p.tabs.map((t,i)=>`<button type="button" class="gallery-tab${i===0?" is-active":""}" data-gtab="${t}">${t}</button>`).join("")}</div>`:""}
  <div class="project-meta">${p.meta.map(m=>`<span class="pill">${m}</span>`).join("")}</div>
  <p class="modal-summary">${p.summary}</p>
  ${p.note?`<p class="legal-note">${p.note}</p>`:""}
  <p class="modal-eyebrow">What was built</p><ul class="modal-detail">${p.detail.map(d=>`<li>${d}</li>`).join("")}</ul>
  <p class="modal-eyebrow">Deliverables</p><ul class="deliverables">${p.deliverables.map(d=>`<li>${d}</li>`).join("")}</ul>
  <p class="modal-eyebrow">Stack</p><div class="stack-chips">${p.stack.split("·").map(x=>`<span>${x.trim()}</span>`).join("")}</div>
  ${p.downloads?`<p class="modal-eyebrow">Downloads — real files</p><div class="download-grid">${p.downloads.map(d=>`<a class="download-item" href="${d.href}" download>${d.label}<span>Download</span></a>`).join("")}</div>`:""}`;
  document.getElementById("modalFoot").innerHTML=`
  ${p.link?`<a class="btn btn-primary" href="${p.link}" target="_blank" rel="noopener">${p.linkLabel}</a>`:""}
  ${p.downloads?`<a class="btn btn-ghost" href="${p.downloads[0].href}" download>Download pack</a>`:""}
  <a class="btn btn-wa" href="https://wa.me/2349015183471?text=${encodeURIComponent("Hello Orwin Technology Limited, I want a project like "+p.title)}" target="_blank" rel="noopener">WhatsApp</a>
  <a class="btn btn-ghost" href="#contact" data-close-link>Discuss similar</a>`;
  const modal=backdrop.querySelector(".modal");
  if(trigger&&!reducedMotion){
    const r=trigger.getBoundingClientRect();
    const ox=(r.left+r.width/2)-innerWidth/2,oy=(r.top+r.height/2)-innerHeight/2;
    modal.style.setProperty("--ox",Math.max(-220,Math.min(220,ox*.45))+"px");
    modal.style.setProperty("--oy",Math.max(-260,Math.min(260,oy*.45))+"px");
  }else{modal.style.setProperty("--ox","0px");modal.style.setProperty("--oy","24px")}
  backdrop.hidden=false;backdrop.classList.remove("closing");
  document.body.classList.add("modal-open");closeBtn.focus();
  modalCarousel=initCarousel(modalBody,p);
  modalBody.querySelectorAll("[data-gtab]").forEach(tab=>tab.addEventListener("click",()=>{
    modalBody.querySelectorAll("[data-gtab]").forEach(t=>t.classList.toggle("is-active",t===tab));
    if(modalCarousel)modalCarousel.goToTab(tab.dataset.gtab);
  }));
  document.getElementById("modalFoot").querySelector("[data-close-link]").addEventListener("click",closeModal);
}
function closeModal(){
  if(backdrop.hidden||modalClosing)return;
  const done=()=>{
    backdrop.hidden=true;backdrop.classList.remove("closing");modalClosing=false;
    document.body.classList.remove("modal-open");
    if(lastFocus)lastFocus.focus();
  };
  if(reducedMotion){done();return}
  modalClosing=true;backdrop.classList.add("closing");
  setTimeout(done,210);
}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(b)openModal(PROJECTS.find(p=>p.id===b.dataset.open),b.closest(".project")||b)});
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
/* mobile menu — origin-aware stagger (CSS handles motion) */
const menuBtn=document.getElementById("menuBtn"),mobileMenu=document.getElementById("mobileMenu");
menuBtn.addEventListener("click",()=>{
  const open=mobileMenu.hidden;mobileMenu.hidden=!open;
  menuBtn.setAttribute("aria-expanded",String(open));
  menuBtn.setAttribute("aria-label",open?"Close menu":"Open menu");
});
mobileMenu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{mobileMenu.hidden=true;menuBtn.setAttribute("aria-expanded","false");menuBtn.setAttribute("aria-label","Open menu")}));
/* reveal + active nav */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.05,rootMargin:"0px 0px 8% 0px"});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
setTimeout(()=>document.querySelectorAll(".reveal").forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight)el.classList.add("in")}),1500);
const sections=["services","work","process","about","faq"];
const navIO=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){
    document.querySelectorAll(".main-nav a").forEach(a=>a.classList.toggle("is-active",a.getAttribute("href")==="#"+e.target.id));
    moveNavPill();
  }
}),{rootMargin:"-40% 0px -55% 0px"});
sections.forEach(id=>{const s=document.getElementById(id);if(s)navIO.observe(s)});
/* process steps activate sequentially as they enter */
const stepIO=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add("is-active");stepIO.unobserve(e.target)}
}),{threshold:.45,rootMargin:"0px 0px -12% 0px"});
document.querySelectorAll(".steps li").forEach(li=>stepIO.observe(li));
/* FAQ smooth height (native details fallback without JS) */
document.querySelectorAll(".faq details").forEach(d=>{
  const summary=d.querySelector("summary"),body=d.querySelector("p");
  summary.addEventListener("click",e=>{
    if(reducedMotion||!body||!body.animate)return;
    e.preventDefault();
    if(d.open){
      const a=body.animate([{height:body.scrollHeight+"px",opacity:1},{height:"0px",opacity:0}],{duration:240,easing:"cubic-bezier(.22,.9,.28,1)"});
      body.style.overflow="hidden";
      a.onfinish=()=>{d.open=false;body.style.overflow=""};
    }else{
      d.open=true;body.style.overflow="hidden";
      const a=body.animate([{height:"0px",opacity:0},{height:body.scrollHeight+"px",opacity:1}],{duration:300,easing:"cubic-bezier(.22,.9,.28,1)"});
      a.onfinish=()=>{body.style.overflow=""};
    }
  });
});
/* ticker duplicate + pause on touch */
const track=document.getElementById("tickerTrack");track.innerHTML+=track.innerHTML;
const ticker=track.closest(".ticker");let tickerTimer=null;
ticker.addEventListener("pointerdown",()=>{ticker.classList.add("is-paused");clearTimeout(tickerTimer)});
ticker.addEventListener("pointerup",()=>{tickerTimer=setTimeout(()=>ticker.classList.remove("is-paused"),1600)});
ticker.addEventListener("pointercancel",()=>ticker.classList.remove("is-paused"));
/* card spotlight follows pointer (fine pointers only) */
if(finePointer&&!reducedMotion){
  document.querySelectorAll(".card,.project").forEach(card=>{
    card.addEventListener("pointermove",e=>{
      const r=card.getBoundingClientRect();
      card.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");
      card.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");
    });
  });
}
/* hero pointer parallax + glow (desktop), subtle scroll drift (touch) */
const hero=document.getElementById("hero");
if(hero&&finePointer&&!reducedMotion){
  hero.addEventListener("pointermove",e=>{
    const r=hero.getBoundingClientRect();
    const nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;
    hero.style.setProperty("--px",(nx*-10)+"px");
    hero.style.setProperty("--py",(ny*-8)+"px");
    hero.style.setProperty("--ox",(nx*16)+"px");
    hero.style.setProperty("--oy",(ny*12)+"px");
    hero.style.setProperty("--gx",(e.clientX-r.left)+"px");
    hero.style.setProperty("--gy",(e.clientY-r.top)+"px");
  });
  hero.addEventListener("pointerleave",()=>{
    ["--px","--py","--ox","--oy"].forEach(v=>hero.style.setProperty(v,"0px"));
  });
}
/* one rAF-throttled scroll handler: progress, process line,
   background orbit, hero touch drift, back-to-top */
const progressBar=document.getElementById("scrollProgress");
const bgOrbit=document.getElementById("bgOrbit");
const backTop=document.getElementById("backTop");
const stepsEl=document.querySelector(".steps");
let scrollQueued=false;
function onScroll(){
  scrollQueued=false;
  const max=document.documentElement.scrollHeight-innerHeight;
  const progress=max>0?Math.min(1,scrollY/max):0;
  if(progressBar)progressBar.style.transform=`scaleX(${progress})`;
  if(bgOrbit&&!reducedMotion)bgOrbit.style.setProperty("--orbit-y",(progress*-140)+"px");
  if(hero&&!finePointer&&!reducedMotion&&scrollY<innerHeight){
    hero.style.setProperty("--py",(scrollY*.035)+"px");
    hero.style.setProperty("--oy",(scrollY*-.05)+"px");
  }
  if(stepsEl){
    const r=stepsEl.getBoundingClientRect();
    const p=Math.max(0,Math.min(1,(innerHeight*.72-r.top)/r.height));
    stepsEl.style.setProperty("--process-progress",p);
  }
  /* IO backup: activate steps/nav from scroll position too */
  document.querySelectorAll(".steps li").forEach(li=>{
    if(li.getBoundingClientRect().top<innerHeight*.78)li.classList.add("is-active");
  });
  let current=null;
  sections.forEach(id=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<innerHeight*.45)current=id});
  if(current){
    document.querySelectorAll(".main-nav a").forEach(a=>a.classList.toggle("is-active",a.getAttribute("href")==="#"+current));
    moveNavPill();
  }
  if(backTop){
    const show=scrollY>650;
    backTop.hidden=false;
    backTop.classList.toggle("is-visible",show);
    backTop.tabIndex=show?0:-1;
  }
}
addEventListener("scroll",()=>{if(!scrollQueued){scrollQueued=true;setTimeout(onScroll,16)}},{passive:true});
addEventListener("resize",()=>{moveNavPill();moveChipPill();onScroll()},{passive:true});
backTop.addEventListener("click",()=>scrollTo({top:0,behavior:reducedMotion?"auto":"smooth"}));
requestAnimationFrame(()=>{moveNavPill();moveChipPill();onScroll()});
setTimeout(()=>{moveNavPill();moveChipPill()},600);
/* contact form — FormSubmit native POST primary (autoresponse needs
   non-AJAX submit + captcha enabled), WhatsApp/email fallback */
const contactForm=document.getElementById("contactForm");
const sendBtn=document.getElementById("sendBtn");
const formError=document.getElementById("formError");
const formStatus=document.getElementById("formStatus");
let sending=false;
function showError(text){formStatus.hidden=true;formError.textContent=text;formError.hidden=false}
function showStatus(text,warning){
  formError.hidden=true;formStatus.textContent=text;
  formStatus.classList.toggle("is-warning",!!warning);formStatus.hidden=false;
}
function readForm(){
  const fd=new FormData(contactForm);
  return{
    name:String(fd.get("name")||"").trim(),
    email:String(fd.get("email")||"").trim(),
    phone:String(fd.get("phone")||"").trim(),
    type:String(fd.get("type")||""),
    message:String(fd.get("message")||"").trim(),
    honeypot:String(fd.get("_honey")||"").trim()
  };
}
function markInvalid(fieldName,invalid){
  const el=contactForm.elements[fieldName];
  if(el)el.setAttribute("aria-invalid",invalid?"true":"false");
}
function validate(data,requireEmail){
  ["name","email","phone","message"].forEach(f=>markInvalid(f,false));
  if(!data.name){markInvalid("name",true);return"Please add your name."}
  if(requireEmail&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)){
    markInvalid("email",true);return"Please add a correct email address so your confirmation can reach you.";
  }
  if(!requireEmail&&data.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)){
    markInvalid("email",true);return"That email address does not look correct. Please check it, or leave it and use WhatsApp.";
  }
  if(data.phone&&!/^[+()\-.\s\d]{7,20}$/.test(data.phone)){
    markInvalid("phone",true);return"That phone number does not look correct. Please check it, or leave it empty.";
  }
  if(!data.message){markInvalid("message",true);return"Please describe what you want to build."}
  return"";
}
function sendTimestamps(){
  try{return JSON.parse(sessionStorage.getItem("orwin-contact-sends")||"[]")}catch(e){return[]}
}
function rateLimited(){
  const now=Date.now(),recent=sendTimestamps().filter(t=>now-t<10*60*1000);
  return recent.length>=3||(recent.length&&now-recent[recent.length-1]<20000);
}
function recordSend(){
  try{
    const now=Date.now(),recent=sendTimestamps().filter(t=>now-t<10*60*1000);
    recent.push(now);sessionStorage.setItem("orwin-contact-sends",JSON.stringify(recent));
  }catch(e){/* sessionStorage unavailable — sending still works */}
}
function setSending(on){
  sending=on;
  contactForm.setAttribute("aria-busy",on?"true":"false");
  contactForm.querySelectorAll("button").forEach(b=>b.disabled=on);
  sendBtn.innerHTML=on?'<span class="spinner" aria-hidden="true"></span>Processing…':"Send enquiry";
}
contactForm.addEventListener("submit",e=>{
  if(sending){e.preventDefault();return}
  const data=readForm();
  if(data.honeypot){e.preventDefault();showError("Your message could not be sent just now. Please use the WhatsApp or email button below.");return}
  const problem=validate(data,true);
  if(problem){e.preventDefault();showError(problem);return}
  if(rateLimited()){
    e.preventDefault();
    showError("You have sent a few messages already. Please wait a little, or reach me faster on WhatsApp below.");
    return;
  }
  /* Valid: record for rate-limit, show Processing, block duplicates,
     then let the browser do the native FormSubmit POST. Success is
     only shown on thank-you.html after FormSubmit redirects there —
     never optimistically here. */
  recordSend();
  setSending(true);formError.hidden=true;formStatus.hidden=true;
});
/* WhatsApp / email fallback — opens the visitor's own apps */
document.querySelectorAll("#contactForm [data-fallback]").forEach(btn=>btn.addEventListener("click",()=>{
  if(sending)return;
  const data=readForm();
  const problem=validate(data,false);
  if(problem){showError(problem);return}
  formError.hidden=true;
  const lines=["Hello Keren, my name is "+data.name+".","Project type: "+data.type];
  if(data.email)lines.push("My email: "+data.email);
  if(data.phone)lines.push("My phone/WhatsApp: "+data.phone);
  lines.push("",data.message);
  const text=lines.join("\n");
  if(btn.dataset.fallback==="email"){
    location.href="mailto:kerenonen4@gmail.com?subject="+encodeURIComponent("Project enquiry — "+data.type)+"&body="+encodeURIComponent(text);
  }else{
    window.open("https://wa.me/2349015183471?text="+encodeURIComponent(text),"_blank","noopener");
  }
}));
document.getElementById("year").textContent=new Date().getFullYear();

/* ===== KGSC borrowings: truthful count-up + subtle hero particles ===== */
(function(){
  const nums=document.querySelectorAll(".stat-num[data-count]");
  if(nums.length){
    if(reducedMotion){nums.forEach(n=>n.textContent=n.dataset.count)}
    else{
      const countIO=new IntersectionObserver(es=>es.forEach(e=>{
        if(!e.isIntersecting)return;countIO.unobserve(e.target);
        const target=+e.target.dataset.count,t0=performance.now(),dur=1100;
        const tick=t=>{const p=Math.min(1,(t-t0)/dur),ease=1-Math.pow(1-p,3);
          e.target.textContent=Math.round(target*ease);
          if(p<1)requestAnimationFrame(tick);else e.target.textContent=target};
        requestAnimationFrame(tick);
      }),{threshold:.45});
      nums.forEach(n=>{n.textContent="0";countIO.observe(n)});
    }
  }
  const canvas=document.getElementById("heroParticles"),heroEl=document.getElementById("hero");
  if(!canvas||!heroEl||reducedMotion)return;
  const ctx=canvas.getContext("2d");let W=0,H=0,pts=[],raf=0,running=false;
  function resize(){
    const r=heroEl.getBoundingClientRect(),dpr=Math.min(1.25,devicePixelRatio||1);
    W=r.width;H=r.height;canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=W<640?16:30;
    pts=Array.from({length:count},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:1+Math.random()*1.6,e:Math.random()<.45}));
  }
  function frame(){
    if(!running)return;ctx.clearRect(0,0,W,H);
    for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
    for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
      const a=pts[i],b=pts[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;
      if(d<12100){ctx.strokeStyle=`rgba(11,23,42,${.10*(1-d/12100)})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
    }
    for(const p of pts){ctx.fillStyle=p.e?"rgba(0,182,122,.55)":"rgba(11,23,42,.38)";ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill()}
    raf=requestAnimationFrame(frame);
  }
  function setRunning(on){if(on&&!running){running=true;raf=requestAnimationFrame(frame)}else if(!on&&running){running=false;cancelAnimationFrame(raf)}}
  resize();let rz;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(resize,180)},{passive:true});
  new IntersectionObserver(es=>es.forEach(e=>setRunning(e.isIntersecting&&!document.hidden)),{threshold:.02}).observe(heroEl);
  document.addEventListener("visibilitychange",()=>setRunning(!document.hidden&&heroEl.getBoundingClientRect().bottom>0));
})();
