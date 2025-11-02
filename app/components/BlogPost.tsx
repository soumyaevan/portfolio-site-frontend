import { Link } from "react-router";
import type { PostMeta } from "~/types";
import { formatDate } from "~/utils/utilityFunctions";

const BlogPost = ({ post }: { post: PostMeta }) => {
  return (
    <article className="p-6 rounded-lg shadow bg-gray-800 mb-4">
      <h3 className="text-2xl font-semibold text-blue-400">{post.title}</h3>
      <p className="text-sm text-gray-400 mb-2">{formatDate(post.date)}</p>
      {post.image && (
        <img
          src={post.image}
          alt={post.title}
          className="w-full object-cover h-48 rounded mb-4"
        />
      )}
      <p className="text-sm text-gray-200 mb-4">{post.excerpt}</p>
      <Link to={`/blog/${post.slug}`} className="text-sm text-blue-300">
        Read More →
      </Link>
    </article>
  );
};

export default BlogPost;
