import React, { useState, useRef, useEffect } from 'react';
import Navbar from '../../cv/components/Navbar';
import { useInterview } from '../hooks/useInterview.js';
import { useNavigate, Link } from 'react-router';
import { Sparkles, BrainCircuit, Upload, ArrowRight, Zap, Target } from 'lucide-react';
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
    }, [getReports]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".page-header > *",
                { y: 24, opacity: 0, filter: "blur(10px)" },
                { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.85, stagger: 0.1, ease: "power3.out" }
            );
            gsap.fromTo(
                ".interview-card",
                { y: 36, opacity: 0, filter: "blur(10px)" },
                { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.9, delay: 0.22, ease: "power3.out" }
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
                        <BrainCircuit size={44} className="brain-svg" />
                    </div>
                    <h1>Synthesizing Interview Strategy...</h1>
                    <p>Mapping technical questions, behavioral nuances, and preparation milestones.</p>
                </div>
            </main>
        );
    }

    return (
        <div ref={pageRef} className='home-page bg-grid-pattern'>
            <Navbar />

            <div className="home-container">
                <header className='page-header'>
                    <h1 className="hero-heading">
                        Design Your Winning <span className='gradient-text-microdose'>Interview Strategy</span>
                    </h1>
                    <p className="hero-subtext">
                        Analyze job requirements against your profile to generate tailored technical drills, behavioral frameworks, and day-by-day preparation plans.
                    </p>
                    <div className="banner-links">
                        <Link to="/cv-studio" className="btn-secondary btn-sm">
                            <Sparkles size={14} /> Open CV Studio
                        </Link>
                    </div>
                </header>

                {/* Main Bento Card */}
                <div className='interview-card glass-panel'>
                    <div className='interview-card__body'>

                        {/* Left Panel - Job Description */}
                        <div className='panel panel--left'>
                            <div className='panel__header'>
                                <span className='panel__icon'>
                                    <Target size={17} />
                                </span>
                                <h2>Target Job Description</h2>
                            </div>
                            <textarea
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                                className='panel__textarea'
                                placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer requires proficiency in React, TypeScript, and large-scale system design...'`}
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
                                    <Sparkles size={17} />
                                </span>
                                <h2>Your Profile & Background</h2>
                            </div>

                            {/* Upload Resume */}
                            <div className='upload-section'>
                                <label className='section-label'>Upload Resume</label>
                                <label className={`dropzone ${fileName ? "dropzone--active" : ""}`} htmlFor='resume'>
                                    <span className='dropzone__icon'>
                                        <Upload size={22} />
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
                                    placeholder="Briefly describe your experience, core tech stack, and notable wins..."
                                />
                            </div>

                            {/* Info Box */}
                            <div className='info-box'>
                                <span className='info-box__icon'>
                                    <Zap size={15} />
                                </span>
                                <p>Provide either a <strong>Resume</strong> or a <strong>Self Description</strong> to generate a personalized plan.</p>
                            </div>
                        </div>
                    </div>

                    {/* Card Footer */}
                    <div className='interview-card__footer'>
                        <span className='footer-info'>AI-Powered Strategy Engine</span>
                        <button
                            onClick={handleGenerateReport}
                            className='btn-primary generate-btn'>
                            <Sparkles size={16} />
                            Generate Interview Strategy
                        </button>
                    </div>
                </div>

                {/* Recent Reports List */}
                {reports && reports.length > 0 && (
                    <section className='recent-reports'>
                        <div className="section-title-wrap">
                            <h2>Recent Interview Plans</h2>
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
