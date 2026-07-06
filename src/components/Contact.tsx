import React, { useState } from 'react';
import { Mail, MapPin, Linkedin, Github, Send, MessageSquare } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const contactInfo = [
    {
      label: 'Email',
      value: 'fathuameezu19@gmail.com',
      icon: <Mail className="h-5 w-5 text-accent-cyan" />,
      href: 'mailto:fathuameezu19@gmail.com'
    },
    {
      label: 'Location',
      value: 'Bangalore, Karnataka, India',
      icon: <MapPin className="h-5 w-5 text-primary-purple" />,
      href: 'https://maps.google.com/?q=Bangalore,Karnataka,India'
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/bibifathima12',
      icon: <Linkedin className="h-5 w-5 text-blue-400" />,
      href: 'https://www.linkedin.com/in/bibifathima12/'
    },
    {
      label: 'GitHub',
      value: 'github.com/Ameeza',
      icon: <Github className="h-5 w-5 text-slate-300" />,
      href: 'https://github.com/Ameeza'
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      const emailRecipient = 'fathuameezu19@gmail.com';
      const emailSubject = encodeURIComponent(formData.subject || 'Portfolio Inquiry');
      
      const emailBody = encodeURIComponent(
        `Hello BiBi Fathima,\n\nYou have received a new message from your portfolio contact form:\n\n` +
        `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n\n` +
        `Message:\n${formData.message}\n\n` +
        `Best regards,\n${formData.name}`
      );
      
      const mailtoUrl = `mailto:${emailRecipient}?subject=${emailSubject}&body=${emailBody}`;
      
      // Trigger user's default email client
      window.location.href = mailtoUrl;

      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 8000);
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };



  return (
    <section id="contact" className="relative py-24 border-t border-white/5 bg-slate-950/40">
      {/* Background glow decoration */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-primary-purple/5 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-accent-cyan/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-base font-semibold text-accent-cyan tracking-wider uppercase font-display">
            Contact
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Get In Touch
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-purple to-primary-blue mx-auto rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-left space-y-3">
              <h4 className="text-2xl font-display font-bold text-white">
                Let's Build Something Amazing
              </h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Whether you are looking to hire a driven AI & Machine Learning engineer, collaborate on research, or discuss custom software development, feel free to drop a message or reach out directly.
              </p>
            </div>

            {/* Direct Channel Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, idx) => (
                <a
                  key={idx}
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel p-5 rounded-[18px] border border-white/5 hover:border-accent-cyan/30 flex items-center space-x-4 hover:translate-x-1 transition-all duration-300 group shadow-md"
                >
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-white group-hover:bg-gradient-to-br group-hover:from-primary-purple group-hover:to-primary-blue group-hover:border-transparent group-hover:scale-105 transition-all duration-300">
                    {info.icon}
                  </div>
                  <div className="text-left space-y-0.5">
                    <div className="text-[10px] uppercase tracking-wider font-semibold text-slate-500">
                      {info.label}
                    </div>
                    <div className="text-sm font-semibold text-white group-hover:text-accent-cyan transition-colors">
                      {info.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass-panel p-6 sm:p-10 rounded-[24px] border border-white/10 shadow-2xl space-y-5 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-slate-400">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-slate-900 border border-white/5 focus:border-accent-cyan rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-slate-400">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-slate-900 border border-white/5 focus:border-accent-cyan rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-all"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-semibold text-slate-400">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full bg-slate-900 border border-white/5 focus:border-accent-cyan rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-all"
                  placeholder="Subject of message"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-slate-400">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-slate-900 border border-white/5 focus:border-accent-cyan rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-all resize-none"
                  placeholder="Write your message here..."
                />
              </div>

              {/* Submit Button & Status */}
              <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center space-x-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-primary-purple to-primary-blue hover:from-primary-purple/90 hover:to-primary-blue/90 border border-white/10 shadow-lg shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-purple-500/35 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                >
                  <Send className="h-4 w-4 text-accent-cyan" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>

                 {submitStatus === 'success' && (
                   <span className="text-sm font-semibold text-emerald-400 flex flex-col items-start gap-1">
                     <span className="flex items-center space-x-1.5 animate-pulse">
                       <MessageSquare className="h-4 w-4" />
                       <span>Email drafted successfully!</span>
                     </span>
                     <span className="text-[10px] text-slate-400 font-normal leading-tight">
                       Your email client has been opened. Please click 'Send' to deliver the message.
                     </span>
                   </span>
                 )}

                 {submitStatus === 'error' && (
                   <span className="text-sm font-semibold text-red-400 flex items-center space-x-1.5">
                     <MessageSquare className="h-4 w-4" />
                     <span>Failed to draft email. Please try the email link on the left directly.</span>
                   </span>
                 )}


              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
