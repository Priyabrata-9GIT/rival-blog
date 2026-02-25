import { apiFetch } from "../src/lib/api";

type Blog = {
  id: string;
  title: string;
  slug: string;
};

export default async function Home() {

  const blogs: Blog[] = await apiFetch("/public/feed");

  return (
    <div style={{ padding: 40 }}>
      <h1>Public Blogs</h1>

      {blogs.map((blog) => (
        <div key={blog.id} style={{ marginBottom: 20 }}>
          <h3>{blog.title}</h3>
          <p>{blog.slug}</p>
        </div>
      ))}
    </div>
  );
}