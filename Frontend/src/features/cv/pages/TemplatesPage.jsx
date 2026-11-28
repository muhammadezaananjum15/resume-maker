import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import Navbar from "../components/Navbar";
import { getTemplates, createResume } from "../services/cv.api";
import { Sparkles, ArrowRight, Eye, Check, Layers, ExternalLink } from "lucide-react";
import gsap from "gsap";
import "./templates-page.scss";

const CATEGORIES = ["All", "Tech", "Executive", "Creative", "Minimalist", "Modern"];

const TemplatesPage = () => {
    const navigate = useNavigate();
    const [templates, setTemplates] = useState([]);
    const [activeCategory, setActiveCategory] = useState("All");
    const [previewModalTemplate, setPreviewModalTemplate] = useState(null);
    const [loading, setLoading] = useState(true);

    const headerRef = useRef(null);
    const gridRef = useRef(null);

    useEffect(() => {
        const fetchTemplates = async () => {
            try {
                const res = await getTemplates();
                if (res.templates) {
                    setTemplates(res.templates);
                }
            } catch (err) {
                console.error("Error fetching templates:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchTemplates();
    }, []);

    // GSAP Stagger Animation for Cards
    useEffect(() => {
        if (!loading && gridRef.current) {
            const ctx = gsap.context(() => {
                gsap.fromTo(
                    headerRef.current,
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
                );
                gsap.fromTo(
                    ".template-card",
                    { y: 40, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" }
                );
            }, gridRef);

            return () => ctx.revert();
        }
    }, [loading, activeCategory]);

    const handleSelectTemplate = async (tmpl) => {
        try {
            // Create a new resume in DB with selected template
            const res = await createResume({
                title: `${tmpl.title} Resume`,
                templateId: tmpl.id,
                useSampleData: true
            });

            if (res.resume?._id) {
                navigate(`/cv-studio/${res.resume._id}`);
            } else {
                navigate("/cv-studio");
            }
        } catch (err) {
            console.error("Creation error:", err);
            navigate("/cv-studio");
        }
    };

    const filteredTemplates = activeCategory === "All"
        ? templates
        : templates.filter(t => t.category === activeCategory);

    return (
        <div className="templates-page bg-grid-pattern">
            <Navbar />

            <div className="templates-container">
                {/* Hero Header */}
                <header ref={headerRef} className="templates-hero">
                    <span className="sys-tag">
                        <Layers size={13} />
                        [02 // REPOSITORY]
                    </span>
                    <h1 className="hero-title">
                        10 High-Precision <span className="gradient-text-emerald">CV Architectures</span>
                    </h1>
                    <p className="hero-subtitle">
                        Every template is engineered for ATS compliance, visual rhythm, and instant recruiter impact.
                        Stored in real-time in your MongoDB Atlas cluster.
                    </p>

                    {/* Filter Pills */}
                    <div className="category-pills">
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`cat-pill ${activeCategory === cat ? "cat-pill--active" : ""}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </header>

                {/* Templates Grid */}
                <div ref={gridRef} className="templates-grid">
                    {filteredTemplates.map((tmpl) => (
                        <div key={tmpl.id} className="template-card glass-panel glass-panel-interactive">
                            {/* Card Visual Header / SVG Preview */}
                            <div className="card-preview-window">
                                <div
                                    className="svg-holder"
                                    dangerouslySetInnerHTML={{ __html: tmpl.previewSvg }}
                                />
                                <div className="card-overlay">
                                    <button
                                        onClick={() => handleSelectTemplate(tmpl)}
                                        className="btn-primary overlay-btn"
                                    >
                                        <span>Use Template</span>
                                        <ArrowRight size={15} />
                                    </button>
                                </div>
                            </div>

                            {/* Card Info */}
                            <div className="card-info">
                                <div className="card-meta">
                                    <span className="tmpl-category-tag">{tmpl.category}</span>
                                    <span className="tmpl-popularity">{tmpl.popularity}% Match Score</span>
                                </div>

                                <h3 className="tmpl-title">{tmpl.title}</h3>
                                <p className="tmpl-desc">{tmpl.description}</p>

                                {/* Badges */}
                                <div className="tmpl-badges">
                                    {(tmpl.badges || []).map((badge, i) => (
                                        <span key={i} className="badge-chip">
                                            <Check size={11} /> {badge}
                                        </span>
                                    ))}
                                </div>

                                {/* Color Scheme Preview */}
                                <div className="color-palette-dots">
                                    <span style={{ background: tmpl.theme?.primaryColor }} className="palette-dot" title="Primary Color" />
                                    <span style={{ background: tmpl.theme?.secondaryColor }} className="palette-dot" title="Secondary Color" />
                                    <span style={{ background: tmpl.theme?.accentColor }} className="palette-dot" title="Accent Color" />
                                    <span className="font-tag">{tmpl.theme?.headingFont?.split(",")[0]}</span>
                                </div>

                                <button
                                    onClick={() => handleSelectTemplate(tmpl)}
                                    className="card-cta-btn"
                                >
                                    <span>Customize in Studio</span>
                                    <ExternalLink size={14} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TemplatesPage;
