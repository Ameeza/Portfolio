import React from 'react';
import { Brain, Cpu, Eye, MessageSquareCode, Bot, Code, Layers, Cloud, Activity, Binary } from 'lucide-react';

interface FocusArea {
  name: string;
  icon: React.ReactNode;
  description: string;
}

export const About: React.FC = () => {
  const focusAreas: FocusArea[] = [
    { name: 'Generative AI', icon: <Brain className="h-5 w-5 text-purple-400" />, description: 'Prompt Engineering, RAG architectures, and fine-tuning' },
    { name: 'Machine Learning', icon: <Cpu className="h-5 w-5 text-blue-400" />, description: 'Supervised, unsupervised models & statistical analysis' },
    { name: 'Deep Learning', icon: <Binary className="h-5 w-5 text-cyan-400" />, description: 'Neural networks, multi-layered models, and optimization' },
    { name: 'Computer Vision', icon: <Eye className="h-5 w-5 text-emerald-400" />, description: 'Image processing, object detection, and CNNs' },
    { name: 'NLP', icon: <MessageSquareCode className="h-5 w-5 text-yellow-400" />, description: 'Text analysis, transformers, translation, and sentiment analysis' },
    { name: 'AI Agents', icon: <Bot className="h-5 w-5 text-orange-400" />, description: 'Autonomous agent frameworks, tool-use, and workflows' },
    { name: 'Python Development', icon: <Code className="h-5 w-5 text-sky-400" />, description: 'Clean, modular scripting and robust backend architectures' },
    { name: 'Full Stack Development', icon: <Layers className="h-5 w-5 text-indigo-400" />, description: 'Integrating frontends with AI models and secure databases' },
    { name: 'Cloud AI', icon: <Cloud className="h-5 w-5 text-amber-400" />, description: 'Deploying intelligence onto AWS, GCP, and Azure frameworks' },
    { name: 'Precision Medicine', icon: <Activity className="h-5 w-5 text-red-400" />, description: 'AI-driven diagnostics, subtype prediction, and clinical workflows' },
  ];

  return (
    <section id="about" className="relative py-24 border-t border-white/5 bg-slate-950/40">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-primary-blue/5 blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-primary-purple/5 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-base font-semibold text-accent-cyan tracking-wider uppercase font-display">
            About Me
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Who I Am & What I Do
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-purple to-primary-blue mx-auto rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Biography Column */}
          <div className="lg:col-span-5 flex flex-col justify-between glass-panel p-8 sm:p-10 rounded-[20px] border border-white/10 hover:border-purple-500/30 transition-all duration-500 shadow-2xl relative overflow-hidden group">
            {/* Corner glowing lines */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-accent-cyan/30 rounded-tl-[20px]" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-primary-purple/30 rounded-br-[20px]" />
            
            <div className="space-y-6">
              <h4 className="text-2xl font-display font-bold text-white">
                BiBi Fathima
              </h4>
              <p className="text-slate-300 leading-relaxed">
                BiBi Fathima is a passionate Artificial Intelligence & Machine Learning graduate specializing in Generative AI, Large Language Models, Computer Vision, Natural Language Processing, and Full Stack Development.
              </p>
              <p className="text-slate-400 leading-relaxed text-sm">
                She enjoys solving real-world problems using AI-driven technologies and has experience building scalable, production-ready intelligent systems in healthcare, traffic management, and education.
              </p>
            </div>

            {/* Stats / Motto container inside panel */}
            <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
              <blockquote className="text-xs italic text-slate-400 border-l-2 border-accent-cyan pl-4">
                "Harnessing deep learning algorithms to predict and solve complex biomedical and automation problems."
              </blockquote>
              <div className="flex justify-between items-center text-xs text-slate-500 font-display">
                <span>Location: Bangalore, India</span>
                <span>YIT Graduate '26</span>
              </div>
            </div>
          </div>

          {/* Focus Areas Grid Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h4 className="text-xl font-display font-bold text-slate-300 mb-6 text-left">
              Core Focus Areas
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {focusAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="glass-panel p-5 rounded-[18px] border border-white/5 hover:border-accent-cyan/30 hover:shadow-lg hover:shadow-cyan-500/5 group transition-all duration-300 flex items-start space-x-4"
                >
                  <div className="p-3 rounded-xl bg-white/5 text-white border border-white/10 group-hover:bg-gradient-to-br group-hover:from-primary-purple group-hover:to-primary-blue group-hover:border-transparent group-hover:scale-110 transition-all duration-300">
                    {area.icon}
                  </div>
                  <div className="text-left space-y-1">
                    <h5 className="font-display font-bold text-sm text-white group-hover:text-accent-cyan transition-colors">
                      {area.name}
                    </h5>
                    <p className="text-xs text-slate-400 leading-snug">
                      {area.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
