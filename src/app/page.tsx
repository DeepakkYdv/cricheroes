import FeaturedSection from "@/componsnts/home/FeaturedSection";
import HeroSection from "@/componsnts/home/HeroSection";
import JoinCricHeroesTeam from "@/componsnts/home/JoinCricket";
import StatsSection from "@/componsnts/home/StatsSection";
import StoreBanner from "@/componsnts/home/StoreBanner";
import TestimonialSection from "@/componsnts/home/TestimonialSection";
import WhyCricHeroes from "@/componsnts/home/WhyCricHeroes";
import Footer from "@/componsnts/layout/Footer";

export default function HomePage() {
  return (
    <main className="flex flex-col">
      <HeroSection />
      <WhyCricHeroes />
      <StatsSection />
      <StoreBanner />
      <TestimonialSection />
      <FeaturedSection />
      <JoinCricHeroesTeam/>
      <Footer/>
    </main>
  );
}
