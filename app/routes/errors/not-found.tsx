import { Link } from "react-router";

const NotFoundPage = () => {
  return (
    <div
      className="flex flex-col items-center justify-center text-center
        min-h-[70vh]"
    >
      <h1 className="text-6xl font-bold text-blue-400">404</h1>
      <h2 className="text-2xl font-semibold text-gray-200 mb-2">
        Page not found
      </h2>
      <p className="text-gray-300 mb-2">
        Sorry, the page you are looking for does not exist
      </p>
      <Link to="/" className="px-4 bg-blue-600 rounded py-2">
        Go Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
