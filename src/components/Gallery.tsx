import { motion, useScroll, useTransform } from "motion/react";
import React, { useRef } from "react";

const images = [
  { id: 1, src: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop", aspect: "aspect-[3/4]", delay: 0 },
  { id: 2, src: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2000&auto=format&fit=crop", aspect: "aspect-[4/3]", delay: 0.2 },
  { id: 3, src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop", aspect: "aspect-square", delay: 0.4 },
  { id: 4, src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop", aspect: "aspect-[3/4]", delay: 0.1 },
  { id: 5, src: "https://images.unsplash.com/photo-1541123437800-1def4047a9aa?q=80&w=2000&auto=format&fit=crop", aspect: "aspect-[16/9]", delay: 0.3 },
  { id: 6, src: "https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?q=80&w=2000&auto=format&fit=crop", aspect: "aspect-[3/5]", delay: 0 },
];

export function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <section ref={containerRef} className="py-24 px-4 md:px-12 bg-black-near relative z-10">
      <div className="mb-24 overflow-hidden">
        <motion.h2 
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-6xl uppercase tracking-tighter"
        >
          Selected Works
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        <motion.div style={{ y: y1 }} className="flex flex-col gap-8 md:gap-12">
          {images.slice(0, 2).map((img) => (
            <GalleryImage key={img.id} img={img} />
          ))}
        </motion.div>
        
        <motion.div style={{ y: y2 }} className="flex flex-col gap-8 md:gap-12 md:mt-24">
          {images.slice(2, 4).map((img) => (
            <GalleryImage key={img.id} img={img} />
          ))}
        </motion.div>

        <motion.div style={{ y: y3 }} className="flex flex-col gap-8 md:gap-12 md:mt-12">
          {images.slice(4, 6).map((img) => (
            <GalleryImage key={img.id} img={img} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const GalleryImage: React.FC<{ img: typeof images[0] }> = ({ img }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1.2, delay: img.delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative w-full overflow-hidden bg-white-soft/5 ${img.aspect}`}
      data-cursor="viewfinder"
    >
      <motion.img
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        src={img.src}
        alt="Studio Work"
        className="object-cover w-full h-full grayscale-[0.3] hover:grayscale-0 transition-all duration-700"
        loading="lazy"
      />
    </motion.div>
  );
}
