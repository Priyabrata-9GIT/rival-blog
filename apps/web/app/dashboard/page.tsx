"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../../src/lib/api";

type Blog = {
  id: string;
  title: string;
  slug: string;
};

export default function Dashboard() {

  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editPublished, setEditPublished] = useState(true);

  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = async () => {

    try {

      const data = await apiFetch("/blogs/my");

      console.log("MY BLOGS:", data);

      if (Array.isArray(data)) {
        setBlogs(data);
      } else {
        setBlogs([]);
      }

    } catch (err) {

      console.log(err);
      setBlogs([]);

    }

    setLoading(false);

  };

  const startEdit = async (id: string) => {
  try {
    const blog = await apiFetch(`/blogs/${id}`);
    if (!blog) {
      alert("Blog not found");
      return;
    }
    setEditingId(id);
    setEditTitle(blog.title || "");
    setEditContent(blog.content || "");
    setEditPublished(!!blog.isPublished);
  } catch (err) {
    console.log(err);
    alert("Failed to load blog");
  }
};

const saveEdit = async () => {
  if (!editingId) return;

  try {
    await apiFetch(`/blogs/${editingId}`, {
      method: "PATCH",
      body: JSON.stringify({
        title: editTitle,
        content: editContent,
        isPublished: editPublished,
      }),
    });

    alert("Updated ✅");
    setEditingId(null);
    loadBlogs();
  } catch (err) {
    console.log(err);
    alert("Update failed ❌");
  }
};

  const deleteBlog = async (id: string) => {

    const ok = confirm("Delete this blog?");
    if (!ok) return;

    try {

      await apiFetch(`/blogs/${id}`, {
        method: "DELETE",
      });

      alert("Deleted ✅");

      loadBlogs(); // refresh list

    } catch (err) {

      console.log(err);
      alert("Delete failed ❌");

    }

  };

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/login";

  };

  return (
  <div style={{ padding: 40 }}>
    <h1>Dashboard</h1>

    <button onClick={logout}>Logout</button>

    <button
      onClick={() => (window.location.href = "/dashboard/create")}
      style={{ marginLeft: 10 }}
    >
      Create Blog
    </button>

    <h2>My Blogs</h2>

    {loading && <p>Loading...</p>}

    {!loading && blogs.length === 0 && <p>No blogs yet</p>}

    {!loading &&
      blogs.map((blog) => (
        <div
          key={blog.id}
          style={{
            border: "1px solid #ddd",
            padding: 12,
            borderRadius: 8,
            marginBottom: 12,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div>
              <a href={`/blog/${blog.slug}`} style={{ textDecoration: "none" }}>
                <h3 style={{ margin: 0 }}>{blog.title}</h3>
              </a>

              <p style={{ margin: "6px 0 0 0" }}>
                <b>Slug:</b> {blog.slug}
              </p>
            </div>

            <div>
              <button onClick={() => startEdit(blog.id)}>Edit</button>

              <button style={{ marginLeft: 8 }} onClick={() => deleteBlog(blog.id)}>
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}

    {editingId && (
      <div
        style={{
          marginTop: 30,
          border: "1px solid #ddd",
          padding: 16,
          borderRadius: 8,
        }}
      >
        <h2>Edit Blog</h2>

        <p>Title</p>
        <input
          style={{ width: "100%", padding: 10 }}
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
        />

        <p style={{ marginTop: 10 }}>Content</p>
        <textarea
          style={{ width: "100%", padding: 10, height: 180 }}
          value={editContent}
          onChange={(e) => setEditContent(e.target.value)}
        />

        <div style={{ marginTop: 10 }}>
          <label>
            <input
              type="checkbox"
              checked={editPublished}
              onChange={(e) => setEditPublished(e.target.checked)}
            />{" "}
            Published
          </label>
        </div>

        <div style={{ marginTop: 12 }}>
          <button onClick={saveEdit} disabled={!editTitle || !editContent}>
            Save
          </button>

          <button style={{ marginLeft: 10 }} onClick={() => setEditingId(null)}>
            Cancel
          </button>
        </div>
      </div>
    )}
  </div>
);

}