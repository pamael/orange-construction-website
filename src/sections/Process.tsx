import { useEffect, useRef, useState } from 'react';
import { MessageSquare, PenTool, HardHat, Key } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Consultation',
    description: 'We begin by understanding your vision, needs, and budget. Our team visits your site and discusses every detail to ensure we capture your dream perfectly.',
    image: '/images/process-consultation.jpg',
    icon: MessageSquare
  },
  {
    id: 2,
    title: 'Design',
    description: 'Our architects create detailed blueprints and 3D visualizations. We refine every aspect until the design matches your vision exactly.',
    image: '/images/process-construction.jpg',
    icon: PenTool
  },
  {
    id: 3,
    title: 'Construction',
    description: 'Skilled craftsmen bring the design to life using premium materials. We maintain strict quality control and keep you updated throughout.',
    image: '/images/service-commercial.jpg',
    icon: HardHat
  },
  {
    id: 4,
    title: 'Handover',
    description: 'We conduct final inspections and walk you through your new space. Your dream becomes reality, backed by our satisfaction guarantee.',
    image: '/images/project-villa.jpg',
    icon: Key
  }
];

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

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

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % steps.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isVisible]);

  return (
    <section 
      ref={sectionRef}
      id="process"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" 
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fe4a0f' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 w-full px-6 sm:px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div 
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 text-[#fe4a0f] font-semibold mb-4">
            <div className="w-8 h-0.5 bg-[#fe4a0f]" />
            <span className="uppercase tracking-wider text-sm">How We Work</span>
            <div className="w-8 h-0.5 bg-[#fe4a0f]" />
          </div>
          <h2 
            className="text-4xl lg:text-5xl font-bold text-[#052442] mb-6"
            style={{ fontFamily: 'Oswald' }}
          >
            Our <span className="text-[#fe4a0f]">Process</span>
          </h2>
          <p className="text-lg text-gray-600">
            A streamlined approach to turning your dreams into reality. 
            Four simple steps to your perfect space.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Timeline Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2">
            <div 
              className="h-full bg-gradient-to-r from-[#fe4a0f] to-[#ff9a6c] transition-all duration-1000"
              style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
            />
          </div>

          {/* Steps */}
          <div className="grid lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index <= activeStep;
              const isCurrent = index === activeStep;

              return (
                <div 
                  key={step.id}
                  className={`relative transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                  onMouseEnter={() => setActiveStep(index)}
                >
                  {/* Step Card */}
                  <div className={`relative bg-white rounded-2xl p-6 shadow-lg border-2 transition-all duration-500 ${
                    isCurrent 
                      ? 'border-[#fe4a0f] shadow-xl shadow-[#fe4a0f]/10 scale-105' 
                      : 'border-transparent hover:border-[#fe4a0f]/30'
                  }`}>
                    {/* Step Number */}
                    <div className={`absolute -top-4 left-6 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm transition-all duration-500 ${
                      isActive ? 'bg-[#fe4a0f]' : 'bg-gray-300'
                    } ${isCurrent ? 'animate-pulse-glow' : ''}`}>
                      {step.id}
                    </div>

                    {/* Image */}
                    <div className="relative h-40 rounded-xl overflow-hidden mb-4">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t from-[#052442]/60 to-transparent transition-opacity duration-500 ${
                        isCurrent ? 'opacity-100' : 'opacity-0'
                      }`} />
                    </div>

                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 transition-all duration-500 ${
                      isActive ? 'bg-[#fe4a0f]' : 'bg-gray-100'
                    }`}>
                      <Icon className={`w-6 h-6 transition-colors duration-500 ${
                        isActive ? 'text-white' : 'text-gray-400'
                      }`} />
                    </div>

                    {/* Content */}
                    <h3 
                      className="text-xl font-bold text-[#052442] mb-2"
                      style={{ fontFamily: 'Oswald' }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Connector - Mobile */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center my-4">
                      <div className={`w-1 h-8 transition-colors duration-500 ${
                        isActive ? 'bg-[#fe4a0f]' : 'bg-gray-200'
                      }`} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Stats */}
        <div 
          className={`grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16 pt-16 border-t border-gray-200 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-[#fe4a0f] mb-1" style={{ fontFamily: 'Oswald' }}>2-4</div>
            <div className="text-gray-600 text-sm">Weeks Design Phase</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#fe4a0f] mb-1" style={{ fontFamily: 'Oswald' }}>100%</div>
            <div className="text-gray-600 text-sm">Transparency</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#fe4a0f] mb-1" style={{ fontFamily: 'Oswald' }}>24/7</div>
            <div className="text-gray-600 text-sm">Project Updates</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#fe4a0f] mb-1" style={{ fontFamily: 'Oswald' }}>5yr</div>
            <div className="text-gray-600 text-sm">Warranty</div>
          </div>
        </div>
      </div>
    </section>
  );
}
