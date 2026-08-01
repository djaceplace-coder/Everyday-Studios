import { motion, AnimatePresence } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const slides = [
  { id: 1, src: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop" },
  { id: 2, src: "https://images.unsplash.com/photo-1541123437800-1def4047a9aa?q=80&w=2000&auto=format&fit=crop" },
  { id: 3, src: "https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?q=80&w=2000&auto=format&fit=crop" }
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const titleWords = "Frame by Frame, Moment by Moment".split(" ");

  return (
    <section className="relative min-h-screen flex flex-col justify-end p-6 md:p-12 pb-24 z-10 overflow-hidden bg-black-near">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false}>
          <motion.img
            key={currentSlide}
            src={slides[currentSlide].src}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.5 }, scale: { duration: 10, ease: "linear" } }}
            className="absolute inset-0 w-full h-full object-cover grayscale-[0.4]"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black-near/40" />
      </div>

      <div className="absolute top-6 left-6 md:top-12 md:left-12 flex justify-between w-[calc(100%-3rem)] md:w-[calc(100%-6rem)] z-20 pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm tracking-widest uppercase text-white-soft mt-16"
        >
          Abuja, NG
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm tracking-widest uppercase text-gold-flash mt-16"
        >
          [ The Spatial Universe ]
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end w-full z-20 relative">
        <div className="col-span-1 md:col-span-8">
          <h1 className="text-[10vw] md:text-[6vw] leading-[0.9] tracking-tighter uppercase font-bold text-white-soft flex flex-wrap gap-x-4 gap-y-2">
            {titleWords.map((word, i) => (
              <span key={i} className="block overflow-hidden pb-2">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 1.2,
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.2 + i * 0.1,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>
        
        <div className="col-span-1 md:col-span-4 flex flex-col items-start md:items-end pb-4 md:pb-6">
          <motion.p 
            initial={{ opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            animate={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl font-light max-w-sm text-left md:text-right text-white-soft/80 mb-8"
          >
            Cinematic portraiture & architectural photography. We capture the spaces between moments.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <a 
              href="#booking"
              className="group flex items-center gap-4 bg-white-soft text-black-near px-6 py-4 rounded-full hover:bg-gold-flash transition-colors duration-500"
            >
              <span className="uppercase tracking-widest text-sm font-medium">Book a session</span>
              <div className="w-8 h-8 rounded-full bg-black-near text-white-soft flex items-center justify-center group-hover:bg-white-soft group-hover:text-black-near transition-colors duration-500">
                <ArrowDownRight className="w-4 h-4 group-hover:-rotate-45 transition-transform duration-500" />
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
