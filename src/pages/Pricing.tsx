import { motion } from "motion/react";
import { useState, useRef, MouseEvent } from "react";
import { ArrowRight, Image as ImageIcon, Video, Box } from "lucide-react";

export function Pricing() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    setSliderPosition((x / rect.width) * 100);
  };

  const handleBook = (pkgTitle: string) => {
    const text = `Hi Everyday Studios! I am interested in the ${pkgTitle} package.`;
    window.open(`https://wa.me/2348170253496?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="bg-black-near min-h-screen pt-32 pb-24 relative overflow-hidden">
      {/* Hero */}
      <section className="px-4 md:px-12 mb-24">
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-8xl lg:text-[10vw] uppercase tracking-tighter leading-none"
        >
          Invest in <br />
          Your Image
        </motion.h1>
      </section>

      {/* Corporate Headshots - Before/After Slider */}
      <section className="py-24 px-4 md:px-12 max-w-6xl mx-auto border-t border-white-soft/10">
        <div className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h2 className="text-4xl uppercase tracking-tighter mb-4">Corporate Headshots</h2>
            <p className="text-white-soft/60 font-light">Flawless, high-end retouching as standard.</p>
          </div>
          <button
            onClick={() => handleBook("Corporate Headshots")}
            className="flex items-center gap-4 bg-white-soft text-black-near px-6 py-3 rounded-full hover:bg-gold-flash transition-colors duration-500 shrink-0"
          >
            <span className="uppercase tracking-widest text-xs font-bold">Book from ₦150,000</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative w-full h-[60vh] md:h-[80vh] rounded-2xl overflow-hidden cursor-ew-resize select-none"
        >
          {/* After Image (Base) */}
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2000&auto=format&fit=crop" 
            alt="After Retouching" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute top-6 right-6 bg-black-near/50 backdrop-blur-md px-4 py-2 rounded-full text-xs uppercase tracking-widest border border-white-soft/10">
            Retouched
          </div>
          
          {/* Before Image (Clipped) */}
          <div 
            className="absolute inset-0 w-full h-full object-cover overflow-hidden pointer-events-none grayscale-[0.8] contrast-75"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2000&auto=format&fit=crop" 
              alt="Before Retouching" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute top-6 left-6 bg-black-near/50 backdrop-blur-md px-4 py-2 rounded-full text-xs uppercase tracking-widest border border-white-soft/10">
              Raw Output
            </div>
          </div>

          {/* Slider line */}
          <div 
            className="absolute top-0 bottom-0 w-[2px] bg-white-soft pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white-soft rounded-full flex items-center justify-center border-4 border-black-near">
              <div className="flex gap-1">
                <div className="w-[1px] h-3 bg-black-near" />
                <div className="w-[1px] h-3 bg-black-near" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wedding Coverage */}
      <section className="py-24 px-4 md:px-12 bg-white-soft text-black-near">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
            <h2 className="text-4xl md:text-6xl uppercase tracking-tighter">Wedding Coverage</h2>
            <button
              onClick={() => handleBook("Wedding Coverage")}
              className="flex items-center gap-4 bg-black-near text-white-soft px-6 py-3 rounded-full hover:bg-gold-flash hover:text-black-near transition-colors duration-500 shrink-0"
            >
              <span className="uppercase tracking-widest text-xs font-bold">Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Pre-Wedding", desc: "Studio or location shoot. 3 outfit changes, 40 retouched high-res images, and an engagement frame." },
              { title: "The Main Event", desc: "Up to 12 hours of coverage. Two primary shooters, one lighting assistant. Unlimited edited images." },
              { title: "The Deliverables", desc: "Premium handcrafted Italian leather photobook, custom engraved USB drive, and an online gallery." }
            ].map((col, i) => (
              <div key={i} className="flex flex-col gap-4 border-t border-black-near/10 pt-6">
                <span className="text-xs uppercase tracking-widest font-bold">0{i + 1}</span>
                <h3 className="text-2xl uppercase tracking-tight">{col.title}</h3>
                <p className="text-black-near/70 font-light leading-relaxed">{col.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables Animation (Visual Breakdown) */}
      <section className="py-32 px-4 md:px-12 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl uppercase tracking-tighter mb-16 text-center">Standard Deliverables</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { icon: <ImageIcon className="w-8 h-8" />, title: "High-Res Digital", desc: "Delivered via private online gallery" },
            { icon: <Video className="w-8 h-8" />, title: "Behind The Scenes", desc: "Optional BTS video reels for social" },
            { icon: <Box className="w-8 h-8" />, title: "Physical Prints", desc: "Museum-grade archival prints available" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8, type: "spring" }}
              className="flex flex-col items-center gap-6 p-8 border border-white-soft/10 rounded-3xl bg-white-soft/5"
            >
              <div className="w-16 h-16 rounded-full bg-gold-flash text-black-near flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="text-xl uppercase tracking-widest">{item.title}</h3>
              <p className="text-white-soft/60 font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
