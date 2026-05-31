import { motion } from "framer-motion";

import Container from "../layout/Container";

const testimonials = [
  {
    name: "Ahmed Hassan",
    role: "Startup Founder",
    text: "Amazing work and very clean code. The UI feels modern and premium.",
  },

  {
    name: "Sarah Ali",
    role: "UI/UX Designer",
    text: "One of the best frontend developers I worked with. Smooth animations and excellent responsiveness.",
  },

  {
    name: "Michael John",
    role: "Business Owner",
    text: "Professional communication and outstanding project delivery.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-32 relative">

      <Container>

        {/* TITLE */}
        <div className="text-center mb-20">

          <p className="text-cyan-400 uppercase tracking-[5px] mb-4">
            Testimonials
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            What Clients Say
          </h2>

        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (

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
              className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-400 transition-all duration-500"
            >

              {/* STARS */}
              <div className="flex items-center gap-1 mb-6 text-yellow-400 text-xl">

                ⭐ ⭐ ⭐ ⭐ ⭐

              </div>

              {/* TEXT */}
              <p className="text-gray-400 leading-relaxed mb-8">

                {item.text}

              </p>

              {/* USER */}
              <div>

                <h3 className="text-xl font-semibold">

                  {item.name}

                </h3>

                <p className="text-cyan-400 text-sm mt-1">

                  {item.role}

                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </Container>

    </section>
  );
};

export default TestimonialsSection;