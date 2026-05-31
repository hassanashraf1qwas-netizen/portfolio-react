import { motion } from "framer-motion";

import {
  FaCode,
  FaLaptopCode,
  FaMobileAlt,
} from "react-icons/fa";

import Container from "../layout/Container";

const services = [
  {
    icon: <FaCode />,
    title: "Frontend Development",
    description:
      "Modern and scalable web applications using React and modern technologies.",
  },

  {
    icon: <FaLaptopCode />,
    title: "Responsive Design",
    description:
      "Fully responsive and premium UI designs for all devices and screen sizes.",
  },

  {
    icon: <FaMobileAlt />,
    title: "UI/UX Experience",
    description:
      "Clean, smooth and user-focused interfaces with modern interactions.",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-32 relative">

      <Container>

        {/* TITLE */}
        <div className="text-center mb-20">

          <p className="text-cyan-400 uppercase tracking-[5px] mb-4">
            Services
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            What I Do
          </h2>

        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (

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
              className="group p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-400 transition-all duration-500"
            >

              <div className="text-5xl text-cyan-400 mb-6 group-hover:scale-110 transition duration-300">

                {service.icon}

              </div>

              <h3 className="text-2xl font-semibold mb-4">

                {service.title}

              </h3>

              <p className="text-gray-400 leading-relaxed">

                {service.description}

              </p>

            </motion.div>

          ))}

        </div>

      </Container>

    </section>
  );
};

export default ServicesSection;