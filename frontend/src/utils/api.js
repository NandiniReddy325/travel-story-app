import axios from 'axios';

// CRA uses REACT_APP_* env vars at build time
const apiUrlFromEnv = process.env.REACT_APP_API_URL;
export const API_BASE = (apiUrlFromEnv && apiUrlFromEnv.trim()) ? apiUrlFromEnv : 'http://localhost:5000/api';
export const API_ORIGIN = API_BASE.replace(/\/?api\/?$/, '');

export function imageUrl(path) {
	if (!path) return '';
	if (/^https?:\/\//i.test(path)) return path;
	return `${API_ORIGIN}${path.startsWith('/') ? '' : '/'}${path}`;
}

const api = axios.create({
	baseURL: API_BASE,
	withCredentials: true
});

api.interceptors.request.use((config) => {
	const token = localStorage.getItem('token');
	if (token) config.headers.Authorization = `Bearer ${token}`;
	return config;
});

export default api;



