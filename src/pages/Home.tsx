import { Hero } from "@/components/Hero";
import { StudioEthos } from "@/components/StudioEthos";
import { StudioPanorama } from "@/components/StudioPanorama";
import { Gallery } from "@/components/Gallery";
import { SpaceRentalSplit } from "@/components/SpaceRentalSplit";
import { ClientMarquee } from "@/components/ClientMarquee";
import { BookingCalendar } from "@/components/BookingCalendar";

export function Home() {
  return (
    <>
      <Hero />
      <StudioEthos />
      <StudioPanorama />
      <Gallery />
      <SpaceRentalSplit />
      <ClientMarquee />
      <BookingCalendar />
    </>
  );
}
