import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "",
    withCredentials: true,
});

/**
 * Fetch all 10 templates from DB
 */
export const getTemplates = async () => {
    const response = await api.get("/api/cv/templates");
    return response.data;
};

/**
 * Fetch single template by ID
 */
export const getTemplateById = async (templateId) => {
    const response = await api.get(`/api/cv/templates/${templateId}`);
    return response.data;
};

/**
 * Fetch all saved resumes for logged in user
 */
export const getUserResumes = async () => {
    const response = await api.get("/api/cv/user");
    return response.data;
};

/**
 * Fetch specific resume by ID
 */
export const getResumeById = async (id) => {
    const response = await api.get(`/api/cv/${id}`);
    return response.data;
};

/**
 * Create a new resume in database
 */
export const createResume = async (resumeData) => {
    const response = await api.post("/api/cv", resumeData);
    return response.data;
};

/**
 * Update existing resume in database
 */
export const updateResume = async (id, resumeData) => {
    const response = await api.put(`/api/cv/${id}`, resumeData);
    return response.data;
};

/**
 * Delete resume from database
 */
export const deleteResume = async (id) => {
    const response = await api.delete(`/api/cv/${id}`);
    return response.data;
};

/**
 * Duplicate resume
 */
export const duplicateResume = async (id) => {
    const response = await api.post(`/api/cv/${id}/duplicate`);
    return response.data;
};
