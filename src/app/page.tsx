import HeroSection from '@/components/home/HeroSection';
import PhilosophySection from '@/components/home/PhilosophySection';
import CategoryShowcase from '@/components/home/CategoryShowcase';
import BrandServices from '@/components/home/BrandServices';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import InspirationSection from '@/components/home/InspirationSection';
import BrandStatement from '@/components/home/BrandStatement';
import ShowroomTeaser from '@/components/home/ShowroomTeaser';

export default function Home() {
  return (
    <>
      <HeroSection />
      <PhilosophySection />
      <CategoryShowcase />
      <BrandServices />
      <FeaturedProducts />
      <InspirationSection />
      <BrandStatement />
      <ShowroomTeaser />
    </>
  );
}
