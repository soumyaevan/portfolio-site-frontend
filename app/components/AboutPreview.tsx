import { Link } from "react-router";

const AboutPreview = () => {
  return (
    <section
      className="mt-12 p-10 flex flex-col md:flex-row
        items-center gap-8 bg-gray-900"
    >
      <img
        src="/images/profile.jpg"
        alt="profile"
        className="w-30 h-30 rounded-full object-cover border-4 border-blue-500 shadow-md"
      />
      <div>
        <h2
          className="text-2xl font-bold text-white
            mb-2"
        >
          Hey I'm Soumya 👋
        </h2>
        <p className="text-gray-200 mb-4 max-w-4xl">
          I'm a Full Stack Developer with strong expertise in building and
          testing modern web applications. Skilled in React, Node.js, and
          database design, I deliver robust solutions from front-end to
          back-end.
        </p>
        <Link
          to="/about"
          className="inline-block text-blue-400 hover:underline text-sm"
        >
          Learn More About Me
        </Link>
      </div>
    </section>
  );
};

export default AboutPreview;
