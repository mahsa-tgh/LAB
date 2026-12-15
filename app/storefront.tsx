 "use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, Search, ShieldCheck, FlaskConical, Globe2, PackageCheck, ClipboardList, FileCheck2, Plus, Minus, Send, X, ChevronDown, Sparkles, LockKeyhole } from "lucide-react";

type Lang = "en" | "fa";
type Product = { id: string; name: string; nameFa?: string; category: string; categoryFa?: string; code: string; status: string; description: string; descriptionFa?: string; image?: string };
const products: Product[] = [
  { id: "SL-001", name: "Verified catalogue entry 01", category: "Research catalogue", code: "SL-RC-001", status: "Documentation on request", description: "A catalogue placeholder. Product identity, documentation and market eligibility must be verified before publication." },
  { id: "SL-002", name: "Verified catalogue entry 02", category: "Research catalogue", code: "SL-RC-002", status: "Review required", description: "Request the applicable product documentation and destination-specific regulatory information." },
  { id: "SL-003", name: "Verified catalogue entry 03", category: "Laboratory materials", code: "SL-LM-003", status: "Review required", description: "A sample listing reserved for verified product information and approved documentation." },
];
const regions = [
  { id: "global", flag: "🌐", en: "Global enquiries", fa: "درخواست‌های بین‌المللی", noteEn: "Eligibility is reviewed for each destination.", noteFa: "شرایط هر مقصد به‌صورت جداگانه بررسی می‌شود." },
  { id: "eu", flag: "🇪🇺", en: "European Union", fa: "اتحادیه اروپا", noteEn: "Subject to country-specific requirements.", noteFa: "تابع الزامات هر کشور عضو." },
  { id: "uk", flag: "🇬🇧", en: "United Kingdom", fa: "بریتانیا", noteEn: "Subject to local product requirements.", noteFa: "تابع مقررات محلی محصولات." },
  { id: "gcc", flag: "🌍", en: "GCC region", fa: "کشورهای خلیج فارس", noteEn: "Subject to local registration and import rules.", noteFa: "تابع قوانین ثبت و واردات محلی." },
];
const copy = {
 en: {
  nav:["Home","Catalogue","Quality","Enquiries","Contact"], list:"ENQUIRY LIST", heroKicker:"THE SHAH LAB STANDARD", heroTitle1:"Science,",heroTitle2:"considered.", heroText:"A refined global catalogue experience, built around transparent information, verified documentation and responsible access.", explore:"EXPLORE CATALOGUE", principles:"OUR QUALITY PRINCIPLES", foot:"ACCESS IS SUBJECT TO DESTINATION-COUNTRY REQUIREMENTS.", scroll:"SCROLL TO EXPLORE", global:"GLOBAL ENQUIRIES",
  ticker:"PRECISION · TRANSPARENCY · RESPONSIBILITY · QUALITY ·", regionK:"01 — DESTINATION & AVAILABILITY", regionTitle:"Choose your", regionAccent:"region.", regionText:"Select the destination for your enquiry. Eligibility and applicable requirements are reviewed individually.",
  catalogueK:"02 — SHAH LAB CATALOGUE", catalogueTitle:"Explore the", catalogueAccent:"collection.", catalogueText:"Listings remain placeholders until product identity, documentation and applicable authorizations are verified.", search:"Search product or reference", all:"All categories", count:"LISTINGS", destination:"DESTINATION",
  add:"ADD TO ENQUIRY", note:"Product information and documents must be verified before publication. This catalogue does not provide medical advice, therapeutic claims or dosage guidance.",
  trackingK:"03 — ENQUIRY SUPPORT", trackingTitle:"Need an", trackingAccent:"update?", trackingText:"For an enquiry update, contact the support team and share your reference. Live order tracking is not connected yet.", ref:"ENQUIRY REFERENCE", refPlaceholder:"e.g. SL-2026-0001", update:"REQUEST AN UPDATE",
  qualityK:"04 — QUALITY & DOCUMENTATION", qualityTitle:"Details matter.", qualityAccent:"Always.", qualitySub:"Trust is built through transparent, verifiable information.", q1:"Document integrity",q1d:"Supporting documents are shared only when authentic and linked to the relevant listing.",q2:"Transparent review",q2d:"Information is reviewed before it is made visible to visitors.",q3:"Market requirements",q3d:"Product access is subject to the laws and requirements of the destination country.",
  statement:"The details matter.", statement2:"So does the responsibility behind them.", contactK:"05 — START A CONVERSATION", contactTitle:"Let's talk",contactAccent:"with clarity.", contactText:"For general enquiries and document requests, reach our support team.",telegram:"CONTACT ON TELEGRAM", footer:"SCIENCE · TRANSPARENCY · RESPONSIBILITY", disclaimer:"SHAH LAB provides product information for lawful, appropriately authorized purposes only. Listings are not an offer to supply medicines or regulated products. Availability and eligibility must be confirmed under applicable laws."
 },
 fa: {
  nav:["خانه","کاتالوگ","کیفیت","استعلام‌ها","تماس"], list:"فهرست استعلام", heroKicker:"استاندارد SHAH LAB", heroTitle1:"علم،",heroTitle2:"با دقت.", heroText:"تجربه‌ای لوکس و بین‌المللی برای مشاهده اطلاعات شفاف، مستندات قابل‌بررسی و دسترسی مسئولانه.", explore:"مشاهده کاتالوگ", principles:"اصول کیفیت ما", foot:"دسترسی تابع قوانین کشور مقصد است.", scroll:"برای مشاهده اسکرول کنید", global:"استعلام بین‌المللی",
  ticker:"دقت · شفافیت · مسئولیت‌پذیری · کیفیت ·", regionK:"۰۱ — مقصد و شرایط دسترسی", regionTitle:"منطقه خود را", regionAccent:"انتخاب کنید.", regionText:"مقصد درخواست خود را انتخاب کنید. شرایط و الزامات مربوط به هر مقصد جداگانه بررسی می‌شود.",
  catalogueK:"۰۲ — کاتالوگ SHAH LAB", catalogueTitle:"مجموعه را", catalogueAccent:"مشاهده کنید.", catalogueText:"موارد کاتالوگ تا زمان بررسی هویت محصول، مستندات و مجوزهای مربوطه صرفاً نمونه هستند.", search:"جست‌وجوی محصول یا کد", all:"همه دسته‌ها", count:"مورد", destination:"مقصد",
  add:"افزودن به استعلام", note:"اطلاعات و مستندات محصولات پیش از انتشار باید بررسی شوند. این کاتالوگ شامل توصیه پزشکی، ادعای درمانی یا راهنمای دوز مصرف نیست.",
  trackingK:"۰۳ — پشتیبانی استعلام", trackingTitle:"پیگیری", trackingAccent:"درخواست؟", trackingText:"برای پیگیری، با پشتیبانی تماس بگیرید و کد استعلام خود را اعلام کنید. رهگیری زنده هنوز فعال نیست.", ref:"کد استعلام", refPlaceholder:"مثلاً SL-2026-0001", update:"درخواست پیگیری",
  qualityK:"۰۴ — کیفیت و مستندات", qualityTitle:"جزئیات مهم‌اند.", qualityAccent:"همیشه.", qualitySub:"اعتماد با اطلاعات شفاف و قابل‌راستی‌آزمایی ساخته می‌شود.", q1:"اعتبار مستندات",q1d:"اسناد پشتیبان فقط در صورت اصالت و ارتباط با مورد مربوطه ارائه می‌شوند.",q2:"بررسی شفاف",q2d:"اطلاعات پیش از نمایش به بازدیدکنندگان بررسی می‌شود.",q3:"الزامات بازار",q3d:"دسترسی به محصولات تابع قوانین و الزامات کشور مقصد است.",
  statement:"جزئیات اهمیت دارند.", statement2:"مسئولیت‌پذیری پشت آن‌ها نیز همین‌طور.", contactK:"۰۵ — ارتباط با ما", contactTitle:"شفاف و",contactAccent:"مطمئن گفتگو کنیم.", contactText:"برای درخواست‌های عمومی و دریافت مستندات با تیم پشتیبانی در ارتباط باشید.",telegram:"ارتباط در تلگرام", footer:"علم · شفافیت · مسئولیت‌پذیری", disclaimer:"SHAH LAB اطلاعات محصولات را صرفاً برای اهداف قانونی و دارای مجوزهای لازم ارائه می‌کند. موارد کاتالوگ به‌منزله پیشنهاد عرضه دارو یا محصولات تحت نظارت نیستند. شرایط دسترسی باید مطابق قوانین مربوطه تأیید شود."
 }
};
function rstyle(d:any){const root=document.documentElement;const en:any={'cormorant-manrope':"'Manrope',sans-serif",'playfair-inter':"'Manrope',sans-serif",'dm-sans':"'Manrope',sans-serif"};const fa:any={estedad:"'Estedad','Vazirmatn',sans-serif",vazirmatn:"'Vazirmatn',sans-serif",shabnam:"'Shabnam','Vazirmatn',sans-serif"};root.style.setProperty('--font-en',en[d.fontEn]||en['cormorant-manrope']);root.style.setProperty('--font-display',"'Cormorant Garamond',serif");root.style.setProperty('--font-fa',fa[d.fontFa]||fa.estedad);}
export default function Storefront() {
 const [vialAngle,setVialAngle]=useState(0); const vialDrag=useRef<{x:number;angle:number}|null>(null);
 const [lang,setLang]=useState<Lang>("en"); const [catalog,setCatalog]=useState(products); const [brandName,setBrandName]=useState("SHAH LAB"); const [siteConfig,setSiteConfig]=useState<any>({});
 const [region,setRegion]=useState("global"); const [query,setQuery]=useState(""); const [category,setCategory]=useState("all");
 const [quantities,setQuantities]=useState<Record<string,number>>({}); const [cartOpen,setCartOpen]=useState(false); const [mobileOpen,setMobileOpen]=useState(false);
 const t=copy[lang], rtl=lang==="fa";
 useEffect(()=>{fetch("/api/config",{cache:"no-store"}).then(r=>r.json()).then(d=>{if(d&&Array.isArray(d.products)){setSiteConfig(d);setCatalog(d.products);if(d.brandName)setBrandName(String(d.brandName).replace(/[.\s]+$/g,'').trim() || "SHAH LAB");rstyle(d);const palettes:any={champagne:{gold:"#d8b777",bg:"#080807",panel:"#11100e",ink:"#f4efe5"},emerald:{gold:"#69b99a",bg:"#07110e",panel:"#0d1a15",ink:"#eff8f2"},royal:{gold:"#b69af4",bg:"#0c0912",panel:"#171120",ink:"#f5efff"},silver:{gold:"#c1c8d0",bg:"#0b0e12",panel:"#151a20",ink:"#f1f4f7"},rose:{gold:"#d89b91",bg:"#110b0b",panel:"#1c1212",ink:"#fff1ed"}};const c=palettes[d.palette]||palettes.champagne;const r=document.documentElement;r.style.setProperty("--bg",d.mode==="light"?"#f5f2eb":c.bg);r.style.setProperty("--panel",d.mode==="light"?"#fffdf8":c.panel);r.style.setProperty("--ink",d.mode==="light"?"#211d17":c.ink);r.style.setProperty("--gold",c.gold);r.style.setProperty("--gold2",c.gold);r.dataset.theme=d.mode;}}).catch(()=>{});},[]);
 const categoryOptions=useMemo(()=>Array.from(new Set(catalog.map(p=>p.category).filter(Boolean))),[catalog]);
 const filtered=useMemo(()=>catalog.filter(p=>(category==="all"||p.category===category)&&((p.name+(p.nameFa||"")).toLowerCase().includes(query.toLowerCase())||p.code.toLowerCase().includes(query.toLowerCase()))),[catalog,category,query]);
 const selected=catalog.filter(p=>(quantities[p.id]||0)>0); const itemCount=selected.reduce((s,p)=>s+quantities[p.id],0);
 const regionName=regions.find(r=>r.id===region)?.[lang]||t.global;
 const telegram=(siteConfig.contactValue||siteConfig.telegram||process.env.NEXT_PUBLIC_TELEGRAM_USERNAME||"").replace("@","");
 const message=(rtl?"سلام SHAH LAB، برای موارد زیر درخواست اطلاعات دارم:\n":"Hello SHAH LAB, I would like information about:\n")+`Destination: ${regionName}\n`+selected.map(p=>`${p.name} | ${p.code} | Qty: ${quantities[p.id]}`).join("\n")+"\nPlease confirm applicable authorization, documentation and eligibility for my destination.";
 const rawContactUrl=siteConfig.contactType==="url"?String(siteConfig.contactValue||""):""; const safeCustomUrl=/^https?:\/\//i.test(rawContactUrl)?rawContactUrl:"#";
 const tgUrl=siteConfig.contactType==="whatsapp"?`https://wa.me/${telegram.replace(/[^0-9]/g,"")}?text=${encodeURIComponent(message)}`:siteConfig.contactType==="email"?`mailto:${telegram}?subject=${encodeURIComponent("SHAH LAB product enquiry")}&body=${encodeURIComponent(message)}`:siteConfig.contactType==="url"?safeCustomUrl:siteConfig.contactType==="telegram-link"?`${String(siteConfig.contactValue||"https://t.me/").replace(/\/$/,"")}?text=${encodeURIComponent(message)}`:`https://t.me/${telegram}?text=${encodeURIComponent(message)}`;
 const changeQty=(id:string,d:number)=>setQuantities(v=>({...v,[id]:Math.max(0,Math.min(99,(v[id]||0)+d))}));
 const navIds=["top","catalogue","quality","tracking","contact"];
 return <main dir={rtl?"rtl":"ltr"} className={rtl?"site rtl":"site ltr"}>
  <div className="announcement"><span>SHAH LAB</span><i>✦</i>{rtl?"استاندارد جهانی · علم، شفافیت، مسئولیت‌پذیری":"GLOBAL STANDARD · SCIENCE, TRANSPARENCY, RESPONSIBILITY"}</div>
  <header className="header shell" id="top">
   <a href="#top" className="wordmark"><span className="brand-mark">♛</span> {brandName.replace(/[.\s]+$/g,'').trim() || 'SHAH LAB'}</a>
   <nav className="nav">{t.nav.map((n,i)=><a key={n} href={`#${navIds[i]}`}>{n}</a>)}</nav>
   <div className="header-actions">
    <button className="lang-switch" onClick={()=>setLang(rtl?"en":"fa")} aria-label="Switch language"><Globe2 size={15}/>{rtl?"EN":"FA"}</button>
    <button className="outline-button" onClick={()=>setCartOpen(true)}>{t.list} ({itemCount}) <ClipboardList size={14}/></button>
    <button className="mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button>
   </div>
   {mobileOpen&&<nav className="mobile-nav">{t.nav.map((n,i)=><a key={n} href={`#${navIds[i]}`} onClick={()=>setMobileOpen(false)}>{n}</a>)}</nav>}
  </header>
  <section className="hero shell">
   <div className="hero-copy">
    <div className="eyebrow"><span className="eyebrow-line"/>{t.heroKicker}</div>
    <h1>{siteConfig.heroTitle?siteConfig.heroTitle.split(",")[0]:t.heroTitle1}<br/><em>{siteConfig.heroTitle?siteConfig.heroTitle.split(",").slice(1).join(",").trim():t.heroTitle2}</em></h1>
    <p className="hero-lede">{(rtl?siteConfig.heroSubtitleFa:siteConfig.heroSubtitle)||t.heroText}</p>
    <div className="hero-ctas"><a href="#catalogue" className="gold-button">{t.explore}<ArrowUpRight size={15}/></a><a href="#quality" className="text-link">{t.principles}<ArrowDownRight size={15}/></a></div>
    <div className="hero-footnote"><span className="tiny-dot"/>{t.foot}</div>
   </div>
   <div className="hero-art" aria-label="Animated SHAH LAB vial and packaging">
    <div className="hero-halo"/><div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/><div className="energy-ring ring-c"/><div className="energy-ring ring-d"/><div className="orbit-particle particle-a"/><div className="orbit-particle particle-b"/><div className="orbit-particle particle-c"/>
    <div className="molecule molecule-a">⌬</div><div className="molecule molecule-b">⌬</div><div className="spark spark-a"/><div className="spark spark-b"/><div className="spark spark-c"/>
    <div className="hero-box"><div className="box-crown">♛</div><b>SHAH LAB</b><small>PEPTIDES</small><i>SCIENCE · QUALITY</i></div>
    <div
      className="hero-vial-interactive"
      style={{ transform: `perspective(900px) rotateY(${vialAngle}deg) rotateX(1deg)` }}
      onPointerDown={(e)=>{e.currentTarget.setPointerCapture(e.pointerId);vialDrag.current={x:e.clientX,angle:vialAngle};}}
      onPointerMove={(e)=>{if(vialDrag.current){const next=vialDrag.current.angle+(e.clientX-vialDrag.current.x)*0.55;setVialAngle(Math.max(-42,Math.min(42,next)));}}}
      onPointerUp={()=>{vialDrag.current=null;}}
      onPointerCancel={()=>{vialDrag.current=null;}}
      onLostPointerCapture={()=>{vialDrag.current=null;}}
      role="slider"
      aria-label={rtl?"برای چرخاندن ویال انگشت را بکشید":"Drag to rotate the vial"}
      aria-valuemin={-42}
      aria-valuemax={42}
      aria-valuenow={vialAngle}
      tabIndex={0}
      onKeyDown={(e)=>{if(e.key==="ArrowLeft")setVialAngle(v=>Math.max(-42,v-8));if(e.key==="ArrowRight")setVialAngle(v=>Math.min(42,v+8));}}
    >
      <img className="hero-vial-photo" src="/shah-lab-vial.png" alt="SHAH LAB glass vial" draggable={false}/>
      <div className="vial-brand-print" aria-hidden="true">
        <span className="vial-brand-crown">♛</span>
        <strong>SHAH LAB</strong>
        <small>PEPTIDES</small>
        <i>SCIENCE · QUALITY</i>
      </div>
    </div>
    <div className="hero-pedestal"><span>SHAH LAB · EST. 2026</span></div>
    <div className="hero-art-caption"><span>01 / SHAH LAB OBJECT</span><span>FORM · SCIENCE · DETAIL</span></div>
   </div>
   <div className="hero-bottom"><span>01 / 05</span><span className="scroll-label">{t.scroll}<span className="scroll-rule"/></span><span>{t.global}</span></div>
  </section>
  <section className="ticker"><div>{t.ticker}{t.ticker}</div></section>
  <section className="warehouse section shell" id="regions"><div className="section-kicker">{t.regionK}</div><div className="warehouse-head"><div><h2>{t.regionTitle}<br/><em>{t.regionAccent}</em></h2><p>{t.regionText}</p></div><div className="region-grid">{regions.map(r=><button key={r.id} onClick={()=>setRegion(r.id)} className={`region-card ${region===r.id?"active":""}`}><span>{r.flag}</span><b>{r[lang]}</b><small>{rtl?r.noteFa:r.noteEn}</small><i>{region===r.id?(rtl?"انتخاب‌شده":"SELECTED"):(rtl?"انتخاب منطقه":"SELECT REGION")}</i></button>)}</div></div></section>
  <section className="catalogue section" id="catalogue"><div className="shell"><div className="section-kicker">{t.catalogueK}</div><div className="catalogue-head"><div><h2>{t.catalogueTitle}<br/><em>{t.catalogueAccent}</em></h2><p>{t.catalogueText}</p></div><div className="catalogue-tools"><label className="search-field"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></label><label className="select-field"><select value={category} onChange={e=>setCategory(e.target.value)}><option value="all">{t.all}</option>{categoryOptions.map(c=><option key={c} value={c}>{c}</option>)}</select><ChevronDown size={14}/></label></div></div><div className="catalogue-meta"><span>{filtered.length} {t.count}</span><span>{t.destination}: {regionName.toUpperCase()}</span></div>
   <div className="product-grid">{filtered.map(p=><article className="product-card" key={p.id}><div className="product-visual"><div className="product-glass"><span>SHAH</span><b>LAB</b><i>VERIFIED RECORD</i></div><span className="product-ref">{p.id}</span></div><div className="product-info"><div className="product-category">{(rtl?p.categoryFa:p.category)||p.category}</div><h3>{(rtl?p.nameFa:p.name)||p.name}</h3><p>{(rtl?p.descriptionFa:p.description)||p.description}</p><div className="product-details"><span>REF. {p.code}</span><span>{p.status}</span></div><div className="product-actions"><div className="qty-control"><button onClick={()=>changeQty(p.id,-1)} aria-label="Decrease"><Minus size={13}/></button><span>{quantities[p.id]||0}</span><button onClick={()=>changeQty(p.id,1)} aria-label="Increase"><Plus size={13}/></button></div><button className="add-button" onClick={()=>changeQty(p.id,1)}>{t.add}<ArrowUpRight size={13}/></button></div></div></article>)}</div><div className="catalogue-note"><ShieldCheck size={17}/><p>{t.note}</p></div>
  </div></section>
  <section className="tracking section shell" id="tracking"><div className="section-kicker">{t.trackingK}</div><div className="tracking-panel"><div><PackageCheck size={25}/><h2>{t.trackingTitle}<br/><em>{t.trackingAccent}</em></h2><p>{t.trackingText}</p></div><div className="tracking-form"><label>{t.ref}</label><input placeholder={t.refPlaceholder}/><a href={tgUrl} target="_blank" rel="noreferrer" className="gold-button">{t.update}<ArrowUpRight size={14}/></a></div></div></section>
  <section className="principles section" id="quality"><div className="shell"><div className="section-heading"><div><div className="section-kicker">{t.qualityK}</div><h2>{t.qualityTitle}<br/><em>{t.qualityAccent}</em></h2></div><p>{t.qualitySub}</p></div><div className="principle-grid">{[{n:"01",title:t.q1,desc:t.q1d,icon:<FileCheck2/>},{n:"02",title:t.q2,desc:t.q2d,icon:<FlaskConical/>},{n:"03",title:t.q3,desc:t.q3d,icon:<ShieldCheck/>}].map(x=><article className="principle" key={x.n}><div className="principle-top"><span>{x.n}</span>{x.icon}</div><h3>{x.title}</h3><p>{x.desc}</p></article>)}</div></div></section>
  <section className="statement"><div className="shell statement-inner"><FlaskConical size={24}/><p>“{t.statement}<br/><em>{t.statement2}</em>”</p><span>THE SHAH LAB PRINCIPLE</span></div></section>
  <section className="contact section shell" id="contact"><div className="section-kicker">{t.contactK}</div><div className="contact-grid"><h2>{t.contactTitle}<br/><em>{t.contactAccent}</em></h2><div><p>{t.contactText}</p><a href={tgUrl} target="_blank" rel="noreferrer" className="gold-button">{siteConfig.contactLabel||t.telegram}<Send size={14}/></a></div></div></section>
  <footer className="footer shell"><div className="footer-top"><a href="#top" className="wordmark">{brandName.replace(/[.\s]+$/g,'').trim() || 'SHAH LAB'}</a><span>{t.footer}</span></div><p className="disclaimer">{t.disclaimer}</p><div className="footer-bottom"><span>© 2026 SHAH LAB</span><span><LockKeyhole size={12}/> PRIVATE ENQUIRY · RESPONSIBLE ACCESS</span><a href="#top">BACK TO TOP ↑</a></div></footer>
  {cartOpen&&<div className="drawer-backdrop" onClick={()=>setCartOpen(false)}><aside className="drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><span className="section-kicker">SHAH LAB</span><h3>{t.list}</h3></div><button onClick={()=>setCartOpen(false)}><X/></button></div>{selected.length===0?<p className="empty-cart">{rtl?"هنوز موردی به فهرست اضافه نشده است.":"Your enquiry list is empty."}</p>:selected.map(p=><div className="drawer-item" key={p.id}><div><b>{(rtl?p.nameFa:p.name)||p.name}</b><small>{p.code}</small></div><div className="qty-control"><button onClick={()=>changeQty(p.id,-1)}><Minus size={12}/></button><span>{quantities[p.id]}</span><button onClick={()=>changeQty(p.id,1)}><Plus size={12}/></button></div></div>)}<a className="gold-button drawer-submit" href={tgUrl} target="_blank" rel="noreferrer">{siteConfig.contactLabel||(rtl?"ارسال درخواست":"SEND ENQUIRY")}<Send size={14}/></a><small className="drawer-legal">{rtl?"ارسال درخواست به معنی تأیید عرضه یا مجاز بودن محصول نیست.":"Submitting an enquiry does not confirm supply or product eligibility."}</small></aside></div>}
 </main>
}
