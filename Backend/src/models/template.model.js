const mongoose = require("mongoose");

const templateSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    title: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ["Tech", "Executive", "Creative", "Minimalist", "Modern", "Academic"],
        default: "Modern"
    },
    description: {
        type: String,
        required: true
    },
    layout: {
        type: String,
        enum: ["single-column", "two-column-left", "two-column-right", "header-split", "card-grid"],
        default: "single-column"
    },
    theme: {
        primaryColor: { type: String, default: "#10b981" },
        secondaryColor: { type: String, default: "#0f172a" },
        backgroundColor: { type: String, default: "#ffffff" },
        textColor: { type: String, default: "#1e293b" },
        headingFont: { type: String, default: "Inter" },
        bodyFont: { type: String, default: "Inter" },
        accentColor: { type: String, default: "#3b82f6" }
    },
    badges: [{ type: String }],
    popularity: { type: Number, default: 95 },
    previewSvg: { type: String, default: "" },
    isDefault: { type: Boolean, default: false }
}, {
    timestamps: true
});

const templateModel = mongoose.model("Template", templateSchema);

module.exports = templateModel;
