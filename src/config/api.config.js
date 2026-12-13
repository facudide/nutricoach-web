import axios from 'axios';


export const api = axios.create({
    // en local: VITE_API_URL=http://localhost:3000/v1 (ver .env.example)
    baseURL: import.meta.env.VITE_API_URL || 'https://obligatorio-full-stack-back-end.vercel.app/v1'
});

// Todas las rutas privadas del back piden Authorization: Bearer <token>
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});
