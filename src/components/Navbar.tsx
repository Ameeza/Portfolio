import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu, FileText } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
}

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const navItems: NavItem[] = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for highlighting active section
  useEffect(() => {
    const sections = navItems.map(item => document.querySelector(item.href));
    
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // Trigger when section occupies the middle of the viewport
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.target.id) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'py-3 bg-dark-bg/85 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/20' 
        : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand */}
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center space-x-2 group cursor-pointer"
          >
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary-purple to-primary-blue text-white shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform duration-300">
              <Cpu className="h-6 w-6 text-accent-cyan animate-pulse" />
            </div>
            <span className="font-display font-extrabold text-2xl tracking-wider text-white group-hover:text-accent-cyan transition-colors duration-300">
              BiBi<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-purple via-primary-blue to-accent-cyan font-light">.AI</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-3 py-2 rounded-md font-medium text-sm transition-all duration-300 ${
                    isActive
                      ? 'text-accent-cyan bg-white/5 shadow-inner'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            
            {/* Resume Button */}
            <a
              href="./resume.pdf"
              download="BiBi_Fathima_Resume.pdf"
              className="ml-4 flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-primary-purple to-primary-blue hover:from-primary-purple/90 hover:to-primary-blue/90 border border-white/10 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <FileText className="h-4 w-4 text-accent-cyan" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 border border-white/5 transition-colors focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6 text-accent-cyan" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden fixed inset-x-0 top-[73px] bg-dark-bg/95 backdrop-blur-lg border-b border-white/5 transition-all duration-300 ease-in-out origin-top ${
          isOpen ? 'opacity-100 scale-y-100 h-auto py-4' : 'opacity-0 scale-y-0 h-0 overflow-hidden pointer-events-none'
        }`}
        id="mobile-menu"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`w-11/12 text-center block px-3 py-3 rounded-xl text-base font-medium transition-all ${
                  isActive
                    ? 'text-accent-cyan bg-white/5 shadow-inner'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          
          <a
            href="./resume.pdf"
            download="BiBi_Fathima_Resume.pdf"
            className="w-11/12 mt-4 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-primary-purple to-primary-blue shadow-lg shadow-purple-500/20 border border-white/10"
          >
            <FileText className="h-5 w-5 text-accent-cyan" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </nav>
  );
};
