import { createElement, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
    ArrowRight,
    Check,
    ChevronDown,
    FileText,
    Menu,
    Play,
    Sparkles,
    Target,
    X,
} from "lucide-react";
import gsap from "gsap";
import "../landing.scss";

const stats = [
    ["01", "Start with a template", "Pick a layout that feels like you."],
    ["02", "Make it yours", "Edit every detail in one calm workspace."],
    ["03", "Show up ready", "Build a resume and interview plan that connect."],
];

const features = [
    {
        number: "01",
        title: "Build in your voice",
        text: "A focused editor for the details that make your experience memorable — from summary to skills to standout projects.",
        icon: FileText,
        className: "feature-card--wide",
    },
    {
        number: "02",
        title: "Choose your angle",
        text: "Explore precision templates made for modern roles, teams, and industries.",
        icon: Sparkles,
        className: "feature-card--dark",
    },
    {
        number: "03",
        title: "Prepare with context",
        text: "Turn a job description and your background into a tailored interview strategy.",
        icon: Target,
        className: "feature-card--accent",
    },
];

function ResumePreview() {
    return (
        <div className="resume-scene" aria-label="Animated resume preview">
            <div className="resume-orbit resume-orbit--one" />
            <div className="resume-orbit resume-orbit--two" />
            <div className="resume-card resume-card--back">
                <span className="resume-card__edge" />
            </div>
            <div className="resume-card resume-card--main">
                <div className="resume-card__topline">
                    <span>RM / 2026</span>
                    <span>PROFILE 001</span>
                </div>
                <div className="resume-card__identity">
                    <div>
                        <span className="resume-kicker">Product designer</span>
                        <h3>Alex Morgan</h3>
                    </div>
                    <div className="resume-avatar">AM</div>
                </div>
                <div className="resume-card__rule" />
                <div className="resume-card__columns">
                    <div>
                        <span className="resume-label">Experience</span>
                        <div className="resume-lines">
                            <i /><i /><i className="short" />
                        </div>
                        <span className="resume-label resume-label--lower">Selected work</span>
                        <div className="resume-lines resume-lines--faint">
                            <i /><i /><i className="short" />
                        </div>
                    </div>
                    <div>
                        <span className="resume-label">Skills</span>
                        <div className="resume-pills"><b>Strategy</b><b>Figma</b><b>Systems</b></div>
                        <span className="resume-label resume-label--lower">Contact</span>
                        <div className="resume-contact">alex@email.com<br />New York, NY</div>
                    </div>
                </div>
                <div className="resume-card__footer"><span>RESUMEMAKER</span><span>01 / 01</span></div>
            </div>
            <div className="resume-float-tag resume-float-tag--top">ATS READY <Check size={12} /></div>
            <div className="resume-float-tag resume-float-tag--bottom"><Sparkles size={13} /> LIVE EDITOR</div>
        </div>
    );
}

const Landing = () => {
    const pageRef = useRef(null);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".landing-nav", { y: -18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" });
            gsap.fromTo(".hero-copy > *", { y: 30, opacity: 0, filter: "blur(8px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.85, stagger: 0.09, delay: 0.15, ease: "power3.out" });
            gsap.fromTo(".resume-scene", { y: 40, opacity: 0, rotate: -2 }, { y: 0, opacity: 1, rotate: 0, duration: 1.1, delay: 0.35, ease: "power3.out" });
            gsap.utils.toArray(".reveal-on-scroll").forEach((element) => {
                gsap.fromTo(element, { y: 32, opacity: 0 }, {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: { trigger: element, start: "top 84%" },
                });
            });
        }, pageRef);
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const onMove = (event) => {
            const scene = document.querySelector(".resume-scene");
            if (!scene || window.innerWidth < 760) return;
            const x = (event.clientX / window.innerWidth - 0.5) * 8;
            const y = (event.clientY / window.innerHeight - 0.5) * -6;
            gsap.to(scene, { rotateY: x, rotateX: y, duration: 1.4, ease: "power3.out", overwrite: true });
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <main ref={pageRef} className="landing-page">
            <div className="landing-noise" />
            <nav className="landing-nav">
                <Link to="/" className="landing-brand" onClick={closeMenu}>
                    <span className="landing-brand__mark"><Sparkles size={15} /></span>
                    <span>Resume<span>Maker</span></span>
                </Link>
                <div className={`landing-nav__links ${menuOpen ? "is-open" : ""}`}>
                    <a href="#why" onClick={closeMenu}>Why ResumeMaker</a>
                    <a href="#workflow" onClick={closeMenu}>How it works</a>
                    <a href="#features" onClick={closeMenu}>Features</a>
                    <div className="landing-nav__mobile-actions">
                        <Link to="/login" onClick={closeMenu}>Log in</Link>
                        <Link to="/register" className="landing-button landing-button--small" onClick={closeMenu}>Create my resume <ArrowRight size={15} /></Link>
                    </div>
                </div>
                <div className="landing-nav__actions">
                    <Link to="/login" className="landing-login">Log in</Link>
                    <Link to="/register" className="landing-button landing-button--small">Create my resume <ArrowRight size={15} /></Link>
                </div>
                <button className="landing-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
                    {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            <section className="landing-hero">
                <div className="hero-copy">
                    <p className="eyebrow"><span className="eyebrow__dot" /> YOUR NEXT CHAPTER, WELL PRESENTED</p>
                    <h1>Make a resume<br /><em>worth remembering.</em></h1>
                    <p className="hero-copy__body">Build a clear, confident resume that feels like you — then walk into every interview with a plan.</p>
                    <div className="hero-actions">
                        <Link to="/register" className="landing-button">Start building free <ArrowRight size={17} /></Link>
                        <a className="hero-watch" href="#workflow"><span><Play size={12} fill="currentColor" /></span> See how it works</a>
                    </div>
                    <div className="hero-proof"><div className="proof-avatars"><span>AM</span><span>JK</span><span>SF</span><span>+</span></div><p>Designed for people<br />who are going places.</p></div>
                </div>
                <ResumePreview />
                <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><ChevronDown size={15} /></div>
            </section>

            <section className="marquee" aria-label="Product capabilities">
                <div className="marquee__track"><span>RESUME BUILDER</span><i /> <span>CAREER CLARITY</span><i /> <span>INTERVIEW READY</span><i /> <span>RESUME BUILDER</span><i /> <span>CAREER CLARITY</span><i /> <span>INTERVIEW READY</span><i /></div>
            </section>

            <section className="intro-section" id="why">
                <div className="section-heading reveal-on-scroll"><p className="eyebrow">A BETTER WAY TO BEGIN</p><h2>Your experience is already<br /><em>the interesting part.</em></h2></div>
                <div className="intro-content reveal-on-scroll"><p>ResumeMaker gives it the structure, polish, and momentum it deserves. No blank-page panic. No over-designed templates that hide your story. Just a better way to put your best work forward.</p><a href="#features" className="text-link">Meet your new toolkit <ArrowRight size={16} /></a></div>
                <div className="stats-row reveal-on-scroll">{stats.map(([number, title, text]) => <div className="stat" key={number}><span className="stat__number">{number}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div>
            </section>

            <section className="workflow-section" id="workflow">
                <div className="workflow-heading reveal-on-scroll"><p className="eyebrow">FROM FIRST DRAFT TO NEXT OFFER</p><h2>Clarity looks good<br /><em>on you.</em></h2><p>Everything you need to turn “I should really update my resume” into “I’m ready for this.”</p></div>
                <div className="workflow-visual reveal-on-scroll"><div className="workflow-window"><div className="window-bar"><span /><span /><span /><b>ResumeMaker / CV Studio</b></div><div className="window-body"><aside><small>YOUR RESUME</small><strong>Alex Morgan</strong><span className="active">Overview</span><span>Experience</span><span>Education</span><span>Skills</span><span>Projects</span></aside><div className="editor-main"><div className="editor-title"><div><small>EDITING</small><h3>Professional Summary</h3></div><span className="save-chip"><Check size={12} /> Saved</span></div><div className="editor-paper"><div className="paper-heading"><span>Alex Morgan</span><i /><i /></div><div className="paper-grid"><div><i /><i /><i /><i className="w-60" /><i /><i /></div><div><i /><i className="w-60" /><i /><i /></div></div><div className="paper-highlight">Detail your experience with clarity and impact.</div></div></div></div></div><div className="workflow-note"><Sparkles size={15} /><span>Live editor · autosaves as you go</span></div></div>
            </section>

            <section className="features-section" id="features"><div className="features-intro reveal-on-scroll"><p className="eyebrow">ONE WORKSPACE, MORE MOMENTUM</p><h2>Make the next<br /><em>move easier.</em></h2></div><div className="feature-grid">{features.map(({ number, title, text, icon, className }) => <article key={number} className={`feature-card ${className} reveal-on-scroll`}><div className="feature-card__top"><span>{number}</span>{createElement(icon, { size: 20 })}</div><div><h3>{title}</h3><p>{text}</p><a href="#top" className="feature-card__link" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Explore <ArrowRight size={15} /></a></div></article>)}</div></section>

            <section className="cta-section"><div className="cta-orb cta-orb--one" /><div className="cta-orb cta-orb--two" /><div className="cta-content reveal-on-scroll"><p className="eyebrow">THE GOOD PART STARTS HERE</p><h2>Your next opportunity<br /><em>is worth the effort.</em></h2><p>Start with a resume that makes the right introduction.</p><Link to="/register" className="landing-button landing-button--light">Create my resume <ArrowRight size={17} /></Link></div><div className="cta-side-note">No credit card required<br />Your first resume is on us.</div></section>

            <footer className="landing-footer"><Link to="/" className="landing-brand"><span className="landing-brand__mark"><Sparkles size={15} /></span><span>Resume<span>Maker</span></span></Link><p>Make your work impossible to overlook.</p><div><Link to="/login">Log in</Link><Link to="/register">Create account</Link></div><small>© 2026 ResumeMaker. Built for the next chapter.</small></footer>
        </main>
    );
};

export default Landing;
