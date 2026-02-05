import { useEffect, useRef, useState } from 'react';
import { Home, Building, Hammer, Trees } from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'Residential Construction',
    description: 'Custom homes built to your exact specifications. From modern minimalist designs to classic architectural styles, we create living spaces that reflect your unique vision and lifestyle.',
    image: '/images/service-residential.jpg',
    icon: Home,
    features: ['Custom Home Design', 'Luxury Villas', 'Smart Home Integration', 'Energy Efficient Builds']
  },
  {
    id: 2,
    title: 'Commercial Projects',
    description: 'Scale and precision for business needs. We deliver commercial spaces that combine functionality with impressive aesthetics, on time and within budget.',
    image: '/images/service-commercial.jpg',
    icon: Building,
    features: ['Office Buildings', 'Retail Spaces', 'Industrial Facilities', 'Mixed-Use Developments']
  },
  {
    id: 3,
    title: 'Renovation',
    description: 'Transform existing spaces into something extraordinary. Our renovation services breathe new life into outdated structures while preserving their character.',
    image: '/images/service-renovation.jpg',
    icon: Hammer,
    features: ['Kitchen Remodeling', 'Bathroom Upgrades', 'Room Additions', 'Structural Modifications']
  },
  {
    id: 4,
    title: 'Outdoor Features',
    description: 'Beautiful gazebos, pergolas, decks, and outdoor living spaces that extend your home into nature. Create your perfect outdoor sanctuary.',
    image: '/images/service-outdoor.jpg',
    icon: Trees,
    features: ['Custom Gazebos', 'Pergolas & Arbors', 'Decks & Patios', 'Outdoor Kitchens']
  }
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="services"
      className="relative py-24 lg:py-32 bg-[#f6f6f6] overflow-hidden"
    >
      {/* Orange Gradient Accent */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#fe4a0f] via-[#ff9a6c] to-[#fe4a0f]" />
      
      {/* Background Decoration */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#fe4a0f]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-64 h-64 bg-[#052442]/5 rounded-full blur-3xl" />

      <div className="relative z-10 w-full px-6 sm:px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div 
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 text-[#fe4a0f] font-semibold mb-4">
            <div className="w-8 h-0.5 bg-[#fe4a0f]" />
            <span className="uppercase tracking-wider text-sm">Our Services</span>
            <div className="w-8 h-0.5 bg-[#fe4a0f]" />
          </div>
          <h2 
            className="text-4xl lg:text-5xl font-bold text-[#052442] mb-6"
            style={{ fontFamily: 'Oswald' }}
          >
            Our <span className="text-[#fe4a0f]">Expertise</span>
          </h2>
          <p className="text-lg text-gray-600">
            From foundation to finish, we offer comprehensive construction services 
            tailored to bring your vision to life with precision and excellence.
          </p>
        </div>

        {/* Services Accordion */}
        <div 
          className={`flex flex-col lg:flex-row gap-4 h-auto lg:h-[600px] transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            const isActive = activeIndex === index;
            
            return (
              <div
                key={service.id}
                className={`relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-500 ease-out ${
                  isActive ? 'lg:flex-[3]' : 'lg:flex-1'
                }`}
                style={{
                  minHeight: '200px'
                }}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {/* Background Image */}
                <img
                  src={service.image}
                  alt={service.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                    isActive ? 'scale-100' : 'scale-110'
                  }`}
                />
                
                {/* Overlay */}
                <div className={`absolute inset-0 transition-all duration-500 ${
                  isActive 
                    ? 'bg-gradient-to-t from-[#052442]/95 via-[#052442]/70 to-[#052442]/30' 
                    : 'bg-gradient-to-t from-[#052442]/90 via-[#052442]/60 to-transparent'
                }`} />

                {/* Content */}
                <div className="relative h-full p-6 lg:p-8 flex flex-col justify-end">
                  {/* Icon */}
                  <div className={`w-14 h-14 bg-[#fe4a0f] rounded-xl flex items-center justify-center mb-4 transition-all duration-500 ${
                    isActive ? 'scale-110' : 'scale-100'
                  }`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Title - Always Visible */}
                  <h3 
                    className="text-xl lg:text-2xl font-bold text-white mb-2"
                    style={{ fontFamily: 'Oswald' }}
                  >
                    {service.title}
                  </h3>

                  {/* Description - Visible on Active */}
                  <div className={`overflow-hidden transition-all duration-500 ${
                    isActive ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <p className="text-white/80 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    
                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, idx) => (
                        <span 
                          key={idx}
                          className="px-3 py-1 bg-white/10 backdrop-blur-sm text-white/90 text-sm rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Orange Accent Line */}
                  <div className={`absolute bottom-0 left-0 h-1 bg-[#fe4a0f] transition-all duration-500 ${
                    isActive ? 'w-full' : 'w-0'
                  }`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div 
          className={`text-center mt-12 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-gray-600 mb-4">
            Need a custom solution? Let's discuss your project.
          </p>
          <a 
            href="#contact"
            className="inline-flex items-center gap-2 text-[#fe4a0f] font-semibold hover:gap-3 transition-all"
          >
            Get a Free Consultation
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
