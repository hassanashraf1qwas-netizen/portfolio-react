import { motion } from "framer-motion";

import Container from "../layout/Container";
import Reveal from "../animations/Reveal";
import GlowCard from "../common/GlowCard";

import { skills } from "../../data/skillsData";

const SkillsSection = () => {
  return (
    <section className="py-32 relative">

      <Container>

        <Reveal>

          {/* TITLE */}
          <div className="text-center mb-20">

            <p className="text-cyan-400 uppercase tracking-[6px] mb-4">
              Skills
            </p>

            <h2 className="text-4xl md:text-5xl font-bold font-[Poppins]">
              Technologies I Work With
            </h2>

          </div>

          {/* GRID */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

            {skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <motion.div
                  key={skill.id}
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >

                  <GlowCard>

                    <div className="flex flex-col items-center justify-center text-center">

                      <Icon className="text-6xl mb-6 text-cyan-400" />

                      <h3 className="text-xl font-semibold">
                        {skill.title}
                      </h3>

                    </div>

                  </GlowCard>

                </motion.div>
              );
            })}

          </div>

        </Reveal>

      </Container>

    </section>
  );
};

export default SkillsSection;