import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { StudioPanorama } from "@/components/StudioPanorama";

const amenities = [
  "Makeup & Styling Station",
  "Fully Air Conditioned",
  "Massive Infinity Wall",
  "Tethering Monitors",
  "Premium Audio System",
  "Private Dressing Room"
];

const packages = [
  { id: "hourly", title: "Hourly Rate", hours: "2", price: "₦50,000", details: "Minimum of 2 hours. Includes access to infinity wall and basic continuous lighting." },
  { id: "half", title: "Half Day (4 Hrs)", hours: "4", price: "₦180,000", details: "Includes 2 Profoto strobes, color gels, and a dedicated studio assistant." },
  { id: "full", title: "Full Day (8 Hrs)", hours: "8", price: "₦320,000", details: "Exclusive use of the entire space. Full lighting grid, tethering setup, and complimentary refreshments." }
];

export function Studio() {
  const [openPackage, setOpenPackage] = useState<string | null>(null);

  const handleBook = (hours: string) => {
    const text = `Hi, I'd like to rent the Garki studio space for ${hours} hours. Let me know the availability.`;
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
          Walk In <br />
          Before You <br />
          Walk In
        </motion.h1>
      </section>

      {/* 360 Panorama Expansion */}
      <StudioPanorama />

      {/* Amenities */}
      <section className="py-24 px-4 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 border-b border-white-soft/10">
        <div>
          <h2 className="text-3xl uppercase tracking-tighter mb-8">The Amenities</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-4">
          {amenities.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="flex items-center gap-4"
            >
              <div className="w-8 h-8 rounded-full border border-white-soft/20 flex items-center justify-center text-gold-flash">
                <Check className="w-4 h-4" />
              </div>
              <span className="text-white-soft/80 font-light">{item}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Rental Packages (Accordion) */}
      <section className="py-24 px-4 md:px-12 max-w-5xl mx-auto border-b border-white-soft/10">
        <h2 className="text-3xl uppercase tracking-tighter mb-16 text-center">Rental Packages</h2>
        
        <div className="flex flex-col gap-4">
          {packages.map((pkg) => {
            const isOpen = openPackage === pkg.id;
            return (
              <div key={pkg.id} className="border border-white-soft/10 rounded-2xl overflow-hidden bg-white-soft/5 backdrop-blur-sm">
                <button
                  onClick={() => setOpenPackage(isOpen ? null : pkg.id)}
                  className="w-full px-8 py-6 flex justify-between items-center text-left hover:bg-white-soft/5 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8">
                    <span className="text-xl md:text-2xl uppercase tracking-widest">{pkg.title}</span>
                    <span className="text-gold-flash font-light">{pkg.price}</span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-6 h-6 text-white-soft/50" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-8 overflow-hidden"
                    >
                      <div className="pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-t border-white-soft/10 pt-6">
                        <p className="text-white-soft/70 font-light max-w-md">
                          {pkg.details}
                        </p>
                        <button
                          onClick={() => handleBook(pkg.hours)}
                          className="flex items-center gap-4 bg-gold-flash text-black-near px-6 py-3 rounded-full hover:bg-white-soft transition-colors duration-500 shrink-0"
                        >
                          <span className="uppercase tracking-widest text-xs font-bold">Secure Your Slot</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* The Rules */}
      <section className="py-24 px-4 md:px-12 flex items-center justify-center">
        <div className="max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-xs uppercase tracking-[0.3em] text-white-soft/50 mb-12">The Rules of the Space</h2>
            <p className="text-2xl md:text-4xl font-light leading-snug text-white-soft/80">
              Respect the equipment. Keep the infinity wall pristine. Leave the studio exactly as you found it. Overtime is billed strictly at standard hourly rates. Create something extraordinary.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
