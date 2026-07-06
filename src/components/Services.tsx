import React from 'react';
import { Sparkles, Brain, MessageCircle, Search, Terminal, Link, Cloud, BarChart3, ScanFace, CheckSquare } from 'lucide-react';

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
  tags: string[];
}

export const Services: React.FC = () => {
  const services: Service[] = [
    {
      title: 'Generative AI Solutions',
      description: 'Building custom text, image, and code generation applications leveraging state-of-the-art LLMs and SLMs.',
      icon: <Sparkles className="h-6 w-6 text-purple-400" />,
      tags: ['LLMs', 'SLMs', 'Fine-tuning']
    },
    {
      title: 'Machine Learning Development',
      description: 'Designing, training, and optimizing supervised and unsupervised models for predictive analytics, classification, and regression.',
      icon: <Brain className="h-6 w-6 text-blue-400" />,
      tags: ['Scikit-learn', 'TensorFlow', 'Regression']
    },
    {
      title: 'AI Chatbot Development',
      description: 'Developing highly intelligent, multi-turn conversational agents with memory, tool execution, and custom guardrails.',
      icon: <MessageCircle className="h-6 w-6 text-cyan-400" />,
      tags: ['Gemini', 'LangChain', 'Memory']
    },
    {
      title: 'Retrieval-Augmented Generation (RAG)',
      description: 'Connecting LLMs to custom knowledge bases, utilizing vector databases and embeddings for accurate, context-aware question answering.',
      icon: <Search className="h-6 w-6 text-emerald-400" />,
      tags: ['Vector DBs', 'Embeddings', 'Contextual AI']
    },
    {
      title: 'Python Full Stack Development',
      description: 'Building end-to-end web applications with fast Python backend servers and modern, responsive frontend frameworks.',
      icon: <Terminal className="h-6 w-6 text-yellow-400" />,
      tags: ['Python', 'Streamlit', 'Full Stack']
    },
    {
      title: 'REST API Development',
      description: 'Designing and deploying robust, scalable, and fully documented RESTful APIs to connect frontends, models, and databases.',
      icon: <Link className="h-6 w-6 text-sky-400" />,
      tags: ['API Integration', 'REST', 'FastAPI/Flask']
    },
    {
      title: 'Cloud AI Deployment',
      description: 'Hosting, orchestrating, and scaling machine learning workloads across AWS, Azure, and GCP using containerization.',
      icon: <Cloud className="h-6 w-6 text-indigo-400" />,
      tags: ['AWS/Azure', 'Docker', 'MLOps']
    },
    {
      title: 'Data Analysis & Visualization',
      description: 'Performing Exploratory Data Analysis (EDA) to extract key patterns and building interactive dashboard reports.',
      icon: <BarChart3 className="h-6 w-6 text-amber-400" />,
      tags: ['Pandas', 'Power BI', 'EDA']
    },
    {
      title: 'Computer Vision Applications',
      description: 'Implementing custom object detection, image classification, vehicle tracking, and automated segmentation systems.',
      icon: <ScanFace className="h-6 w-6 text-red-400" />,
      tags: ['OpenCV', 'YOLO', 'Image Processing']
    },
    {
      title: 'Prompt Engineering & Automation',
      description: 'Designing robust system instructions, structured outputs, and automated agent workflows to maximize LLM performance.',
      icon: <CheckSquare className="h-6 w-6 text-pink-400" />,
      tags: ['Prompts', 'AI Agents', 'Automation']
    }
  ];

  return (
    <section id="services" className="relative py-24 border-t border-white/5 bg-slate-950/40">
      {/* Decorative blurred backdrops */}
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-primary-blue/5 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 rounded-full bg-primary-purple/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-base font-semibold text-accent-cyan tracking-wider uppercase font-display">
            Services
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            What I Bring To The Table
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-purple to-primary-blue mx-auto rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass-panel p-6 sm:p-8 rounded-[20px] border border-white/5 hover:border-accent-cyan/35 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between text-left group shadow-lg shadow-black/20"
            >
              <div className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 w-fit group-hover:bg-gradient-to-br group-hover:from-primary-purple group-hover:to-primary-blue group-hover:border-transparent group-hover:scale-105 transition-all duration-300">
                  {service.icon}
                </div>
                
                <h4 className="text-lg font-display font-extrabold text-white group-hover:text-accent-cyan transition-colors">
                  {service.title}
                </h4>
                
                <p className="text-slate-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-6 pt-4 border-t border-white/5">
                {service.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-900 border border-slate-800 text-slate-300 group-hover:border-accent-cyan/20 group-hover:text-accent-cyan transition-all"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
