import React from 'react';
import { ABOUT_ME } from '../constants';
import { ArrowRight, Database, BarChart2, Brain } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6 lg:px-12 animate-in fade-in duration-700">
      
      <div className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 text-emerald-600 text-xs font-bold tracking-wider uppercase border border-slate-200">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        Available for Hire
      </div>

      <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-8">
        Turning Data into <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
          Decisions.
        </span>
      </h1>

      <p className="text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed mb-12">
        {ABOUT_ME}
      </p>

      <div className="flex flex-wrap gap-4 mb-20">
        <button 
          onClick={scrollToProjects}
          className="px-8 py-4 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl font-semibold transition-all hover:scale-105 flex items-center gap-2 shadow-lg hover:shadow-emerald-500/30"
        >
          View Projects <ArrowRight size={20} />
        </button>
        <button 
          onClick={scrollToContact}
          className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-900 rounded-xl font-semibold border border-slate-200 transition-all hover:scale-105 shadow-sm"
        >
          Contact Me
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-slate-200">
         <div className="flex flex-col gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-emerald-600 mb-2 border border-slate-100 group-hover:bg-emerald-50 transition-colors">
               <Database size={24} />
            </div>
            <h3 className="text-slate-900 font-bold text-lg">Data Engineering</h3>
            <p className="text-sm text-slate-500 leading-relaxed">Building robust ETL pipelines and scalable warehouses.</p>
         </div>
         <div className="flex flex-col gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-emerald-600 mb-2 border border-slate-100 group-hover:bg-emerald-50 transition-colors">
               <BarChart2 size={24} />
            </div>
            <h3 className="text-slate-900 font-bold text-lg">Visualization</h3>
            <p className="text-sm text-slate-500 leading-relaxed">Creating intuitive dashboards for complex datasets.</p>
         </div>
         <div className="flex flex-col gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-emerald-600 mb-2 border border-slate-100 group-hover:bg-emerald-50 transition-colors">
               <Brain size={24} />
            </div>
            <h3 className="text-slate-900 font-bold text-lg">Predictive Analytics</h3>
            <p className="text-sm text-slate-500 leading-relaxed">Forecasting trends using advanced statistical models.</p>
         </div>
      </div>

    </div>
  );
};

export default Hero;