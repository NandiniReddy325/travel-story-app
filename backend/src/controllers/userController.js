import User from '../models/User.js';
import Story from '../models/Story.js';

export async function getUsers(req, res) {
	const users = await User.find().select('-password');
	return res.json(users);
}

export async function getUserById(req, res) {
	const user = await User.findById(req.params.id).select('-password');
	if (!user) return res.status(404).json({ message: 'User not found' });
	return res.json(user);
}

export async function updateUser(req, res) {
	const { name, avatarUrl, role } = req.body;
	const updates = { name, avatarUrl };
	if (role && req.user.role === 'admin') updates.role = role;
	const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select('-password');
	if (!user) return res.status(404).json({ message: 'User not found' });
	return res.json(user);
}

export async function deleteUser(req, res) {
	const user = await User.findByIdAndDelete(req.params.id);
	if (!user) return res.status(404).json({ message: 'User not found' });
	return res.json({ message: 'User deleted' });
}

export async function updateMe(req, res) {
	const { name } = req.body;
	const uploadedPath = req.file ? `/uploads/${req.file.filename}` : undefined;
	const updates = {};
	if (name) updates.name = name;
	if (uploadedPath) updates.avatarUrl = uploadedPath;
	const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
	return res.json(user);
}

export async function getUserStories(req, res) {
  const userId = req.params.id;

  // Only allow the user to see their own stories
  if (req.user._id.toString() !== userId && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized' });
  }

  const stories = await Story.find({ author: userId }).sort({ createdAt: -1 });
  return res.json(stories);
}



