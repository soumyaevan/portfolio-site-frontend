import type { PostMeta, StrapiPost, StrapiResponse } from "~/types";
import type { Route } from "./+types/details";
import { formatDate } from "~/utils/utilityFunctions";
import ReactMarkdown from "react-markdown";
import { Link } from "react-router";

export async function loader({ request, params }: Route.LoaderArgs) {
  const { slug } = params;

  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/posts?filters[slug][$eq]=${slug}&populate=*`
  );

  if (!res.ok) throw new Error("Failed to fetch project details");

  const json: StrapiResponse<StrapiPost> = await res.json();

  if (!json.data.length) throw new Response("Not Found", { status: 404 });

  const item = json.data[0];

  const post = {
    id: item.id,
    slug: item.slug,
    title: item.title,
    excerpt: item.excerpt,
    date: item.date,
    body: item.body,
    image: item.image?.url ? `${item.image.url}` : "/images/no-image.png",
  };
  return { post };
}

type BlogPostProps = {
  loaderData: {
    post: PostMeta;
  };
};

const BlogDetails = ({ loaderData }: BlogPostProps) => {
  const { post } = loaderData;

  return (
    <div className="max-w-3xl px-6 py-12 mx-auto bg-gray-900">
      <h1 className="text-3xl font-bold text-blue-400 mb-2">{post.title}</h1>
      <p className="text-sm text-gray-400 mb-6">{formatDate(post.date)}</p>
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-64 object-cover mb-4"
      />
      <div className="prose prose-invert max-w-none mb-12">
        <ReactMarkdown>{post.body}</ReactMarkdown>
      </div>
      <Link
        to="/blog"
        className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition"
      >
        ← Back to Blogs
      </Link>
    </div>
  );
};

export default BlogDetails;
