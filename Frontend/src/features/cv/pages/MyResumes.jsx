import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router";
import Navbar from "../components/Navbar";
import { getUserResumes, deleteResume, duplicateResume, createResume } from "../services/cv.api";
import { FileText, Plus, Trash2, Copy, ExternalLink, Calendar, Sparkles } from "lucide-react";
import gsap from "gsap";
import "./my-resumes.scss";

const MyResumes = () => {
    const navigate = useNavigate();
    const [resumes, setResumes] = useState([]);
    const [loading, setLoading] = useState(true);
    const containerRef = useRef(null);

    const loadResumes = async () => {
        try {
            const res = await getUserResumes();
            if (res.resumes) {
                setResumes(res.resumes);
            }
        } catch (err) {
            console.error("Error fetching resumes:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadResumes();
    }, []);

    useEffect(() => {
        if (!loading && resumes.length > 0) {
            gsap.fromTo(
                ".resume-doc-card",
                { y: 28, opacity: 0, filter: "blur(8px)" },
                { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.7, stagger: 0.07, ease: "power3.out" }
            );
        }
    }, [loading, resumes.length]);

    const handleDelete = async (id, e) => {
        e.stopPropagation();
        if (window.confirm("Are you sure you want to delete this resume from the database?")) {
            try {
                await deleteResume(id);
                setResumes(r => r.filter(item => item._id !== id));
            } catch (err) {
                console.error("Delete error:", err);
            }
        }
    };

    const handleDuplicate = async (id, e) => {
        e.stopPropagation();
        try {
            const res = await duplicateResume(id);
            if (res.resume) {
                setResumes(r => [res.resume, ...r]);
            }
        } catch (err) {
            console.error("Duplicate error:", err);
        }
    };

    const handleCreateNew = async () => {
        try {
            const res = await createResume({
                title: "New Software Resume",
                templateId: "obsidian-minimalist",
                useSampleData: true
            });
            if (res.resume?._id) {
                navigate(`/cv-studio/${res.resume._id}`);
            } else {
                navigate("/cv-studio");
            }
        } catch (err) {
            navigate("/cv-studio");
        }
    };

    return (
        <div ref={containerRef} className="my-resumes-page bg-grid-pattern">
            <Navbar />

            <div className="resumes-content-wrap">
                <header className="resumes-header">
                    <div>
                        <h1 className="header-title">
                            My Saved <span className="gradient-text-microdose">Resumes</span>
                        </h1>
                        <p className="header-subtitle">
                            Every resume is synchronized and stored in your workspace.
                        </p>
                    </div>

                    <button onClick={handleCreateNew} className="btn-primary">
                        <Plus size={16} />
                        <span>New Resume</span>
                    </button>
                </header>

                {loading ? (
                    <div className="resumes-loading-state">
                        <div className="spinner"></div>
                        <p>Loading resumes...</p>
                    </div>
                ) : resumes.length === 0 ? (
                    <div className="empty-resumes-card glass-panel">
                        <FileText size={44} className="empty-icon" />
                        <h2>No resumes yet</h2>
                        <p>Launch the studio with sample data or explore 10 custom-designed architectures.</p>
                        <div className="empty-actions">
                            <button onClick={handleCreateNew} className="btn-primary">
                                <Sparkles size={16} />
                                <span>Create First Resume</span>
                            </button>
                            <Link to="/templates" className="btn-secondary">
                                Browse Templates
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="resumes-grid">
                        {resumes.map((doc) => (
                            <div
                                key={doc._id}
                                onClick={() => navigate(`/cv-studio/${doc._id}`)}
                                className="resume-doc-card glass-panel glass-panel-interactive"
                            >
                                <div className="doc-card-top">
                                    <span className="doc-template-label">{doc.templateId || "obsidian-minimalist"}</span>
                                    <div className="doc-card-actions">
                                        <button
                                            onClick={(e) => handleDuplicate(doc._id, e)}
                                            className="action-icon-btn"
                                            title="Duplicate"
                                        >
                                            <Copy size={15} />
                                        </button>
                                        <button
                                            onClick={(e) => handleDelete(doc._id, e)}
                                            className="action-icon-btn delete-icon-btn"
                                            title="Delete"
                                        >
                                            <Trash2 size={15} />
                                        </button>
                                    </div>
                                </div>

                                <h3 className="doc-title">{doc.title || "Untitled Resume"}</h3>
                                <p className="doc-user-name">
                                    {doc.personalInfo?.fullName || "No Name"} • {doc.personalInfo?.jobTitle || "No Title"}
                                </p>

                                <div className="doc-stats">
                                    <span>{(doc.experience || []).length} Roles</span>
                                    <span>•</span>
                                    <span>{(doc.skills || []).length} Skill Groups</span>
                                    <span>•</span>
                                    <span>{(doc.projects || []).length} Projects</span>
                                </div>

                                <div className="doc-footer">
                                    <span className="doc-date">
                                        <Calendar size={13} />
                                        {new Date(doc.updatedAt || doc.createdAt).toLocaleDateString()}
                                    </span>

                                    <span className="open-studio-link">
                                        <span>Open Studio</span>
                                        <ExternalLink size={13} />
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyResumes;
