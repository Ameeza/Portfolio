import React from 'react';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';

export const Experience: React.FC = () => {
  const responsibilities = [
    'Developed scalable backend systems using Python and SQL.',
    'Optimized AI/ML data pipelines for maximum training and inference throughput.',
    'Integrated Machine Learning models into production-ready web applications.',
    'Fine-tuned and engineered prompts for LLMs and AI models.',
    'Developed robust, secure, and documented REST APIs.',
    'Built scalable, interactive AI-powered web applications using Python frameworks.',
  ];

  return (
    <section id="experience" className="relative py-24 border-t border-white/5 bg-slate-950/40">
      {/* Background glow decoration */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 rounded-full bg-primary-blue/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-base font-semibold text-accent-cyan tracking-wider uppercase font-display">
            Experience
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Professional History
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-purple to-primary-blue mx-auto rounded-full" />
        </div>

        {/* Vertical Timeline Wrapper */}
        <div className="relative pl-6 sm:pl-10 border-l timeline-line max-w-2xl mx-auto">
          {/* Timeline Node */}
          <div className="relative">
            {/* Timeline Dot */}
            <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 p-2 rounded-full bg-gradient-to-br from-primary-purple to-primary-blue border-4 border-dark-bg text-white shadow-lg shadow-purple-500/35 z-10 animate-pulse">
              <Briefcase className="h-4.5 w-4.5" />
            </div>

            {/* Content Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-[20px] border border-white/10 hover:border-primary-purple/35 transition-all duration-300 shadow-xl group">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <span className="inline-flex items-center space-x-1 text-xs text-accent-cyan font-semibold px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                  <Calendar className="h-3.5 w-3.5 mr-1" />
                  <span>January 2026 – Present</span>
                </span>
                <span className="inline-flex items-center space-x-1 text-xs text-purple-400 font-semibold px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
                  <span>Internship</span>
                </span>
              </div>

              <div className="text-left space-y-4">
                <div>
                  <h4 className="text-xl sm:text-2xl font-display font-extrabold text-white group-hover:text-primary-purple transition-colors">
                    Python Full Stack Developer Powered by AI Intern
                  </h4>
                  <div className="flex items-center text-slate-300 space-x-2 mt-1">
                    <span className="font-semibold text-accent-cyan text-base">Pentagon Space</span>
                    <span className="text-slate-600">•</span>
                    <div className="flex items-center text-slate-400 text-xs">
                      <MapPin className="h-3.5 w-3.5 mr-1 text-primary-blue" />
                      <span>Bangalore, Karnataka, India</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-4">
                  <h5 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
                    Key Responsibilities & Deliverables
                  </h5>
                  <ul className="space-y-3">
                    {responsibilities.map((resp, index) => (
                      <li key={index} className="flex items-start space-x-3 text-slate-400 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-accent-cyan mt-0.5 shrink-0" />
                        <span className="leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
