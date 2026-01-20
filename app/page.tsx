import Hero from '@/components/Hero';
import ServicesPreview from '@/components/ServicesPreview';
import InfoSection from '@/components/InfoSection';
import Testimonials from '@/components/Testimonials';
import CTASection from '@/components/CTASection';

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <InfoSection />
      <Testimonials />
      <CTASection />
    </>
  );
}
