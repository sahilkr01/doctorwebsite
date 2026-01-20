import Image from 'next/image';

const AboutSection = () => {
  const team = [
    {
      name: 'Dr. Aman Kumar Singh [PT]',
      role: 'Physiotherapist',
      specialization: 'BPT(HU), CSMT, CMT',
      experience: '',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&q=80',
    },
  ];

  const caseStudies = [
    {
      title: 'Marathon Runner Recovery',
      category: 'Sports Rehabilitation',
      challenge: 'Severe ACL tear with meniscus damage after a training accident',
      solution: 'Custom 6-month rehabilitation program with progressive strength training and proprioceptive exercises',
      outcome: 'Full recovery and successful completion of a marathon within 12 months',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
    },
    {
      title: 'Chronic Back Pain Relief',
      category: 'Pain Management',
      challenge: 'Persistent lower back pain for over 5 years affecting daily activities',
      solution: 'Combination of manual therapy, core strengthening, and ergonomic adjustments',
      outcome: 'Pain reduced by 90% and patient returned to active lifestyle',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
    },
    {
      title: 'Post-Stroke Mobility',
      category: 'Neurological Rehab',
      challenge: 'Limited mobility and balance issues following a stroke',
      solution: 'Intensive neurological physiotherapy with gait training and balance exercises',
      outcome: 'Regained independent walking ability within 4 months',
      image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&q=80',
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center mb-12 sm:mb-16 lg:mb-20">
          {/* Image */}
          <div className="relative order-1 lg:order-none">
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden aspect-square relative max-w-md mx-auto lg:max-w-none">
              <Image
                src="/clinic.jpeg"
                alt="PhysioHeal Clinic in Patna"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-2 lg:order-none">
            <span className="text-teal-600 font-semibold text-xs sm:text-sm uppercase tracking-wider">About Us</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4 sm:mb-6">
              Patna&apos;s Trusted Physiotherapy Clinic
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
              Founded in 2010, PhysioHeal has been at the forefront of physiotherapy care in Patna, 
              helping thousands of patients across Patna recover from injuries, manage chronic pain, and 
              improve their quality of life.
            </p>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
              Our state-of-the-art facility in Patna is equipped with the latest technology, and our 
              team of certified physiotherapists brings decades of combined experience. We 
              believe in treating not just the symptoms, but the whole person, ensuring 
              lasting recovery and prevention of future issues for patients throughout Patna.
            </p>

          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-12 sm:mb-16 lg:mb-20">
          <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 sm:p-8 rounded-2xl sm:rounded-3xl">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-teal-600 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
              <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Our Vision</h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              To be the leading physiotherapy center known for exceptional patient care, 
              innovative treatments, and a commitment to helping every patient achieve 
              their full physical potential.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 sm:p-8 rounded-2xl sm:rounded-3xl">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-600 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
              <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Our Mission</h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              To provide personalized, evidence-based physiotherapy care that empowers 
              patients to overcome physical challenges, prevent future injuries, and 
              enjoy a pain-free, active lifestyle.
            </p>
          </div>
        </div>

        {/* Team */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-teal-600 font-semibold text-xs sm:text-sm uppercase tracking-wider">Our Expert</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              Meet Our Physiotherapist
            </h2>
          </div>

          <div className="flex justify-center">
            {team.map((member, index) => (
              <div key={index} className="group text-center max-w-xs">
                <div className="w-32 h-32 sm:w-40 md:w-48 sm:h-40 md:h-48 mx-auto rounded-full overflow-hidden relative mb-4 sm:mb-6 group-hover:scale-105 transition-transform ring-4 sm:ring-6 ring-teal-100 shadow-xl">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">{member.name}</h3>
                <p className="text-teal-600 font-semibold text-sm sm:text-base lg:text-lg mt-1">{member.role}</p>
                <p className="text-gray-600 text-sm sm:text-base mt-2 font-medium">{member.specialization}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Case Studies */}
        <div>
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-teal-600 font-semibold text-xs sm:text-sm uppercase tracking-wider">Case Studies</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              Real Success Stories
            </h2>
            <p className="text-gray-600 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base">
              Discover how we&apos;ve helped our patients overcome challenges and achieve their recovery goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {caseStudies.map((study, index) => (
              <div 
                key={index} 
                className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="relative h-40 sm:h-48 overflow-hidden">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-teal-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                    {study.category}
                  </span>
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors">
                    {study.title}
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <svg className="w-4 h-4 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Challenge</span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{study.challenge}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <svg className="w-4 h-4 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                        <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Solution</span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{study.solution}</p>
                    </div>
                    <div className="pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-2 mb-1">
                        <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Outcome</span>
                      </div>
                      <p className="text-teal-700 text-sm font-medium leading-relaxed">{study.outcome}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
