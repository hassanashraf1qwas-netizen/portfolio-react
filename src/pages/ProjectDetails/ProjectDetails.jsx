import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import Container from "../../components/layout/Container";
import { projects } from "../../data/projectsData";

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projects.find(
    (item) => String(item.id) === id
  );

  if (!project) {
    return (
      <div className="text-center py-40 text-xl">
        Project not found
      </div>
    );
  }

  return (
    <motion.section
      className="py-24 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10">

        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 blur-3xl rounded-full" />

        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/10 blur-3xl rounded-full" />

      </div>

      <Container>

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate(-1)}
          className="mb-10 px-6 py-3 rounded-xl bg-white/10 border border-white/10 backdrop-blur-md hover:bg-white/20 transition"
        >
          ← Back
        </button>

        {/* GRID */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >

            <div className="overflow-hidden rounded-3xl">

              <motion.img
                src={project.image}
                alt={project.title}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
                className="w-full h-[400px] object-cover mb-8"
              />

            </div>

            <h1 className="text-4xl font-bold mb-4">
              {project.title}
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed">
              {project.description}
            </p>

          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            className="space-y-10 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >

            {/* TECH */}
            <div>
              <h2 className="text-2xl font-bold mb-4">
                Technologies
              </h2>

              <div className="flex flex-wrap gap-3">

                {(project.tech || []).map((tech) => (

                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-500/20"
                  >
                    {tech}
                  </span>

                ))}

              </div>
            </div>

            {/* FEATURES */}
            <div>

              <h2 className="text-2xl font-bold mb-4">
                Features
              </h2>

              <ul className="space-y-3 text-gray-300">

                {(project.features || []).map((feature) => (

                  <li key={feature}>
                    ✅ {feature}
                  </li>

                ))}

              </ul>

            </div>

            {/* BUTTONS */}
            <div className="flex gap-4 pt-4">

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition"
              >
                Github
              </a>

              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition"
              >
                Live Demo
              </a>

            </div>

          </motion.div>

        </div>

      </Container>

    </motion.section>
  );
};

export default ProjectDetails;