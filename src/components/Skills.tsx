import React, { useState } from 'react';
import { Terminal, Settings, BrainCircuit, CloudLightning } from 'lucide-react';

interface Skill {
  name: string;
  level: number; // percentage (1-100) for visual representation
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  const categories: SkillCategory[] = [
    {
      title: 'Programming Languages',
      icon: <Terminal className="h-5 w-5 text-accent-cyan" />,
      skills: [
        { name: 'Python', level: 95 },
        { name: 'JavaScript', level: 85 },
        { name: 'SQL', level: 85 },
        { name: 'HTML5/CSS3', level: 90 },
        { name: 'C Language', level: 75 },
      ]
    },
    {
      title: 'Frameworks & Tools',
      icon: <Settings className="h-5 w-5 text-primary-purple" />,
      skills: [
        { name: 'TensorFlow', level: 85 },
        { name: 'PyTorch', level: 80 },
        { name: 'Scikit-learn', level: 90 },
        { name: 'LangChain', level: 88 },
        { name: 'LangGraph', level: 82 },
        { name: 'Streamlit', level: 90 },
        { name: 'TypeScript', level: 75 },
        { name: 'NumPy / Pandas', level: 92 },
        { name: 'GitHub / Version Control', level: 88 },
        { name: 'REST APIs / Integration', level: 90 },
        { name: 'RapidMiner', level: 75 },
        { name: 'Power BI', level: 80 },
        { name: 'EDA (Exploratory Data Analysis)', level: 90 },
      ]
    },
    {
      title: 'AI & Machine Learning',
      icon: <BrainCircuit className="h-5 w-5 text-accent-cyan" />,
      skills: [
        { name: 'Generative AI', level: 92 },
        { name: 'Large Language Models (LLMs)', level: 90 },
        { name: 'Small Language Models (SLMs)', level: 85 },
        { name: 'Natural Language Processing (NLP)', level: 88 },
        { name: 'AI Agents', level: 85 },
        { name: 'Prompt Engineering', level: 95 },
        { name: 'Retrieval-Augmented Generation (RAG)', level: 90 },
        { name: 'Neural Networks (ANN / CNN / RNN)', level: 85 },
        { name: 'Data Preprocessing & Validation', level: 92 },
        { name: 'Data Visualization', level: 90 },
      ]
    },
    {
      title: 'Cloud & MLOps',
      icon: <CloudLightning className="h-5 w-5 text-primary-blue" />,
      skills: [
        { name: 'AWS (Amazon Web Services)', level: 80 },
        { name: 'Azure', level: 78 },
        { name: 'Google Cloud Platform (GCP)', level: 75 },
        { name: 'Vertex AI', level: 82 },
        { name: 'Docker', level: 80 },
        { name: 'CI/CD for Machine Learning', level: 78 },
      ]
    }
  ];

  return (
    <section id="skills" className="relative py-24 border-t border-white/5">
      {/* Decorative radial glows */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-primary-purple/5 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-accent-cyan/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-base font-semibold text-accent-cyan tracking-wider uppercase font-display">
            Skills
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Technical Arsenal
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-purple to-primary-blue mx-auto rounded-full" />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(idx)}
              className={`flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-300 border cursor-pointer ${
                activeCategory === idx
                  ? 'bg-gradient-to-r from-primary-purple to-primary-blue border-transparent text-white shadow-lg shadow-purple-500/20'
                  : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/10'
              }`}
            >
              {cat.icon}
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Active Category Skills Panel */}
        <div className="glass-panel p-8 sm:p-10 rounded-[24px] border border-white/10 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories[activeCategory].skills.map((skill, idx) => (
              <div key={idx} className="space-y-2 text-left group">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-white group-hover:text-accent-cyan transition-colors duration-200">
                    {skill.name}
                  </span>
                  <span className="text-slate-400 font-mono text-xs">
                    {skill.level}%
                  </span>
                </div>
                
                {/* Progress track */}
                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-white/5 relative">
                  <div
                    className="h-full bg-gradient-to-r from-primary-purple via-primary-blue to-accent-cyan rounded-full transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(34,211,238,0.4)]"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Static Grid showing mini-badges of all skills combined below */}
        <div className="mt-16 text-left">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-6 text-center">
            Comprehensive Skillset Overview
          </h4>
          <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
            {categories.flatMap(c => c.skills).map((skill, index) => (
              <span
                key={index}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/5 border border-white/5 hover:border-accent-cyan/30 text-slate-300 hover:text-white hover:-translate-y-0.5 transition-all duration-300 shadow-inner"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
