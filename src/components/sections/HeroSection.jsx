import { motion } from "framer-motion";
import Container from "../layout/Container";
import AnimatedGrid from "../ui/AnimatedGrid";
import FloatingIcons from "../ui/FloatingIcons";
import MagneticButton from "../ui/MagneticButton";


const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden py-24 md:py-32">
        <AnimatedGrid />
        <FloatingIcons />
      {/* Background Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-cyan-500/30 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-purple-500/30 blur-[120px] rounded-full"></div>

      <Container>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >

            <p className="text-cyan-400 font-medium mb-4 tracking-widest uppercase">
              Front-End Developer
            </p>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 font-[Poppins]">
              Hassan Ashraf
            </h1>

            <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-6 leading-relaxed">
              I build modern, responsive and high-performance web applications.
            </h2>

            <p className="text-gray-400 leading-relaxed max-w-[600px] mb-8">
              Passionate React developer focused on building premium user experiences with modern technologies, smooth animations and clean scalable code.
            </p>

            <div className="flex flex-wrap gap-4">

              <MagneticButton>
                Hire Me
              </MagneticButton>

              <button className="px-8 py-4 rounded-full border border-white/20 hover:border-cyan-400 hover:bg-white/5 transition-all duration-300 font-semibold">
                Download CV
              </button>

            </div>

          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >

            <div className="relative">
              <FloatingIcons />

              {/* Glow */}
              <div className="absolute inset-0 bg-cyan-500/20 blur-[100px] rounded-full"></div>

              {/* Main Circle */}
              <div className="relative w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] md:w-[420px] md:h-[420px] rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center overflow-hidden">

                <img
                  src="https://i.pravatar.cc/500"
                  alt="profile"
                  className="w-full h-full object-cover"
                />

              </div>

            </div>

          </motion.div>

        </div>

      </Container>
    </section>
  );
};

export default HeroSection;