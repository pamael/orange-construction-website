import { useEffect, useRef, useState } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Homeowner',
    image: '/images/testimonial-sarah.jpg',
    rating: 5,
    text: 'BuildCraft turned our dream home into a reality. The attention to detail was impeccable, from the initial design phase to the final walkthrough. Their team was professional, responsive, and truly cared about bringing our vision to life. The custom gazebo they built in our backyard has become our favorite spot for family gatherings.',
    project: 'Custom Home & Gazebo'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Property Developer',
    image: '/images/testimonial-michael.jpg',
    rating: 5,
    text: 'Professional, timely, and innovative. They built more than a house; they built our future. Working with BuildCraft on our multi-unit development was a seamless experience. Their expertise in both residential and commercial projects made them the perfect partner for our ambitious project.',
    project: 'Urban Loft Complex'
  }
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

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

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section 
      ref={sectionRef}
      id="testimonials"
      className="relative py-24 lg:py-32 bg-[#f6f6f6] overflow-hidden"
    >
      {/* Large Quote Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30rem] text-[#fe4a0f]/5 pointer-events-none select-none">
        <Quote className="w-full h-full" />
      </div>

      {/* Orange Accent */}
      <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#fe4a0f] via-[#ff9a6c] to-[#fe4a0f]" />

      <div className="relative z-10 w-full px-6 sm:px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div 
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 text-[#fe4a0f] font-semibold mb-4">
            <div className="w-8 h-0.5 bg-[#fe4a0f]" />
            <span className="uppercase tracking-wider text-sm">Testimonials</span>
            <div className="w-8 h-0.5 bg-[#fe4a0f]" />
          </div>
          <h2 
            className="text-4xl lg:text-5xl font-bold text-[#052442] mb-6"
            style={{ fontFamily: 'Oswald' }}
          >
            Client <span className="text-[#fe4a0f]">Stories</span>
          </h2>
          <p className="text-lg text-gray-600">
            Don't just take our word for it. Hear what our clients have to say 
            about their experience working with BuildCraft.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div 
          className={`max-w-4xl mx-auto transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative">
            {/* Main Testimonial Card */}
            <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12 relative overflow-hidden">
              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#fe4a0f]/10 rounded-bl-full" />
              
              {/* Quote Icon */}
              <div className="absolute top-8 left-8 w-16 h-16 bg-[#fe4a0f] rounded-2xl flex items-center justify-center rotate-3">
                <Quote className="w-8 h-8 text-white" />
              </div>

              <div className="relative pt-16">
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#fe4a0f] text-[#fe4a0f]" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-xl lg:text-2xl text-[#052442] leading-relaxed mb-8 italic">
                  "{testimonials[activeIndex].text}"
                </p>

                {/* Author */}
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonials[activeIndex].image}
                      alt={testimonials[activeIndex].name}
                      className="w-16 h-16 rounded-full object-cover border-4 border-[#fe4a0f]/20"
                    />
                    <div>
                      <h4 className="text-lg font-bold text-[#052442]">
                        {testimonials[activeIndex].name}
                      </h4>
                      <p className="text-[#fe4a0f] font-medium">
                        {testimonials[activeIndex].role}
                      </p>
                      <p className="text-gray-500 text-sm">
                        Project: {testimonials[activeIndex].project}
                      </p>
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex gap-2">
                    <button
                      onClick={prevTestimonial}
                      className="w-12 h-12 rounded-full border-2 border-[#052442]/20 flex items-center justify-center text-[#052442] hover:bg-[#052442] hover:text-white hover:border-[#052442] transition-all duration-300"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextTestimonial}
                      className="w-12 h-12 rounded-full border-2 border-[#052442]/20 flex items-center justify-center text-[#052442] hover:bg-[#052442] hover:text-white hover:border-[#052442] transition-all duration-300"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Orange Line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#fe4a0f] via-[#ff9a6c] to-[#fe4a0f]" />
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeIndex 
                      ? 'bg-[#fe4a0f] w-8' 
                      : 'bg-[#052442]/20 hover:bg-[#052442]/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div 
          className={`flex flex-wrap justify-center gap-8 mt-16 pt-16 border-t border-gray-200 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-[#052442]" style={{ fontFamily: 'Oswald' }}>500+</div>
            <div className="text-gray-600 text-sm">Happy Clients</div>
          </div>
          <div className="w-px h-12 bg-gray-300 hidden sm:block" />
          <div className="text-center">
            <div className="text-3xl font-bold text-[#052442]" style={{ fontFamily: 'Oswald' }}>4.9</div>
            <div className="text-gray-600 text-sm">Average Rating</div>
          </div>
          <div className="w-px h-12 bg-gray-300 hidden sm:block" />
          <div className="text-center">
            <div className="text-3xl font-bold text-[#052442]" style={{ fontFamily: 'Oswald' }}>98%</div>
            <div className="text-gray-600 text-sm">Would Recommend</div>
          </div>
          <div className="w-px h-12 bg-gray-300 hidden sm:block" />
          <div className="text-center">
            <div className="text-3xl font-bold text-[#052442]" style={{ fontFamily: 'Oswald' }}>15+</div>
            <div className="text-gray-600 text-sm">Industry Awards</div>
          </div>
        </div>
      </div>
    </section>
  );
}
