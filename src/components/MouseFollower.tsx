import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const MouseFollower = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Inner Circle */}
      <motion.div
        className="fixed pointer-events-none z-[99999] dark:mix-blend-difference"
        animate={{
          x: mousePosition.x - 6,
          y: mousePosition.y - 6,
        }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 300,
        }}
      >
        <div className="w-3 h-3 rounded-full bg-black dark:bg-[#f5db31]" />
      </motion.div>

      {/* Outer Ring */}
      <motion.div
        className="fixed pointer-events-none z-[99998] dark:mix-blend-difference"
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
        }}
        transition={{
          type: "spring",
          damping: 20,
          stiffness: 100,
        }}
      >
        <div className="w-10 h-10 border-2 border-[#2b6777] dark:border-white rounded-full opacity-70" />
      </motion.div>

      {/* Glow */}
      <motion.div
        className="fixed pointer-events-none z-[99997]"
        animate={{
          x: mousePosition.x - 30,
          y: mousePosition.y - 30,
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.15, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="w-16 h-16 rounded-full bg-[#2b6777]/20 dark:bg-[#f5db31]/20 blur-xl" />
      </motion.div>
    </>
  );
};
