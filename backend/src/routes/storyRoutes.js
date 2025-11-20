import { Router } from 'express';
import { authenticate } from '../middlewares/auth.js';
import { createStory, getStories, getStoryById, updateStory, deleteStory, toggleLike } from '../controllers/storyController.js';
import { upload } from '../middlewares/upload.js';
import { addComment, deleteComment } from '../controllers/commentController.js';

const router = Router();

router.get('/', getStories);
router.get('/:id', getStoryById);

router.post('/', authenticate, upload.single('image'), createStory);
router.put('/:id', authenticate, updateStory);
router.delete('/:id', authenticate, deleteStory);
router.post('/:id/like', authenticate, toggleLike);

router.post('/:storyId/comments', authenticate, addComment);
router.delete('/comments/:id', authenticate, deleteComment);

export default router;



