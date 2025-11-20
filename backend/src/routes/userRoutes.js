import { Router } from 'express';
import { authenticate, authorizeAdmin } from '../middlewares/auth.js';
import { getUsers, getUserById, updateUser, deleteUser, updateMe, getUserStories } from '../controllers/userController.js';
import { upload } from '../middlewares/upload.js';

const router = Router();

router.use(authenticate);

router.get('/', authorizeAdmin, getUsers);
router.get('/:id', getUserById);
router.get('/:id/stories', getUserStories);
router.put('/:id', updateUser);
router.delete('/:id', authorizeAdmin, deleteUser);
router.put('/me/profile', upload.single('avatar'), updateMe);

export default router;



