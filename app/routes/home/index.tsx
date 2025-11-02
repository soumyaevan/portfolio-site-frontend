import FeaturedProject from "~/components/FeaturedProjects";
import type { Route } from "./+types/index";
import type {
  PostMeta,
  Project,
  StrapiPost,
  StrapiProject,
  StrapiResponse,
} from "~/types";
import AboutPreview from "~/components/AboutPreview";
import LatestBlog from "~/components/LatestBlog";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Portfolio-website | Welcome" },
    {
      name: "description",
      content: "Portfolio website created with react router 7",
    },
  ];
}

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: Project[]; blogs: PostMeta[] }> {
  const url = new URL(request.url);
  const [projectRes, blogRes] = await Promise.all([
    fetch(
      `${import.meta.env.VITE_API_URL}/projects?filters[featured][$eq]=true&populate=*`
    ),
    fetch(
      `${import.meta.env.VITE_API_URL}/posts?populate=*&pagination[limit]=3&sort[0]=date:desc`
    ),
  ]);

  if (!projectRes.ok || !blogRes.ok) {
    throw new Error("Failed to fetch project or blog data");
  }

  const json: StrapiResponse<StrapiProject> = await projectRes.json();
  const blogsJson: StrapiResponse<StrapiPost> = await blogRes.json();
  const projects = json.data.map((item) => ({
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    description: item.description,
    url: item.url,
    date: item.date,
    category: item.category,
    featured: item.featured,
    image: item.image?.url ? `${item.image.url}` : "/images/no-image.png",
  }));

  const blogs = blogsJson.data.map((item) => ({
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    slug: item.slug,
    excerpt: item.excerpt,
    date: item.date,
    body: item.body,
    image: item.image?.url ? `${item.image.url}` : "/images/no-image.png",
  }));
  return { projects, blogs };
}

const HomePage = ({ loaderData }: Route.ComponentProps) => {
  const { projects, blogs } = loaderData;
  return (
    <>
      <FeaturedProject projects={projects} count={2} />
      <AboutPreview />
      <LatestBlog blogs={blogs} />
    </>
  );
};

export default HomePage;
