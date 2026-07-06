import React from 'react';
import { BookOpen, Calendar, Award, MapPin } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section id="education" className="relative py-24 border-t border-white/5">
      {/* Background decoration */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full bg-primary-purple/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-base font-semibold text-accent-cyan tracking-wider uppercase font-display">
            Education
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Academic Journey
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-purple to-primary-blue mx-auto rounded-full" />
        </div>

        {/* Vertical Timeline Wrapper */}
        <div className="relative pl-6 sm:pl-10 border-l timeline-line max-w-2xl mx-auto">
          {/* Timeline Node */}
          <div className="relative">
            {/* Timeline Dot */}
            <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 p-2 rounded-full bg-gradient-to-br from-primary-purple to-primary-blue border-4 border-dark-bg text-white shadow-lg shadow-purple-500/35 z-10 animate-pulse">
              <BookOpen className="h-4.5 w-4.5" />
            </div>

            {/* Content Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-[20px] border border-white/10 hover:border-accent-cyan/35 transition-all duration-300 shadow-xl group">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <span className="inline-flex items-center space-x-1 text-xs text-accent-cyan font-semibold px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                  <Calendar className="h-3.5 w-3.5 mr-1" />
                  <span>2022 – 2026</span>
                </span>
                <span className="inline-flex items-center space-x-1 text-xs text-purple-400 font-semibold px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
                  <Award className="h-3.5 w-3.5 mr-1" />
                  <span>CGPA: 9.0</span>
                </span>
              </div>

              <div className="text-left space-y-3">
                <h4 className="text-xl sm:text-2xl font-display font-extrabold text-white group-hover:text-accent-cyan transition-colors">
                  Bachelor of Engineering (B.E.)
                </h4>
                <h5 className="text-lg font-display font-bold text-slate-300">
                  Artificial Intelligence & Machine Learning
                </h5>
                
                <div className="flex items-center text-slate-400 space-x-1.5 text-sm">
                  <MapPin className="h-4 w-4 text-primary-blue" />
                  <span>Yenepoya Institute of Technology (YIT)</span>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed pt-2 border-t border-white/5">
                  Engaged in in-depth studies encompassing neural networks, data structure algorithms, computer architecture, probability statistics, computational intelligence, and software engineering, building a robust foundation for building advanced artificial intelligence technologies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
