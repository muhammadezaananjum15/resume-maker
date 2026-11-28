import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../../cv/components/Navbar';
import '../style/interview.scss';
import { useInterview } from '../hooks/useInterview.js';
import { useNavigate, useParams, Link } from 'react-router';
import { Terminal, MessageSquare, Calendar, Download, Sparkles, ChevronDown, CheckCircle2, ArrowRight } from 'lucide-react';
import gsap from 'gsap';

const NAV_ITEMS = [
    { id: 'technical', label: 'Technical Questions', icon: <Terminal size={16} /> },
    { id: 'behavioral', label: 'Behavioral Questions', icon: <MessageSquare size={16} /> },
    { id: 'roadmap', label: 'Road Map', icon: <Calendar size={16} /> },
];

const QuestionCard = ({ item, index }) => {
    const [open, setOpen] = useState(false);
    return (
        <div className={`q-card glass-panel ${open ? 'q-card--open' : ''}`}>
            <div className='q-card__header' onClick={() => setOpen(o => !o)}>
                <span className='q-card__index'>Q0{index + 1}</span>
                <p className='q-card__question'>{item.question}</p>
                <span className={`q-card__chevron ${open ? 'q-card__chevron--open' : ''}`}>
                    <ChevronDown size={16} />
                </span>
            </div>
            {open && (
                <div className='q-card__body'>
                    <div className='q-card__section'>
                        <span className='q-card__tag q-card__tag--intention'>Interviewer Intention</span>
                        <p>{item.intention}</p>
                    </div>
                    <div className='q-card__section'>
                        <span className='q-card__tag q-card__tag--answer'>Model Answer & Key Points</span>
                        <p>{item.answer}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

const RoadMapDay = ({ day }) => (
    <div className='roadmap-day glass-panel'>
        <div className='roadmap-day__header'>
            <span className='roadmap-day__badge'>Day {day.day}</span>
            <h3 className='roadmap-day__focus'>{day.focus}</h3>
        </div>
        <ul className='roadmap-day__tasks'>
            {day.tasks.map((task, i) => (
                <li key={i}>
                    <span className='roadmap-day__bullet' />
                    {task}
                </li>
            ))}
        </ul>
    </div>
);

const Interview = () => {
    const [activeNav, setActiveNav] = useState('technical');
    const { report, getReportById, loading, getResumePdf } = useInterview();
    const { interviewId } = useParams();
    const pageRef = useRef(null);

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId);
        }
    }, [interviewId]);

    useEffect(() => {
        if (!loading && report) {
            gsap.fromTo(
                ".interview-main",
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
            );
        }
    }, [loading, report, activeNav]);

    if (loading || !report) {
        return (
            <main className='loading-screen bg-grid-pattern'>
                <Navbar />
                <div className="loader-box">
                    <h1>Loading your interview plan...</h1>
                </div>
            </main>
        );
    }

    const scoreColor =
        report.matchScore >= 80 ? 'score--high' :
            report.matchScore >= 60 ? 'score--mid' : 'score--low';

    return (
        <div ref={pageRef} className='interview-page bg-grid-pattern'>
            <Navbar />

            <div className='interview-layout'>
                {/* ── Left Navigation ── */}
                <nav className='interview-nav no-print'>
                    <div className="nav-content">
                        <p className='interview-nav__label'>Report Sections</p>
                        {NAV_ITEMS.map(item => (
                            <button
                                key={item.id}
                                className={`interview-nav__item ${activeNav === item.id ? 'interview-nav__item--active' : ''}`}
                                onClick={() => setActiveNav(item.id)}
                            >
                                <span className='interview-nav__icon'>{item.icon}</span>
                                <span>{item.label}</span>
                            </button>
                        ))}

                        <div className="cv-studio-shortcut">
                            <p className="shortcut-title">Tailor Your CV</p>
                            <p className="shortcut-desc">Choose from 10 CV templates stored in MongoDB.</p>
                            <Link to="/cv-studio" className="btn-primary btn-sm">
                                <Sparkles size={14} /> Open CV Studio
                            </Link>
                        </div>
                    </div>
                </nav>

                {/* ── Main Content Area ── */}
                <main className='interview-main'>
                    {/* Header banner */}
                    <div className='interview-header-card glass-panel'>
                        <div>
                            <span className="sys-tag">ANALYSIS COMPLETE</span>
                            <h1 className='report-job-title'>{report.title || "Interview Strategy Report"}</h1>
                            <p className='report-date'>Generated on {new Date(report.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div className='report-score-box'>
                            <span className='score-num'>{report.matchScore || 85}%</span>
                            <span className='score-label'>Match Fit</span>
                        </div>
                    </div>

                    {/* Technical Questions Tab */}
                    {activeNav === 'technical' && (
                        <div className='questions-section'>
                            <div className='section-heading-wrap'>
                                <h2>High-Probability Technical Questions</h2>
                                <p>Anticipate the technical deep-dives and demonstrate conceptual rigor.</p>
                            </div>
                            <div className='questions-list'>
                                {(report.technicalQuestions || []).map((q, idx) => (
                                    <QuestionCard key={idx} item={q} index={idx} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Behavioral Questions Tab */}
                    {activeNav === 'behavioral' && (
                        <div className='questions-section'>
                            <div className='section-heading-wrap'>
                                <h2>Behavioral & Leadership Scenarios</h2>
                                <p>Master the STAR approach and align your personal narrative with company values.</p>
                            </div>
                            <div className='questions-list'>
                                {(report.behavioralQuestions || []).map((q, idx) => (
                                    <QuestionCard key={idx} item={q} index={idx} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Roadmap Tab */}
                    {activeNav === 'roadmap' && (
                        <div className='roadmap-section'>
                            <div className='section-heading-wrap'>
                                <h2>Day-by-Day Preparation Roadmap</h2>
                                <p>Structured curriculum to eliminate skill gaps and maximize interview readiness.</p>
                            </div>
                            <div className='roadmap-grid'>
                                {(report.preparationPlan || []).map((day, idx) => (
                                    <RoadMapDay key={idx} day={day} />
                                ))}
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Interview;
