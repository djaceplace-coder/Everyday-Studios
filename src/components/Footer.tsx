import { motion } from "motion/react";

export function Footer() {
  return (
    <footer className="relative py-24 px-4 md:px-12 bg-black-near z-10 border-t border-white-soft/10 overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-24">
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-white-soft/50">Location</span>
          <span className="text-lg">Abuja, Nigeria</span>
        </div>
        
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-white-soft/50">Contact</span>
          <a href="mailto:hello@everydaystudios.com" className="text-lg hover:text-gold-flash transition-colors">hello@everydaystudios.com</a>
        </div>
        
        <div className="flex gap-8">
          {["Instagram", "Twitter", "Behance"].map((social) => (
            <a 
              key={social} 
              href={`#${social.toLowerCase()}`}
              className="text-xs uppercase tracking-widest hover:text-gold-flash transition-colors"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
      
      <div className="w-full relative flex items-center justify-center pt-12 border-t border-white-soft/10">
        <div className="overflow-hidden">
          <motion.div 
            initial={{ y: "100%", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4 text-white-soft/40 uppercase tracking-[0.3em] text-xs md:text-sm"
          >
            <span className="h-[1px] w-12 bg-white-soft/20" />
            Imagined by Junestudio
            <span className="h-[1px] w-12 bg-white-soft/20" />
          </motion.div>
        </div>
      </div>
      
      {/* Huge subtle text in background of footer */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.02] select-none">
        <span className="text-[20vw] font-bold tracking-tighter leading-none whitespace-nowrap">EVERYDAY</span>
      </div>

      <motion.a
        href={`https://wa.me/2348170253496?text=${encodeURIComponent("Hi Everyday Studios, I'm reaching out directly from your website to discuss a project.")}`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-8 right-8 z-[100] flex items-center justify-center w-14 h-14 bg-gold-flash text-black-near rounded-full shadow-lg hover:scale-110 hover:bg-white-soft transition-all duration-300"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path fillRule="evenodd" d="M4.804 21.644A6.707 6.707 0 006 21.75a6.721 6.721 0 003.583-1.029c.774.182 1.584.279 2.417.279 5.322 0 9.75-3.97 9.75-9 0-5.03-4.428-9-9.75-9s-9.75 3.97-9.75 9c0 2.409 1.025 4.587 2.674 6.192.232.226.277.428.254.543a3.73 3.73 0 01-.814 1.686.75.75 0 00.44 1.223zM8.25 10.875a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25zM10.875 12a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0zm4.875-1.125a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25z" clipRule="evenodd" />
        </svg>
      </motion.a>
    </footer>
  );
}
