import { motion } from "framer-motion";

const MagneticButton = ({ children }) => {
  return (
    <motion.button
      whileHover={{
        scale: 1.08,
      }}
      whileTap={{
        scale: 0.95,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
      }}
      className="px-8 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 transition duration-300 font-semibold shadow-lg shadow-cyan-500/30"
    >
      {children}
    </motion.button>
  );
};

export default MagneticButton;