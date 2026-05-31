import { motion } from "framer-motion";

import Container from "../layout/Container";

const experiences = [
  {
    year: "2024",
    title: "Frontend React Developer",
    company: "Freelance",
    description:
      "Building modern and responsive web applications using React and Tailwind CSS.",
  },

  {
    year: "2025",
    title: "UI Developer",
    company: "Personal Projects",
    description:
      "Creating premium portfolio websites and advanced frontend interfaces.",
  },

  {
    year: "2026",
    title: "Frontend Engineer",
    company: "Remote Work",
    description:
      "Working on scalable frontend systems with modern UI/UX experiences.",
  },
];

const ExperienceSection = () => {
  return (
    <section className="py-32 relative">

      <Container>

        {/* TITLE */}
        <div className="text-center mb-20">

          <p className="text-cyan-400 uppercase tracking-[5px] mb-4">
            Experience
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            My Journey
          </h2>

        </div>

        {/* TIMELINE */}
        <div className="relative max-w-[900px] mx-auto">

          {/* LINE */}
          <div className="absolute left-1/2 top-0 w-[2px] h-full bg-white/10 -translate-x-1/2 hidden md:block" />

          {experiences.map((item, index) => (

            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 80,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{
                once: true,
              }}
              className={`relative mb-16 flex flex-col md:flex-row items-center gap-8 ${
                index % 2 === 0
                  ? "md:flex-row"
                  : "md:flex-row-reverse"
              }`}
            >

              {/* CONTENT */}
              <div className="w-full md:w-1/2">

                <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-400 transition-all duration-500">

                  <span className="text-cyan-400 text-sm">
                    {item.year}
                  </span>

                  <h3 className="text-2xl font-semibold mt-3 mb-2">

                    {item.title}

                  </h3>

                  <p className="text-white/70 mb-4">

                    {item.company}

                  </p>

                  <p className="text-gray-400 leading-relaxed">

                    {item.description}

                  </p>

                </div>

              </div>

              {/* CIRCLE */}
              <div className="hidden md:flex w-6 h-6 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50 z-10" />

              {/* EMPTY */}
              <div className="hidden md:block w-1/2" />

            </motion.div>

          ))}

        </div>

      </Container>

    </section>
  );
};

export default ExperienceSection;