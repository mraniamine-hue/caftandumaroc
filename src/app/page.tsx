import HeroSection from "@/components/home/HeroSection";
import FeaturedProfiles from "@/components/home/FeaturedProfiles";
import CategoriesSection from "@/components/home/CategoriesSection";
import MagazineSection from "@/components/home/MagazineSection";
import EventsSection from "@/components/home/EventsSection";
import JoinSection from "@/components/home/JoinSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProfiles />
      <CategoriesSection />
      <EventsSection />
      <MagazineSection />
      <JoinSection />
    </>
  );
}
