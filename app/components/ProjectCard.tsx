import { Link } from "react-router";
import type { Project } from "~/types";
import { formatDate } from "~/utils/utilityFunctions";

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <Link
      className="block transform transition duration-300
        hover:scale-[1.02]"
      to={`/projects/${project.documentId}`}
    >
      <div
        className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden
          shadow-sm transition hover:shadow-md"
      >
        <img
          src={project.image}
          alt={project.title}
          className="object-cover w-full h-40"
        />
        <div className="p-5">
          <h3 className="text-blue-400 font-semibold text-3xl mb-1">
            {project.title}
          </h3>
          <p className="text-sm text-gray-200 mb-2">{project.description}</p>
          <div className="flex justify-between items-center text-gray-400 text-sm">
            <span>{project.category}</span>
            <span>{formatDate(project.date)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
