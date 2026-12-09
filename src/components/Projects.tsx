import React from 'react';
import { Github, ExternalLink, TrendingUp, Zap } from 'lucide-react';

interface ProjectMetric {
  label: string;
  value: string;
  icon: React.ReactNode;
}

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  metrics: ProjectMetric[];
  highlights: string[];
  githubUrl: string;
  demoUrl?: string;
}

export const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: 'Multi-Agent AI Research Assistant',
      description: 'A LangGraph-powered research assistant that coordinates specialized agents to classify queries, plan research, retrieve relevant information, and generate context-aware responses.',
      image: '/project-max.png',
      technologies: ['Python', 'LangGraph', 'LangChain', 'RAG', 'ChromaDB', 'OpenAI Embeddings', 'BM25', 'Cohere Reranking'],
      metrics: [
        { label: 'Agent Orchestration', value: 'LangGraph', icon: <Zap className="h-4 w-4 text-amber-400" /> },
        { label: 'Retrieval Approach', value: 'Hybrid RAG', icon: <TrendingUp className="h-4 w-4 text-emerald-400" /> }
      ],
      highlights: [
        'Orchestrates query classification, dynamic research planning, and parallel retrieval through multiple agents.',
        'Combines ChromaDB vector retrieval with BM25 and Maximal Marginal Relevance (MMR).',
        'Uses Cohere reranking to improve the relevance of retrieved context.',
        'Integrates GPT-4o with hallucination detection and human-in-the-loop validation.'
      ],
      githubUrl: 'https://github.com/Ameeza/Multi-Agent-AI-Research-Assistant-using-LangGraph',
      demoUrl: ''
    },
    {
      title: 'Multi-Agent AI Research Assistant — Gemini Edition',
      description: 'A document-grounded multi-agent research assistant powered by Google Gemini, LangGraph, and LangChain, with hybrid retrieval and Cohere reranking for relevant, context-aware answers.',
      image: '/project-gemini-rag.svg',
      technologies: ['Python', 'LangGraph', 'LangChain', 'Google Gemini', 'ChromaDB', 'Hybrid RAG', 'Cohere Reranking', 'Streamlit'],
      metrics: [
        { label: 'LLM Provider', value: 'Gemini', icon: <Zap className="h-4 w-4 text-amber-400" /> },
        { label: 'Retrieval', value: 'Hybrid RAG', icon: <TrendingUp className="h-4 w-4 text-emerald-400" /> }
      ],
      highlights: [
        'Coordinates specialized research agents using LangGraph and LangChain.',
        'Processes source documents into Markdown chunks and indexes them with Gemini embeddings in ChromaDB.',
        'Uses hybrid retrieval and configurable retrieval settings to find relevant document context.',
        'Applies Cohere contextual reranking before generating grounded responses with Gemini.'
      ],
      githubUrl: 'https://github.com/Ameeza/Multi-Agent-AI-Research-Assistant-using-LangGraph-LangChain-Gemini-'
    },
    {
      title: 'Breast Cancer Analysis using ML & Generative AI',
      description: 'A Streamlit-based precision-medicine prototype for breast cancer detection and anti-cancer drug sensitivity prediction, with stored prediction history and visual analytics.',
      image: '/project-cancer.png',
      technologies: ['Python', 'Streamlit', 'Scikit-learn', 'Random Forest', 'XGBoost', 'LightGBM', 'CatBoost', 'Pandas'],
      metrics: [
        { label: 'Models Compared', value: '4', icon: <TrendingUp className="h-4 w-4 text-emerald-400" /> },
        { label: 'Cross Validation', value: '5-fold', icon: <Zap className="h-4 w-4 text-amber-400" /> }
      ],
      highlights: [
        'Builds separate machine-learning workflows for breast cancer detection and anti-cancer drug sensitivity prediction.',
        'Compares Random Forest, XGBoost, LightGBM, and CatBoost models.',
        'Uses stratified train/test splitting, 5-fold cross-validation, and randomized hyperparameter search.',
        'Evaluates models with accuracy, precision, recall, F1-score, ROC-AUC, and confusion matrices.',
        'Provides a Streamlit interface for predictions and visualising saved results.'
      ],
      githubUrl: 'https://github.com/Ameeza/Breast-Cancer--Generative-AI-'
    },
    {
      title: 'Machine Learning Model Benchmarking Pipeline',
      description: 'A collection of applied AI/ML projects covering model development, comparison, feature engineering, evaluation, and practical machine-learning workflows.',
      image: '/project-ml.svg',
      technologies: ['Python', 'Jupyter Notebook', 'Scikit-learn', 'TensorFlow', 'Keras', 'Pandas', 'NumPy', 'NLP', 'Computer Vision'],
      metrics: [
        { label: 'Project Areas', value: '11', icon: <TrendingUp className="h-4 w-4 text-emerald-400" /> },
        { label: 'Focus', value: 'Model Evaluation', icon: <Zap className="h-4 w-4 text-amber-400" /> }
      ],
      highlights: [
        'Includes applied statistics, supervised and unsupervised learning, ensemble methods, and feature engineering.',
        'Explores model comparison using Logistic Regression, KNN, Decision Trees, and Random Forest.',
        'Covers recommendation systems, neural networks, computer vision, and NLP.',
        'Uses evaluation outputs such as model scores, cross-validation, and performance visualisations.'
      ],
      githubUrl: 'https://github.com/Ameeza/AIML-Projects-'
    },
    {
      title: 'CM Kerala Grievance Redressal Portal',
      description: 'A full-stack assessment prototype for citizen grievance submission and tracking, with CMO administration, department workflows, and optional AI-assisted grievance suggestions. Not an official government service.',
      image: '/project-kerala-portal.svg',
      technologies: ['React', 'Vite', 'Three.js', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Gemini API'],
      metrics: [
        { label: 'District Directory', value: '14', icon: <TrendingUp className="h-4 w-4 text-emerald-400" /> },
        { label: 'User Workflows', value: '3 Roles', icon: <Zap className="h-4 w-4 text-amber-400" /> }
      ],
      highlights: [
        'Supports citizen registration, grievance submission, reference IDs, tracking, and case history.',
        'Includes role-aware CMO and department-officer dashboards for assignment and status updates.',
        'Provides a selectable 14-district explorer and a Three.js-based interactive district visualisation.',
        'Offers Gemini-powered advisory suggestions when configured, with a clearly labelled keyword fallback.'
      ],
      githubUrl: 'https://github.com/Ameeza/cm-kerala-portal-PIC'
    },
    {
      title: 'Traffic Flow Optimization System',
      description: 'A smart computer vision solution targeting gridlock reductions and adaptive signal control in dense urban environments.',
      image: '/project-traffic.png',
      technologies: ['Python', 'OpenCV', 'Computer Vision', 'Streamlit', 'YOLO'],
      metrics: [
        { label: 'Traffic Flow Increase', value: '+40%', icon: <TrendingUp className="h-4 w-4 text-emerald-400" /> },
        { label: 'Queue Time Reduction', value: '-33%', icon: <Zap className="h-4 w-4 text-amber-400" /> }
      ],
      highlights: [
        'Real-time object detection & vehicle counting.',
        'Adaptive, demand-responsive traffic signal scheduling.',
        'Interactive live congestion status dashboard.',
        'Heatmap density visualization for city planners.'
      ],
      githubUrl: 'https://github.com/Ameeza',
      demoUrl: '#'
    },
    {
      title: 'MAX – Student Personal Assistant',
      description: 'A voice-enabled personal academic AI assistant designed to optimize study scheduling, email management, and classroom productivity.',
      image: '/project-max.png',
      technologies: ['Python', 'Streamlit', 'Gemini 1.5 Flash', 'SpeechRecognition', 'Pyttsx3'],
      metrics: [
        { label: 'Productivity Boost', value: '+60%', icon: <TrendingUp className="h-4 w-4 text-emerald-400" /> },
        { label: 'Interaction Latency', value: '< 1s', icon: <Zap className="h-4 w-4 text-amber-400" /> }
      ],
      highlights: [
        'Voice-to-text input with intelligent speech synthesis responses.',
        'Automated academic email draft generation.',
        'Multi-turn conversation history with context preservation.',
        'Strict educational safety guardrails (safe academic mode).'
      ],
      githubUrl: 'https://github.com/Ameeza',
      demoUrl: '#'
    }
  ];

  return (
    <section id="projects" className="relative py-24 border-t border-white/5">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-primary-purple/5 blur-[150px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-accent-cyan/5 blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-base font-semibold text-accent-cyan tracking-wider uppercase font-display">
            Featured Projects
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Pioneering AI Implementations
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-purple to-primary-blue mx-auto rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass-panel rounded-[24px] overflow-hidden border border-white/10 hover:border-accent-cyan/45 hover:shadow-2xl hover:shadow-cyan-500/5 group transition-all duration-300 flex flex-col h-full shadow-lg shadow-black/30"
            >
              {/* Project Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden border-b border-white/5 bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-80" />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow text-left space-y-6">
                <div className="space-y-4">
                  {/* Title & Description */}
                  <h4 className="text-xl font-display font-extrabold text-white group-hover:text-accent-cyan transition-colors leading-snug">
                    {project.title}
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <ul className="space-y-2 pt-2">
                    {project.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start text-xs text-slate-400 leading-normal">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan mt-1.5 mr-2 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-5 pt-4 border-t border-white/5">
                  {/* Impact Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    {project.metrics.map((metric, mIdx) => (
                      <div key={mIdx} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center space-x-2.5">
                        <div className="p-2 rounded-lg bg-slate-900 border border-white/5 shrink-0">
                          {metric.icon}
                        </div>
                        <div className="text-left">
                          <div className="text-xs text-slate-500 font-medium leading-none">
                            {metric.label}
                          </div>
                          <div className="text-sm font-bold text-white mt-1 leading-none font-mono">
                            {metric.value}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-white transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Links */}
                  <div className="flex items-center space-x-3 pt-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 border border-slate-850 hover:border-slate-700 transition-all duration-300"
                    >
                      <Github className="h-4 w-4" />
                      <span>Codebase</span>
                    </a>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target={project.demoUrl.startsWith('http') ? '_blank' : undefined}
                        rel={project.demoUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-primary-purple to-primary-blue hover:from-primary-purple/90 hover:to-primary-blue/90 border border-white/10 shadow-lg shadow-purple-500/10 hover:shadow-purple-500/25 transition-all duration-300"
                      >
                        <ExternalLink className="h-4 w-4 text-accent-cyan" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
