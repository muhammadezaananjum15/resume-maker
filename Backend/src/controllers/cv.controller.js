const templateModel = require("../models/template.model");
const resumeModel = require("../models/resume.model");
const { INITIAL_TEMPLATES, DEFAULT_SAMPLE_RESUME } = require("../services/templates.data");

/**
 * @description Get all 10 templates from database (auto-seeds if none exist)
 */
async function getTemplatesController(req, res) {
    try {
        let templates = await templateModel.find().sort({ popularity: -1 });

        if (!templates || templates.length === 0) {
            console.log("Seeding initial 10 templates into MongoDB...");
            templates = await templateModel.insertMany(INITIAL_TEMPLATES);
        }

        res.status(200).json({
            success: true,
            message: "Templates fetched successfully",
            templates
        });
    } catch (err) {
        console.error("Error fetching templates:", err);
        res.status(500).json({
            success: false,
            message: "Failed to fetch templates",
            error: err.message
        });
    }
}

/**
 * @description Get single template by ID
 */
async function getTemplateByIdController(req, res) {
    try {
        const { templateId } = req.params;
        const template = await templateModel.findOne({ id: templateId });

        if (!template) {
            return res.status(404).json({
                success: false,
                message: "Template not found"
            });
        }

        res.status(200).json({
            success: true,
            template
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error fetching template",
            error: err.message
        });
    }
}

/**
 * @description Create a new resume in database
 */
async function createResumeController(req, res) {
    try {
        const userId = req.user.id;
        const {
            title,
            templateId = "obsidian-minimalist",
            personalInfo,
            summary,
            experience,
            education,
            skills,
            projects,
            certifications,
            customSections,
            customStyling,
            useSampleData = false
        } = req.body;

        let resumeData = {
            user: userId,
            title: title || (useSampleData ? DEFAULT_SAMPLE_RESUME.title : "Untitled Resume"),
            templateId,
            personalInfo: personalInfo || (useSampleData ? DEFAULT_SAMPLE_RESUME.personalInfo : {
                fullName: req.user.username || "",
                jobTitle: "Software Professional",
                email: req.user.email || ""
            }),
            summary: summary !== undefined ? summary : (useSampleData ? DEFAULT_SAMPLE_RESUME.summary : ""),
            experience: experience || (useSampleData ? DEFAULT_SAMPLE_RESUME.experience : []),
            education: education || (useSampleData ? DEFAULT_SAMPLE_RESUME.education : []),
            skills: skills || (useSampleData ? DEFAULT_SAMPLE_RESUME.skills : []),
            projects: projects || (useSampleData ? DEFAULT_SAMPLE_RESUME.projects : []),
            certifications: certifications || (useSampleData ? DEFAULT_SAMPLE_RESUME.certifications : []),
            customSections: customSections || (useSampleData ? DEFAULT_SAMPLE_RESUME.customSections : []),
            customStyling: customStyling || (useSampleData ? DEFAULT_SAMPLE_RESUME.customStyling : {})
        };

        const newResume = await resumeModel.create(resumeData);

        res.status(201).json({
            success: true,
            message: "Resume created successfully in database",
            resume: newResume
        });
    } catch (err) {
        console.error("Error creating resume:", err);
        res.status(500).json({
            success: false,
            message: "Failed to create resume",
            error: err.message
        });
    }
}

/**
 * @description Get all resumes for current authenticated user
 */
async function getAllUserResumesController(req, res) {
    try {
        const userId = req.user.id;
        const resumes = await resumeModel.find({ user: userId }).sort({ updatedAt: -1 });

        res.status(200).json({
            success: true,
            message: "User resumes retrieved successfully",
            resumes
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch resumes",
            error: err.message
        });
    }
}

/**
 * @description Get a specific resume by ID
 */
async function getResumeByIdController(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const resume = await resumeModel.findOne({ _id: id, user: userId });

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found or unauthorized"
            });
        }

        res.status(200).json({
            success: true,
            resume
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve resume",
            error: err.message
        });
    }
}

/**
 * @description Update resume by ID
 */
async function updateResumeController(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        const updates = req.body;

        delete updates.user; // prevent reassignment of owner
        delete updates._id;

        const updatedResume = await resumeModel.findOneAndUpdate(
            { _id: id, user: userId },
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!updatedResume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found or unauthorized"
            });
        }

        res.status(200).json({
            success: true,
            message: "Resume saved to database successfully",
            resume: updatedResume
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to update resume",
            error: err.message
        });
    }
}

/**
 * @description Delete resume by ID
 */
async function deleteResumeController(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const deleted = await resumeModel.findOneAndDelete({ _id: id, user: userId });

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Resume not found or unauthorized"
            });
        }

        res.status(200).json({
            success: true,
            message: "Resume deleted successfully from database"
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to delete resume",
            error: err.message
        });
    }
}

/**
 * @description Duplicate resume by ID
 */
async function duplicateResumeController(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const existing = await resumeModel.findOne({ _id: id, user: userId });
        if (!existing) {
            return res.status(404).json({
                success: false,
                message: "Source resume not found"
            });
        }

        const cloneData = existing.toObject();
        delete cloneData._id;
        delete cloneData.createdAt;
        delete cloneData.updatedAt;
        cloneData.title = `${cloneData.title} (Copy)`;

        const duplicatedResume = await resumeModel.create(cloneData);

        res.status(201).json({
            success: true,
            message: "Resume duplicated successfully",
            resume: duplicatedResume
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to duplicate resume",
            error: err.message
        });
    }
}

/**
 * @description Seed or reset templates in DB
 */
async function seedTemplatesController(req, res) {
    try {
        for (const tmpl of INITIAL_TEMPLATES) {
            await templateModel.findOneAndUpdate(
                { id: tmpl.id },
                { $set: tmpl },
                { upsert: true, new: true }
            );
        }

        const allTemplates = await templateModel.find().sort({ popularity: -1 });

        res.status(200).json({
            success: true,
            message: `Successfully seeded ${allTemplates.length} templates in database`,
            count: allTemplates.length,
            templates: allTemplates
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to seed templates",
            error: err.message
        });
    }
}

module.exports = {
    getTemplatesController,
    getTemplateByIdController,
    createResumeController,
    getAllUserResumesController,
    getResumeByIdController,
    updateResumeController,
    deleteResumeController,
    duplicateResumeController,
    seedTemplatesController
};
