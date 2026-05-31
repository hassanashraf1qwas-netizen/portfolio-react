import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-5">

      <h1 className="text-8xl font-bold text-cyan-400 mb-6">
        404
      </h1>

      <h2 className="text-3xl font-bold mb-4">
        Page Not Found
      </h2>

      <p className="text-gray-400 mb-8">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="px-8 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 transition"
      >
        Back Home
      </Link>

    </div>
  );
};

export default NotFound;