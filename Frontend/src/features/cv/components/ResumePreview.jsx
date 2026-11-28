import React, { useRef, useState } from "react";
import confetti from "canvas-confetti";
import { Printer, ZoomIn, ZoomOut } from "lucide-react";
import "./resume-templates.scss";
import "./preview-toolbar.scss";

const TEMPLATE_NAMES = [
    { id: "obsidian-minimalist", name: "Obsidian Tech" },
    { id: "swiss-editorial", name: "Swiss Minimalist" },
    { id: "executive-harvard", name: "Ivy Executive" },
    { id: "neo-brutalist", name: "Neo Brutalist" },
    { id: "silicon-glass", name: "Silicon Modern" },
    { id: "compact-split", name: "Two-Column Split" },
    { id: "nordic-clean", name: "Nordic Clean" },
    { id: "cyber-matrix", name: "Cyber Terminal" },
    { id: "artisan-luxe", name: "Artisan Luxe" },
    { id: "startup-catalyst", name: "Startup Catalyst" }
];

const ResumePreview = ({ resume, templateId, onTemplateChange }) => {
    const [zoom, setZoom] = useState(1);
    const cvRef = useRef(null);

    const activeTemplate = templateId || resume?.templateId || "obsidian-minimalist";

    const handlePrint = () => {
        confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
        });
        window.print();
    };

    const handleZoomIn = () => setZoom(z => Math.min(1.3, z + 0.1));
    const handleZoomOut = () => setZoom(z => Math.max(0.7, z - 0.1));

    if (!resume) {
        return (
            <div className="preview-empty-state">
                <p>No resume data to display.</p>
            </div>
        );
    }

    const {
        personalInfo = {},
        summary = "",
        experience = [],
        education = [],
        skills = [],
        projects = [],
        certifications = [],
        customSections = []
    } = resume;

    // Render 2-Column Split Template
    if (activeTemplate === "compact-split") {
        return (
            <div className="preview-wrapper">
                {/* Preview Toolbar */}
                <div className="preview-toolbar no-print">
                    <div className="template-switcher-pills">
                        {TEMPLATE_NAMES.map(t => (
                            <button
                                key={t.id}
                                onClick={() => onTemplateChange && onTemplateChange(t.id)}
                                className={`pill-btn ${activeTemplate === t.id ? "pill-btn--active" : ""}`}
                            >
                                {t.name}
                            </button>
                        ))}
                    </div>
                    <div className="toolbar-actions">
                        <div className="zoom-controls">
                            <button onClick={handleZoomOut} title="Zoom Out"><ZoomOut size={15} /></button>
                            <span>{Math.round(zoom * 100)}%</span>
                            <button onClick={handleZoomIn} title="Zoom In"><ZoomIn size={15} /></button>
                        </div>
                        <button onClick={handlePrint} className="btn-primary btn-sm">
                            <Printer size={15} />
                            <span>Export / Print PDF</span>
                        </button>
                    </div>
                </div>

                {/* Printable Resume Container */}
                <div className="cv-scroll-area">
                    <div
                        ref={cvRef}
                        style={{ transform: `scale(${zoom})`, transformOrigin: "top center" }}
                        className="cv-page-container tmpl-compact-split"
                    >
                        {/* Left Dark Sidebar */}
                        <aside className="split-sidebar">
                            <h1 className="cv-name">{personalInfo.fullName || "Your Full Name"}</h1>
                            <p className="cv-title">{personalInfo.jobTitle || "Professional Title"}</p>

                            <div className="sidebar-section">
                                <h3 className="sb-title">Contact</h3>
                                {personalInfo.email && <div className="sb-contact-item">✉ {personalInfo.email}</div>}
                                {personalInfo.phone && <div className="sb-contact-item">☎ {personalInfo.phone}</div>}
                                {personalInfo.location && <div className="sb-contact-item">📍 {personalInfo.location}</div>}
                                {personalInfo.website && <div className="sb-contact-item">🌐 {personalInfo.website}</div>}
                                {personalInfo.github && <div className="sb-contact-item">💻 {personalInfo.github}</div>}
                            </div>

                            {skills.length > 0 && (
                                <div className="sidebar-section">
                                    <h3 className="sb-title">Core Skills</h3>
                                    {skills.map((grp, i) => (
                                        <div key={i} style={{ marginBottom: "8px" }}>
                                            <div style={{ fontSize: "0.72rem", color: "#94a3b8", marginBottom: "4px" }}>{grp.category}</div>
                                            {grp.items?.map((sk, j) => (
                                                <span key={j} className="sb-skill-tag">{sk}</span>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            )}

                            {education.length > 0 && (
                                <div className="sidebar-section">
                                    <h3 className="sb-title">Education</h3>
                                    {education.map((edu, i) => (
                                        <div key={i} style={{ marginBottom: "10px", fontSize: "0.76rem" }}>
                                            <div style={{ fontWeight: 600, color: "#fff" }}>{edu.degree}</div>
                                            <div style={{ color: "#38bdf8" }}>{edu.institution}</div>
                                            <div style={{ color: "#64748b" }}>{edu.startDate} - {edu.endDate}</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </aside>

                        {/* Right Main Content */}
                        <main className="split-main">
                            {summary && (
                                <section className="cv-section">
                                    <h2 className="section-title">Professional Summary</h2>
                                    <p style={{ fontSize: "0.85rem", lineHeight: 1.6, color: "#334155" }}>{summary}</p>
                                </section>
                            )}

                            {experience.length > 0 && (
                                <section className="cv-section">
                                    <h2 className="section-title">Work Experience</h2>
                                    {experience.map((exp, i) => (
                                        <div key={i} className="exp-item">
                                            <div className="item-header">
                                                <span className="item-title">{exp.position}</span>
                                                <span className="item-dates">{exp.startDate} - {exp.current ? "Present" : exp.endDate}</span>
                                            </div>
                                            <div className="item-subtitle">{exp.company} • {exp.location}</div>
                                            {exp.description && <p className="item-desc">{exp.description}</p>}
                                            {exp.highlights?.length > 0 && (
                                                <ul className="item-highlights">
                                                    {exp.highlights.map((h, k) => <li key={k}>{h}</li>)}
                                                </ul>
                                            )}
                                        </div>
                                    ))}
                                </section>
                            )}

                            {projects.length > 0 && (
                                <section className="cv-section">
                                    <h2 className="section-title">Featured Projects</h2>
                                    {projects.map((proj, i) => (
                                        <div key={i} className="exp-item">
                                            <div className="item-header">
                                                <span className="item-title">{proj.name}</span>
                                                <span className="item-dates">{proj.role}</span>
                                            </div>
                                            {proj.description && <p className="item-desc">{proj.description}</p>}
                                        </div>
                                    ))}
                                </section>
                            )}
                        </main>
                    </div>
                </div>
            </div>
        );
    }

    // Default Single/Two-column renderer for other 9 templates
    return (
        <div className="preview-wrapper">
            {/* Preview Toolbar */}
            <div className="preview-toolbar no-print">
                <div className="template-switcher-pills">
                    {TEMPLATE_NAMES.map(t => (
                        <button
                            key={t.id}
                            onClick={() => onTemplateChange && onTemplateChange(t.id)}
                            className={`pill-btn ${activeTemplate === t.id ? "pill-btn--active" : ""}`}
                        >
                            {t.name}
                        </button>
                    ))}
                </div>
                <div className="toolbar-actions">
                    <div className="zoom-controls">
                        <button onClick={handleZoomOut} title="Zoom Out"><ZoomOut size={15} /></button>
                        <span>{Math.round(zoom * 100)}%</span>
                        <button onClick={handleZoomIn} title="Zoom In"><ZoomIn size={15} /></button>
                    </div>
                    <button onClick={handlePrint} className="btn-primary btn-sm">
                        <Printer size={15} />
                        <span>Export / Print PDF</span>
                    </button>
                </div>
            </div>

            {/* Resume Container */}
            <div className="cv-scroll-area">
                <div
                    ref={cvRef}
                    style={{ transform: `scale(${zoom})`, transformOrigin: "top center" }}
                    className={`cv-page-container tmpl-${activeTemplate}`}
                >
                    {/* Header */}
                    <header className="cv-header">
                        <h1 className="cv-name">
                            {personalInfo.fullName || "Your Full Name"}
                            {activeTemplate === "swiss-editorial" && <span className="swiss-dot"></span>}
                        </h1>
                        <p className="cv-title">{personalInfo.jobTitle || "Professional Title"}</p>
                        <div className="cv-contacts">
                            {personalInfo.email && <span>✉ {personalInfo.email}</span>}
                            {personalInfo.phone && <span>☎ {personalInfo.phone}</span>}
                            {personalInfo.location && <span>📍 {personalInfo.location}</span>}
                            {personalInfo.website && <span>🌐 {personalInfo.website}</span>}
                            {personalInfo.linkedin && <span>🔗 {personalInfo.linkedin}</span>}
                            {personalInfo.github && <span>💻 {personalInfo.github}</span>}
                        </div>
                    </header>

                    {/* Summary */}
                    {summary && (
                        <section className="cv-section">
                            <h2 className="section-title">About / Summary</h2>
                            <p className="cv-summary">{summary}</p>
                        </section>
                    )}

                    {/* Experience */}
                    {experience.length > 0 && (
                        <section className="cv-section">
                            <h2 className="section-title">Professional Experience</h2>
                            {experience.map((exp, i) => (
                                <div key={i} className="exp-item">
                                    <div className="item-header">
                                        <span className="item-title">{exp.position}</span>
                                        <span className="item-dates">
                                            {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                                        </span>
                                    </div>
                                    <div className="item-subtitle">
                                        {exp.company} {exp.location ? `• ${exp.location}` : ""}
                                    </div>
                                    {exp.description && <p className="item-desc">{exp.description}</p>}
                                    {exp.highlights?.length > 0 && (
                                        <ul className="item-highlights">
                                            {exp.highlights.map((h, k) => (
                                                <li key={k}>{h}</li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            ))}
                        </section>
                    )}

                    {/* Projects */}
                    {projects.length > 0 && (
                        <section className="cv-section">
                            <h2 className="section-title">Featured Projects</h2>
                            {projects.map((proj, i) => (
                                <div key={i} className="exp-item">
                                    <div className="item-header">
                                        <span className="item-title">{proj.name}</span>
                                        {proj.role && <span className="item-dates">{proj.role}</span>}
                                    </div>
                                    {proj.description && <p className="item-desc">{proj.description}</p>}
                                    {proj.techStack?.length > 0 && (
                                        <div style={{ marginTop: "6px" }}>
                                            {proj.techStack.map((t, idx) => (
                                                <span key={idx} className="skill-tag">{t}</span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </section>
                    )}

                    {/* Skills */}
                    {skills.length > 0 && (
                        <section className="cv-section">
                            <h2 className="section-title">Skills & Technologies</h2>
                            {skills.map((grp, i) => (
                                <div key={i} className="skill-category">
                                    <div className="cat-name">{grp.category}:</div>
                                    <div className="tags-wrap">
                                        {grp.items?.map((sk, j) => (
                                            <span key={j} className="skill-tag">{sk}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </section>
                    )}

                    {/* Education */}
                    {education.length > 0 && (
                        <section className="cv-section">
                            <h2 className="section-title">Education</h2>
                            {education.map((edu, i) => (
                                <div key={i} className="exp-item">
                                    <div className="item-header">
                                        <span className="item-title">{edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ""}</span>
                                        <span className="item-dates">{edu.startDate} - {edu.endDate}</span>
                                    </div>
                                    <div className="item-subtitle">{edu.institution} {edu.grade ? `(${edu.grade})` : ""}</div>
                                </div>
                            ))}
                        </section>
                    )}

                    {/* Certifications */}
                    {certifications.length > 0 && (
                        <section className="cv-section">
                            <h2 className="section-title">Certifications & Honors</h2>
                            {certifications.map((cert, i) => (
                                <div key={i} style={{ marginBottom: "6px", fontSize: "0.84rem" }}>
                                    <strong>{cert.name}</strong> • <span style={{ opacity: 0.8 }}>{cert.issuer} ({cert.issueDate})</span>
                                </div>
                            ))}
                        </section>
                    )}

                    {/* Custom Sections */}
                    {customSections.length > 0 && customSections.map((sec, i) => (
                        <section key={i} className="cv-section">
                            <h2 className="section-title">{sec.title}</h2>
                            <p style={{ fontSize: "0.85rem", lineHeight: 1.6 }}>{sec.content}</p>
                        </section>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ResumePreview;
