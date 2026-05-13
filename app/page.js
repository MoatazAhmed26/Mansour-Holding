import Header from '@/components/layout/Header';
import HeroVideo from '@/components/sections/HeroVideo';
import CompanyIntro from '@/components/sections/CompanyIntro';
import GrowthSection from '@/components/sections/GrowthSection';
import StatsBar from '@/components/sections/StatsBar';
import SectorsGrid from '@/components/sections/SectorsGrid';
import Timeline from '@/components/sections/Timeline';
import LeadershipWords from '@/components/sections/LeadershipWords';
import MediaCenter from '@/components/sections/MediaCenter';
import BrandsMarquee from '@/components/sections/BrandsMarquee';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <div className="bg-brand-black text-white font-cairo">
      <Header />
      <main>
        <HeroVideo />
        <CompanyIntro />
        <GrowthSection />
        <StatsBar />
        <SectorsGrid />
        <Timeline />
        <LeadershipWords />
        <MediaCenter />
        <BrandsMarquee />
      </main>
      <Footer />
    </div>
  );
}
