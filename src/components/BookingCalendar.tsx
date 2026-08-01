import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function BookingCalendar() {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [isHovering, setIsHovering] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const { monthName, year, daysInMonth, emptyStart, currentDay } = useMemo(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const currentDay = today.getDate();
    
    const firstDayOfMonth = new Date(year, month, 1);
    const startingDayOfWeek = firstDayOfMonth.getDay();
    
    const lastDayOfMonth = new Date(year, month + 1, 0);
    const daysInMonth = lastDayOfMonth.getDate();
    
    const monthName = firstDayOfMonth.toLocaleString('default', { month: 'long' });
    
    return {
      monthName,
      year,
      daysInMonth,
      emptyStart: Array.from({ length: startingDayOfWeek }, (_, i) => i),
      currentDay
    };
  }, []);

  const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const handleBook = () => {
    if (!selectedDate) return;
    setIsAnimating(true);
  };

  return (
    <section id="booking" className="py-32 px-4 md:px-12 bg-black-near relative z-10 flex flex-col md:flex-row gap-12 md:gap-24 items-center">
      <div className="w-full md:w-1/2 flex flex-col items-start">
        <div className="overflow-hidden mb-6">
          <motion.h2 
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl uppercase tracking-tighter"
          >
            Reserve Your<br/>Session
          </motion.h2>
        </div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-white-soft/60 font-light max-w-md text-lg mb-12"
        >
          Select a date to begin your booking. All reservations are coordinated directly through our studio manager.
        </motion.p>
        
        <AnimatePresence mode="popLayout">
          {selectedDate && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={isAnimating ? { scale: 0.95, opacity: 0.8 } : { opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              onClick={handleBook}
              onAnimationComplete={() => {
                if (isAnimating && selectedDate) {
                  const message = `Hi, I checked your online calendar. Is ${monthName} ${selectedDate} still available for a shoot?`;
                  const whatsappUrl = `https://wa.me/2348170253496?text=${encodeURIComponent(message)}`;
                  window.open(whatsappUrl, "_blank");
                  setIsAnimating(false);
                }
              }}
              className="group flex items-center gap-4 bg-gold-flash text-black-near px-8 py-4 rounded-full hover:bg-white-soft transition-colors duration-500"
            >
              <span className="uppercase tracking-widest text-sm font-medium">Confirm via WhatsApp</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full md:w-1/2 bg-white-soft/5 p-8 md:p-12 rounded-3xl border border-white-soft/10 backdrop-blur-sm"
      >
        <div className="flex justify-between items-center mb-8 pb-8 border-b border-white-soft/10">
          <span className="text-2xl font-light uppercase tracking-widest">{monthName} {year}</span>
          <CalendarIcon className="w-5 h-5 text-gold-flash" />
        </div>
        
        <div className="grid grid-cols-7 gap-2 mb-4 text-center">
          {days.map(day => (
            <div key={day} className="text-xs uppercase tracking-widest text-white-soft/40 py-2">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-2">
          {emptyStart.map(i => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}
          
          {dates.map(date => {
            const isSelected = selectedDate === date;
            const isPast = date < currentDay;
            
            return (
              <button
                key={date}
                onClick={() => !isPast && setSelectedDate(date)}
                onMouseEnter={() => !isPast && setIsHovering(date)}
                onMouseLeave={() => setIsHovering(null)}
                disabled={isPast}
                className={cn(
                  "aspect-square flex items-center justify-center rounded-full text-sm transition-all duration-300 relative",
                  isPast ? "text-white-soft/20 cursor-not-allowed" : "hover:text-black-near hover:bg-white-soft cursor-pointer",
                  isSelected ? "bg-gold-flash text-black-near" : "text-white-soft"
                )}
              >
                <span className="relative z-10">{date}</span>
                {isSelected && (
                  <motion.div 
                    layoutId="selected-date"
                    className="absolute inset-0 bg-gold-flash rounded-full z-0"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </motion.div>
    </section>
  );
}
