const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema({
    position: { type: String, default: "" },
    company: { type: String, default: "" },
    location: { type: String, default: "" },
    startDate: { type: String, default: "" },
    endDate: { type: String, default: "" },
    current: { type: Boolean, default: false },
    description: { type: String, default: "" },
    highlights: [{ type: String }]
}, { _id: false });

const educationSchema = new mongoose.Schema({
    institution: { type: String, default: "" },
    degree: { type: String, default: "" },
    fieldOfStudy: { type: String, default: "" },
    startDate: { type: String, default: "" },
    endDate: { type: String, default: "" },
    grade: { type: String, default: "" },
    activities: { type: String, default: "" }
}, { _id: false });

const skillGroupSchema = new mongoose.Schema({
    category: { type: String, default: "General" },
    items: [{ type: String }]
}, { _id: false });

const projectSchema = new mongoose.Schema({
    name: { type: String, default: "" },
    role: { type: String, default: "" },
    link: { type: String, default: "" },
    github: { type: String, default: "" },
    techStack: [{ type: String }],
    description: { type: String, default: "" }
}, { _id: false });

const certificationSchema = new mongoose.Schema({
    name: { type: String, default: "" },
    issuer: { type: String, default: "" },
    issueDate: { type: String, default: "" },
    credentialUrl: { type: String, default: "" }
}, { _id: false });

const customSectionSchema = new mongoose.Schema({
    title: { type: String, default: "" },
    content: { type: String, default: "" }
}, { _id: false });

const resumeSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    title: {
        type: String,
        default: "Untitled Resume"
    },
    templateId: {
        type: String,
        default: "obsidian-minimalist"
    },
    personalInfo: {
        fullName: { type: String, default: "" },
        jobTitle: { type: String, default: "" },
        email: { type: String, default: "" },
        phone: { type: String, default: "" },
        location: { type: String, default: "" },
        website: { type: String, default: "" },
        linkedin: { type: String, default: "" },
        github: { type: String, default: "" },
        avatar: { type: String, default: "" }
    },
    summary: {
        type: String,
        default: ""
    },
    experience: [experienceSchema],
    education: [educationSchema],
    skills: [skillGroupSchema],
    projects: [projectSchema],
    certifications: [certificationSchema],
    customSections: [customSectionSchema],
    customStyling: {
        primaryColor: { type: String, default: "" },
        fontFamily: { type: String, default: "" },
        fontSize: { type: String, default: "medium" },
        spacing: { type: String, default: "normal" }
    }
}, {
    timestamps: true
});

const resumeModel = mongoose.model("Resume", resumeSchema);

module.exports = resumeModel;
