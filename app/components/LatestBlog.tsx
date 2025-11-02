import type { r } from "node_modules/@react-router/dev/dist/routes-CZR-bKRt";
import { Link } from "react-router";
import type { PostMeta } from "~/types";
import { formatDate } from "~/utils/utilityFunctions";

type LatestBlogProps = {
  blogs: PostMeta[];
  limit?: number;
};
const LatestBlog = ({ blogs }: LatestBlogProps) => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-6 text-white">🆕 Latest Blogs</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <Link
            key={blog.slug}
            to={`/blog/${blog.slug}`}
            className="block p-4 border border-gray-700 rounded-lg
            bg-gray-800 hover:shadow-md transition"
          >
            <h3 className="text-lg font-semibold text-blue-400 mb-1">
              {blog.title}
            </h3>
            <p className="text-sm text-gray-300 mb-2">{blog.excerpt}</p>
            <span className="block text-xs text-gray-400">
              {formatDate(blog.date)}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default LatestBlog;
