import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHoveringImage, setIsHoveringImage] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "img" ||
        target.closest("[data-cursor='viewfinder']")
      ) {
        setIsHoveringImage(true);
      } else {
        setIsHoveringImage(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible]);

  // Hide default cursor on desktop
  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      document.body.style.cursor = "none";
    }
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  return (
    <>
      <motion.div
        className={cn(
          "pointer-events-none fixed top-0 left-0 z-[100] hidden md:flex items-center justify-center mix-blend-difference",
          isVisible ? "opacity-100" : "opacity-0"
        )}
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          width: isHoveringImage ? 80 : 16,
          height: isHoveringImage ? 80 : 16,
          translateX: "-50%",
          translateY: "-50%",
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 28,
          mass: 0.5,
        }}
      >
        <div
          className={cn(
            "relative w-full h-full rounded-full border border-white-soft/80 transition-all duration-300 flex items-center justify-center",
            isHoveringImage ? "bg-transparent scale-100" : "bg-white-soft scale-100"
          )}
        >
          {isHoveringImage && (
            <>
              {/* Viewfinder crosshairs */}
              <div className="absolute top-1/2 left-2 w-2 h-[1px] bg-white-soft/80 -translate-y-1/2" />
              <div className="absolute top-1/2 right-2 w-2 h-[1px] bg-white-soft/80 -translate-y-1/2" />
              <div className="absolute left-1/2 top-2 w-[1px] h-2 bg-white-soft/80 -translate-x-1/2" />
              <div className="absolute left-1/2 bottom-2 w-[1px] h-2 bg-white-soft/80 -translate-x-1/2" />
              
              {/* Center dot */}
              <div className="w-1 h-1 bg-gold-flash rounded-full" />
            </>
          )}
        </div>
      </motion.div>
    </>
  );
}
