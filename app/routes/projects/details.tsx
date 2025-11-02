import type { Project, StrapiProject, StrapiResponse } from "~/types";
import type { Route } from "./+types/details";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router";
import { formatDate } from "~/utils/utilityFunctions";
export async function loader({ request, params }: Route.LoaderArgs) {
  const { id } = params;
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/projects?filters[documentId][$eq]=${id}&populate=*`
  );
  if (!res.ok) {
    throw new Response("Project not found");
  }

  const json: StrapiResponse<StrapiProject> = await res.json();
  const item = json.data[0];

  const project: Project = {
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    description: item.description,
    url: item.url,
    date: item.date,
    category: item.category,
    featured: item.featured,
    image: item.image?.url ? `${item.image.url}` : "/images/no-image.png",
  };
  return { project };
}

const ProjectDetails = ({ loaderData }: Route.ComponentProps) => {
  const { project } = loaderData;

  return (
    <>
      <Link
        to="/projects"
        className="inline-flex items-center text-blue-400 mb-6 hover:text-blue-100 hover:cursor-pointer transition"
      >
        <FaArrowLeft className="mr-2" />
        Back To Projects
      </Link>
      <div className=" grid md:grid-cols-2 gap-8 items-start">
        <div>
          <img
            src={project.image}
            alt={project.title}
            className="w-full rounded-lg shadow-md"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-blue-400 mb-4">
            {project.title}
          </h1>
          <p className="text-gray-200 text-sm mb-4">
            {formatDate(project.date)} ᐧ {project.category}
          </p>
          <p className="text-gray-200 mb-6">{project.description}</p>
          <a
            href={project.url}
            target="_blank"
            className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg transition hover:bg-blue-700 hover:cursor-pointer"
          >
            View Live Site →
          </a>
        </div>
      </div>
    </>
  );
};

export default ProjectDetails;
