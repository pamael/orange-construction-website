import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Home } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' }
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);

      // Determine active section
      const sections = navLinks.map(link => link.href.replace('#', ''));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="w-full px-6 sm:px-8 lg:px-16 xl:px-24">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }}
              className="flex items-center gap-3"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                isScrolled ? 'bg-[#fe4a0f]' : 'bg-[#fe4a0f]'
              }`}>
                <Home className="w-5 h-5 text-white" />
              </div>
              <div>
                <span 
                  className={`text-xl font-bold transition-colors duration-300 ${
                    isScrolled ? 'text-[#052442]' : 'text-white'
                  }`}
                  style={{ fontFamily: 'Oswald' }}
                >
                  BuildCraft
                </span>
                <span className={`block text-[10px] uppercase tracking-wider transition-colors duration-300 ${
                  isScrolled ? 'text-[#fe4a0f]' : 'text-[#fe4a0f]'
                }`}>
                  Construction
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className={`text-sm font-medium transition-all duration-300 relative group ${
                    isScrolled 
                      ? activeSection === link.href.replace('#', '') 
                        ? 'text-[#fe4a0f]' 
                        : 'text-[#052442] hover:text-[#fe4a0f]'
                      : activeSection === link.href.replace('#', '') 
                        ? 'text-[#fe4a0f]' 
                        : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#fe4a0f] transition-all duration-300 ${
                    activeSection === link.href.replace('#', '') ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Button
                onClick={() => scrollToSection('#contact')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  isScrolled
                    ? 'bg-[#fe4a0f] hover:bg-[#d43a08] text-white'
                    : 'bg-white text-[#052442] hover:bg-[#fe4a0f] hover:text-white'
                }`}
              >
                Get Quote
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                isScrolled ? 'text-[#052442]' : 'text-white'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-[#052442]/90 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        {/* Menu Content */}
        <div 
          className={`absolute top-20 left-4 right-4 bg-white rounded-2xl shadow-2xl p-6 transition-all duration-500 ${
            isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'
          }`}
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                className={`px-4 py-3 rounded-lg text-lg font-medium transition-all duration-300 ${
                  activeSection === link.href.replace('#', '')
                    ? 'bg-[#fe4a0f] text-white'
                    : 'text-[#052442] hover:bg-[#f6f6f6]'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.name}
              </a>
            ))}
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-200">
            <Button
              onClick={() => scrollToSection('#contact')}
              className="w-full bg-[#fe4a0f] hover:bg-[#d43a08] text-white py-6 rounded-lg font-semibold"
            >
              Get Free Quote
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
