import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";

const categories = ["All", "Portraits", "Weddings", "Corporate", "Kids"];

const portfolioItems = [
  { id: 1, category: "Portraits", src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop", aspect: "aspect-[3/4]", gear: "Sony A7IV • 50mm f/1.2 • Profoto B10" },
  { id: 2, category: "Weddings", src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop", aspect: "aspect-[4/3]", gear: "Canon R5 • 35mm f/1.4 • Natural Light" },
  { id: 3, category: "Corporate", src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop", aspect: "aspect-square", gear: "Sony A7IV • 85mm f/1.4 • Godox AD600" },
  { id: 4, category: "Portraits", src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop", aspect: "aspect-[16/9]", gear: "Medium Format • 110mm • Studio Strobes" },
  { id: 5, category: "Kids", src: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=1200&auto=format&fit=crop", aspect: "aspect-[3/4]", gear: "Nikon Z9 • 50mm f/1.8 • Continuous Light" },
  { id: 6, category: "Weddings", src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop", aspect: "aspect-[3/5]", gear: "Sony A7SIII • 24mm f/1.4 • Ambient" },
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<typeof portfolioItems[0] | null>(null);

  const filteredItems = activeCategory === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  const handleBook = (category: string) => {
    const text = `Hi Everyday Studios, I was looking at your ${category} portfolio. I want to book a shoot with a similar aesthetic.`;
    window.open(`https://wa.me/2348170253496?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="bg-black-near min-h-screen pt-32 pb-24 relative">
      <div className="px-4 md:px-12 mb-16">
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-8xl uppercase tracking-tighter"
        >
          The Work
        </motion.h1>
      </div>

      <div className="flex flex-col md:flex-row px-4 md:px-12 gap-12">
        {/* Sticky Sidebar Filter */}
        <div className="w-full md:w-1/4 lg:w-1/5 relative">
          <div className="md:sticky md:top-32 flex flex-row md:flex-col gap-4 overflow-x-auto no-scrollbar pb-4 md:pb-0">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`text-left uppercase tracking-widest text-sm whitespace-nowrap transition-colors duration-300 ${activeCategory === category ? "text-gold-flash font-bold" : "text-white-soft/50 hover:text-white-soft"}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="w-full md:w-3/4 lg:w-4/5 grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                layoutId={`image-${item.id}`}
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedImage(item)}
                className={`relative overflow-hidden cursor-pointer group ${item.aspect}`}
                data-cursor="viewfinder"
              >
                <img
                  src={item.src}
                  alt={item.category}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black-near/90 backdrop-blur-md p-4 md:p-12"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 md:top-12 md:right-12 z-[110] text-white-soft/50 hover:text-white-soft transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="w-full h-full flex flex-col md:flex-row gap-8 items-center justify-center">
              <motion.div
                layoutId={`image-${selectedImage.id}`}
                className={`w-full md:w-2/3 h-2/3 md:h-full relative ${selectedImage.aspect} max-h-[80vh]`}
              >
                <img
                  src={selectedImage.src}
                  alt="Selected"
                  className="w-full h-full object-contain"
                />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.3 }}
                className="w-full md:w-1/3 flex flex-col items-start gap-6"
              >
                <div className="text-xs uppercase tracking-widest text-gold-flash">The Setup</div>
                <p className="text-xl md:text-3xl font-light leading-snug">
                  {selectedImage.gear}
                </p>
                <button
                  onClick={() => handleBook(selectedImage.category)}
                  className="group flex items-center gap-4 bg-white-soft text-black-near px-6 py-4 rounded-full hover:bg-gold-flash transition-colors duration-500 mt-8"
                >
                  <span className="uppercase tracking-widest text-sm font-medium">Book a Session Like This</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
