import React from "react";
import { Link } from "react-router-dom";

function PostCard({ post }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", marginBottom: "10px" }}>
      <h2>{post.title}</h2>
      <p>{post.content.substring(0, 100)}...</p>
      <small>By {post.author?.username}</small>
      <br />
      <Link to={`/posts/${post._id}`}>Read More</Link>
    </div>
  );
}

export default PostCard;
