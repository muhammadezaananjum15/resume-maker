import React, { useState, useRef, useEffect } from 'react';
import Navbar from '../../cv/components/Navbar';
import { useInterview } from '../hooks/useInterview.js';
import { useNavigate, Link } from 'react-router';
import { Sparkles, BrainCircuit, Upload, FileText, ArrowRight, Zap, Target, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import '../style/home.scss';

const Home = () => {
    const { loading, generateReport, reports, getReports } = useInterview();
    const [jobDescription, setJobDescription] = useState("");
    const [selfDescription, setSelfDescription] = useState("");
    const [fileName, setFileName] = useState("");
    const resumeInputRef = useRef();

    const navigate = useNavigate();
    const pageRef = useRef(null);

    useEffect(() => {
        if (getReports) {
            getReports();
        }
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".page-header",
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
            );
            gsap.fromTo(
                ".interview-card",
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, delay: 0.15, ease: "power3.out" }
            );
        }, pageRef);

        return () => ctx.revert();
    }, []);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFileName(e.target.files[0].name);
        }
    };

    const handleGenerateReport = async () => {
        if (!jobDescription) {
            alert("Please provide the target job description.");
            return;
        }
        const resumeFile = resumeInputRef.current?.files?.[0];
        if (!resumeFile && !selfDescription) {
            alert("Please provide either your resume file or a self description.");
            return;
        }

        const data = await generateReport({ jobDescription, selfDescription, resumeFile });
        if (data?._id) {
            navigate(`/interview/${data._id}`);
        }
    };

    if (loading) {
        return (
            <main className='loading-screen bg-grid-pattern'>
                <Navbar />
                <div className="loader-box">
                    <div className="pulsing-brain">
                        <BrainCircuit size={48} className="brain-svg" />
                    </div>
                    <h1>Generating Your AI Interview Strategy...</h1>
                    <p>Synthesizing technical questions, behavioral nuances, and preparation timeline.</p>
                </div>
            </main>
        );
    }

    return (
        <div ref={pageRef} className='home-page bg-grid-pattern'>
            <Navbar />

            {/* Quick Hero Banner with GSAP & Dua Fatima Khan typography */}
            <div className="home-container">
                <header className='page-header'>
                    <span className="sys-tag">
                        <BrainCircuit size={13} />
                        [04 // STRATEGY ENGINE]
                    </span>
                    <h1 className="hero-heading">
                        Design Your Winning <span className='gradient-text-emerald'>Interview Strategy</span>
                    </h1>
                    <p className="hero-subtext">
                        Analyze job requirements against your unique profile to generate tailored technical drills, behavioral answers, and day-by-day roadmaps.
                    </p>
                    <div className="banner-links">
                        <Link to="/cv-studio" className="btn-secondary btn-sm">
                            <Sparkles size={14} /> Open CV Studio & 10 Templates
                        </Link>
                    </div>
                </header>

                {/* Main Card */}
                <div className='interview-card glass-panel'>
                    <div className='interview-card__body'>

                        {/* Left Panel - Job Description */}
                        <div className='panel panel--left'>
                            <div className='panel__header'>
                                <span className='panel__icon'>
                                    <Target size={18} />
                                </span>
                                <h2>Target Job Description</h2>
                                <span className='badge badge--required'>Required</span>
                            </div>
                            <textarea
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                                className='panel__textarea'
                                placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'`}
                                maxLength={5000}
                            />
                            <div className='char-counter'>{jobDescription.length} / 5000 chars</div>
                        </div>

                        {/* Vertical Divider */}
                        <div className='panel-divider' />

                        {/* Right Panel - Profile */}
                        <div className='panel panel--right'>
                            <div className='panel__header'>
                                <span className='panel__icon'>
                                    <Sparkles size={18} />
                                </span>
                                <h2>Your Profile & Background</h2>
                            </div>

                            {/* Upload Resume */}
                            <div className='upload-section'>
                                <label className='section-label'>
                                    Upload Resume
                                    <span className='badge badge--best'>Best Results</span>
                                </label>
                                <label className={`dropzone ${fileName ? "dropzone--active" : ""}`} htmlFor='resume'>
                                    <span className='dropzone__icon'>
                                        <Upload size={24} />
                                    </span>
                                    <p className='dropzone__title'>
                                        {fileName ? `Attached: ${fileName}` : "Click to upload or drag & drop"}
                                    </p>
                                    <p className='dropzone__subtitle'>PDF or DOCX (Max 5MB)</p>
                                    <input
                                        ref={resumeInputRef}
                                        onChange={handleFileChange}
                                        hidden
                                        type='file'
                                        id='resume'
                                        name='resume'
                                        accept='.pdf,.docx'
                                    />
                                </label>
                            </div>

                            {/* OR Divider */}
                            <div className='or-divider'><span>OR</span></div>

                            {/* Quick Self-Description */}
                            <div className='self-description'>
                                <label className='section-label' htmlFor='selfDescription'>Quick Self-Description</label>
                                <textarea
                                    value={selfDescription}
                                    onChange={(e) => setSelfDescription(e.target.value)}
                                    id='selfDescription'
                                    name='selfDescription'
                                    className='panel__textarea panel__textarea--short'
                                    placeholder="Briefly describe your experience, core tech stack, and notable wins if you don't have a PDF ready..."
                                />
                            </div>

                            {/* Info Box */}
                            <div className='info-box'>
                                <span className='info-box__icon'>
                                    <Zap size={15} />
                                </span>
                                <p>Either a <strong>Resume</strong> or a <strong>Self Description</strong> is required to generate a personalized plan.</p>
                            </div>
                        </div>
                    </div>

                    {/* Card Footer */}
                    <div className='interview-card__footer'>
                        <span className='footer-info'>AI-Powered Strategy Generation &bull; Stored in MongoDB</span>
                        <button
                            onClick={handleGenerateReport}
                            className='btn-primary generate-btn'>
                            <Sparkles size={16} />
                            Generate My Interview Strategy
                        </button>
                    </div>
                </div>

                {/* Recent Reports List */}
                {reports && reports.length > 0 && (
                    <section className='recent-reports'>
                        <div className="section-title-wrap">
                            <h2>My Recent Interview Plans</h2>
                            <span className="sys-tag">SAVED IN DB</span>
                        </div>
                        <ul className='reports-list'>
                            {reports.map(report => (
                                <li key={report._id} className='report-item glass-panel glass-panel-interactive' onClick={() => navigate(`/interview/${report._id}`)}>
                                    <div className="report-main">
                                        <h3>{report.title || 'Untitled Position'}</h3>
                                        <p className='report-meta'>Generated on {new Date(report.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <div className="report-right">
                                        <p className={`match-score ${report.matchScore >= 80 ? 'score--high' : report.matchScore >= 60 ? 'score--mid' : 'score--low'}`}>
                                            {report.matchScore || 85}% Match
                                        </p>
                                        <ArrowRight size={16} className="arrow-icon" />
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </div>
    );
};

export default Home;
