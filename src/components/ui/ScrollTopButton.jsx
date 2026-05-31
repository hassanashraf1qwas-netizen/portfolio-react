import { useEffect, useState } from "react";

import { ChevronUp } from "lucide-react";

const ScrollTopButton = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollTop}
      className={`fixed bottom-6 right-6 w-14 h-14 rounded-full bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 flex items-center justify-center shadow-lg shadow-cyan-500/30 z-[999]
        
        ${show
          ? "opacity-100 visible"
          : "opacity-0 invisible"
        }
      `}
    >
      <ChevronUp />
    </button>
  );
};

export default ScrollTopButton;