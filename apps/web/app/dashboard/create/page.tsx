"use client";

import { useState } from "react";
import { apiFetch } from "../../../src/lib/api";

export default function CreateBlogPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [loading, setLoading] = useState(false);

  const createBlog = async () => {
    try {
      setLoading(true);

      const data = await apiFetch("/blogs", {
        method: "POST",
        body: JSON.stringify({
          title,
          content,
          isPublished,
        }),
      });

      console.log("CREATED:", data);

      alert("Blog created ✅");

      // go back to dashboard to see blog
      window.location.href = "/dashboard";
    } catch (err) {
      console.log(err);
      alert("Create failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 40, maxWidth: 700 }}>
      <h1>Create Blog</h1>

      <p>Title</p>
      <input
        style={{ width: "100%", padding: 10 }}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter title"
      />

      <br />
      <br />

      <p>Content</p>
      <textarea
        style={{ width: "100%", padding: 10, height: 220 }}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your blog content..."
      />

      <br />
      <br />

      <label>
        <input
          type="checkbox"
          checked={isPublished}
          onChange={(e) => setIsPublished(e.target.checked)}
        />{" "}
        Publish now
      </label>

      <br />
      <br />

      <button onClick={createBlog} disabled={loading || !title || !content}>
        {loading ? "Creating..." : "Create Blog"}
      </button>

      <button
        style={{ marginLeft: 10 }}
        onClick={() => (window.location.href = "/dashboard")}
      >
        Cancel
      </button>
    </div>
  );
}