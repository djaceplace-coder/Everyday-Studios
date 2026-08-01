import { useRef, useEffect } from "react";
import gsap from "gsap";

const clients = [
  "VOGUE", "GQ", "NIKE", "LVMH", "PORSCHE", "BALENCIAGA",
  "VOGUE", "GQ", "NIKE", "LVMH", "PORSCHE", "BALENCIAGA",
];

export function ClientMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!containerRef.current) return;
    
    const track = containerRef.current.querySelector('.marquee-track') as HTMLElement;
    
    // We clone the track content to make it seamless
    const content = track.innerHTML;
    track.innerHTML = content + content;
    
    gsap.to(track, {
      xPercent: -50,
      ease: "none",
      duration: 20,
      repeat: -1,
    });
    
  }, []);

  return (
    <section className="py-24 bg-black-near relative z-10 border-y border-white-soft/10 overflow-hidden flex items-center">
      <div className="absolute left-0 w-32 h-full bg-gradient-to-r from-black-near to-transparent z-20 pointer-events-none" />
      <div className="absolute right-0 w-32 h-full bg-gradient-to-l from-black-near to-transparent z-20 pointer-events-none" />
      
      <div ref={containerRef} className="w-full flex whitespace-nowrap overflow-hidden">
        <div className="marquee-track flex gap-16 items-center px-8">
          {clients.map((client, i) => (
            <span key={i} className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white-soft/20">
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
