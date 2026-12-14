export const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

//utils/apiPaths.js
export const API_PATHS = {
    AUTH: {
        REGISTER: "/api/auth/register", //Signup
        LOGIN: "/api/auth/login", //Authentication user & return JWT token
        GET_PROFILE: "/api/auth/profile", //Get logged-in user details
    },
    RESUME: {
        CREATE: "/api/resume",                          //POST - Create a new resume
        GET_ALL: "/api/resume",                         //GET - Get all resume of logged in user
        GET_BY_ID: (id)=> `/api/resume/${id}`,          //Get - Get a specific resume
        UPDATE: (id)=> `/api/resume/${id}`,             //POST - Create a new resume
        DELETE: (id)=> `/api/resume/${id}`,             //POST - Create a new resume
        UPLOAD_IMAGES: (id)=> `/api/resume/${id}/upload-image`,        //POST - Create a new resume
        RECORD_EXPORT: (id) => `/api/resume/${id}/export`,
    },
    IMAGES: {
        UPLOAD_IMAGES: "/api/auth/upload-image",
    },
    ATS: {
        ANALYZE: "/api/ats/analyze",
        HISTORY: "/api/ats/history",
        SUMMARY: "/api/ats/summary",
    },
    AI: {
        SUGGEST: "/api/ai/suggest",
    },
    ANALYTICS: {
        OVERVIEW: "/api/analytics/overview",
    },
};
