import React, { useState } from "react";
import API from "../api";

function CreatePost() {
  const [form, setForm] = useState({ title: "", content: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // For demo, using a fake user ID — later replace with logged-in user
      const token = localStorage.getItem("token");
      const res = await API.post("/posts", { ...form, author: "64a8f0e8c2a1b9f2f8e9c123" }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Post created!");
      console.log(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Error creating post");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Post</h2>
      <input name="title" placeholder="Title" onChange={handleChange} />
      <textarea name="content" placeholder="Content" onChange={handleChange} />
      <button type="submit">Publish</button>
    </form>
  );
}

export default CreatePost;
