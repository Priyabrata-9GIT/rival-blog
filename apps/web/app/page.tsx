import { apiFetch } from "../src/lib/api";
import Link from "next/link";

type Blog = {
  id: string;
  title: string;
  slug: string;
};

export default async function Home() {

  let blogs: Blog[] = [];

  try {

    const data = await apiFetch("/public/feed");

    if (Array.isArray(data)) {
      blogs = data;
    }

  } catch (err) {

    console.log("Feed error:", err);

  }

  return (
    <div style={{ padding: 40 }}>

      <h1>Public Blogs</h1>

      {blogs.length === 0 && (
        <p>No blogs available</p>
      )}

      {blogs.map((blog) => (

        <div key={blog.id} style={{ marginBottom: 20 }}>

          <Link href={`/blog/${blog.slug}`}>
            <h3>{blog.title}</h3>
          </Link>

          <p>{blog.slug}</p>

        </div>

      ))}

    </div>
  );
}