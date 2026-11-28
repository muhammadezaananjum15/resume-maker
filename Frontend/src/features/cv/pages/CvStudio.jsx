import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router";
import Navbar from "../components/Navbar";
import ResumeEditor from "../components/ResumeEditor";
import ResumePreview from "../components/ResumePreview";
import { getResumeById, createResume, updateResume, getTemplates } from "../services/cv.api";
import { SAMPLE_RESUME } from "../services/sampleResume";
import { Save, Check, Cloud, Sparkles, AlertCircle } from "lucide-react";
import confetti from "canvas-confetti";
import gsap from "gsap";
import "./cv-studio.scss";

const CvStudio = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [resume, setResume] = useState(SAMPLE_RESUME);
    const [templates, setTemplates] = useState([]);
    const [selectedTemplateId, setSelectedTemplateId] = useState("obsidian-minimalist");
    const [saving, setSaving] = useState(false);
    const [savedSuccess, setSavedSuccess] = useState(false);
    const [currentDocId, setCurrentDocId] = useState(id || null);

    const studioRef = useRef(null);
    const editorColRef = useRef(null);
    const previewColRef = useRef(null);

    // Initial load: fetch templates from MongoDB and resume if ID provided
    useEffect(() => {
        const init = async () => {
            try {
                const tmplRes = await getTemplates();
                if (tmplRes.templates) {
                    setTemplates(tmplRes.templates);
                }

                if (id) {
                    const res = await getResumeById(id);
                    if (res.resume) {
                        setResume(res.resume);
                        setSelectedTemplateId(res.resume.templateId || "obsidian-minimalist");
                        setCurrentDocId(res.resume._id);
                    }
                }
            } catch (err) {
                console.error("Error loading CV data:", err);
            }
        };
        init();
    }, [id]);

    // GSAP Entrance Animation
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                editorColRef.current,
                { opacity: 0, x: -30 },
                { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }
            );
            gsap.fromTo(
                previewColRef.current,
                { opacity: 0, x: 30 },
                { opacity: 1, x: 0, duration: 0.8, delay: 0.15, ease: "power3.out" }
            );
        }, studioRef);

        return () => ctx.revert();
    }, []);

    // Save to Database Handler
    const handleSave = async () => {
        setSaving(true);
        try {
            const payload = {
                ...resume,
                templateId: selectedTemplateId
            };

            let res;
            if (currentDocId) {
                res = await updateResume(currentDocId, payload);
            } else {
                res = await createResume(payload);
                if (res.resume?._id) {
                    setCurrentDocId(res.resume._id);
                    navigate(`/cv-studio/${res.resume._id}`, { replace: true });
                }
            }

            setSavedSuccess(true);
            confetti({
                particleCount: 60,
                spread: 60,
                origin: { y: 0.3 }
            });

            setTimeout(() => setSavedSuccess(false), 3000);
        } catch (err) {
            console.error("Save error:", err);
            alert("Failed to save to database. Check console for details.");
        } finally {
            setSaving(false);
        }
    };

    const handleTemplateChange = (newTmplId) => {
        setSelectedTemplateId(newTmplId);
        setResume(r => ({ ...r, templateId: newTmplId }));
    };

    const handleLoadSample = () => {
        setResume(SAMPLE_RESUME);
        setSelectedTemplateId(SAMPLE_RESUME.templateId);
    };

    return (
        <div ref={studioRef} className="cv-studio-page bg-grid-pattern">
            <Navbar />

            {/* Studio Action Sub-header */}
            <div className="studio-subbar no-print">
                <div className="subbar-content">
                    <div className="subbar-left">
                        <span className="sys-tag">
                            <Cloud size={13} />
                            {currentDocId ? "DB SYNCED" : "DRAFT READY"}
                        </span>
                        <h2 className="studio-doc-name">{resume.title || "Untitled Resume"}</h2>
                    </div>

                    <div className="subbar-right">
                        <button
                            onClick={handleSave}
                            disabled={saving}
                            className={`btn-primary ${savedSuccess ? "btn-saved" : ""}`}
                        >
                            {saving ? (
                                <span>Saving to DB...</span>
                            ) : savedSuccess ? (
                                <>
                                    <Check size={16} />
                                    <span>Saved in DB!</span>
                                </>
                            ) : (
                                <>
                                    <Save size={16} />
                                    <span>Save to Database</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Marquee Ticker GSAP style */}
            <div className="ticker-wrap no-print">
                <div className="ticker-content">
                    <span><span className="dot"></span> 10 DYNAMIC CV TEMPLATES</span>
                    <span><span className="dot"></span> LIVE MONGODB STORAGE</span>
                    <span><span className="dot"></span> 100% ATS COMPATIBLE</span>
                    <span><span className="dot"></span> REAL-TIME VECTOR PREVIEW</span>
                    <span><span className="dot"></span> EXPORT HIGH-RES A4 PDF</span>
                    <span><span className="dot"></span> 10 DYNAMIC CV TEMPLATES</span>
                    <span><span className="dot"></span> LIVE MONGODB STORAGE</span>
                    <span><span className="dot"></span> 100% ATS COMPATIBLE</span>
                    <span><span className="dot"></span> REAL-TIME VECTOR PREVIEW</span>
                </div>
            </div>

            {/* Split Screen Workspace */}
            <main className="studio-main-layout">
                {/* Left Column: Form Editor */}
                <section ref={editorColRef} className="studio-column editor-column no-print">
                    <ResumeEditor
                        resume={resume}
                        onChange={setResume}
                        onLoadSample={handleLoadSample}
                    />
                </section>

                {/* Right Column: Live Printable Preview */}
                <section ref={previewColRef} className="studio-column preview-column">
                    <ResumePreview
                        resume={resume}
                        templateId={selectedTemplateId}
                        onTemplateChange={handleTemplateChange}
                    />
                </section>
            </main>
        </div>
    );
};

export default CvStudio;
