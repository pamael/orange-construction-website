import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    details: ['123 Construction Ave', 'Los Angeles, CA 90001']
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: ['+1 (555) 123-4567', '+1 (555) 987-6543']
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: ['info@buildcraft.com', 'projects@buildcraft.com']
  },
  {
    icon: Clock,
    title: 'Working Hours',
    details: ['Mon - Fri: 8AM - 6PM', 'Sat: 9AM - 2PM']
  }
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section 
      ref={sectionRef}
      id="contact"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#fe4a0f]/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#052442]/5 rounded-full blur-3xl" />

      <div className="relative z-10 w-full px-6 sm:px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div 
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 text-[#fe4a0f] font-semibold mb-4">
            <div className="w-8 h-0.5 bg-[#fe4a0f]" />
            <span className="uppercase tracking-wider text-sm">Get In Touch</span>
            <div className="w-8 h-0.5 bg-[#fe4a0f]" />
          </div>
          <h2 
            className="text-4xl lg:text-5xl font-bold text-[#052442] mb-6"
            style={{ fontFamily: 'Oswald' }}
          >
            Start Your <span className="text-[#fe4a0f]">Project</span>
          </h2>
          <p className="text-lg text-gray-600">
            Ready to bring your vision to life? Contact us today for a free consultation 
            and let's discuss how we can help build your dreams.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div 
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl hover:bg-[#f6f6f6] transition-colors duration-300"
                  >
                    <div className="w-12 h-12 bg-[#fe4a0f]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-[#fe4a0f]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#052442] mb-1">{item.title}</h4>
                      {item.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-600 text-sm">{detail}</p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Map Placeholder */}
            <div className="mt-8 h-48 bg-gradient-to-br from-[#052442] to-[#0a3a5c] rounded-xl flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0" 
                  style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                    backgroundSize: '20px 20px'
                  }}
                />
              </div>
              <div className="text-center text-white">
                <MapPin className="w-10 h-10 mx-auto mb-2 text-[#fe4a0f]" />
                <p className="text-sm text-white/80">Los Angeles, California</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div 
            className={`lg:col-span-2 transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="bg-[#f6f6f6] rounded-2xl p-8 lg:p-10 relative overflow-hidden">
              {/* Decorative */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#fe4a0f]/5 rounded-full blur-3xl" />
              
              {isSubmitted ? (
                <div className="relative z-10 text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#052442] mb-2" style={{ fontFamily: 'Oswald' }}>
                    Thank You!
                  </h3>
                  <p className="text-gray-600">
                    We've received your message and will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative z-10">
                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-[#052442] mb-2">
                        Your Name *
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#fe4a0f] focus:ring-2 focus:ring-[#fe4a0f]/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#052442] mb-2">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#fe4a0f] focus:ring-2 focus:ring-[#fe4a0f]/20 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-[#052442] mb-2">
                        Phone Number
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#fe4a0f] focus:ring-2 focus:ring-[#fe4a0f]/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#052442] mb-2">
                        Service Interested In
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#fe4a0f] focus:ring-2 focus:ring-[#fe4a0f]/20 transition-all bg-white"
                      >
                        <option value="">Select a service</option>
                        <option value="residential">Residential Construction</option>
                        <option value="commercial">Commercial Projects</option>
                        <option value="renovation">Renovation</option>
                        <option value="outdoor">Outdoor Features</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-[#052442] mb-2">
                      Your Message *
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project..."
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#fe4a0f] focus:ring-2 focus:ring-[#fe4a0f]/20 transition-all resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full sm:w-auto bg-[#fe4a0f] hover:bg-[#d43a08] text-white px-8 py-6 text-lg font-semibold rounded-lg group transition-all duration-300 hover:shadow-lg hover:shadow-[#fe4a0f]/30"
                  >
                    Send Message
                    <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
