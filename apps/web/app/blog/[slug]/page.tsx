import { apiFetch } from "../../../src/lib/api";

type Blog = {
  id: string;
  title: string;
  content: string;
  slug: string;
  createdAt: string;
};

export default async function BlogPage({
  params,
}: {
  params: { slug: string };
}) {

  const blog: Blog = await apiFetch(
    `/public/blogs/${params.slug}`
  );

  return (

    <div style={{ padding: 40, maxWidth: 800 }}>

      <h1>{blog.title}</h1>

      <p style={{ color: "gray" }}>
        Published:
        {" "}
        {new Date(blog.createdAt).toLocaleDateString()}
      </p>

      <hr style={{ margin: "20px 0" }} />

      <p style={{ lineHeight: 1.6 }}>
        {blog.content}
      </p>

    </div>
  );
}