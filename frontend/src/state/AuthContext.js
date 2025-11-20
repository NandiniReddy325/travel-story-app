import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null);
	const [token, setToken] = useState(localStorage.getItem('token') || null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function fetchMe() {
			if (!token) {
				setLoading(false);
				return;
			}
			try {
				const res = await api.get('/auth/me');
				setUser(res.data.user);
			} catch (e) {
				setUser(null);
				setToken(null);
				localStorage.removeItem('token');
			} finally {
				setLoading(false);
			}
		}
		fetchMe();
	}, [token]);

	async function login(email, password) {
		const res = await api.post('/auth/login', { email, password });
		setUser(res.data.user);
		setToken(res.data.token);
		localStorage.setItem('token', res.data.token);
		return res.data.user;
	}

	async function register(data) {
		const res = await api.post('/auth/register', data);
		setUser(res.data.user);
		setToken(res.data.token);
		localStorage.setItem('token', res.data.token);
		return res.data.user;
	}

	async function logout() {
		try { await api.post('/auth/logout'); } catch (_) {}
		setUser(null);
		setToken(null);
		localStorage.removeItem('token');
	}

	const value = useMemo(() => ({ user, token, loading, login, register, logout, setUser }), [user, token, loading]);
	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
	return useContext(AuthContext);
}



