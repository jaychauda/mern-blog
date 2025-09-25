import express from 'express';
import { createPost, getPosts, getPost } from '../controllers/postController.js';

const router = express.Router();

router.post('/', createPost);
router.get('/', getPosts);
router.get('/:id', getPost);

export default router;
