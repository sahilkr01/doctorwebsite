import { Metadata } from 'next';
import ServicesPreview from '@/components/ServicesPreview';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Physiotherapy Services in Patna | PhysioHeal Patna',
  description: 'Explore our comprehensive physiotherapy services in Patna including sports rehabilitation, manual therapy, pain management, and more. Best physiotherapy in Patna.',
};

const ServiceDetails = () => {
  const detailedServices = [
    {
      id: 1,
      title: 'Orthopaedic Physiotherapy',
      description: 'Our orthopaedic physiotherapy focuses on treating musculoskeletal conditions affecting bones, joints, muscles, ligaments, and tendons. We help patients recover from fractures, joint replacements, arthritis, and sports injuries.',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
      features: [
        'Joint pain and stiffness treatment',
        'Post-fracture rehabilitation',
        'Arthritis management',
        'Post-surgical recovery',
        'Sports injury rehabilitation',
      ],
      duration: '45-60 minutes',
      price: 'Consultation Available',
    },
    {
      id: 2,
      title: 'Neuro Physiotherapy',
      description: 'Specialized neurological rehabilitation for patients with conditions affecting the brain, spinal cord, and nervous system. We help improve movement, balance, and daily function.',
      image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80',
      features: [
        'Stroke rehabilitation',
        'Parkinson\'s disease management',
        'Multiple sclerosis therapy',
        'Spinal cord injury recovery',
        'Balance and coordination training',
      ],
      duration: '45-60 minutes',
      price: 'Consultation Available',
    },
    {
      id: 3,
      title: 'Onco Physiotherapy',
      description: 'Compassionate care for cancer patients at all stages of treatment. We focus on managing side effects, reducing fatigue, and improving quality of life during and after cancer treatment.',
      image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&q=80',
      features: [
        'Fatigue management',
        'Lymphedema treatment',
        'Post-surgery rehabilitation',
        'Pain management',
        'Strength and mobility recovery',
      ],
      duration: '30-45 minutes',
      price: 'Consultation Available',
    },
    {
      id: 4,
      title: 'Paediatric Physiotherapy',
      description: 'Gentle, play-based therapy designed for infants, children, and adolescents. We address developmental delays, motor disorders, and childhood conditions with age-appropriate techniques.',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
      features: [
        'Developmental delay treatment',
        'Cerebral palsy management',
        'Motor skill development',
        'Postural correction',
        'Coordination and balance training',
      ],
      duration: '30-45 minutes',
      price: 'Consultation Available',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Service Details</h2>
          <p className="text-gray-600 mt-4">Learn more about what each service includes</p>
        </div>

        <div className="space-y-8">
          {detailedServices.map((service, index) => (
            <div
              key={service.id}
              className={`bg-white rounded-3xl shadow-lg overflow-hidden ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="lg:flex">
                <div className={`lg:w-2/3 p-8 lg:p-12 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-3">What&apos;s Included:</h4>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-gray-600">
                          <svg className="w-5 h-5 text-teal-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-4 items-center">
                    <div className="bg-gray-100 px-4 py-2 rounded-full">
                      <span className="text-gray-500 text-sm">Duration:</span>
                      <span className="text-gray-800 font-medium ml-1">{service.duration}</span>
                    </div>
                    <div className="bg-teal-100 px-4 py-2 rounded-full">
                      <span className="text-teal-700 font-semibold">{service.price}</span>
                    </div>
                  </div>
                </div>
                
                <div className={`lg:w-1/3 relative overflow-hidden ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="absolute inset-0">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-600/90 to-teal-500/70"></div>
                  </div>
                  <div className="relative p-8 lg:p-12 flex items-center justify-center min-h-[250px] lg:min-h-full">
                    <div className="text-center text-white">
                      <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                        <span className="text-4xl font-bold">{String(index + 1).padStart(2, '0')}</span>
                      </div>
                      <Link
                        href="/booking"
                        className="inline-flex items-center bg-white text-teal-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-teal-50 to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Comprehensive physiotherapy services tailored to your unique needs
          </p>
        </div>
      </section>

      <ServicesPreview showAll={true} />
      <ServiceDetails />

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Not Sure Which Service You Need?</h2>
          <p className="text-gray-600 mb-8">
            Book a consultation with our experts. We&apos;ll assess your condition and recommend the best treatment plan for you.
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center bg-teal-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-teal-700 transition-colors"
          >
            Book a Consultation
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
