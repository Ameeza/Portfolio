import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 border-t border-white/5 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo / Copyright */}
          <div className="text-center md:text-left space-y-1">
            <span className="font-display font-extrabold text-lg text-white">
              BiBi<span className="text-accent-cyan">.AI</span>
            </span>
            <p className="text-xs text-slate-500">
              &copy; {new Date().getFullYear()} BiBi Fathima. All Rights Reserved.
            </p>
          </div>

          {/* Core Motto Quote */}
          <div className="max-w-md text-center">
            <blockquote className="text-sm italic text-slate-400">
              "Building intelligent systems that transform ideas into impactful AI solutions."
            </blockquote>
          </div>

          {/* Socials & Top Navigation */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <a
                href="https://github.com/Ameeza"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-accent-cyan/35 text-slate-400 hover:text-white transition-all hover:-translate-y-0.5"
                title="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/bibifathima12/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-accent-cyan/35 text-slate-400 hover:text-white transition-all hover:-translate-y-0.5"
                title="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:fathuameeu19@gmail.com"
                className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-accent-cyan/35 text-slate-400 hover:text-white transition-all hover:-translate-y-0.5"
                title="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-gradient-to-r from-primary-purple to-primary-blue hover:from-primary-purple/90 hover:to-primary-blue/90 border border-white/10 text-white shadow-lg shadow-purple-500/10 hover:shadow-purple-500/25 transition-all hover:-translate-y-0.5 cursor-pointer"
              title="Scroll to Top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
};
