import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";

const team = [
  { 
    id: 1, 
    name: "Oluwaseun A.", 
    role: "Lead Photographer",
    portrait: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop",
    work: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop"
  },
  { 
    id: 2, 
    name: "Chioma E.", 
    role: "Creative Director",
    portrait: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop",
    work: "https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?q=80&w=1200&auto=format&fit=crop"
  }
];

const processSteps = [
  { title: "Consultation", desc: "We discuss your vision, outfits, and styling over a quick call." },
  { title: "The Shoot", desc: "A guided, relaxed session focusing on natural expressions." },
  { title: "Selection", desc: "You receive a watermarked gallery to select your favorites within 24 hours." },
  { title: "Retouching", desc: "High-end skin and color grading applied to your selections." },
  { title: "Delivery", desc: "Final high-resolution images delivered via a private link." }
];

const faqs = [
  { q: "What is your turnaround time?", a: "Standard turnaround is 5-7 business days after you make your selections. Expedited delivery (48 hours) is available for a fee." },
  { q: "How many outfit changes are allowed?", a: "It depends on the package. Standard sessions allow 2 outfits, while premium sessions allow up to 4." },
  { q: "Do you provide makeup artists?", a: "We have an in-house MUA available as an add-on, or you can bring your own. Our studio has a dedicated makeup station." },
  { q: "Can I get the unedited RAW files?", a: "We do not release unedited RAW files as they do not represent our finished standard of work." }
];

export function About() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-black-near min-h-screen pt-32 pb-24 relative overflow-hidden">
      {/* Hero */}
      <section className="px-4 md:px-12 mb-24 text-center">
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-8xl lg:text-[10vw] uppercase tracking-tighter leading-none"
        >
          Behind <br />
          The Lens
        </motion.h1>
      </section>

      {/* The Photographers */}
      <section className="py-24 px-4 md:px-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {team.map((member, i) => (
            <motion.div 
              key={member.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              className="flex flex-col gap-6 group"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer" data-cursor="viewfinder">
                <img 
                  src={member.portrait} 
                  alt={member.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 group-hover:opacity-0"
                />
                <img 
                  src={member.work} 
                  alt={`${member.name} Work`} 
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 scale-105 group-hover:scale-100"
                />
              </div>
              <div className="flex justify-between items-end border-b border-white-soft/10 pb-4">
                <h3 className="text-3xl uppercase tracking-tighter">{member.name}</h3>
                <span className="text-white-soft/50 uppercase tracking-widest text-xs">{member.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* The Process */}
      <section className="py-24 px-4 md:px-12 bg-white-soft text-black-near">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl uppercase tracking-tighter mb-16 text-center">The Process</h2>
          
          <div className="flex flex-col gap-8">
            {processSteps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col md:flex-row gap-4 md:gap-12 items-start md:items-center py-6 border-b border-black-near/10 last:border-0"
              >
                <div className="text-gold-flash font-bold text-xl w-12 shrink-0">0{i + 1}</div>
                <h3 className="text-2xl uppercase tracking-widest w-64 shrink-0">{step.title}</h3>
                <p className="text-black-near/70 font-light text-lg">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-4 md:px-12 max-w-4xl mx-auto">
        <h2 className="text-4xl uppercase tracking-tighter mb-16 text-center">Frequently Asked Questions</h2>
        
        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={i} className="border border-white-soft/10 rounded-2xl overflow-hidden bg-white-soft/5 backdrop-blur-sm">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full px-8 py-6 flex justify-between items-center text-left hover:bg-white-soft/5 transition-colors"
                >
                  <span className="text-lg md:text-xl font-light">{faq.q}</span>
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
                      <div className="pb-8 pt-2">
                        <p className="text-white-soft/60 font-light leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Map Embed */}
      <section className="py-24 px-4 md:px-12">
        <div className="max-w-6xl mx-auto rounded-3xl overflow-hidden relative h-[50vh] bg-white-soft/5 border border-white-soft/10">
          <div className="absolute inset-0 grayscale contrast-125 opacity-70 pointer-events-none z-10"></div>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.1705646194486!2d7.4912959!3d9.0482594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e0b0a887dc741%3A0x6334a1a3ea4bf6d0!2sGarki%2C%20Abuja%2C%20Federal%20Capital%20Territory!5e0!3m2!1sen!2sng!4v1715093123456!5m2!1sen!2sng" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full relative z-0"
          ></iframe>
          
          <div className="absolute bottom-8 left-8 z-20 bg-black-near/80 backdrop-blur-md px-6 py-4 rounded-2xl border border-white-soft/10 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white-soft text-black-near flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="uppercase tracking-widest text-xs font-bold text-gold-flash">Location</div>
              <div className="font-light">Garki, Abuja, Nigeria</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
