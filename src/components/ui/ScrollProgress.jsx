import { motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";

const ScrollProgress = () => {

  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress =
        (window.scrollY / totalHeight) * 100;

      setScroll(progress);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);


  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[4px] bg-cyan-400 z-[9999] origin-left"
      style={{
        scaleX: scrollYProgress,  width: `${scroll}%`,
      }}
    />
  );
};

export default ScrollProgress;