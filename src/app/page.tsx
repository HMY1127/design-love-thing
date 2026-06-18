import LenisProvider from '@/components/LenisProvider';
import SiteHeader from '@/components/SiteHeader';
import HeroSection from '@/components/HeroSection';
import WhoWeAreSection from '@/components/WhoWeAreSection';
import FeaturesPills from '@/components/FeaturesPills';
import PreviewIntro from '@/components/PreviewIntro';
import ProjectsShowcase from '@/components/ProjectsShowcase';
import ServicesSection from '@/components/ServicesSection';
import CtaSection from '@/components/CtaSection';
import HowWeDoSection from '@/components/HowWeDoSection';
import SiteFooter from '@/components/SiteFooter';
import CustomCursor from '@/components/CustomCursor';

export default function Home() {
  return (
    <LenisProvider>
      <CustomCursor />
      <SiteHeader />
      <main>
        <HeroSection />
        <WhoWeAreSection />
        <FeaturesPills />
        <PreviewIntro />
        <ProjectsShowcase />
        <ServicesSection />
        <CtaSection />
        <HowWeDoSection />
        <SiteFooter />
      </main>
    </LenisProvider>
  );
}
