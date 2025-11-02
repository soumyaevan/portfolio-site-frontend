import type { Route } from "./+types/index";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Portfolio-website | About Us" },
    {
      name: "description",
      content: "Portfolio website created with react router 7",
    },
  ];
}

const AboutPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 bg-gray-900">
      {/* Intro */}
      <div
        className="flex flex-col md:flex-row md:items-start items-center
      gap-10 mb-12"
      >
        <img
          src="/images/profile.jpg"
          alt="profile"
          className="w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow-md"
        />
        <div>
          <h2
            className="text-3xl font-bold text-white
            mb-2"
          >
            Hey I'm Soumya 👋
          </h2>
          <p className="text-lg text-gray-300">
            I'm a Full Stack Developer with strong expertise in building and
            testing modern web applications. Skilled in React, Node.js, and
            database design, I deliver robust solutions from front-end to
            back-end. I have excellent experience in writing and automating
            tests to ensure reliability and maintainability. I thrive on solving
            challenges, collaborating with teams, and creating seamless user
            experiences.
          </p>
        </div>
      </div>
      {/* Bio Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-white mb-4">My Mission</h2>
        <p className="text-gray-300 leading-relaxed">
          My mission is to create applications that are easy to use,
          user-friendly, and ready for effective marketing. I began my career in
          software testing in 2015, where I achieved excellence in automation
          testing. Driven by curiosity and growth, I shifted my focus to
          building applications, learning new technologies including databases
          and cloud services. Today, I combine my strong foundation in testing
          with development skills to deliver reliable, intuitive solutions that
          help businesses succeed.
        </p>
      </div>
      {/* Tech Stack */}
      <h2 className="text-2xl font-semibold text-white mb-4">
        🚀 My Technology Stack
      </h2>
      <ul className="flex flex-wrap gap-4 text-sm text-gray-300">
        {[
          "React",
          "NodeJS",
          "Tailwind",
          "MongoDB",
          "PostgreSQL",
          "Selenium",
          "Playwright",
          "AWS",
        ].map((tech) => (
          <li key={tech} className="bg-gray-700 px-3 py-1 rounded-md">
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AboutPage;
