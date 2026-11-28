import React, { useState } from "react";
import { User, AlignLeft, Briefcase, GraduationCap, Wrench, FolderGit2, Award, Plus, Trash2, Sparkles } from "lucide-react";
import "./resume-editor.scss";

const TABS = [
    { id: "personal", label: "Profile", icon: <User size={15} /> },
    { id: "summary", label: "Summary", icon: <AlignLeft size={15} /> },
    { id: "experience", label: "Experience", icon: <Briefcase size={15} /> },
    { id: "education", label: "Education", icon: <GraduationCap size={15} /> },
    { id: "skills", label: "Skills", icon: <Wrench size={15} /> },
    { id: "projects", label: "Projects", icon: <FolderGit2 size={15} /> },
    { id: "certifications", label: "Certifications", icon: <Award size={15} /> }
];

const ResumeEditor = ({ resume, onChange, onLoadSample }) => {
    const [activeTab, setActiveTab] = useState("personal");

    const updatePersonalInfo = (field, value) => {
        onChange({
            ...resume,
            personalInfo: {
                ...resume.personalInfo,
                [field]: value
            }
        });
    };

    // Experience handlers
    const addExperience = () => {
        const newExp = {
            position: "",
            company: "",
            location: "",
            startDate: "",
            endDate: "",
            current: false,
            description: "",
            highlights: [""]
        };
        onChange({
            ...resume,
            experience: [...(resume.experience || []), newExp]
        });
    };

    const updateExperience = (index, field, value) => {
        const updated = [...(resume.experience || [])];
        updated[index] = { ...updated[index], [field]: value };
        onChange({ ...resume, experience: updated });
    };

    const removeExperience = (index) => {
        const updated = resume.experience.filter((_, i) => i !== index);
        onChange({ ...resume, experience: updated });
    };

    // Education handlers
    const addEducation = () => {
        const newEdu = {
            institution: "",
            degree: "",
            fieldOfStudy: "",
            startDate: "",
            endDate: "",
            grade: ""
        };
        onChange({
            ...resume,
            education: [...(resume.education || []), newEdu]
        });
    };

    const updateEducation = (index, field, value) => {
        const updated = [...(resume.education || [])];
        updated[index] = { ...updated[index], [field]: value };
        onChange({ ...resume, education: updated });
    };

    const removeEducation = (index) => {
        const updated = resume.education.filter((_, i) => i !== index);
        onChange({ ...resume, education: updated });
    };

    // Skills handlers
    const addSkillGroup = () => {
        const newGroup = { category: "New Category", items: [""] };
        onChange({ ...resume, skills: [...(resume.skills || []), newGroup] });
    };

    const updateSkillGroup = (index, category, itemsStr) => {
        const updated = [...(resume.skills || [])];
        const items = itemsStr.split(",").map(s => s.trim()).filter(Boolean);
        updated[index] = { category, items };
        onChange({ ...resume, skills: updated });
    };

    const removeSkillGroup = (index) => {
        const updated = resume.skills.filter((_, i) => i !== index);
        onChange({ ...resume, skills: updated });
    };

    // Projects handlers
    const addProject = () => {
        const newProj = {
            name: "",
            role: "",
            link: "",
            techStack: [],
            description: ""
        };
        onChange({ ...resume, projects: [...(resume.projects || []), newProj] });
    };

    const updateProject = (index, field, value) => {
        const updated = [...(resume.projects || [])];
        if (field === "techStack") {
            updated[index] = { ...updated[index], techStack: value.split(",").map(s => s.trim()).filter(Boolean) };
        } else {
            updated[index] = { ...updated[index], [field]: value };
        }
        onChange({ ...resume, projects: updated });
    };

    const removeProject = (index) => {
        const updated = resume.projects.filter((_, i) => i !== index);
        onChange({ ...resume, projects: updated });
    };

    return (
        <div className="editor-container">
            {/* Action Bar */}
            <div className="editor-top-bar">
                <div className="resume-title-input-wrap">
                    <input
                        type="text"
                        className="resume-title-input"
                        value={resume.title || ""}
                        onChange={(e) => onChange({ ...resume, title: e.target.value })}
                        placeholder="Document Name (e.g. Senior Software Engineer)"
                    />
                </div>
                {onLoadSample && (
                    <button onClick={onLoadSample} className="btn-secondary btn-sm sample-data-btn">
                        <Sparkles size={14} />
                        <span>Load Sample Profile</span>
                    </button>
                )}
            </div>

            {/* Tab Navigation */}
            <div className="editor-tabs-wrap">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`editor-tab-btn ${activeTab === tab.id ? "editor-tab-btn--active" : ""}`}
                    >
                        <span className="tab-icon">{tab.icon}</span>
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>

            {/* Tab Contents */}
            <div className="editor-tab-panel">
                {/* 1. PERSONAL INFO */}
                {activeTab === "personal" && (
                    <div className="tab-section">
                        <h3 className="section-heading">Personal Details</h3>
                        <div className="form-grid-2">
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={resume.personalInfo?.fullName || ""}
                                    onChange={(e) => updatePersonalInfo("fullName", e.target.value)}
                                    placeholder="e.g. Alex Rivera"
                                />
                            </div>
                            <div className="form-group">
                                <label>Professional Title</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={resume.personalInfo?.jobTitle || ""}
                                    onChange={(e) => updatePersonalInfo("jobTitle", e.target.value)}
                                    placeholder="e.g. Senior Full-Stack & AI Engineer"
                                />
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    className="input-field"
                                    value={resume.personalInfo?.email || ""}
                                    onChange={(e) => updatePersonalInfo("email", e.target.value)}
                                    placeholder="alex@example.com"
                                />
                            </div>
                            <div className="form-group">
                                <label>Phone Number</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={resume.personalInfo?.phone || ""}
                                    onChange={(e) => updatePersonalInfo("phone", e.target.value)}
                                    placeholder="+1 (555) 234-5678"
                                />
                            </div>
                            <div className="form-group">
                                <label>Location</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={resume.personalInfo?.location || ""}
                                    onChange={(e) => updatePersonalInfo("location", e.target.value)}
                                    placeholder="San Francisco, CA (Remote)"
                                />
                            </div>
                            <div className="form-group">
                                <label>Portfolio / Website</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={resume.personalInfo?.website || ""}
                                    onChange={(e) => updatePersonalInfo("website", e.target.value)}
                                    placeholder="https://alexrivera.dev"
                                />
                            </div>
                            <div className="form-group">
                                <label>LinkedIn Profile</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={resume.personalInfo?.linkedin || ""}
                                    onChange={(e) => updatePersonalInfo("linkedin", e.target.value)}
                                    placeholder="linkedin.com/in/alexrivera"
                                />
                            </div>
                            <div className="form-group">
                                <label>GitHub Profile</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={resume.personalInfo?.github || ""}
                                    onChange={(e) => updatePersonalInfo("github", e.target.value)}
                                    placeholder="github.com/alexrivera"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* 2. SUMMARY */}
                {activeTab === "summary" && (
                    <div className="tab-section">
                        <h3 className="section-heading">Executive Summary</h3>
                        <p className="section-help">A concise 2-4 sentence overview highlighting your core strengths, impact, and years of experience.</p>
                        <textarea
                            className="input-field textarea-field"
                            rows={6}
                            value={resume.summary || ""}
                            onChange={(e) => onChange({ ...resume, summary: e.target.value })}
                            placeholder="Write an impactful summary..."
                        />
                    </div>
                )}

                {/* 3. EXPERIENCE */}
                {activeTab === "experience" && (
                    <div className="tab-section">
                        <div className="section-header-flex">
                            <div>
                                <h3 className="section-heading">Work Experience</h3>
                                <p className="section-help">Detail your career progression, quantifiable achievements, and leadership.</p>
                            </div>
                            <button onClick={addExperience} className="btn-primary btn-sm">
                                <Plus size={14} /> Add Role
                            </button>
                        </div>

                        {(resume.experience || []).map((exp, idx) => (
                            <div key={idx} className="editor-card-item">
                                <div className="card-item-top">
                                    <span className="card-item-num">0{idx + 1}</span>
                                    <button onClick={() => removeExperience(idx)} className="delete-btn" title="Remove Role">
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                                <div className="form-grid-2">
                                    <div className="form-group">
                                        <label>Job Title / Position</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            value={exp.position}
                                            onChange={(e) => updateExperience(idx, "position", e.target.value)}
                                            placeholder="Senior Software Engineer"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Company / Organization</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            value={exp.company}
                                            onChange={(e) => updateExperience(idx, "company", e.target.value)}
                                            placeholder="Google / Stripe"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Start Date</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            value={exp.startDate}
                                            onChange={(e) => updateExperience(idx, "startDate", e.target.value)}
                                            placeholder="2022"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>End Date</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            value={exp.endDate}
                                            onChange={(e) => updateExperience(idx, "endDate", e.target.value)}
                                            placeholder="Present or 2024"
                                        />
                                    </div>
                                </div>
                                <div className="form-group" style={{ marginTop: "12px" }}>
                                    <label>Role Summary & Impact</label>
                                    <textarea
                                        className="input-field"
                                        rows={3}
                                        value={exp.description}
                                        onChange={(e) => updateExperience(idx, "description", e.target.value)}
                                        placeholder="Brief overview of responsibilities and team scope..."
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* 4. EDUCATION */}
                {activeTab === "education" && (
                    <div className="tab-section">
                        <div className="section-header-flex">
                            <h3 className="section-heading">Education & Degrees</h3>
                            <button onClick={addEducation} className="btn-primary btn-sm">
                                <Plus size={14} /> Add Education
                            </button>
                        </div>
                        {(resume.education || []).map((edu, idx) => (
                            <div key={idx} className="editor-card-item">
                                <div className="card-item-top">
                                    <span className="card-item-num">0{idx + 1}</span>
                                    <button onClick={() => removeEducation(idx)} className="delete-btn">
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                                <div className="form-grid-2">
                                    <div className="form-group">
                                        <label>Degree</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            value={edu.degree}
                                            onChange={(e) => updateEducation(idx, "degree", e.target.value)}
                                            placeholder="B.S. in Computer Science"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Institution / University</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            value={edu.institution}
                                            onChange={(e) => updateEducation(idx, "institution", e.target.value)}
                                            placeholder="UC Berkeley"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Dates</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            value={edu.startDate}
                                            onChange={(e) => updateEducation(idx, "startDate", e.target.value)}
                                            placeholder="2016 - 2020"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>GPA / Honors</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            value={edu.grade}
                                            onChange={(e) => updateEducation(idx, "grade", e.target.value)}
                                            placeholder="3.9 GPA, Honors"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* 5. SKILLS */}
                {activeTab === "skills" && (
                    <div className="tab-section">
                        <div className="section-header-flex">
                            <div>
                                <h3 className="section-heading">Skills & Tech Stack</h3>
                                <p className="section-help">Enter tags separated by commas (e.g. React, Node.js, MongoDB, Docker).</p>
                            </div>
                            <button onClick={addSkillGroup} className="btn-primary btn-sm">
                                <Plus size={14} /> Add Category
                            </button>
                        </div>
                        {(resume.skills || []).map((grp, idx) => (
                            <div key={idx} className="editor-card-item">
                                <div className="card-item-top">
                                    <input
                                        type="text"
                                        className="input-field group-title-input"
                                        value={grp.category}
                                        onChange={(e) => updateSkillGroup(idx, e.target.value, grp.items?.join(", ") || "")}
                                        placeholder="Category Name (e.g. Frontend)"
                                    />
                                    <button onClick={() => removeSkillGroup(idx)} className="delete-btn">
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                                <div className="form-group" style={{ marginTop: "10px" }}>
                                    <label>Technologies / Skills (comma separated)</label>
                                    <input
                                        type="text"
                                        className="input-field"
                                        value={grp.items?.join(", ") || ""}
                                        onChange={(e) => updateSkillGroup(idx, grp.category, e.target.value)}
                                        placeholder="TypeScript, Python, GraphQL, Redis"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* 6. PROJECTS */}
                {activeTab === "projects" && (
                    <div className="tab-section">
                        <div className="section-header-flex">
                            <h3 className="section-heading">Featured Projects</h3>
                            <button onClick={addProject} className="btn-primary btn-sm">
                                <Plus size={14} /> Add Project
                            </button>
                        </div>
                        {(resume.projects || []).map((proj, idx) => (
                            <div key={idx} className="editor-card-item">
                                <div className="card-item-top">
                                    <span className="card-item-num">0{idx + 1}</span>
                                    <button onClick={() => removeProject(idx)} className="delete-btn">
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                                <div className="form-grid-2">
                                    <div className="form-group">
                                        <label>Project Name</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            value={proj.name}
                                            onChange={(e) => updateProject(idx, "name", e.target.value)}
                                            placeholder="NeuralFlow Studio"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Role</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            value={proj.role}
                                            onChange={(e) => updateProject(idx, "role", e.target.value)}
                                            placeholder="Lead Creator / Architect"
                                        />
                                    </div>
                                </div>
                                <div className="form-group" style={{ marginTop: "10px" }}>
                                    <label>Tech Stack (comma separated)</label>
                                    <input
                                        type="text"
                                        className="input-field"
                                        value={proj.techStack?.join(", ") || ""}
                                        onChange={(e) => updateProject(idx, "techStack", e.target.value)}
                                        placeholder="React, GSAP, Node.js, MongoDB"
                                    />
                                </div>
                                <div className="form-group" style={{ marginTop: "10px" }}>
                                    <label>Description</label>
                                    <textarea
                                        className="input-field"
                                        rows={2}
                                        value={proj.description}
                                        onChange={(e) => updateProject(idx, "description", e.target.value)}
                                        placeholder="Key features and user metrics..."
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResumeEditor;
