import React, { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react';
import { FileCard, Header, Link, NavLink, Routes, Route } from './instinct-files';
import portrait from './photos/portrait.png';
import cf from './photos/01-contentforge-cover.png';
import ns from './photos/02-notespace-cover.png';
import zeer from './photos/03-zeer-cover.png';
import ed from './photos/04-edtech-cover.png';
import portfolioSite from './photos/05-portfolio-website-cover.png';
import cfRtl from './photos/cf-case-arabic-rtl.png';
import cfFlow from './photos/cf-case-workflow.png';
import cfFeat from './photos/cf-case-features.png';
// @ts-ignore static download
import designCV from './assets/Abdelrahman-Eid-UIUX-CV.pdf';
// @ts-ignore static download
import developmentCV from './assets/Abdelrahman-Eid-Fullstack-CV.pdf';

type Mode = 'design' | 'development' | 'home';
type ProjectLink = { label: string; href: string };
type ProjectStatus = { label: string; tone: 'live' | 'progress' | 'design' };
type Project = {
  id: string; number: string; name: string; type: string; image: string; alt: string; summary: string;
  tags: string[]; design: string[]; context: string; designNote: string; devNote: string;
  role?: string; roleHeading?: string; links?: ProjectLink[]; caveat: string; status: ProjectStatus;
};
const projects: Project[] = [
 {id:'contentforge',number:'01',name:'ContentForge',type:'BILINGUAL WEB APPLICATION',image:cf,alt:'ContentForge calendar interface in a warm cream project cover',summary:'Brand knowledge, AI-assisted content and a calendar, brought into one bilingual workspace.',status:{label:'Live',tone:'live'},tags:['Vue 3','Node.js','MongoDB','AI integration'],design:['Bilingual UI','SaaS dashboard','Figma','Vue 3'],context:'An ITI team graduation project. The interface supports Arabic RTL and English LTR.',designNote:'The design brings brand setup, content creation and planning into a shared workspace. The cover focuses on the calendar rather than showing every feature at once.',devNote:'The project combines a Vue interface with a Node.js backend, MongoDB and AI-assisted content workflows.',role:'I built these features on my own, from the database, backend and API to the frontend and design: regional trends, AI post generation (Gemini API with RAG on the brand identity), and Facebook-style post images (Hugging Face API, with the brand logo cut out, background removed, and placed in the top right corner). I also tried to build AI-generated reels, but found no free model for it. I contributed to the rest of the project with my team. This is my own account of the team work.',links:[{label:'Live site',href:'https://content-forge-v2-frontend.vercel.app/'},{label:'Team repository',href:'https://github.com/Sh-Ghazaly/contentForgeV2'}],caveat:'Cover captured from the public product page. It is not a claim that every displayed feature or calendar entry was tested. The repository is shared under a teammate’s GitHub account.'},
 {id:'notespace',number:'02',name:'NoteSpace',type:'IN PROGRESS · REQUIREMENTS GATHERING',image:ns,alt:'NoteSpace dashboard preview inside a pale green project cover',summary:'A client workspace for nested tasks, with planned roadmap and timeline views. In progress, requirements gathering.',status:{label:'In progress',tone:'progress'},tags:['React','Node.js','PostgreSQL'],design:['UI engineering','Task views','React'],context:'A client workspace project still in progress. The team is gathering and studying the client requirements before building. My role is full-stack.',designNote:'Planned scope: hierarchical tasks in different views, with filtering and sorting. The image is a reference preview, not a finished delivery.',devNote:'Planned stack: React, Node.js and PostgreSQL for the workspace and task views. Nothing here is shipped yet. This is my own account of my full-stack role.',links:[{label:'Live preview',href:'https://note-space-beta.vercel.app/'},{label:'Team repository',href:'https://github.com/NouraNabile/NoteSpace'}],caveat:'The cover is an existing reference preview from the landing page, not evidence of a finished product. No dates are shown while the project is in progress. The repository is shared under a teammate’s GitHub account.'},
 {id:'edtech',number:'03',name:'EdTech Mobile',type:'TEAM UI/UX PROJECT',image:ed,alt:'Finished course-sections list and add-lecture mobile screens in a dark project cover',summary:'A mobile learning experience, from course details to sections and lectures.',status:{label:'Team design',tone:'design'},tags:['Figma','Mobile UI','Instructor flow'],design:['Figma','Mobile UI','Instructor flow'],context:'A team UX/UI project for a mobile learning application. EdTech Mobile is a working descriptive title.',designNote:'The finished screens cover the instructor course-creation flow: entering details, organizing sections and adding lecture content, alongside the student home, course and notifications experience.',devNote:'This is interface design work, not a claim of a shipped mobile application.',role:'I identified the problems and solutions, built all the high-fidelity wireframes, and was the only one who built the app flow from scratch. Four of the final screens are my design: the home screen, create course, the lecture page and Q&A. This is my own account of the team work.',caveat:'Cover uses the finished screens received on 25 November, replacing the earlier wireframes.'},
 {id:'zeer',number:'04',name:'ZEER × OneShot',type:'ARABIC RTL LANDING PAGE',image:zeer,alt:'Arabic ZEER and OneShot landing page design in a muted pink cover',summary:'An Arabic product landing page with bundle selection at the center.',status:{label:'Design',tone:'design'},tags:['Figma','RTL design','E-commerce UI'],design:['Figma','RTL design','E-commerce UI'],context:'A promotional landing-page design for a Saudi-market product collaboration, made for a client.',designNote:'The supplied design includes product bundles, color and flavor selection, and a purchase section. The cover uses the original opening composition.',devNote:'Presented as a Figma interface design, not as a tested online store or a completed checkout implementation.',roleHeading:'My role',role:'I gathered the requirements from the client, then designed the product landing page from scratch in Figma. This is my own account.',caveat:'Some product imagery in the purchase area is still missing. No conversion rate or sales result is claimed.'},
 {id:'portfolio-site',number:'05',name:'Portfolio Website',type:'PORTFOLIO SITE · FIGMA TO VUE',image:portfolioSite,alt:'Typographic cover of a client portfolio website, designed in Figma and built in Vue',summary:'A personal portfolio designed in Figma and converted to a working Vue site.',status:{label:'Live',tone:'live'},tags:['Vue','Figma','Design to code'],design:['Figma','Vue','Design to code'],context:'A portfolio website for a client, a network engineer. I designed it in Figma and converted the design to code in Vue. This is my own account.',designNote:'The interface was designed in Figma first, then built as the live site.',devNote:'The Figma design was converted to a working Vue site, deployed publicly.',links:[{label:'Live site',href:'https://portfolio-s-ibrahim.vercel.app/'}],caveat:"The client's name and photo are kept private, so the cover is typographic rather than a site capture. The live site is linked above; the source repository URL also carries his name, so it is not linked here."}
];
const coverNotes:Record<string,string> = {contentforge:'Public product-page interface. Team project.',notespace:'Reference preview of planned scope. Project in progress.',edtech:'Finished screens, replacing the earlier wireframes.',zeer:'Landing-page design, not a tested store.','portfolio-site':'Typographic cover, client identity kept private. Figma design converted to a live Vue site.'};
const casePhotos={
 rtl:{src:cfRtl,alt:'ContentForge live landing page and dashboard preview in Arabic, with a full right-to-left layout'},
 flow:{src:cfFlow,alt:'ContentForge product walkthrough: Brand Vault setup with dialect preference, a campaign brief with a detected trend injected into the plan, and the generated content calendar'},
 feat:{src:cfFeat,alt:'ContentForge feature overview: Arabic and cultural intelligence, RAG-powered brand voice memory, interactive calendar, AI image generation and the publishing workflow'}
};
const caseCaptions:Record<'rtl'|'flow'|'feat',string>={
 rtl:'The Arabic interface: full RTL layout, dialect-aware positioning.',
 flow:'The workflow: Brand Vault, a brief with a trend injected, then the calendar.',
 feat:'The feature set: cultural intelligence, brand memory, calendar, images, publishing.'
};
const caseDecisions:Record<'design'|'development',{n:string;name:string;detail:string}[]>={
 design:[
  {n:'01',name:'Bilingual from the start',detail:'Arabic RTL and English LTR are first-class, fully mirrored layouts, not an afterthought translation. Content generation is dialect-aware across Egyptian, Gulf and Levantine, not only Modern Standard Arabic.'},
  {n:'02',name:'Brand consistency as a design constraint',detail:'Brand DNA (voice, colors, audience and top past posts) plus uploaded brand guidelines keep every generated post on-brand. The design goal was AI output that reads as designed work, not generic text.'},
  {n:'03',name:'The calendar as the organizing view',detail:'Planning, creation and review meet in one drag-and-drop calendar with modal editing. Live trends sit beside the plan and inject into the next post, so a trend becomes a scheduled post in one gesture.'},
  {n:'04',name:'A three-step workflow',detail:'Brand Vault setup, then a campaign brief in plain language, then a generated calendar to review and edit. The flow walks a non-technical owner through the whole pipeline.'}
 ],
 development:[
  {n:'01',name:'RAG over the brand knowledge base',detail:'Uploaded brand PDFs are parsed, chunked and embedded with Google Embeddings into MongoDB Atlas. Generation retrieves only the most relevant chunks into the Gemini context, so output stays brand-specific instead of generic.'},
  {n:'02',name:'A regional trends pipeline',detail:'Scheduled jobs (node-cron) track Google Trends, X and regional RSS feeds with velocity scoring. A detected trend, like a Ramadan hashtag, injects directly into the content plan.'},
  {n:'03',name:'On-brand image generation',detail:'Hugging Face FLUX.1-schnell generates the post visual from the caption enriched with Brand DNA. The brand logo is cut out, its background removed, and composited into the top-right corner.'},
  {n:'04',name:'Product plumbing',detail:'JWT and Google OAuth sign-in, tiered subscriptions on Stripe, media on Cloudinary, and a Draft to Approved to Scheduled to Published state machine behind the calendar.'}
 ]
};
const caseCopy={
 lede:{home:'The full story of ContentForge: the problem, my part of the build, and the decisions behind it, from design and from engineering.',
  design:'The full story of ContentForge, with the emphasis on design decisions. The systems view follows.',
  development:'The full story of ContentForge, with the emphasis on the system and data flow. The design view follows.'} as Record<Mode,string>,
 brief:"Arabic-speaking small businesses are underserved by AI content tools: most are English-first and treat Arabic dialects and cultural context as an afterthought, while a traditional social media pipeline takes designers and copywriters most SMEs do not have. The answer, from the team's executive deck: one bilingual workspace that learns the brand, tracks regional trends and drafts a full content calendar in minutes instead of hours.",
 role:"I built three of the platform's core features from scratch, end to end (database, backend, API, frontend and design): regional trends, AI post generation (the Gemini API with RAG over the brand identity), and Facebook-style post images (the Hugging Face API, with the brand logo cut out, background removed and placed in the top right corner). I also tried AI-generated reels and found no free model for it. I contributed to the rest of the product with my team. This is my own account of the team work.",
 outcome:"ContentForge is built and publicly deployed as the team's ITI graduation project, with a free tier and paid plans. The honest evidence is the working product itself, linked above and pictured here. No user numbers, revenue or conversion results are claimed.",
 caveat:"Feature and architecture details come from the team's executive presentation and the live public product site. The role description is Abdelrahman's own account of the team work."
};
const services:{n:string;name:string;detail:string;evidence:string;projects:string[]}[]=[
 {n:'01',name:'UI/UX design',detail:'Web and mobile interfaces: structure, wireframes and high-fidelity screens in Figma, in Arabic RTL or English. Arabic-first products are a specialty, not a translation job.',evidence:'EdTech Mobile, ZEER, ContentForge.',projects:['edtech','zeer','contentforge']},
 {n:'02',name:'Full-stack development',detail:'A React or Vue frontend on a Node.js backend, with the API, database and deployment in between.',evidence:'ContentForge, NoteSpace (in progress), Portfolio Website.',projects:['contentforge','notespace','portfolio-site']},
 {n:'03',name:'AI integrations',detail:'AI features inside a working product: generation grounded in the client’s own documents, and generated imagery, wired to real data rather than a chat window.',evidence:'ContentForge: RAG over brand documents, Gemini generation, Hugging Face images.',projects:['contentforge']},
 {n:'04',name:'Design to code',detail:'A Figma design built into a working, responsive site, with the same care in the code as in the file.',evidence:'Portfolio Website: Figma design to a live Vue site.',projects:['portfolio-site']}
];
function jump(id:string){return (e:React.MouseEvent<HTMLAnchorElement>)=>{e.preventDefault();const el=document.getElementById(id);if(!el)return;const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}}
const routeCopy = {
 home:{label:'DESIGN + DEVELOPMENT',title:<>Design meets<br/>working code<span>.</span></>,intro:"I'm Abdelrahman Eid. I work across UI/UX and full-stack development, connecting interface design with the systems behind it.",focus:'A shared foundation. Two ways in.'},
 design:{label:'UI/UX DESIGN + FRONTEND',title:<>Interfaces.<br/>With intention<span>.</span></>,intro:'UI/UX design for web and mobile, with a frontend development background. From interface structure to the details of implementation.',focus:'Design work, with implementation in mind.'},
 development:{label:'FULL-STACK + UI/UX',title:<>Ideas.<br/>Built to work<span>.</span></>,intro:'Web applications from interface to backend, with AI integrations and a design background.',focus:"Development, with a designer's eye."}
};
function CVLink({mode}:{mode:'design'|'development'}){return <a className="pf-button pf-cv" href={mode==='design'?designCV:developmentCV} download={mode==='design'?'Abdelrahman-Eid-UIUX-CV.pdf':'Abdelrahman-Eid-Fullstack-CV.pdf'}>Download {mode==='design'?'UI/UX':'Fullstack'} CV <span aria-hidden="true">↓</span></a>}
function ModeToggle({mode}:{mode:Mode}){
 if(mode==='design') return <Link className="pf-mode-swap" to="/development" aria-label="Switch to the development version"><span aria-hidden="true">&lt;/&gt;</span> Dev <span aria-hidden="true">⇄</span></Link>
 if(mode==='development') return <Link className="pf-mode-swap" to="/design" aria-label="Switch to the design version"><span aria-hidden="true">✦</span> Design <span aria-hidden="true">⇄</span></Link>
 return <div className="pf-mode-pill" role="group" aria-label="Choose a version"><Link className="pf-mode-seg" to="/design" aria-label="Design version"><span aria-hidden="true">✦</span> Design</Link><Link className="pf-mode-seg" to="/development" aria-label="Development version"><span aria-hidden="true">&lt;/&gt;</span> Dev</Link></div>
}
function NavCV({mode}:{mode:Mode}){
 const ic=<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m0 0l-5-5m5 5l5-5M5 21h14"/></svg>
 if(mode==='design') return <a className="pf-nav-cv" href={designCV} download="Abdelrahman-Eid-UIUX-CV.pdf" aria-label="Download CV" title="Download CV">CV {ic}</a>
 if(mode==='development') return <a className="pf-nav-cv" href={developmentCV} download="Abdelrahman-Eid-Fullstack-CV.pdf" aria-label="Download CV" title="Download CV">CV {ic}</a>
 return <details className="pf-cv-menu"><summary className="pf-nav-cv" aria-label="Download CV">CV {ic}</summary><div><a href={designCV} download="Abdelrahman-Eid-UIUX-CV.pdf">UI/UX CV</a><a href={developmentCV} download="Abdelrahman-Eid-Fullstack-CV.pdf">Full-stack CV</a></div></details>
}
function toProject(id:string){return (e:React.MouseEvent<HTMLAnchorElement>)=>{e.preventDefault();const el=document.getElementById('project-'+id);if(!el)return;const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})}}
const pipelineOrder=['01','04','02','03'];
function ServicesPipeline(){
 const steps=pipelineOrder.map(n=>services.find(s=>s.n===n)!);
 const pipeRef=useRef<HTMLDivElement|null>(null);
 useLayoutEffect(()=>{
  const el=pipeRef.current;if(!el)return;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||!('IntersectionObserver' in window)) return;
  el.classList.add('pf-pipe-armed');
  let timer=0;
  const io=new IntersectionObserver(entries=>{
   if(!entries.some(en=>en.isIntersecting))return;
   io.disconnect();
   el.classList.add('pf-pipe-on');
   timer=window.setTimeout(()=>el.classList.add('pf-pipe-done'),1900);
  },{threshold:0,rootMargin:'0px 0px -10% 0px'});
  io.observe(el);
  return ()=>{io.disconnect();window.clearTimeout(timer)};
 },[]);
 return <div className="pf-pipe" ref={pipeRef}>
  <div className="pf-pipe-ends" aria-hidden="true"><span>Your idea</span><i></i><span>Live product</span></div>
  <ol className="pf-pipe-steps">{steps.map((s,i)=><li key={s.n} className={'pf-pipe-step'+(s.n==='04'?' pf-pipe-bridge':'')}>
   <span className="pf-pipe-dot" aria-hidden="true">{i+1}</span>
   <div className="pf-pipe-card">
    <h3>{s.name}</h3><p>{s.detail}</p>
    <div className="pf-pipe-proof"><small>Seen in</small><div className="pf-pipe-chips">{s.projects.map(pid=>{const pr=projects.find(p=>p.id===pid)!;return <a key={pid} href={'#project-'+pid} onClick={toProject(pid)} className="pf-pipe-chip">{pr.name}</a>})}</div></div>
   </div>
  </li>)}</ol>
 </div>
}
function ContentForgeDetails({mode}:{mode:Mode}){
 const p=projects[0];
 const photos=mode==='development'?[casePhotos.feat,casePhotos.flow,casePhotos.rtl]:mode==='design'?[casePhotos.rtl,casePhotos.flow,casePhotos.feat]:[casePhotos.flow,casePhotos.rtl,casePhotos.feat];
 const order=mode==='development'?(['development','design'] as const):(['design','development'] as const);
 const key=(ph:{src:string})=>ph===casePhotos.rtl?'rtl':ph===casePhotos.flow?'flow':'feat';
 return <div className="pf-details pf-case-inside">
  <h4>Context</h4><p>{p.context}</p>
  <h4>{mode==='design'?'Design focus':'Implementation focus'}</h4><p>{mode==='design'?p.designNote:p.devNote}</p>
  <p className="pf-eyebrow">{mode==='design'?'CASE STUDY · DESIGN LENS':mode==='development'?'CASE STUDY · SYSTEMS LENS':'CASE STUDY · DEEP DIVE'}</p>
  <p className="pf-case-lede">{caseCopy.lede[mode]}</p>
  <div className="pf-case-photos">{photos.map(ph=><figure key={ph.alt}><img src={ph.src} alt={ph.alt} loading="lazy"/><figcaption>{caseCaptions[key(ph) as 'rtl'|'flow'|'feat']}</figcaption></figure>)}</div>
  <p className="pf-case-credit">Live captures from the public product site, 29 November 2026. Shown as evidence of the built interface, not of testing coverage.</p>
  <div className="pf-case-block"><h3>The brief</h3><p>{caseCopy.brief}</p></div>
  <div className="pf-case-block"><h3>My part of the build</h3><p>{caseCopy.role}</p></div>
  <div className="pf-case-cols">{order.map(k=><div className="pf-case-block" key={k}><h3>{k==='design'?'Design decisions':'System and data flow'}</h3><ol className="pf-case-list">{caseDecisions[k].map(d=><li key={d.n}><span>{d.n}</span><div><h4>{d.name}</h4><p>{d.detail}</p></div></li>)}</ol></div>)}</div>
  <div className="pf-case-block"><h3>Where it stands</h3><p>{caseCopy.outcome}</p></div>
  <p className="pf-caveat">{caseCopy.caveat} {p.caveat}</p>
  <CloseLink id={p.id}/>
 </div>
}
function CloseLink({id}:{id:string}){
 const onClick=(e:React.MouseEvent<HTMLAnchorElement>)=>{
  e.preventDefault();
  const card=e.currentTarget.closest('article');
  const d=e.currentTarget.closest('details');
  if(d) d.open=false;
  if(card){const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;requestAnimationFrame(()=>card.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'}))}
 };
 return <p className="pf-close"><a href={'#project-'+id} onClick={onClick}>Close ↑</a></p>
}
const typerSets:Record<Mode,string[]>={home:['UI/UX Designer','Full-Stack Developer','AI Integration Developer'],design:['UI/UX Designer','Front-End Developer'],development:['Full-Stack Developer','AI Integration Developer']};
function TypeLine({mode}:{mode:Mode}){
 const typerItems=typerSets[mode];
 const reduce=typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const [text,setText]=useState('');
 useEffect(()=>{
  if(reduce) return;
  let i=0,pos=0,del=false,timer=0;
  const tick=()=>{
   const word=typerItems[i];
   if(!del){
    pos++;setText(word.slice(0,pos));
    if(pos===word.length){del=true;timer=window.setTimeout(tick,1600);return}
    timer=window.setTimeout(tick,70);
   }else{
    pos--;setText(word.slice(0,pos));
    if(pos===0){del=false;i=(i+1)%typerItems.length;timer=window.setTimeout(tick,400);return}
    timer=window.setTimeout(tick,35);
   }
  };
  timer=window.setTimeout(tick,700);
  return ()=>window.clearTimeout(timer);
 },[reduce,mode]);
 if(reduce) return <p className="pf-typer" data-hero="240">{typerItems.join(' · ')}</p>;
 return <p className="pf-typer" data-hero="240" aria-label={typerItems.join(', ')}><span aria-hidden="true">{text}<span className="pf-caret"></span></span></p>;
}
function Portfolio({mode='home'}:{mode?:Mode}){
 const copy=routeCopy[mode];
 const order=mode==='design'?['edtech','zeer','contentforge','notespace','portfolio-site']:['contentforge','notespace','edtech','zeer','portfolio-site'];
 const sorted=order.map(id=>projects.find(p=>p.id===id)!);
 useLayoutEffect(()=>{
 const els=Array.from(document.querySelectorAll('.pf-site .pf-hero [data-hero],.pf-site .pf-foundation,.pf-site .pf-section-heading,.pf-site .pf-work-note,.pf-site .pf-project,.pf-site .pf-services-grid article,.pf-site .pf-services-note,.pf-site .pf-skill-grid article,.pf-site .pf-about,.pf-site .pf-background-item,.pf-site .pf-downloads,.pf-site .pf-contact'));
 els.forEach(e=>{const d=e.getAttribute('data-hero');if(d!==null)(e as HTMLElement).style.transitionDelay=d+'ms';e.classList.add('pf-reveal')});
 if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('pf-in'));return}
 const io=new IntersectionObserver(entries=>{entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('pf-in');io.unobserve(en.target)}})},{threshold:0.1,rootMargin:'0px 0px -6% 0px'});
 els.forEach(e=>io.observe(e));
 return ()=>io.disconnect();
 },[mode]);
 return <>
 <section className="pf-site" dir="ltr" aria-label={mode==='home'?'Portfolio':mode==='design'?'Design portfolio':'Development portfolio'}>
 <nav className="pf-nav" aria-label="Portfolio navigation"><Link className="pf-mark" to="/" aria-label="Portfolio home">ae<span>.</span></Link><div className="pf-nav-sections"><a href="#pf-work" onClick={jump('pf-work')}>Projects</a><a href="#pf-services" onClick={jump('pf-services')}>Services</a><a href="#pf-about" onClick={jump('pf-about')}>About</a><a href="#pf-contact" onClick={jump('pf-contact')}>Contact</a></div><div className="pf-nav-side"><ModeToggle mode={mode}/><NavCV mode={mode}/></div></nav>
 <main className="pf-body">
 <header className="pf-hero"><div><p className="pf-avail" data-hero="0"><span aria-hidden="true"></span>Open to freelance work</p><p className="pf-eyebrow" data-hero="70">ABDELRAHMAN EID / {copy.label}</p><h1 data-hero="150">{copy.title}</h1><TypeLine mode={mode}/><p className="pf-intro" data-hero="330">{copy.intro}</p><div className="pf-actions" data-hero="410"><a className="pf-button" href="#pf-work" onClick={jump('pf-work')}>View projects <span aria-hidden="true">↓</span></a><a className="pf-button pf-outline" href="#pf-contact" onClick={jump('pf-contact')}>Get in touch <span aria-hidden="true">→</span></a></div></div><figure data-hero="470"><img src={portrait} alt="Artistic illustrated portrait of Abdelrahman Eid, looking toward the camera"/></figure></header>
 <section className="pf-foundation"><p>{copy.focus}</p><div><span>Interface design</span><span>Frontend</span><span>Backend</span></div></section>
 <section aria-labelledby="pf-work"><div className="pf-section-heading"><h2 id="pf-work">Selected work</h2><span>{mode==='design'?'DESIGN FIRST':mode==='development'?'DEVELOPMENT FIRST':'DESIGN & CODE'}</span></div>
 <p className="pf-work-note">Open a project for its context and notes. ContentForge opens into its full case study.</p>
 <div className="pf-projects">{sorted.map(p=><article className="pf-project" id={'project-'+p.id} key={p.id}><div className="pf-cover-wrap"><img className="pf-cover" src={p.image} alt={p.alt}/></div><div className="pf-project-body"><span className={'pf-badge pf-badge-'+p.status.tone}><i aria-hidden="true"></i>{p.status.label}</span><p className="pf-eyebrow">{p.type}</p><h3>{p.name}</h3><p>{p.summary}</p><p className="pf-cover-note">{coverNotes[p.id]}</p><ul className="pf-tags" aria-label="Skills">{(mode==='design'?p.design:p.tags).map(t=><li key={t}>{t}</li>)}</ul>{p.links && <p className="pf-project-links">{p.links.map(l=><a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>)}</p>}<details><summary>{p.id==='contentforge'?'View the full case study':'Project context & notes'} <span aria-hidden="true">→</span></summary>{p.id==='contentforge'?<ContentForgeDetails mode={mode}/>:<div className="pf-details"><h4>Context</h4><p>{p.context}</p><h4>{mode==='design'?'Design focus':'Implementation focus'}</h4><p>{mode==='design'?p.designNote:p.devNote}</p>{p.role && <><h4>{p.roleHeading ?? 'Role on the team'}</h4><p>{p.role}</p></>}<p className="pf-caveat">{p.caveat}</p><CloseLink id={p.id}/></div>}</details></div></article>)}</div></section>
 <section className="pf-services" id="pf-services" aria-labelledby="pf-services-title"><div className="pf-section-heading"><h2 id="pf-services-title">What I can do for you.</h2><span>SERVICES</span></div><p className="pf-services-intro">From the first sketch to a product that runs: four steps, each backed by real work above. Select a project to jump to it.</p><ServicesPipeline/><p className="pf-services-note">Open to freelance work. Email is the fastest way to start: <a href="mailto:abdoaeed48@gmail.com">abdoaeed48@gmail.com</a></p></section>
 <section className="pf-skills"><div className="pf-section-heading"><h2>Tools, connected to the work.</h2><span>DESIGN + ENGINEERING</span></div><div className="pf-skill-grid"><article><span className="pf-eyebrow">INTERFACE DESIGN</span><h3>Structure to screen.</h3><p>Figma · Mobile UI · Wireframes · Arabic RTL & English LTR</p><small>Seen in EdTech Mobile, ZEER and ContentForge.</small></article><article><span className="pf-eyebrow">FRONTEND</span><h3>Design into interaction.</h3><p>Vue 3 · React · JavaScript · Responsive interfaces</p><small>Seen in ContentForge, NoteSpace and Portfolio Website.</small></article><article><span className="pf-eyebrow">BACKEND & AI</span><h3>Behind the interface.</h3><p>Node.js · MongoDB · PostgreSQL · AI integrations</p><small>Project scope from the supplied CVs. Detailed ownership is being reviewed.</small></article></div></section><section className="pf-about" id="pf-about"><div><p className="pf-eyebrow">A LITTLE CONTEXT</p><h2>One person.<br/>Design and code.</h2></div><div><p>My background combines Computer Science at Cairo University with UI/UX and frontend training at the Information Technology Institute.</p><p>I work with Figma, Vue and React on the interface side, and Node.js, MongoDB and PostgreSQL behind the scenes.</p><p className="pf-muted">Project details are being prepared with clear boundaries between personal work, team work and prototypes.</p></div></section>
 <section className="pf-background"><div className="pf-section-heading"><h2>Background</h2><span>EDUCATION + TRAINING</span></div><div className="pf-background-item"><span>01</span><div><h3>Computer Science</h3><p>Cairo University</p></div></div><div className="pf-background-item"><span>02</span><div><h3>UI/UX & frontend training</h3><p>Information Technology Institute (ITI)</p></div></div><p className="pf-background-note">A detailed work timeline will be added after the project dates and role descriptions are confirmed.</p></section>
 <section className="pf-contact" id="pf-contact" aria-label="Contact"><div className="pf-cta-panel"><p className="pf-cta-eyebrow">WHAT'S NEXT</p><h2>Let's build something worth shipping.</h2><p>Tell me about your project, your team, or the role you are hiring for. Email is the fastest way to reach me, and every project above links its demo and code.</p><div className="pf-actions"><a className="pf-cta-button" href="mailto:abdoaeed48@gmail.com" aria-label="Email abdoaeed48@gmail.com">Email me <span aria-hidden="true">→</span></a></div><p className="pf-cta-address">abdoaeed48@gmail.com</p><p className="pf-cta-links"><a href="https://www.linkedin.com/in/abdelrahman-eid-dev" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/abdo1717" target="_blank" rel="noreferrer">GitHub ↗</a></p></div></section>
 <footer className="pf-footer"><Link to="/">Abdelrahman Eid</Link><span>Design & development</span></footer>
 </main></section>
 </>
}
export function App(){return <FileCard lang="en" dir="ltr"><Routes><Route path="/" element={<Portfolio/>}/><Route path="/design" element={<Portfolio mode="design"/>}/><Route path="/development" element={<Portfolio mode="development"/>}/></Routes></FileCard>}
