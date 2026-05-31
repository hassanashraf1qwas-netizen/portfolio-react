import Container from "../layout/Container";
import Reveal from "../animations/Reveal";

const AboutSection = () => {
  return (
    <section className="py-32 relative">

      <Container>

        <Reveal>

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT */}
            <div>

              <p className="text-cyan-400 uppercase tracking-widest mb-4">
                About Me
              </p>

              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight font-[Poppins]">
                Passionate About Building Modern Web Experiences
              </h2>

            </div>

            {/* RIGHT */}
            <div>

              <p className="text-gray-400 leading-relaxed mb-6 text-lg">
                I’m a Front-End React Developer focused on creating clean, responsive and visually engaging web applications with smooth user experiences.
              </p>

              <p className="text-gray-400 leading-relaxed mb-8 text-lg">
                I enjoy transforming ideas into premium digital products using modern technologies like React, Tailwind CSS and Framer Motion.
              </p>

              {/* STATS */}
              <div className="grid grid-cols-2 gap-6">

                <div className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                  <h3 className="text-4xl font-bold text-cyan-400 mb-2">
                    10+
                  </h3>

                  <p className="text-gray-400">
                    Projects Built
                  </p>
                </div>

                <div className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                  <h3 className="text-4xl font-bold text-cyan-400 mb-2">
                    1+
                  </h3>

                  <p className="text-gray-400">
                    Years Learning
                  </p>
                </div>

              </div>

            </div>

          </div>

        </Reveal>

      </Container>

    </section>
  );
};

export default AboutSection;