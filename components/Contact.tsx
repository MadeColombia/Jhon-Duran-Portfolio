import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import { Github, Linkedin, Twitter, Mail, Send, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Github': return <Github size={22} />;
      case 'Linkedin': return <Linkedin size={22} />;
      case 'Twitter': return <Twitter size={22} />;
      case 'Mail': return <Mail size={22} />;
      case 'Phone': return <Phone size={22} />;
      default: return <Mail size={22} />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-12 px-6 lg:px-12 animate-in fade-in duration-500">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Let's Connect</h2>
        <p className="text-slate-500 text-lg max-w-xl mx-auto leading-relaxed">
          Open to discussing economic analysis, research opportunities, or just connecting.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
        {/* Contact Form */}
        <div className="bg-white p-8 lg:p-10 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
          <h3 className="text-xl font-bold text-slate-900 mb-8">Send me a message</h3>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">Name</label>
              <input type="text" id="name" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all placeholder:text-slate-400" placeholder="Your Name" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
              <input type="email" id="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all placeholder:text-slate-400" placeholder="your.email@example.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
              <textarea id="message" rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all placeholder:text-slate-400" placeholder="Hello John..."></textarea>
            </div>
            <button type="submit" className="w-full bg-slate-900 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-emerald-500/30 flex items-center justify-center gap-2">
              Send Message <Send size={18} />
            </button>
          </form>
        </div>

        {/* Social Links & Info */}
        <div className="flex flex-col justify-center space-y-8">
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-6">Contact Details</h3>
            <div className="grid grid-cols-1 gap-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-2xl hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300 group"
                >
                  <div className="p-3 bg-slate-50 rounded-xl text-slate-500 group-hover:text-white group-hover:bg-emerald-500 transition-all shrink-0">
                    {getIcon(link.icon)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{link.platform}</span>
                    <span className="font-semibold text-slate-700 group-hover:text-slate-900 truncate">{link.label || link.url}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
          
          <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-emerald-100 rounded-full blur-2xl opacity-50"></div>
             <p className="text-slate-600 italic text-center text-lg leading-relaxed relative z-10">
               "Applying economic tools to improve social outcomes and address inequality."
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;