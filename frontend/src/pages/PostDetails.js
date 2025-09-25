import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";

function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    API.get(`/posts/${id}`).then((res) => setPost(res.data));
    API.get(`/comments/${id}`).then((res) => setComments(res.data));
  }, [id]);

  const handleComment = async (e) => {
    e.preventDefault();
    try {
      await API.post("/comments", { text, author: "64a8f0e8c2a1b9f2f8e9c123", post: id });
      setText("");
      const res = await API.get(`/comments/${id}`);
      setComments(res.data);
    } catch (err) {
      alert("Error adding comment");
    }
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
      <small>By {post.author?.username}</small>

      <h3>Comments</h3>
      {comments.map((c) => (
        <p key={c._id}><b>{c.author?.username}:</b> {c.text}</p>
      ))}

      <form onSubmit={handleComment}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment..."
        />
        <button type="submit">Add Comment</button>
      </form>
    </div>
  );
}

export default PostDetails;
