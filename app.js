"use strict";
/* Orwin Technology Limited — Builder's Bench.
   Project index rows expand in place. Status is plain text only:
   Active / Finished / Prototype / In progress. Previews are screenshots
   of actual webpages, or the actual files delivered. Nothing invented. */
const S=(src,caption,cls)=>({src,caption,cls:cls||""});
const BRAND_DOWNLOADS=[
["Full brand pack v2 (ZIP, all 236 files)","assets/downloads/orwin-technology-limited-brand-pack-v2.zip"],
["Brand book (PDF, 53 pages)","assets/downloads/orwin-technology-limited-brand-book.pdf"],
["Letterhead (PDF)","assets/brand-pack/files/03-documents/letterhead.pdf"],
["Invoice (PDF)","assets/brand-pack/files/03-documents/invoice.pdf"],
["Master Services Agreement (PDF, 9 pages)","assets/brand-pack/files/03-documents/service-agreement.pdf"],
["Brand guidelines (PDF)","assets/brand-pack/files/09-guidelines/brand-guidelines.pdf"],
["Colour & type sheet (PDF)","assets/brand-pack/files/09-guidelines/colour-and-type-sheet.pdf"],
["Primary logo (SVG)","assets/brand-pack/files/01-logo/orwin-technology-limited-primary-navy.svg"],
["Primary logo on navy (SVG)","assets/brand-pack/files/01-logo/orwin-technology-limited-primary-white.svg"],
["Stacked logo (SVG)","assets/brand-pack/files/01-logo/orwin-technology-limited-stacked-navy.svg"],
["Mark (SVG)","assets/brand-pack/files/01-logo/orwin-technology-limited-mark-navy.svg"],
["Favicon (SVG)","assets/brand-pack/files/02-favicon-app-icon/favicon.svg"],
["App icon (PNG)","assets/brand-pack/files/02-favicon-app-icon/app-icon-1024.png"],
["Letterhead template (DOCX)","assets/brand-pack/files/10-docx-templates/letterhead.docx"],
["Invoice template (DOCX)","assets/brand-pack/files/10-docx-templates/invoice.docx"],
["Quotation template (DOCX)","assets/brand-pack/files/10-docx-templates/quotation.docx"],
["Receipt template (DOCX)","assets/brand-pack/files/10-docx-templates/receipt.docx"],
["Proposal template (DOCX)","assets/brand-pack/files/10-docx-templates/proposal.docx"],
["Letter of authorisation (DOCX)","assets/brand-pack/files/10-docx-templates/letter-of-authorisation.docx"],
["Board resolution (DOCX)","assets/brand-pack/files/10-docx-templates/board-resolution.docx"],
["Company profile (DOCX)","assets/brand-pack/files/10-docx-templates/company-profile.docx"],
["Service agreement (DOCX)","assets/brand-pack/files/10-docx-templates/service-agreement.docx"],
["NDA template (DOCX)","assets/brand-pack/files/10-docx-templates/nda.docx"],
["Project brief template (DOCX)","assets/brand-pack/files/10-docx-templates/project-brief.docx"],
["Handover note template (DOCX)","assets/brand-pack/files/10-docx-templates/handover-note.docx"],
["Support request template (DOCX)","assets/brand-pack/files/10-docx-templates/support-request.docx"]
].map(([label,href])=>({label,href}));

const COOP_DOWNLOADS=[
["Cooperative brand pack v2 (ZIP, all 284 files)","assets/downloads/orwin-cooperative-brand-pack-v2.zip"],
["Cooperative brand book (PDF, 73 pages)","assets/downloads/orwin-cooperative-brand-book.pdf"],
["Cooperative letterhead (PDF)","assets/cooperative-brand-pack/files/03-documents/letterhead.pdf"],
["Member ID card front (PDF)","assets/cooperative-brand-pack/files/04-cards-id-certificate/id-card-front.pdf"],
["Ajo Completion Certificate (PDF)","assets/cooperative-brand-pack/files/04-cards-id-certificate/certificate.pdf"],
["Brand guidelines (PDF)","assets/cooperative-brand-pack/files/09-guidelines/brand-guidelines.pdf"],
["Crest logo (SVG)","assets/cooperative-brand-pack/files/01-logo/orwin-cooperative-primary-navy.svg"],
["Crest logo on navy (SVG)","assets/cooperative-brand-pack/files/01-logo/orwin-cooperative-primary-white.svg"]
].map(([label,href])=>({label,href}));

const WALLET_DOWNLOADS=[
["Orwin Wallet logo pack (ZIP, 27 files)","assets/downloads/orwin-wallet-logo-pack.zip"],
["Approved logo (SVG)","assets/work/wallet/orwin-wallet-mark-navy.svg"],
["Monochrome black logo (SVG)","assets/work/wallet/orwin-wallet-mark-mono-black.svg"],
["Monochrome white logo (SVG)","assets/work/wallet/orwin-wallet-mark-mono-white.svg"],
["Logo representations sheet (WebP)","assets/work/wallet/wallet-logo-representations.webp"],
["Orwin Wallet roadmap (PDF)","assets/downloads/orwin-wallet-roadmap.pdf"]
].map(([label,href])=>({label,href}));

const PROJECTS=[
{id:"orwin",cat:"platform",status:"Active",
title:"Örwin Multipurpose Cooperative Society LTD",
meta:["Cooperative platform","ojoro.site"],
summary:"A complete cooperative platform and its full identity: 104 branding items and 284 files — crest suite, Admin-matched documents, member ID, certificates and print — listed under Cooperative branding. The platform: member portal, rotational Ajo circles, loan workflows, airtime/data/bills with cashback, identity verification, receipts, and an Admin Command Center — with an AI assistant, Ezi, inside.",
previewNote:"Screenshot preview — ojoro.site blocks embedding, so open it directly to use it.",
note:"Legal truth until incorporation and transfer complete: the current registered technical partner remains Kero Graphics Studio Code (KGSC), CAC BN 8007907. Orwin Technology Limited is not claimed as registered yet.",
slides:[
S("assets/work/web/orwin-home-desktop.webp","Örwin homepage — desktop screenshot of the public page"),
S("assets/work/web/orwin-home-phone.webp","Örwin homepage — phone screenshot of the public page"),
S("assets/work/web/orwin-signin-desktop.webp","Örwin sign-in page — desktop screenshot"),
S("assets/work/web/orwin-signin-phone.webp","Örwin sign-in page — phone screenshot")],
detail:["Member portal with Basic KYC, physical verification (PPE) workflow, transfer-deposit funding account and wallet","Rotational Ajo circles with guarantors, charges, payouts and completion certificates","Loan application, underwriting audit and manual Admin approval workflow","Airtime, data, education PINs, cable and electricity with exact cashback maths","Admin Command Center: revenue truth, supplier prices, member management, notifications","Ezi AI assistant for members and Admin, receipts with unique IDs, responsive PWA","Money rules locked on the database: unique record before every debit, exactly-once credit and delivery","Full cooperative identity: crest suite, 20 Admin-matched documents, ID card, certificate, social, signage and print — every file listed on the Cooperative branding page"],
deliverables:["Cooperative brand pack — 104 items, 284 files","Member portal + Admin Command Center","Ajo, loans, bill payments, cashback","Identity verification + PPE workflow","Ezi AI assistant","Receipts, records, audit trails"],
stack:"React · TypeScript · Supabase/PostgreSQL · Edge Functions · Paystack · Vercel",
link:"https://ojoro.site",linkLabel:"Open ojoro.site",caseStudy:"/work/orwin-cooperative",caseStudyLabel:"Read the case study — branding inside",downloads:COOP_DOWNLOADS,downloadLabel:"Download cooperative branding"},
{id:"wallet",cat:"platform",status:"Active",
title:"Orwin Wallet",meta:["Crypto wallet","Merchant API","wallet.rivug.store"],
summary:"A self-custody crypto wallet with merchant payment API and its own approved identity: 10 selectable chains, 21-coin Pay-with-crypto checkout with 15-minute price countdown, real coin logos, passkey/PIN/password unlock, Emergency Lock, market charts, and transparent pricing — 20 USDC merchant activation, 0.8% merchant payments, 0.1% day-to-day sends capped at $5.",
previewNote:"Screenshot preview of the actual wallet pages. Open wallet.rivug.store to use it.",
slides:[
S("assets/work/wallet/wallet-landing-current-20261228.webp","Current Orwin Wallet landing — plain Ethereum and Base naming, yellow info button","contain"),
S("assets/work/wallet/wallet-home-current-20261228.webp","Current Orwin Wallet home — balances, real coin logos and current prices","contain"),
S("assets/work/wallet/wallet-networks-10-chains-20261228.webp","Networks — 10 selectable chains: Ethereum, Base, BNB Chain, Polygon, Arbitrum, Avalanche, Optimism, Solana, Bitcoin and Tron","contain"),
S("assets/work/wallet/wallet-pay-with-crypto-checkout-20261228.webp","Pay with crypto — 21 coins, unique address, exact amount and 15-minute countdown with price refresh","contain"),
S("assets/work/wallet/wallet-dapps-current-20261228.webp","dApps — PancakeSwap, Uniswap and WalletConnect connect flow","contain"),
S("assets/work/wallet/wallet-logo-representations.webp","Orwin Wallet logo representations sheet","contain")],
detail:["Self-custody: each user controls their own addresses; no general wallet holds customer money","Send coin-first with scan-to-fill address/network/amount; receive QR only; general and per-coin history","Merchant API: Pay-with-crypto coin list (21 coins), unique address per payment, exact amount, 15-minute countdown, price refresh, keys, signed webhooks, OpenAPI and examples","Pricing in plain figures: 20 USDC activation, 0.8% merchant fee, 0.1% day-to-day send fee with $5 cap","Strict security: encrypted vault, passkey/PIN/password, 25th-word passphrase warning flow, two-factor sensitive actions, Emergency Lock","Approved logo system proofed in monochrome, stamp, engraving, favicon and app-icon representations; downloadable logo pack","10 selectable chains active: Ethereum, Base, BNB Chain, Polygon, Arbitrum, Avalanche and Optimism full send/receive/merchant; Solana, Bitcoin and Tron addresses, receive and balance active with send signing stated honestly","dApps and swap/buy active; audit, compliance and hardware connection remain future gates"],
deliverables:["Self-custody wallet","Merchant payment API","Checkout + webhooks","Pricing and treasury ledger design","Security and Emergency Lock","Logo system + downloadable pack","10-chain wallet + dApps"],
stack:"JavaScript · EVM signing · REST API · HMAC webhooks · Render",
link:"https://wallet.rivug.store",linkLabel:"Open wallet.rivug.store",caseStudy:"/work/orwin-wallet",caseStudyLabel:"Read the wallet case study — branding inside",downloads:WALLET_DOWNLOADS,downloadLabel:"Download wallet branding"},
{id:"portfolio",cat:"platform",status:"Active",
title:"This Portfolio Website",meta:["Web","rivug.store"],
summary:"The site you are reading: a fast, build-free static portfolio with real webpage screenshots, light and dark themes, and WhatsApp-only contact.",
previewNote:"Screenshot preview of this design. Open rivug.store to use the site itself.",
slides:[
S("assets/work/web/portfolio-home-desktop.webp","rivug.store homepage — desktop screenshot"),
S("assets/work/web/portfolio-home-phone.webp","rivug.store homepage — phone screenshot"),
S("assets/work/web/portfolio-work-desktop.webp","rivug.store selected work — desktop screenshot")],
detail:["Vanilla HTML, CSS and JavaScript — no framework, no build step","Real screenshots of actual webpages, plain status words","Light and dark themes, readable contrast in both","Responsive from 320px phones to desktop, reduced-motion support","Keyboard-operable project rows: focus stays visible, Escape closes","WhatsApp-only contact: one tap opens a prefilled chat"],
deliverables:["Static site, no build step","Project previews and downloads","Light and dark themes","WhatsApp contact"],
stack:"HTML · CSS · JavaScript · Render Static Site",
link:"https://rivug.store",linkLabel:"Open rivug.store"},
{id:"brand",cat:"brand",status:"Finished",
title:"Orwin Technology Limited Identity & Brand Pack",meta:["Brand system","Design"],
summary:"The F1 Slash Ö identity: one ownable mark — the signature Ö dots, an emerald code-slash through two arcs — carried through 86 items and 236 files: 18 logo variants, app icons, 13 documents, cards, social, signage, T-shirt print files, guidelines and 13 editable Word templates. Open the brand pack page to inspect and download every single file.",
slides:[
S("assets/brand-pack/files/01-logo/orwin-technology-limited-primary-navy.svg","Primary logo file — actual SVG","contain"),
S("assets/brand-pack/files/01-logo/orwin-technology-limited-primary-white.svg","Primary logo on navy — actual SVG","contain dark-slide"),
S("assets/brand-pack/files/01-logo/orwin-technology-limited-stacked-navy.svg","Stacked logo file — actual SVG","contain"),
S("assets/brand-pack/files/01-logo/orwin-technology-limited-mark-navy.svg","Mark file — actual SVG","contain")],
detail:["Brand strategy first: one mark, one idea; services sit in the descriptor line, not drawn into the logo","Logo system: 18 variants — primary, stacked and mark-only in colour, transparent and monochrome, SVG and PNG","Favicon and app-icon set, 13 documents including the standardised letterhead and 9-page Master Services Agreement, business and ID cards, certificate, social set and signage","Editable DOCX templates: letterhead, invoice, quotation, receipt, proposal, authorisation, board resolution, company profile, service agreement, NDA, project brief, handover note, support request","T-shirt front, back, sleeve and left-chest print files for navy and white shirts, with print specifications","Brand guidelines and colour-and-type sheet: colours, typography, voice, clear space, minimum sizes, do and don't — plus a 53-page brand book binding the whole pack into one PDF"],
deliverables:["18 logo variants (SVG + PNG)","Favicon + app icons","13 documents (PDF/PNG/SVG)","Cards, ID, certificate","Social + signage + flyers","T-shirt print files + spec","13 Word templates","Guidelines + 53-page brand book"],
stack:"Brand strategy · SVG identity · Print & document systems",
caseStudy:"/brand-pack",caseStudyLabel:"Open the full brand pack — every file",downloads:BRAND_DOWNLOADS,downloadLabel:"Download brand pack files"},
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

const esc=s=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function previewHTML(p){
  if(!p.slides.length){
    return `<div class="preview"><div class="preview-empty">
      <span class="project-status">${esc(p.status)}</span>
      <strong>${esc(p.title)}</strong>
      <span>Visuals coming when ready — nothing invented.</span>
    </div></div>`;
  }
  const figures=p.slides.map((sl,i)=>
    `<figure class="${esc(sl.cls)}${i===0?" is-active":""}"><img src="${esc(sl.src)}" alt="${esc(sl.caption)}" loading="lazy" decoding="async"></figure>`
  ).join("");
  const bar=p.slides.length>1?`<div class="preview-bar">
      <button class="car-btn" type="button" data-prev aria-label="Prev — previous preview of ${esc(p.title)}">Prev</button>
      <span class="car-count" aria-live="polite">1 / ${p.slides.length}</span>
      <span class="car-caption">${esc(p.slides[0].caption)}</span>
      <button class="car-btn" type="button" data-next aria-label="Next — next preview of ${esc(p.title)}">Next</button>
    </div>`:"";
  return `<div><div class="preview" data-carousel role="group" aria-label="${esc(p.title)} preview">
    <div class="preview-stage">${figures}</div>${bar}
  </div>${p.previewNote?`<p class="preview-note">${esc(p.previewNote)}</p>`:""}</div>`;
}

function projectHTML(p){
  const downloads=p.downloads?`<div class="downloads">
      <h4>${esc(p.downloadLabel||"Downloads")}</h4>
      <ul>${p.downloads.map(d=>`<li><a href="${esc(d.href)}" download>${esc(d.label)}</a></li>`).join("")}</ul>
    </div>`:"";
  const link=(p.link||p.caseStudy)?`<p class="project-links">${p.link?`<a class="btn btn-solid" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.linkLabel)} <span aria-hidden="true">↗</span></a>`:""}${p.caseStudy?` <a class="btn ${p.link?"btn-ghost":"btn-solid"}" href="${esc(p.caseStudy)}">${esc(p.caseStudyLabel)} <span aria-hidden="true">→</span></a>`:""}</p>`:"";
  return `<article class="project" data-cat="${esc(p.cat)}" id="project-${esc(p.id)}">
    <h3 style="margin:0">
      <button class="project-head" type="button" aria-expanded="false" aria-controls="panel-${esc(p.id)}" id="head-${esc(p.id)}">
        <span><span class="project-title">${esc(p.title)}</span>
        <span class="project-meta">${p.meta.map(esc).join(" · ")}</span></span>
        <span class="project-status">${esc(p.status)}</span>
        <span class="project-plus" aria-hidden="true">+</span>
      </button>
    </h3>
    <div class="project-panel" id="panel-${esc(p.id)}" role="region" aria-labelledby="head-${esc(p.id)}" hidden>
      <div class="project-panel-inner">
        ${previewHTML(p)}
        <div>
          <p class="project-summary">${esc(p.summary)}</p>
          ${p.note?`<p class="project-note">${esc(p.note)}</p>`:""}
          <ul class="detail-list">${p.detail.map(d=>`<li>${esc(d)}</li>`).join("")}</ul>
          <p class="deliverables">Delivered: ${p.deliverables.map(esc).join(" · ")}</p>
          <p class="stack-line">${esc(p.stack)}</p>
          ${link}
          ${downloads}
        </div>
      </div>
    </div>
  </article>`;
}

function initCarousel(root,p){
  const el=root.querySelector("[data-carousel]");if(!el||p.slides.length<2)return;
  const figures=[...el.querySelectorAll("figure")];
  const caption=el.querySelector(".car-caption"),count=el.querySelector(".car-count");
  let idx=0;
  function show(n){
    idx=(n+figures.length)%figures.length;
    figures.forEach((f,i)=>f.classList.toggle("is-active",i===idx));
    if(caption)caption.textContent=p.slides[idx].caption;
    if(count)count.textContent=(idx+1)+" / "+figures.length;
  }
  el.querySelector("[data-prev]").addEventListener("click",()=>show(idx-1));
  el.querySelector("[data-next]").addEventListener("click",()=>show(idx+1));
}

const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;

function setOpen(article,open,focusHead){
  const head=article.querySelector(".project-head");
  const panel=article.querySelector(".project-panel");
  article.classList.toggle("is-open",open);
  head.setAttribute("aria-expanded",String(open));
  if(open){
    panel.hidden=false;
    if(!reduceMotion&&panel.animate){
      panel.animate(
        [{opacity:0,transform:"translateY(-10px)"},{opacity:1,transform:"none"}],
        {duration:320,easing:"ease-out"}
      );
    }
  }else{
    panel.hidden=true;
    if(focusHead)head.focus();
  }
}

function initProjects(){
  const index=document.getElementById("projectIndex");
  if(!index)return;
  index.innerHTML=PROJECTS.map(projectHTML).join("");
  PROJECTS.forEach(p=>{
    const article=document.getElementById("project-"+p.id);
    initCarousel(article,p);
    const head=article.querySelector(".project-head");
    head.addEventListener("click",()=>{
      const willOpen=!article.classList.contains("is-open");
      index.querySelectorAll(".project.is-open").forEach(other=>{
        if(other!==article)setOpen(other,false,false);
      });
      setOpen(article,willOpen,false);
    });
    article.addEventListener("keydown",e=>{
      if(e.key==="Escape"&&article.classList.contains("is-open")){
        setOpen(article,false,true);
      }
    });
  });
  // Open the first project so the work is visible without hunting.
  const first=index.querySelector(".project");
  if(first)setOpen(first,true,false);

  document.querySelectorAll(".filter").forEach(btn=>{
    btn.addEventListener("click",()=>{
      document.querySelectorAll(".filter").forEach(b=>{
        b.classList.toggle("is-active",b===btn);
        b.setAttribute("aria-pressed",String(b===btn));
      });
      const f=btn.dataset.filter;
      index.querySelectorAll(".project").forEach(article=>{
        const show=f==="all"||article.dataset.cat===f;
        article.hidden=!show;
        if(!show&&article.classList.contains("is-open"))setOpen(article,false,false);
      });
    });
  });
}

function initTheme(){
  const btn=document.getElementById("themeBtn");
  if(!btn)return;
  function label(){
    const dark=document.documentElement.dataset.theme==="dark";
    const labelText=dark?"Switch to light theme":"Switch to dark theme";
    btn.setAttribute("aria-label",labelText);
    btn.setAttribute("title",labelText);
  }
  label();
  btn.addEventListener("click",()=>{
    const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
    document.documentElement.dataset.theme=next;
    try{localStorage.setItem("orwin-theme",next)}catch(e){}
    label();
  });
}

function initMenu(){
  const btn=document.getElementById("menuBtn"),menu=document.getElementById("mobileMenu");
  if(!btn||!menu)return;
  function set(open){
    menu.hidden=!open;
    btn.setAttribute("aria-expanded",String(open));
    btn.setAttribute("aria-label",open?"Close menu":"Open menu");
  }
  btn.addEventListener("click",()=>set(menu.hidden));
  menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>set(false)));
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&!menu.hidden){set(false);btn.focus();}
  });
}

/* 3D bench: CSS preserve-3d layers. Tilt + drag + scroll separation.
   Static assembled mark for reduced-motion, data-saver and low-end phones.
   Pauses when off-screen. Hero text and buttons never wait for this. */
function initStage(){
  const stage=document.getElementById("stage");
  if(!stage)return;
  const conn=navigator.connection||{};
  const lowEnd=(navigator.deviceMemory&&navigator.deviceMemory<=2)||
               (navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2);
  if(reduceMotion||conn.saveData||lowEnd){
    stage.classList.add("is-static");
    stage.style.setProperty("--sep","0.35");
    stage.style.setProperty("--rx","6deg");
    stage.style.setProperty("--ry","-12deg");
    return;
  }
  let rx=8,ry=-14,targetRx=8,targetRy=-14,sep=0,targetSep=0;
  let dragging=false,lastX=0,lastY=0,dragRy=0,dragRx=0,visible=true,raf=0;

  function frame(){
    rx+=(targetRx+dragRx-rx)*0.09;
    ry+=(targetRy+dragRy-ry)*0.09;
    sep+=(targetSep-sep)*0.08;
    stage.style.setProperty("--rx",rx.toFixed(2)+"deg");
    stage.style.setProperty("--ry",ry.toFixed(2)+"deg");
    stage.style.setProperty("--sep",sep.toFixed(3));
    if(visible&&(Math.abs(targetRx+dragRx-rx)>0.02||Math.abs(targetRy+dragRy-ry)>0.02||Math.abs(targetSep-sep)>0.002)){
      raf=requestAnimationFrame(frame);
    }else{raf=0;}
  }
  function kick(){if(!raf&&visible)raf=requestAnimationFrame(frame);}

  function onScroll(){
    const progress=Math.min(1,Math.max(0,(scrollY||0)/420));
    targetSep=progress;
    kick();
  }
  addEventListener("scroll",onScroll,{passive:true});
  onScroll();

  stage.addEventListener("pointermove",e=>{
    if(dragging){
      dragRy=Math.max(-46,Math.min(46,dragRy+(e.clientX-lastX)*0.35));
      dragRx=Math.max(-24,Math.min(24,dragRx-(e.clientY-lastY)*0.25));
      lastX=e.clientX;lastY=e.clientY;kick();
      return;
    }
    if(e.pointerType!=="mouse")return;
    const r=stage.getBoundingClientRect();
    const px=(e.clientX-r.left)/r.width-0.5;
    const py=(e.clientY-r.top)/r.height-0.5;
    targetRy=-14+px*22;
    targetRx=8-py*16;
    kick();
  });
  stage.addEventListener("pointerdown",e=>{
    dragging=true;lastX=e.clientX;lastY=e.clientY;
    stage.setPointerCapture&&e.pointerId!==undefined&&stage.setPointerCapture(e.pointerId);
  });
  const endDrag=()=>{dragging=false;};
  stage.addEventListener("pointerup",endDrag);
  stage.addEventListener("pointercancel",endDrag);
  stage.addEventListener("pointerleave",()=>{targetRx=8;targetRy=-14;kick();});

  if("IntersectionObserver" in window){
    new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting;
      if(visible){onScroll();kick();}
    },{threshold:0.02}).observe(stage);
  }
}

function initReveal(){
  if(reduceMotion||!("IntersectionObserver" in window))return;
  const targets=document.querySelectorAll(".section-head,.facts,.process-strip,.principles,.about-facts,.contact");
  const io=new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting){en.target.classList.add("is-in");io.unobserve(en.target);}
    });
  },{threshold:0.08,rootMargin:"0px 0px -6% 0px"});
  targets.forEach(el=>{
    if(el.getBoundingClientRect().top>innerHeight*0.92){
      el.classList.add("will-reveal");
      io.observe(el);
    }
  });
  // Safety: never leave content hidden.
  setTimeout(()=>document.querySelectorAll(".will-reveal").forEach(el=>el.classList.add("is-in")),4000);
}

function init(){
  initTheme();
  initMenu();
  initProjects();
  const year=document.getElementById("year");
  if(year)year.textContent=String(new Date().getFullYear());
  const idle=window.requestIdleCallback||(fn=>setTimeout(fn,60));
  idle(()=>{initStage();initReveal();});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
else init();

/* Project estimator: choices build a WhatsApp summary and show the
   matching professional starting range. The exact quote still comes
   after the conversation, in writing, with the full arithmetic. */
/* estimator-pure:start */
function estimatorRange(sel){
  const f=(sel.features||[]);
  const has=name=>f.includes(name);
  switch(sel.projectType){
    case "Website":
      if(has("Payments")||has("API integration")||/^Large/.test(sel.scope||""))
        return "₦850,000 – ₦2,500,000 (website with booking / online store)";
      return "₦350,000 – ₦850,000 (business website)";
    case "Software / web app":
      if(/^Large/.test(sel.scope||"")||(has("User accounts")&&has("Payments")&&has("Admin panel")))
        return "₦3,500,000 – ₦10,000,000+ (complex platform)";
      return "₦1,800,000 – ₦6,000,000+ (custom web application / portal / dashboard)";
    case "UI/UX design":
      return "₦400,000 – ₦1,500,000 (UI/UX design)";
    case "Logo / branding":
      return "₦250,000 – ₦900,000 (logo & brand identity)";
    case "ICT / API integration":
      return "From ₦250,000 per integration";
    case "Something else":
      return "Depends on scope — see the starting ranges above";
    default:
      return "";
  }
}
function buildEstimatorMessage(sel){
  const lines=["Hello Orwin Technology Limited, I want to discuss a project."];
  const details=[];
  if(sel.projectType)details.push("Project type: "+sel.projectType);
  if(sel.scope)details.push("Size / scope: "+sel.scope);
  if(sel.features&&sel.features.length)details.push("Must-have features: "+sel.features.join(", "));
  if(sel.timeline)details.push("Timeline: "+sel.timeline);
  const range=estimatorRange(sel);
  if(range)details.push("Starting range shown on site: "+range);
  if(details.length){
    lines.push("",...details,"","Please give me an exact quote after we talk.");
  }
  return lines.join("\n");
}
function buildEstimatorUrl(sel){
  return "https://wa.me/2349015183471?text="+encodeURIComponent(buildEstimatorMessage(sel));
}
/* estimator-pure:end */

function initEstimator(){
  const form=document.getElementById("estimatorForm");
  const send=document.getElementById("estimatorSend");
  if(!form||!send)return;
  const out={
    projectType:document.getElementById("summaryType"),
    scope:document.getElementById("summaryScope"),
    features:document.getElementById("summaryFeatures"),
    timeline:document.getElementById("summaryTimeline"),
    range:document.getElementById("summaryRange")
  };
  function selection(){
    const picked=name=>{
      const el=form.querySelector('input[name="'+name+'"]:checked');
      return el?el.value:"";
    };
    return {
      projectType:picked("projectType"),
      scope:picked("scope"),
      features:[...form.querySelectorAll('input[name="feature"]:checked')].map(el=>el.value),
      timeline:picked("timeline")
    };
  }
  function update(){
    const sel=selection();
    if(out.projectType)out.projectType.textContent=sel.projectType||"Not chosen yet";
    if(out.scope)out.scope.textContent=sel.scope||"Not chosen yet";
    if(out.features)out.features.textContent=sel.features.length?sel.features.join(", "):"None selected yet";
    if(out.timeline)out.timeline.textContent=sel.timeline||"Not chosen yet";
    if(out.range)out.range.textContent=estimatorRange(sel)||"Choose a project type to see the starting range";
    send.href=buildEstimatorUrl(sel);
  }
  form.addEventListener("change",update);
  update();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initEstimator);
else initEstimator();
