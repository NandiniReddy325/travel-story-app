import Story from '../models/Story.js';
import Comment from '../models/Comment.js';

export async function createStory(req, res) {
	const { title, content, location } = req.body;
	const uploadedPath = req.file ? `/uploads/${req.file.filename}` : undefined;
	const story = await Story.create({ title, content, imageUrl: uploadedPath, location, author: req.user._id });
	return res.status(201).json(story);
}

export async function getStories(req, res) {
	const { q } = req.query;
	const filter = q ? { title: new RegExp(q, 'i') } : {};
	const stories = await Story.find(filter).populate('author', 'name avatarUrl').sort({ createdAt: -1 });
	return res.json(stories);
}

export async function getStoryById(req, res) {
	const story = await Story.findById(req.params.id).populate('author', 'name avatarUrl');
	if (!story) return res.status(404).json({ message: 'Story not found' });
	const comments = await Comment.find({ story: story._id }).populate('author', 'name avatarUrl').sort({ createdAt: -1 });
	return res.json({ story, comments });
}

export async function updateStory(req, res) {
	const { title, content, imageUrl, location } = req.body;
	const story = await Story.findById(req.params.id);
	if (!story) return res.status(404).json({ message: 'Story not found' });
	if (story.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
		return res.status(403).json({ message: 'Not authorized' });
	}
	story.title = title ?? story.title;
	story.content = content ?? story.content;
	story.imageUrl = imageUrl ?? story.imageUrl;
	story.location = location ?? story.location;
	await story.save();
	return res.json(story);
}

export async function deleteStory(req, res) {
	const story = await Story.findById(req.params.id);
	if (!story) return res.status(404).json({ message: 'Story not found' });
	if (story.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
		return res.status(403).json({ message: 'Not authorized' });
	}
	await Comment.deleteMany({ story: story._id });
	await story.deleteOne();
	return res.json({ message: 'Story deleted' });
}

export async function toggleLike(req, res) {
	const story = await Story.findById(req.params.id);
	if (!story) return res.status(404).json({ message: 'Story not found' });
	const userId = req.user._id.toString();
	const idx = story.likes.findIndex((id) => id.toString() === userId);
	if (idx >= 0) {
		story.likes.splice(idx, 1);
	} else {
		story.likes.push(req.user._id);
	}
	await story.save();
	return res.json({ likes: story.likes.length });
}



