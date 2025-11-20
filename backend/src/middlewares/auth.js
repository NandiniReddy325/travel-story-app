import { verifyToken } from '../utils/jwt.js';
import User from '../models/User.js';

export async function authenticate(req, res, next) {
	try {
		const authHeader = req.headers.authorization;
		const tokenFromCookie = req.cookies?.token;
		let token = null;
		if (authHeader?.startsWith('Bearer ')) token = authHeader.split(' ')[1];
		if (!token && tokenFromCookie) token = tokenFromCookie;
		if (!token) return res.status(401).json({ message: 'Authentication required' });
		const decoded = verifyToken(token);
		const user = await User.findById(decoded.id).select('-password');
		if (!user) return res.status(401).json({ message: 'Invalid token' });
		req.user = user;
		next();
	} catch (err) {
		return res.status(401).json({ message: 'Invalid or expired token' });
	}
}

export function authorizeAdmin(req, res, next) {
	if (req.user?.role !== 'admin') {
		return res.status(403).json({ message: 'Admin access required' });
	}
	next();
}



