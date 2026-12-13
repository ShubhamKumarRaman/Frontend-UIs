import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/articles",
    headers: { "Content-Type": "application/json" },
});

// Get all articles
export const getAllArticles = async () => {
    const { data } = await api.get("/");
    return data;
};

// Get single article by ID
export const getArticleById = async (id) => {
    const { data } = await api.get(`/${id}`);
    return data;
}

// Create article
export const createArticle = async (payload) => {
    const { data } = await api.post('/', payload);
    return data;
}

// Update article by id
export const updateArticle = async (id, payload) => {
    const { data } = await api.put(`/${id}`, payload);
    return data;
}

// Delete article by Id
export const deleteArticle = async (id) => {
    const { data } = await api.delete(`/${id}`);
    return data;
}