import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Award, Users, Building2 } from 'lucide-react';

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="about"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" 
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #fe4a0f 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative z-10 w-full px-6 sm:px-8 lg:px-16 xl:px-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div 
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src="/images/about-workers.jpg"
                  alt="Construction team"
                  className="w-full h-[500px] object-cover transition-transform duration-700 hover:scale-105"
                />
                {/* Orange overlay on hover */}
                <div className="absolute inset-0 bg-[#fe4a0f]/0 hover:bg-[#fe4a0f]/10 transition-colors duration-500" />
              </div>

              {/* Experience Badge */}
              <div 
                className={`absolute -bottom-6 -right-6 bg-[#fe4a0f] text-white p-8 rounded-2xl shadow-xl animate-float transition-all duration-1000 delay-500 ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                }`}
              >
                <div className="text-5xl font-bold" style={{ fontFamily: 'Oswald' }}>25+</div>
                <div className="text-white/90 text-sm">Years of<br/>Excellence</div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[#fe4a0f]/30 rounded-lg -z-10" />
              <div className="absolute -bottom-4 left-1/4 w-16 h-16 bg-[#fe4a0f]/10 rounded-full -z-10" />
            </div>
          </div>

          {/* Content Side */}
          <div 
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            {/* Section Label */}
            <div className="inline-flex items-center gap-2 text-[#fe4a0f] font-semibold mb-4">
              <div className="w-8 h-0.5 bg-[#fe4a0f]" />
              <span className="uppercase tracking-wider text-sm">About Us</span>
            </div>

            <h2 
              className="text-4xl lg:text-5xl font-bold text-[#052442] mb-6 leading-tight"
              style={{ fontFamily: 'Oswald' }}
            >
              Who We <span className="text-[#fe4a0f]">Are</span>
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              With over two decades of experience, we don't just build structures; we craft 
              legacies. Our team of visionary architects and engineers work in harmony to 
              deliver spaces that inspire and stand the test of time.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              From custom homes that reflect your personality to outdoor sanctuaries like 
              gazebos and pergolas that extend your living space, we bring the same level 
              of dedication and craftsmanship to every project. Our commitment to quality 
              materials, innovative design, and sustainable practices has made us a trusted 
              name in construction.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-[#fe4a0f]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-[#fe4a0f]" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#052442]">Award Winning</h4>
                  <p className="text-sm text-gray-500">Recognized excellence</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-[#fe4a0f]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-[#fe4a0f]" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#052442]">Expert Team</h4>
                  <p className="text-sm text-gray-500">Skilled professionals</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-[#fe4a0f]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-6 h-6 text-[#fe4a0f]" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#052442]">Quality First</h4>
                  <p className="text-sm text-gray-500">Premium materials</p>
                </div>
              </div>
            </div>

            <Button 
              className="bg-[#052442] hover:bg-[#0a3a5c] text-white px-8 py-6 text-lg font-semibold rounded-lg group"
            >
              Learn More About Us
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
