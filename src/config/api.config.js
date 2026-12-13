import axios from 'axios';


export const api = axios.create({
    baseURL: 'https://obligatorio-full-stack-back-end.vercel.app/v1'
});

// Todas las rutas privadas del back piden Authorization: Bearer <token>
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});
