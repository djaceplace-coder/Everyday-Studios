import { Outlet } from "react-router-dom";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { GrainOverlay } from "@/components/GrainOverlay";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function Layout() {
  return (
    <SmoothScroll>
      <ScrollToTop />
      <GrainOverlay />
      <CustomCursor />
      <Navigation />
      
      <main className="bg-black-near min-h-screen selection:bg-gold-flash selection:text-black-near">
        <Outlet />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
