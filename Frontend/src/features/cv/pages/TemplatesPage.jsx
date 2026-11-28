import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import Navbar from "../components/Navbar";
import { getTemplates, createResume } from "../services/cv.api";
import { ArrowRight, ExternalLink } from "lucide-react";
import gsap from "gsap";
import "./templates-page.scss";

const CATEGORIES = ["All", "Tech", "Executive", "Creative", "Minimalist", "Modern"];

const TemplatesPage = () => {
    const navigate = useNavigate();
    const [templates, setTemplates] = useState([]);
    const [activeCategory, setActiveCategory] = useState("All");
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

    // Microdose Blur-Fade Stagger Animation
    useEffect(() => {
        if (!loading && gridRef.current) {
            const ctx = gsap.context(() => {
                gsap.fromTo(
                    headerRef.current,
                    { y: 24, opacity: 0, filter: "blur(10px)" },
                    { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.85, ease: "power3.out" }
                );
                gsap.fromTo(
                    ".template-card",
                    { y: 34, opacity: 0, filter: "blur(8px)" },
                    { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.7, stagger: 0.06, ease: "power3.out" }
                );
            }, gridRef);

            return () => ctx.revert();
        }
    }, [loading, activeCategory]);

    const handleSelectTemplate = async (tmpl) => {
        try {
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
                {/* Clean Editorial Header (No sub-badges) */}
                <header ref={headerRef} className="templates-hero">
                    <h1 className="hero-title">
                        10 Precision <span className="gradient-text-microdose">CV Architectures</span>
                    </h1>
                    <p className="hero-subtitle">
                        Engineered for ATS clarity, typographic rhythm, and immediate recruiter impact.
                    </p>

                    {/* Segmented Filter Control */}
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

                {/* Templates Bento Grid */}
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

                            {/* Clean Card Info (All sub-badges removed) */}
                            <div className="card-info">
                                <div className="card-meta">
                                    <span className="tmpl-category-text">{tmpl.category}</span>
                                    <span className="tmpl-popularity">{tmpl.popularity}% ATS Fit</span>
                                </div>

                                <h3 className="tmpl-title">{tmpl.title}</h3>
                                <p className="tmpl-desc">{tmpl.description}</p>

                                {/* Color Swatches + Font */}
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
