import User from '../models/User.js';
import { signToken } from '../utils/jwt.js';

export async function register(req, res) {
	const { name, email, password, role: rawRole } = req.body;
	if (!name || !email || !password) return res.status(400).json({ message: 'All fields required' });
	const exists = await User.findOne({ email });
	if (exists) return res.status(409).json({ message: 'Email already registered' });
	const role = ['user', 'admin'].includes(rawRole) ? rawRole : 'user';
	const user = await User.create({ name, email, password, role });
	const token = signToken({ id: user._id, role: user.role });
	res.cookie('token', token, { httpOnly: true, sameSite: 'lax', secure: false, maxAge: 7 * 24 * 60 * 60 * 1000 });
	return res.status(201).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, token });
}

export async function login(req, res) {
	const { email, password } = req.body;
	const user = await User.findOne({ email });
	if (!user) return res.status(401).json({ message: 'Invalid credentials' });
	const isMatch = await user.comparePassword(password);
	if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });
	const token = signToken({ id: user._id, role: user.role });
	res.cookie('token', token, { httpOnly: true, sameSite: 'lax', secure: false, maxAge: 7 * 24 * 60 * 60 * 1000 });
	return res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, token });
}

export async function me(req, res) {
	return res.json({ user: req.user });
}

export async function logout(req, res) {
	res.clearCookie('token');
	return res.json({ message: 'Logged out' });
}



