import { Metadata } from 'next';
import AboutSection from '@/components/AboutSection';

export const metadata: Metadata = {
  title: 'About Us | PhysioHeal Patna - Best Physiotherapy Clinic in Patna',
  description: 'Learn about PhysioHeal Patna - our mission, vision, and expert team of physiotherapists in Patna dedicated to your health and well-being.',
};

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-teal-50 to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About PhysioHeal Patna</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our story, mission, and the dedicated team behind Patna&apos;s leading physiotherapy clinic
          </p>
        </div>
      </section>

      <AboutSection />
    </>
  );
}
