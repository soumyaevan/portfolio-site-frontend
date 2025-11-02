import type { Project } from "~/types";
import ProjectCard from "./ProjectCard";

type FeaturedProjectProps = {
  projects: Project[];
  count: number;
};

const FeaturedProject = ({ projects, count = 4 }: FeaturedProjectProps) => {
  if (projects.length === 0) {
    return null;
  }
  return (
    <section>
      <h2 className="text-2xl font-bold text-gray-200">🌟 Featured Projects</h2>
      <div className="grid gap-6 sm:grid-cols-2 mt-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProject;
