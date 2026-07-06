import React, { useState, useEffect } from 'react';
import { ArrowRight, MessageSquare, Download, Code, Brain, Cpu, Database, Cloud, Activity, Terminal } from 'lucide-react';

export const Hero: React.FC = () => {
  const roles = [
    'AI Engineer',
    'Generative AI Developer',
    'Python Full Stack Developer',
    'Machine Learning Engineer'
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseDuration = 2000;

  useEffect(() => {
    let timer: number;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      timer = window.setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
      }, deletingSpeed);
    } else {
      timer = window.setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && displayText === currentRole) {
      timer = window.setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToSection = (href: string) => {
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Tech badges metadata
  const techBadges = [
    { name: 'Python', icon: <Code className="h-6 w-6 text-yellow-400" />, className: 'top-4 left-1/4 tech-icon-float-1' },
    { name: 'TensorFlow', icon: <Cpu className="h-6 w-6 text-orange-500" />, className: 'top-16 right-1/4 tech-icon-float-2' },
    { name: 'PyTorch', icon: <Brain className="h-6 w-6 text-red-500" />, className: 'bottom-20 left-12 tech-icon-float-3' },
    { name: 'AWS', icon: <Cloud className="h-6 w-6 text-amber-500" />, className: 'bottom-24 right-16 tech-icon-float-4' },
    { name: 'Azure', icon: <Cloud className="h-6 w-6 text-blue-400" />, className: 'top-1/2 left-2 tech-icon-float-5' },
    { name: 'Docker', icon: <Database className="h-6 w-6 text-sky-400" />, className: 'top-1/3 right-4 tech-icon-float-6' },
    { name: 'LangChain', icon: <Terminal className="h-6 w-6 text-emerald-400" />, className: 'bottom-4 left-1/3 tech-icon-float-7' },
    { name: 'Gemini AI', icon: <Activity className="h-6 w-6 text-purple-400" />, className: 'bottom-10 right-1/3 tech-icon-float-8' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Decorative radial glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary-purple/10 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-primary-blue/15 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent-cyan/5 blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Content Column */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6 order-2 lg:order-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md w-fit">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-cyan"></span>
            </span>
            <span className="text-xs font-semibold text-accent-cyan tracking-wider uppercase font-display">
              Available for Internships & Projects
            </span>
          </div>

          <div className="space-y-3">
            <h4 className="text-lg sm:text-xl font-display font-medium text-slate-400">
              Hi, I'm
            </h4>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-white leading-tight">
              BiBi <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-purple via-primary-blue to-accent-cyan">Fathima</span>
            </h1>
            <div className="h-10 sm:h-12 flex items-center">
              <span className="text-xl sm:text-3xl font-display font-semibold text-slate-300">
                {displayText}
              </span>
              <span className="w-1 h-8 ml-1 bg-accent-cyan animate-pulse" />
            </div>
          </div>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl">
            Motivated AIML graduate with hands-on experience in Generative AI, Machine Learning, Deep Learning, Python Full Stack Development, NLP, Computer Vision, and Large Language Models (LLMs). Skilled in Python, TensorFlow, PyTorch, Scikit-learn, RAG, Prompt Engineering, AI Agents, databases, and web technologies, with a strong passion for building AI-driven solutions and precision medicine applications.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => scrollToSection('#projects')}
              className="flex items-center space-x-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-primary-purple to-primary-blue hover:from-primary-purple/90 hover:to-primary-blue/90 border border-white/10 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/35 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollToSection('#contact')}
              className="flex items-center space-x-2 px-6 py-3.5 rounded-xl font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <MessageSquare className="h-4 w-4 text-accent-cyan" />
              <span>Contact Me</span>
            </button>
            <a
              href="./resume.pdf"
              download="BiBi_Fathima_Resume.pdf"
              className="flex items-center space-x-2 px-6 py-3.5 rounded-xl font-semibold text-slate-300 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Download className="h-4 w-4 text-primary-purple" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Floating Orb/Visual Column */}
        <div className="lg:col-span-5 relative flex justify-center items-center h-[400px] sm:h-[500px] order-1 lg:order-2">
          {/* Main central glow sphere */}
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full flex items-center justify-center border border-white/10 glass-panel shadow-2xl shadow-purple-500/10">
            {/* Pulsing inner rings */}
            <div className="absolute inset-4 rounded-full border border-primary-blue/20 animate-pulse" />
            <div className="absolute inset-8 rounded-full border border-dashed border-accent-cyan/30 animate-spin [animation-duration:15s]" />
            <div className="absolute inset-16 rounded-full border border-primary-purple/20 animate-spin [animation-duration:10s] [animation-direction:reverse]" />
            
            {/* Center Core */}
            <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-primary-purple to-primary-blue flex items-center justify-center shadow-lg shadow-purple-500/50">
              <Cpu className="h-10 w-10 sm:h-12 sm:w-12 text-white animate-pulse" />
            </div>

            {/* Glowing orbital lights */}
            <div className="absolute top-1/2 left-0 w-3 h-3 rounded-full bg-accent-cyan blur-[2px] animate-ping" />
            <div className="absolute top-1/4 right-2 w-2 h-2 rounded-full bg-primary-purple blur-[1px] animate-ping [animation-delay:1s]" />
          </div>

          {/* Floating tech icons around the orb */}
          {techBadges.map((badge, idx) => (
            <div
              key={idx}
              className={`absolute p-3 rounded-2xl glass-panel border border-white/10 shadow-lg flex items-center justify-center group hover:border-accent-cyan hover:scale-110 transition-all duration-300 pointer-events-auto cursor-pointer ${badge.className}`}
              title={badge.name}
            >
              {badge.icon}
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-800 text-[10px] text-slate-300 font-semibold px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                {badge.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
