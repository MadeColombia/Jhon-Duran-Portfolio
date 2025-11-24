import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Top Navigation Bar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="relative z-10 w-full flex flex-col max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Decorative Background Elements */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
           <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-100/30 rounded-full blur-3xl -translate-y-1/2 mix-blend-multiply"></div>
           <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-3xl translate-x-1/3 mix-blend-multiply"></div>
           <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-100/30 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3 mix-blend-multiply"></div>
        </div>

        {/* Content Render - Single Page Scroll */}
        <div className="relative z-10 w-full flex flex-col">
          <section id="about" className="min-h-screen flex flex-col justify-center pt-20">
             <Hero />
          </section>

          {/* Adjusted padding to work better with scroll-padding-top and the fixed header */}
          <section id="experience" className="pt-16 md:pt-24">
             <Experience />
          </section>

          <section id="projects" className="pt-16 md:pt-24">
             <Projects />
          </section>

          <section id="skills" className="pt-16 md:pt-24">
             <Skills />
          </section>

          <section id="contact" className="pt-16 md:pt-24 pb-24">
             <Contact />
          </section>
          
          {/* Footer */}
          <footer className="py-12 text-center border-t border-slate-200 mt-12">
            <p className="text-slate-600 font-medium">John Gregory Duran</p>
            <p className="text-slate-400 text-sm mt-2">&copy; {new Date().getFullYear()} All rights reserved.</p>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default App;