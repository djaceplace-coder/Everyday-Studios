import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, useEffect, useState } from "react";
import { MoveHorizontal } from "lucide-react";

export function StudioPanorama() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [constraints, setConstraints] = useState({ left: 0, right: 0 });

  useEffect(() => {
    if (containerRef.current) {
      // The image is wider than the container, so we calculate how far we can drag
      const containerWidth = containerRef.current.offsetWidth;
      // Assume panorama image is 300vw wide
      const contentWidth = containerWidth * 3; 
      setConstraints({ left: -(contentWidth - containerWidth), right: 0 });
    }
    
    const handleResize = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const contentWidth = containerWidth * 3;
        setConstraints({ left: -(contentWidth - containerWidth), right: 0 });
      }
    };
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="py-32 bg-black-near relative overflow-hidden z-10 border-y border-white-soft/10">
      <div className="px-4 md:px-12 mb-12 flex justify-between items-end">
        <div className="overflow-hidden">
          <motion.h2 
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl md:text-5xl uppercase tracking-tighter"
          >
            The Space
          </motion.h2>
        </div>
        <div className="flex items-center gap-4 text-white-soft/50 uppercase tracking-widest text-xs">
          <MoveHorizontal className="w-4 h-4" />
          <span>Drag to explore</span>
        </div>
      </div>

      <div 
        ref={containerRef}
        className="relative w-full h-[60vh] md:h-[80vh] cursor-grab active:cursor-grabbing overflow-hidden"
      >
        <motion.div
          drag="x"
          dragConstraints={constraints}
          dragElastic={0.1}
          dragTransition={{ bounceStiffness: 50, bounceDamping: 20, timeConstant: 300 }}
          className="absolute top-0 left-0 h-full w-[300vw] flex"
        >
          {/* using a very wide image or repeating images to simulate panorama */}
          <div 
            className="w-full h-full bg-cover bg-center"
            style={{ 
              backgroundImage: 'url("https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=3000&auto=format&fit=crop")',
            }}
          />
        </motion.div>
        
        {/* Vignette overlay */}
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_100px_rgba(20,20,20,0.8)]" />
      </div>
    </section>
  );
}
