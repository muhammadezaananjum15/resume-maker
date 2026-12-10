import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { Menu, Plus, X } from "lucide-react";
import "../landing.scss";

const TEMPLATES = [
    { id: "obsidian", title: "Obsidian Minimalist", category: "Tech", accent: "#10b981", bg: "#090d16", text: "#f1f5f9", layout: "single-column", badges: ["ATS Ready", "Dark Mode"] },
    { id: "swiss", title: "Swiss International", category: "Minimalist", accent: "#dc2626", bg: "#ffffff", text: "#18181b", layout: "two-column", badges: ["High Contrast", "Editorial"] },
    { id: "ivy", title: "Ivy Executive", category: "Executive", accent: "#1e3a8a", bg: "#ffffff", text: "#1e293b", layout: "single-column", badges: ["Harvard Standard", "ATS Elite"] },
    { id: "brutalist", title: "Neo-Brutalist Pop", category: "Creative", accent: "#a855f7", bg: "#fffdf9", text: "#000000", layout: "card-grid", badges: ["Creative", "Stand Out"] },
    { id: "glass", title: "Silicon Modern Glass", category: "Modern", accent: "#6366f1", bg: "#f8fafc", text: "#0f172a", layout: "single-column", badges: ["Clean Tech", "Modern SaaS"] },
    { id: "compact", title: "Two-Column Infographic", category: "Tech", accent: "#0284c7", bg: "#ffffff", text: "#334155", layout: "two-column", badges: ["Two Column", "Engineers"] },
    { id: "nordic", title: "Nordic Clean Slate", category: "Minimalist", accent: "#0d9488", bg: "#fbfcfc", text: "#1e293b", layout: "single-column", badges: ["Calm & Clean", "Whitespace"] },
    { id: "cyber", title: "Cyber Terminal Matrix", category: "Tech", accent: "#22c55e", bg: "#030712", text: "#4ade80", layout: "single-column", badges: ["Terminal Vibe", "DevOps"] },
    { id: "artisan", title: "Artisan Serif Luxe", category: "Creative", accent: "#b45309", bg: "#fdfbf7", text: "#292524", layout: "single-column", badges: ["Luxury Editorial", "Art Direction"] },
    { id: "startup", title: "Startup Catalyst", category: "Modern", accent: "#8b5cf6", bg: "#ffffff", text: "#0f172a", layout: "single-column", badges: ["High Growth", "Metrics First"] },
];
const ROLES = ["developers", "designers", "students", "analysts", "marketers", "career changers"];
const TAGS = ["Live preview", "PDF export", `${TEMPLATES.length} templates`, "AI interview prep", "Saved resumes", "Seven editor sections"];

function Logo({ light = false }) {
    return <span className={`rm-logo ${light ? "rm-logo--light" : ""}`}><svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill={light ? "#fff" : "#101114"} /><path d="M10 7h9l4 4v14H10z" fill={light ? "#101114" : "#fff"} /><path d="M13 15h7M13 18h7M13 21h4" stroke="#3d35ff" strokeWidth="1.8" strokeLinecap="round" /></svg><span>Resume Maker</span></span>;
}

function ResumeSheet({ template, className = "" }) {
    return <div className={`resume-sheet resume-sheet--${template.layout} ${className}`} style={{ "--sheet-accent": template.accent, "--sheet-bg": template.bg, "--sheet-text": template.text }} aria-hidden="true">
        <div className="sheet-name">Alex Rivera</div><div className="sheet-role">Senior Full-Stack Engineer</div><div className="sheet-rule" />
        <div className="sheet-grid"><div className="sheet-main">{["Summary", "Experience", "Projects"].map((heading) => <div className="sheet-section" key={heading}><b>{heading}</b><i /><i /><i className="sheet-line--short" /></div>)}</div>{template.layout === "two-column" && <div className="sheet-side"><div className="sheet-section"><b>Skills</b><i /><i /><i /></div><div className="sheet-section"><b>Education</b><i /><i /></div></div>}</div>
        <div className="sheet-footer"><span>RESUME MAKER</span><span>01 / 01</span></div>
    </div>;
}

function useReducedMotion() {
    const [reduced] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    return reduced;
}

function Nav({ menuOpen, setMenuOpen }) {
    const close = () => setMenuOpen(false);
    return <header className="rm-nav-wrap"><nav className="rm-nav" aria-label="Main navigation"><Link to="/" aria-label="Resume Maker home" onClick={close}><Logo light /></Link><div className={`rm-nav__links ${menuOpen ? "is-open" : ""}`}><a href="#templates" onClick={close}>Templates</a><a href="#features" onClick={close}>Features</a><a href="#interview" onClick={close}>Interview prep</a><div className="rm-nav__mobile-actions"><Link to="/login" onClick={close}>Sign in</Link><Link to="/register" className="rm-button rm-button--indigo" onClick={close}>Build my resume</Link></div></div><div className="rm-nav__actions"><Link to="/login">Sign in</Link><Link to="/register" className="rm-button rm-button--indigo">Build my resume</Link></div><button className="rm-menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle menu" aria-expanded={menuOpen}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button></nav></header>;
}

function Hero() {
    const reduced = useReducedMotion();
    const headingRef = useRef(null);
    const [role, setRole] = useState(0);
    const [typed, setTyped] = useState(ROLES[0]);
    const lines = ["Resumes", "that get", "read."];
    useEffect(() => {
        if (reduced) return undefined;
        const letters = Array.from(headingRef.current?.querySelectorAll("[data-letter]") || []); const current = letters.map(() => 0); const mouse = { x: -999, y: -999 };
        const onMove = (event) => { mouse.x = event.clientX; mouse.y = event.clientY; }; let frame;
        const loop = () => { letters.forEach((letter, index) => { const box = letter.getBoundingClientRect(); const distance = Math.hypot(mouse.x - (box.left + box.width / 2), mouse.y - (box.top + box.height / 2)); current[index] += (Math.max(0, 1 - distance / 260) - current[index]) * 0.12; letter.style.fontVariationSettings = `"wght" ${Math.round(500 + current[index] * 300)}, "wdth" ${Math.round(80 + current[index] * 20)}`; }); frame = requestAnimationFrame(loop); };
        window.addEventListener("pointermove", onMove); frame = requestAnimationFrame(loop); return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(frame); };
    }, [reduced]);
    useEffect(() => {
        if (reduced) { setTyped(ROLES[0]); return undefined; }
        const word = ROLES[role]; let index = 0; let timer;
        const erase = () => { index -= 1; setTyped(word.slice(0, index)); if (index > 0) timer = setTimeout(erase, 35); else setRole((value) => (value + 1) % ROLES.length); };
        const type = () => { index += 1; setTyped(word.slice(0, index)); timer = setTimeout(index < word.length ? type : erase, index < word.length ? 70 : 1500); };
        timer = setTimeout(type, role === 0 ? 1300 : 200); return () => clearTimeout(timer);
    }, [reduced, role]);
    let letterIndex = 0;
    return <section id="top" className="rm-hero"><div className="rm-grid-bg" /><div className="rm-hero-art" aria-hidden="true"><div className="rm-hero-art__glow" /><div className="rm-hero-art__ring rm-hero-art__ring--one" /><div className="rm-hero-art__ring rm-hero-art__ring--two" /><div className="rm-hero-art__card rm-hero-art__card--back" /><div className="rm-hero-art__card rm-hero-art__card--main"><span>RM / 2026</span><b>Resume<br />Maker</b><i /><small>LIVE EDITOR · ATS READY</small><em /></div><div className="rm-hero-art__float">3D preview <span>↗</span></div></div><div className="rm-hero__inner"><h1 ref={headingRef} className="rm-display rm-hero__title" aria-label="Resumes that get read.">{lines.map((line, lineIndex) => <span className="rm-hero__line" key={line} aria-hidden="true">{line.split("").map((character) => { const current = letterIndex++; return character === " " ? <span key={current}>&nbsp;</span> : <span className="rm-hero-word" key={current} style={{ animationDelay: `${0.1 + current * 0.045}s` }}><span data-letter>{character}</span></span>; })}{lineIndex === 2 && <span className="rm-hero-dot" />}</span>)}</h1><div className="rm-hero__details"><p className="rm-hero__audience">Built for <span>{typed}<span className="rm-caret">|</span></span></p><div className="rm-hero__copy"><p>Pick a template, write in a live editor, export a clean PDF, then rehearse the interview with a plan built from the job post.</p><div className="rm-hero__actions"><Link to="/register" className="rm-button rm-button--dark">Build my resume</Link><a href="#templates" className="rm-text-link">Browse templates</a></div></div></div></div><div className="rm-marquee" aria-hidden="true"><div>{[...TAGS, ...TAGS, ...TAGS, ...TAGS].map((tag, index) => <span key={`${tag}-${index}`}>{tag}</span>)}</div></div></section>;
}

function Statement() {
    const reduced = useReducedMotion(); const ref = useRef(null); const [shown, setShown] = useState(0);
    const chunks = [["A resume gets", false], ["one page", true], ["to show what you've done. Resume Maker handles the", false], ["layout, spacing and type", true], ["so your time goes to the parts only you can write:", false], ["what you built", true], [", what changed because of you, and", false], ["the role you want next.", true]];
    const words = chunks.flatMap(([text, highlighted]) => text.split(" ").filter(Boolean).map((word) => ({ word, highlighted })));
    useEffect(() => { const onScroll = () => { const box = ref.current?.getBoundingClientRect(); if (!box) return; const progress = (window.innerHeight * 0.85 - box.top) / (box.height + window.innerHeight * 0.25); setShown(Math.round(Math.min(1, Math.max(0, progress)) * words.length)); }; onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, [words.length]);
    const active = reduced ? words.length : shown;
    return <section className="rm-statement"><p ref={ref}>{words.map((item, index) => <span className={`${index < active ? "is-shown" : ""} ${item.highlighted ? "is-highlight" : ""}`} key={`${item.word}-${index}`}>{item.word} </span>)}</p></section>;
}

function TemplatePreview({ template }) { return <div className="rm-template-preview"><ResumeSheet template={template} /></div>; }

function Templates() {
    const [index, setIndex] = useState(0); const [drag, setDrag] = useState(null); const [tilt, setTilt] = useState({ x: 0, y: 0 }); const current = TEMPLATES[index]; const move = useCallback((direction) => setIndex((value) => (value + direction + TEMPLATES.length) % TEMPLATES.length), []);
    return <section id="templates" className="rm-templates"><div className="rm-section-wrap"><h2 className="rm-display">{TEMPLATES.length} templates, each one ready to print.</h2><p className="rm-section-lede">Drag the stack, or pick one by name. Every layout keeps the same content, so you can switch designs without rewriting anything.</p></div><div className="rm-carousel" role="group" aria-label="Template carousel" tabIndex={0} style={{ "--tilt-x": `${tilt.x}deg`, "--tilt-y": `${tilt.y}deg` }} onKeyDown={(event) => { if (event.key === "ArrowRight") move(1); if (event.key === "ArrowLeft") move(-1); }} onPointerMove={(event) => { const box = event.currentTarget.getBoundingClientRect(); setTilt({ x: ((event.clientX - box.left) / box.width - .5) * 7, y: -((event.clientY - box.top) / box.height - .5) * 5 }); if (!drag) return; }} onPointerLeave={() => setTilt({ x: 0, y: 0 })} onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); setDrag({ x: event.clientX }); }} onPointerUp={(event) => { if (!drag) return; const delta = event.clientX - drag.x; if (Math.abs(delta) > 28) move(delta < 0 ? 1 : -1); setDrag(null); }}><div className="rm-carousel__stack">{TEMPLATES.map((template, cardIndex) => { const offset = (cardIndex - index + TEMPLATES.length) % TEMPLATES.length; return <div className={`rm-carousel__card rm-carousel__card--${offset}`} key={template.id}><TemplatePreview template={template} /></div>; })}</div><button className="rm-carousel__arrow rm-carousel__arrow--left" onClick={() => move(-1)} aria-label="Previous template">←</button><button className="rm-carousel__arrow rm-carousel__arrow--right" onClick={() => move(1)} aria-label="Next template">→</button><span className="rm-drag-label">Drag</span></div><div className="rm-section-wrap rm-template-info"><div><p className="rm-kicker">{current.category} · {current.layout.replace("-", " ")}</p><h3 className="rm-display" style={{ color: current.accent }}>{current.title}</h3><p>A considered layout with a clear hierarchy, generous spacing, and room for your best work.</p><div className="rm-badges">{current.badges.map((badge) => <span key={badge}>{badge}</span>)}</div></div><div className="rm-template-pills">{TEMPLATES.map((template, cardIndex) => <button key={template.id} onClick={() => setIndex(cardIndex)} aria-pressed={cardIndex === index} className={cardIndex === index ? "is-active" : ""}>{template.title}</button>)}</div></div><div className="rm-section-wrap"><Link to="/register" className="rm-button rm-button--dark">Use a template</Link></div></section>;
}

function Gallery() {
    const categories = ["All", ...new Set(TEMPLATES.map((template) => template.category))]; const [category, setCategory] = useState("All"); const templates = TEMPLATES.filter((template) => category === "All" || template.category === category);
    return <section id="gallery" className="rm-gallery rm-section-wrap"><div className="rm-gallery__header"><h2 className="rm-display">Every template, up close.</h2><div className="rm-filter-pills" role="group" aria-label="Filter by style">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={item === category ? "is-active" : ""} aria-pressed={item === category}>{item}</button>)}</div></div><div className="rm-gallery__grid">{templates.map((template) => <article key={template.id} className="rm-gallery-card"><TemplatePreview template={template} /><h3>{template.title}</h3><p>{template.category} · {template.layout.replace("-", " ")}</p><div className="rm-gallery-card__meta"><i style={{ background: template.accent }} />{template.badges.slice(0, 2).map((badge) => <span key={badge}>{badge}</span>)}</div></article>)}</div><Link to="/register" className="rm-button rm-button--dark">Start with any of them</Link></section>;
}

function Features() {
    const items = [["One editor, seven sections", "Profile, summary, experience, education, skills, projects and certifications. Add or remove roles and degrees, and group skills by category."], ["A preview that keeps up with you", "The page redraws as you type. Zoom from 70% to 130% to check small details before you share it."], ["Export a PDF from the preview", "Choose Export / Print PDF and save. The editor controls stay out of the printed page."], ["Save it, duplicate it, come back", "Keep every version in My Resumes. Duplicate one for each role you apply to, rename it, or delete the ones you no longer need."]];
    return <section id="features" className="rm-features rm-section-wrap"><div className="rm-features__intro"><h2 className="rm-display">Write once. See it as you go.</h2><p>Everything you need to finish a resume lives in one place.</p></div><ol>{items.map(([title, text], index) => <li key={title}><h3><span>0{index + 1}</span>{title}</h3><p>{text}</p>{index === 0 && <div className="rm-badges">{["Profile", "Summary", "Experience", "Education", "Skills", "Projects", "Certifications"].map((item) => <span key={item}>{item}</span>)}</div>}</li>)}</ol></section>;
}

function HowItWorks() {
    const steps = [["Create an account", "Sign up so your resumes and interview plans are saved to you."], ["Choose a template", "Pick a design, or switch later. Your content moves with you."], ["Fill the editor", "Work through seven sections and watch the preview update."], ["Export and prepare", "Save a PDF, then paste a job description for your interview plan."]];
    return <section className="rm-how rm-section-wrap"><h2 className="rm-display">From blank page to interview-ready.</h2><ol>{steps.map(([title, text], index) => <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></section>;
}

function Interview() {
    const [tab, setTab] = useState("Questions"); const [score, setScore] = useState(0); const tabs = ["Questions", "Skill gaps", "Prep plan"];
    useEffect(() => { let frame = 0; let count = 0; const tick = () => { count += 1; setScore(Math.round(82 * (1 - Math.pow(1 - Math.min(1, count / 50), 3)))); if (count < 50) frame = requestAnimationFrame(tick); }; frame = requestAnimationFrame(tick); return () => cancelAnimationFrame(frame); }, []);
    return <section id="interview" className="rm-interview"><div className="rm-interview__inner rm-section-wrap"><div><h2 className="rm-display">Know what they&apos;ll ask before you walk in.</h2><p>Paste the job description and add your resume (PDF or DOCX, up to 5 MB) or a short description of yourself. You get a plan written for that role.</p><ul><li>✓ A match score from 0 to 100</li><li>✓ Technical and behavioral questions, with why they&apos;re asked and how to answer</li><li>✓ Skill gaps rated low, medium or high</li><li>✓ A day-by-day preparation plan</li></ul><Link to="/register" className="rm-button rm-button--light">Create my interview plan</Link></div><div className="rm-report"><p className="rm-report__label">Sample report · Senior Frontend Engineer</p><div className="rm-score-row"><div className="rm-score" style={{ "--score": `${score * 3.6}deg` }}><span>{score}</span></div><p>Strong match. Two areas to practise before the call.</p></div><div className="rm-report__tabs">{tabs.map((item) => <button key={item} onClick={() => setTab(item)} className={tab === item ? "is-active" : ""}>{item}</button>)}</div><div className="rm-report__body">{tab === "Questions" && <><div><b>How would you structure state in a large React app?</b><small>Why they ask: They want to see how you trade off simplicity against scale.</small><small>How to answer: Start with local state, lift only when needed.</small></div><div><b>Tell me about a time you disagreed with a designer.</b><small>They are checking how you handle feedback.</small></div></>}{tab === "Skill gaps" && ["System design for scale", "GraphQL", "End-to-end testing"].map((item, index) => <div className="rm-report__row" key={item}><b>{item}</b><span className={`severity severity--${index === 0 ? "high" : index === 1 ? "medium" : "low"}`}>{index === 0 ? "high" : index === 1 ? "medium" : "low"}</span></div>)}{tab === "Prep plan" && [["Day 1", "Core concepts"], ["Day 2", "System design"], ["Day 3", "Mock interview"]].map(([day, title]) => <div className="rm-report__row" key={day}><span className="rm-day">{day}</span><b>{title}<small>Review, practise, and time yourself.</small></b></div>)}</div></div></div></section>;
}

function Footer() {
    const faqs = [["Do I need an account?", "Yes. You create an account so your resumes and interview plans are saved and waiting when you come back."], ["How do I get my resume as a PDF?", "Open the preview and choose Export / Print PDF, then save as PDF in the print dialog."], ["Which files can I upload for interview prep?", "PDF or DOCX, up to 5 MB. You can also skip the upload and write a short description of your experience."], ["Can I keep a different resume for each job?", "Yes. Duplicate any saved resume from My Resumes and edit the copy."]];
    return <><section className="rm-faq rm-section-wrap"><h2 className="rm-display">Questions</h2><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span><Plus size={18} /></span></summary><p>{answer}</p></details>)}</div></section><footer className="rm-footer"><div className="rm-section-wrap"><h2 className="rm-display">Your next resume is one template away.</h2><Link to="/register" className="rm-button rm-button--indigo">Build my resume</Link><div className="rm-footer__bottom"><Logo light /><nav><Link to="/login">Sign in</Link><Link to="/register">Create account</Link><a href="#templates">Templates</a></nav></div></div><p className="rm-footer__watermark">Resume Maker</p></footer></>;
}

export default function Landing() { const [menuOpen, setMenuOpen] = useState(false); return <main className="rm-landing"><Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><Hero /><Statement /><Templates /><Gallery /><Features /><HowItWorks /><Interview /><Footer /></main>; }
