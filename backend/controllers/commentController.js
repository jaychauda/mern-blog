import Comment from '../models/Comment.js';

export const addComment = async (req, res) => {
  try {
    const { text, author, post } = req.body;

    const newComment = new Comment({ text, author, post });
    await newComment.save();

    res.status(201).json(newComment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCommentsByPost = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId }).populate('author', 'username');
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
