import { Facebook, Instagram, Linkedin, Twitter, ArrowUp, Home, Mail } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' }
];

const services = [
  { name: 'Residential Construction', href: '#services' },
  { name: 'Commercial Projects', href: '#services' },
  { name: 'Renovation', href: '#services' },
  { name: 'Outdoor Features', href: '#services' },
  { name: 'Custom Gazebos', href: '#services' },
  { name: 'Home Extensions', href: '#services' }
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' }
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#052442] overflow-hidden">
      {/* Orange Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#fe4a0f] via-[#ff9a6c] to-[#fe4a0f]" />

      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" 
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 w-full px-6 sm:px-8 lg:px-16 xl:px-24 py-16 lg:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#fe4a0f] rounded-lg flex items-center justify-center">
                <Home className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: 'Oswald' }}
                >
                  BuildCraft
                </h3>
                <p className="text-[#fe4a0f] text-xs uppercase tracking-wider">Construction Co.</p>
              </div>
            </div>
            <p className="text-white/70 leading-relaxed mb-6">
              Building dreams into reality since 1999. We specialize in creating 
              exceptional homes and outdoor spaces that stand the test of time.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white/70 hover:bg-[#fe4a0f] hover:text-white transition-all duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
              <div className="w-6 h-0.5 bg-[#fe4a0f]" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-[#fe4a0f] transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-[#fe4a0f]/50 rounded-full group-hover:bg-[#fe4a0f] transition-colors" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
              <div className="w-6 h-0.5 bg-[#fe4a0f]" />
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className="text-white/70 hover:text-[#fe4a0f] transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-[#fe4a0f]/50 rounded-full group-hover:bg-[#fe4a0f] transition-colors" />
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
              <div className="w-6 h-0.5 bg-[#fe4a0f]" />
              Newsletter
            </h4>
            <p className="text-white/70 mb-4">
              Subscribe to get updates on our latest projects and offers.
            </p>
            <form className="flex gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full pl-10 pr-4 py-3 bg-white/10 rounded-lg text-white placeholder:text-white/40 border border-white/10 focus:border-[#fe4a0f] focus:outline-none transition-colors"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-3 bg-[#fe4a0f] hover:bg-[#d43a08] text-white rounded-lg transition-colors"
              >
                Subscribe
              </button>
            </form>
            <p className="text-white/40 text-xs mt-3">
              By subscribing, you agree to our Privacy Policy.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="w-full px-6 sm:px-8 lg:px-16 xl:px-24 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm text-center sm:text-left">
              © 2024 BuildCraft Construction. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/60 hover:text-[#fe4a0f] text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/60 hover:text-[#fe4a0f] text-sm transition-colors">
                Terms of Service
              </a>
              <button
                onClick={scrollToTop}
                className="w-10 h-10 bg-[#fe4a0f] hover:bg-[#d43a08] rounded-lg flex items-center justify-center text-white transition-colors"
                aria-label="Scroll to top"
              >
                <ArrowUp className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
