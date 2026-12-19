import { PageMeta } from '../components/PageMeta';
import { HeroSection } from '../components/home/HeroSection';
import { IntroSection } from '../components/home/IntroSection';
import { FeaturedWorkSection } from '../components/home/FeaturedWorkSection';
import { ExpertiseSection } from '../components/home/ExpertiseSection';
import { JourneySection } from '../components/home/JourneySection';
import { LabPreviewSection } from '../components/home/LabPreviewSection';
import { ContactSection } from '../components/home/ContactSection';

export function HomePage() {
  return (
    <>
      <PageMeta
        title="Thandolwami Mashele | Cloud, AI & Cybersecurity"
        description="Explore the portfolio of Thandolwami Mashele, a BCom Information Systems (Cum Laude) graduate with experience and interests in cloud computing, cybersecurity, artificial intelligence and systems architecture."
      />
      <HeroSection />
      <IntroSection />
      <FeaturedWorkSection />
      <ExpertiseSection />
      <JourneySection />
      <LabPreviewSection />
      <ContactSection />
    </>
  );
}
