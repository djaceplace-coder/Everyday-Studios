import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/studio", label: "Studio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export function Navigation() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-full z-[60] p-6 md:p-12 mix-blend-difference text-white-soft pointer-events-none"
      >
        <div className="flex justify-between items-center w-full pointer-events-auto">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold tracking-widest uppercase hover:text-gold-flash transition-colors duration-300">
            Everyday
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "text-xs uppercase tracking-widest transition-colors duration-300 relative",
                  location.pathname === link.href ? "text-white-soft" : "text-white-soft/50 hover:text-white-soft"
                )}
              >
                {link.label}
                {location.pathname === link.href && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -bottom-2 left-0 w-full h-[1px] bg-gold-flash"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/2348170253496"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block text-xs uppercase tracking-widest bg-white-soft text-black-near px-4 py-2 rounded-full hover:bg-gold-flash transition-colors duration-300"
            >
              Book Now
            </a>
            <button 
              className="md:hidden text-white-soft hover:text-gold-flash transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-black-near flex flex-col items-center justify-center gap-8"
          >
            {links.map((link, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + (i * 0.1), duration: 0.5 }}
                key={link.href}
              >
                <Link
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "text-3xl uppercase tracking-widest transition-colors duration-300",
                    location.pathname === link.href ? "text-gold-flash" : "text-white-soft"
                  )}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + (links.length * 0.1), duration: 0.5 }}
              className="mt-8"
            >
              <a
                href="https://wa.me/2348170253496"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-widest bg-white-soft text-black-near px-8 py-4 rounded-full hover:bg-gold-flash transition-colors duration-300"
              >
                Book Now
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
