import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Twitter, Mail } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || isMobileMenuOpen 
            ? 'bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Logo / Name */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="cursor-pointer z-50 flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:scale-105 transition-transform">
              JD
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight group-hover:text-emerald-600 transition-colors">
              John G. Duran
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
            
            <div className="w-px h-6 bg-slate-200 mx-2"></div>
            
            <div className="flex items-center gap-4">
               <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors">
                  <Github size={18} />
               </a>
               <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-[#0077b5] transition-colors">
                  <Linkedin size={18} />
               </a>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden z-50 p-2 text-slate-600 hover:text-emerald-600 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-white z-40 md:hidden flex flex-col items-center justify-center space-y-8 transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="text-2xl font-bold text-slate-800 hover:text-emerald-600 transition-colors"
          >
            {item.label}
          </button>
        ))}
        
        <div className="flex gap-6 mt-8 pt-8 border-t border-slate-100 w-1/2 justify-center">
          <a href="#" className="p-3 bg-slate-50 rounded-full text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 transition-colors">
             <Github size={24} />
          </a>
          <a href="#" className="p-3 bg-slate-50 rounded-full text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 transition-colors">
             <Linkedin size={24} />
          </a>
          <a href="#" className="p-3 bg-slate-50 rounded-full text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 transition-colors">
             <Twitter size={24} />
          </a>
          <a href="#" className="p-3 bg-slate-50 rounded-full text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 transition-colors">
             <Mail size={24} />
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;