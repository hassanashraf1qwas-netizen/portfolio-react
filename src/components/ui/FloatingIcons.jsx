import { motion } from "framer-motion";

import {
  FaReact,
  FaJs,
  FaGithub,
} from "react-icons/fa";

import { SiTailwindcss } from "react-icons/si";

const icons = [
  {
    icon: <FaReact />,
    className:
      "top-0 left-10 text-cyan-400",
  },

  {
    icon: <FaJs />,
    className:
      "bottom-10 left-0 text-yellow-400",
  },

  {
    icon: <SiTailwindcss />,
    className:
      "top-16 right-0 text-sky-400",
  },

  {
    icon: <FaGithub />,
    className:
      "bottom-0 right-10 text-white",
  },
];

const FloatingIcons = () => {
  return (
    <>
      {icons.map((item, index) => (
        <motion.div
          key={index}
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: index * 0.3,
          }}
          className={`absolute text-4xl ${item.className}`}
        >
          {item.icon}
        </motion.div>
      ))}
    </>
  );
};

export default FloatingIcons;