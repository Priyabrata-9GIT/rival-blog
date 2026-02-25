import { apiFetch } from "../../../src/lib/api";

type Blog = {
  id: string;
  title: string;
  content: string;
  slug: string;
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
    <div style={{ padding: 40 }}>

      <h1>{blog.title}</h1>

      <p>{blog.content}</p>

      <p>
        <b>Slug:</b> {blog.slug}
      </p>

    </div>
  );
}