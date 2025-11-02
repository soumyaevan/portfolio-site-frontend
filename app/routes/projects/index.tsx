import ProjectCard from "~/components/ProjectCard";
import type { Route } from "./+types/index";
import type { Project, StrapiProject, StrapiResponse } from "~/types";
import { useState } from "react";
import Pagination from "~/components/Pagination";
import { FaAngleDown } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Portfolio-website | Projects" },
    {
      name: "description",
      content: "Project Details",
    },
  ];
}

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: Project[] }> {
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/projects?populate=*`
  );
  const json: StrapiResponse<StrapiProject> = await res.json();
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
  return { projects };
}
const ProjectsPage = ({ loaderData }: Route.ComponentProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const projectPerPage = 5;

  const { projects } = loaderData as { projects: Project[] };

  const categories = [
    "All",
    ...new Set(projects.map((project) => project.category)),
  ];

  //Filtering project based on selected category
  const filteredProject =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  filteredProject.sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
  const totalPages = Math.ceil(filteredProject.length / projectPerPage);

  const indexOfLast = currentPage * projectPerPage;
  const indexOfFirst = indexOfLast - projectPerPage;
  const currentProjects = filteredProject.slice(indexOfFirst, indexOfLast);

  return (
    <>
      <h2 className="text-3xl font-bold text-white mb-8">🚀 Projects</h2>
      <div className="relative mb-8">
        <label htmlFor="category" className="mr-3">
          Select Category :
        </label>
        <div className="relative inline-block">
          <select
            name=""
            id="category"
            value={selectedCategory}
            className="appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/70 text-white bg-blue-400 px-2 py-1 rounded-lg pr-8"
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setCurrentPage(1);
            }}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <FaAngleDown
            aria-hidden="true"
            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-white"
          />
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div layout className="grid gap-6 sm:grid-cols-2">
          {currentProjects.map((project) => (
            <motion.div key={project.id} layout>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </>
  );
};

export default ProjectsPage;
