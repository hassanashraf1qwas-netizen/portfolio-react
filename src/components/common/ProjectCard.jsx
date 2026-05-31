import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.02,
      }}
      transition={{
        duration: 0.3,
      }}
      className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-[220px] object-cover"
      />

      <div className="p-6">

        <p className="text-cyan-400 text-sm mb-2">
          {project.category}
        </p>

        <h3 className="text-2xl font-semibold mb-3">
          {project.title}
        </h3>

        <Link
to={`/projects/${project.id}`}
className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition"
>
View Project
</Link>

      </div>

    </motion.div>
  );
};

export default ProjectCard;