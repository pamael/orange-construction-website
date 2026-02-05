import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      ref={heroRef}
      id="home"
      className="relative min-h-screen w-full overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div 
        className={`absolute inset-0 transition-transform transition-duration-[1.4s] ease-out ${
          isLoaded ? 'scale-100' : 'scale-110'
        }`}
      >
        <img
          src="/images/hero-house.jpg"
          alt="Modern luxury home"
          className="w-full h-full object-cover"
        />
        {/* Orange Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#052442]/90 via-[#052442]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#fe4a0f]/20 via-transparent to-transparent" />
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 right-20 w-64 h-64 border border-[#fe4a0f]/20 rounded-full animate-float opacity-30" />
      <div className="absolute bottom-40 right-40 w-32 h-32 border border-white/10 rounded-full animate-float opacity-20" style={{ animationDelay: '1s' }} />

      {/* Large Background Text */}
      <div 
        className={`absolute top-1/2 left-0 -translate-y-1/2 text-[12rem] font-bold text-white/[0.03] whitespace-nowrap pointer-events-none select-none transition-opacity duration-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ fontFamily: 'Oswald' }}
      >
        BUILDING
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="w-full px-6 sm:px-8 lg:px-16 xl:px-24 py-20">
          <div className="max-w-2xl">
            {/* Badge */}
            <div 
              className={`inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              <span className="w-2 h-2 bg-[#fe4a0f] rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">Premium Construction Services</span>
            </div>

            {/* Main Heading */}
            <h1 
              className={`text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.4s', fontFamily: 'Oswald' }}
            >
              Building Your{' '}
              <span className="text-gradient-orange">Vision</span>
            </h1>

            {/* Subheading */}
            <p 
              className={`text-lg sm:text-xl text-white/80 leading-relaxed mb-8 max-w-xl transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.6s' }}
            >
              We transform architectural dreams into concrete reality. From stunning homes 
              to elegant outdoor features like gazebos, precision engineering meets artistic design.
            </p>

            {/* CTAs */}
            <div 
              className={`flex flex-wrap gap-4 transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.8s' }}
            >
              <Button 
                onClick={() => scrollToSection('projects')}
                className="bg-[#fe4a0f] hover:bg-[#d43a08] text-white px-8 py-6 text-lg font-semibold rounded-lg group transition-all duration-300 hover:shadow-lg hover:shadow-[#fe4a0f]/30"
              >
                Explore Our Work
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                onClick={() => scrollToSection('about')}
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold rounded-lg group"
              >
                <Play className="mr-2 w-5 h-5" />
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div 
              className={`grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/10 transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '1s' }}
            >
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-[#fe4a0f]" style={{ fontFamily: 'Oswald' }}>25+</div>
                <div className="text-white/60 text-sm mt-1">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-[#fe4a0f]" style={{ fontFamily: 'Oswald' }}>500+</div>
                <div className="text-white/60 text-sm mt-1">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-[#fe4a0f]" style={{ fontFamily: 'Oswald' }}>98%</div>
                <div className="text-white/60 text-sm mt-1">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Orange Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
