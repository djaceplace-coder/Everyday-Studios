import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function SpaceRentalSplit() {
  return (
    <section className="relative min-h-[80vh] flex flex-col md:flex-row z-10 bg-black-near">
      <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white-soft/10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-4xl md:text-6xl uppercase tracking-tighter mb-8">
            Need the Space, <br className="hidden md:block"/>
            Not the <br className="hidden md:block"/>
            Photographer?
          </h2>
          <p className="text-white-soft/60 font-light max-w-md text-lg mb-12">
            A fully equipped, acoustically treated studio with an infinity wall, premium strobes, and a private dressing room.
          </p>
          <Link 
            to="/studio"
            className="group inline-flex items-center gap-4 bg-white-soft text-black-near px-8 py-4 rounded-full hover:bg-gold-flash transition-colors duration-500"
          >
            <span className="uppercase tracking-widest text-sm font-medium">Explore Rental</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>
      
      <div className="w-full md:w-1/2 relative min-h-[50vh] md:min-h-full overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          src="https://images.unsplash.com/photo-1622397815608-2586ca401272?q=80&w=2000&auto=format&fit=crop"
          alt="Studio Space"
          className="absolute inset-0 w-full h-full object-cover grayscale-[0.5]"
        />
      </div>
    </section>
  );
}
