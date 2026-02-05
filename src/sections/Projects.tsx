import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin, Calendar, Maximize2 } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'The Horizon Villa',
    category: 'Residential',
    location: 'Beverly Hills, CA',
    year: '2024',
    image: '/images/project-villa.jpg',
    description: 'A stunning modern villa featuring floor-to-ceiling windows, infinity pool, and sustainable design elements.'
  },
  {
    id: 2,
    title: 'Urban Loft Complex',
    category: 'Commercial',
    location: 'Downtown Seattle, WA',
    year: '2023',
    image: '/images/project-loft.jpg',
    description: 'Mixed-use development combining retail spaces with luxury residential units in a revitalized industrial district.'
  },
  {
    id: 3,
    title: 'Sunset Gazebo',
    category: 'Outdoor Features',
    location: 'Napa Valley, CA',
    year: '2024',
    image: '/images/project-gazebo.jpg',
    description: 'Custom-built cedar gazebo with integrated lighting and heating, perfect for outdoor entertaining.'
  }
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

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
      id="projects"
      className="relative py-24 lg:py-32 bg-[#052442] overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#052442] via-[#0a3a5c] to-[#052442]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#fe4a0f]/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#fe4a0f]/10 rounded-full blur-3xl" />

      <div className="relative z-10 w-full px-6 sm:px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div 
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[#fe4a0f] font-semibold mb-4">
              <div className="w-8 h-0.5 bg-[#fe4a0f]" />
              <span className="uppercase tracking-wider text-sm">Portfolio</span>
            </div>
            <h2 
              className="text-4xl lg:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: 'Oswald' }}
            >
              Featured <span className="text-[#fe4a0f]">Projects</span>
            </h2>
            <p className="text-lg text-white/70">
              Explore our portfolio of exceptional homes and outdoor spaces 
              that showcase our commitment to excellence.
            </p>
          </div>
          <Button 
            className="mt-6 lg:mt-0 bg-transparent border-2 border-[#fe4a0f] text-[#fe4a0f] hover:bg-[#fe4a0f] hover:text-white px-6 py-5 font-semibold rounded-lg group transition-all duration-300"
          >
            View All Projects
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`group relative transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ 
                transitionDelay: `${index * 150}ms`,
                transform: isVisible ? `translateY(${index % 2 === 0 ? '0' : '20px'})` : 'translateY(30px)'
              }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Card */}
              <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm">
                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full object-cover transition-all duration-700 ${
                      hoveredProject === project.id ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  {/* Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-[#052442] via-[#052442]/50 to-transparent transition-opacity duration-500 ${
                    hoveredProject === project.id ? 'opacity-90' : 'opacity-60'
                  }`} />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#fe4a0f] text-white text-sm font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>

                  {/* Expand Icon */}
                  <div className={`absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-500 ${
                    hoveredProject === project.id ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                  }`}>
                    <Maximize2 className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="relative p-6">
                  <h3 
                    className="text-2xl font-bold text-white mb-2 group-hover:text-[#fe4a0f] transition-colors"
                    style={{ fontFamily: 'Oswald' }}
                  >
                    {project.title}
                  </h3>
                  
                  <p className={`text-white/70 text-sm leading-relaxed mb-4 transition-all duration-500 ${
                    hoveredProject === project.id ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0'
                  }`}>
                    {project.description}
                  </p>

                  <div className="flex items-center gap-4 text-white/50 text-sm">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{project.year}</span>
                    </div>
                  </div>

                  {/* Orange Line */}
                  <div className={`absolute bottom-0 left-0 h-1 bg-[#fe4a0f] transition-all duration-500 ${
                    hoveredProject === project.id ? 'w-full' : 'w-0'
                  }`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div 
          className={`text-center mt-16 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-white/60 mb-4">
            Have a project in mind? Let's create something extraordinary together.
          </p>
          <a 
            href="#contact"
            className="inline-flex items-center gap-2 text-[#fe4a0f] font-semibold hover:gap-3 transition-all"
          >
            Start Your Project
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
