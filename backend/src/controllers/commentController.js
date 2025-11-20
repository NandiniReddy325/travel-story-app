import Comment from '../models/Comment.js';
import Story from '../models/Story.js';

export async function addComment(req, res) {
	const { content } = req.body;
	const storyId = req.params.storyId;
	const story = await Story.findById(storyId);
	if (!story) return res.status(404).json({ message: 'Story not found' });
	const comment = await Comment.create({ content, author: req.user._id, story: storyId });
	return res.status(201).json(comment);
}

export async function deleteComment(req, res) {
	const comment = await Comment.findById(req.params.id);
	if (!comment) return res.status(404).json({ message: 'Comment not found' });
	if (comment.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
		return res.status(403).json({ message: 'Not authorized' });
	}
	await comment.deleteOne();
	return res.json({ message: 'Comment deleted' });
}



