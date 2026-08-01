import { motion } from "motion/react";
import { useRef } from "react";

export function StudioEthos() {
  const words = "Abuja's studio for portraits, weddings, and content".split(" ");
  
  return (
    <section className="py-32 px-4 md:px-12 bg-black-near relative z-10 flex items-center justify-center min-h-[50vh]">
      <div className="max-w-4xl text-center">
        <h2 className="text-3xl md:text-5xl lg:text-7xl uppercase tracking-tighter leading-[1.1] font-medium flex flex-wrap justify-center gap-x-4 gap-y-2">
          {words.map((word, i) => (
            <span key={i} className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1],
                  delay: i * 0.05,
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
