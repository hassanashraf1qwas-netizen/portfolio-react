import { motion } from "framer-motion";

const LoaderScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{
        duration: 1,
        delay: 2,
      }}
      className="fixed inset-0 bg-[#020617] z-[99999] flex items-center justify-center pointer-events-none"
    >

      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
        }}
        className="text-5xl md:text-7xl font-bold text-cyan-400 tracking-[10px]"
      >
        Hassan
      </motion.h1>

    </motion.div>
  );
};

export default LoaderScreen;