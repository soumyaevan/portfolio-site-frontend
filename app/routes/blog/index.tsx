import type { PostMeta, StrapiPost, StrapiResponse } from "~/types";
import type { Route } from "./+types";
import { Link } from "react-router";
import { formatDate } from "~/utils/utilityFunctions";
import BlogPost from "~/components/BlogPost";
import { useState } from "react";
import { FaAngleDown } from "react-icons/fa";
import Pagination from "~/components/Pagination";
import PostFilter from "~/components/PostFilter";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Portfolio-website | Blogs" },
    {
      name: "description",
      content: "Blogs",
    },
  ];
}

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ posts: PostMeta[] }> {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/posts?populate=*`);
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  const json: StrapiResponse<StrapiPost> = await res.json();

  const posts = json.data.map((item) => ({
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    slug: item.slug,
    excerpt: item.excerpt,
    date: item.date,
    body: item.body,
    image: item.image?.url ? `${item.image.url}` : "/images/no-image.png",
  }));

  return { posts };
}

const BlogPage = ({ loaderData }: Route.ComponentProps) => {
  const [sortCategory, setSortCategory] = useState("Descending");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const blogsPerPage = 3;
  const { posts } = loaderData;

  const filteredPosts = posts.filter((post) => {
    const query = searchQuery.toLowerCase();
    return (
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query)
    );
  });

  if (sortCategory === "Ascending") {
    filteredPosts.sort((a: PostMeta, b: PostMeta) => {
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    });
  } else {
    filteredPosts.sort((a: PostMeta, b: PostMeta) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }

  const totalPages = Math.ceil(filteredPosts.length / blogsPerPage);
  const indexOfLast = currentPage * blogsPerPage;
  const indexOfFirst = indexOfLast - blogsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirst, indexOfLast);

  return (
    <div
      className="max-w-3xl flex flex-col bg-gray-900 rounded-lg shadow mb-4
    px-6 py-4 mt-10 mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-8">📝 Blog</h2>
      <PostFilter
        searchQuery={searchQuery}
        onSearchChange={(query) => {
          setSearchQuery(query);
          setCurrentPage(1);
        }}
      />
      <div className="relative inline-block mb-6">
        <select
          name=""
          id="category"
          value={sortCategory}
          className="text-white bg-blue-600 px-2 rounded-lg py-2 hover:bg-blue-700 transition"
          onChange={(e) => {
            setSortCategory(e.target.value);
          }}
        >
          <option key="Ascending" value="Ascending">
            Old to New ⇅
          </option>
          <option key="Descending" value="Descending">
            New to Old ⇅
          </option>
        </select>
      </div>
      <div className="space-y-8">
        {currentPosts.length === 0 ? (
          <p className="text-gray-400 text-center">No posts found</p>
        ) : (
          currentPosts.map((post) => <BlogPost key={post.slug} post={post} />)
        )}
      </div>
      {totalPages > 1 && (
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
};

export default BlogPage;
