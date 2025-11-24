import React from 'react';
import { EXPERIENCE_DATA } from '../constants';
import { Calendar, ChevronRight } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 lg:px-12 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-16">
         <span className="w-12 h-1 bg-emerald-500 rounded-full"></span>
         <h2 className="text-3xl font-bold text-slate-900">Work History</h2>
      </div>
      
      <div className="relative space-y-12">
        {/* Vertical Line */}
        <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-slate-200 md:left-1/2 md:-ml-0.5"></div>

        {EXPERIENCE_DATA.map((job, index) => {
          const isEven = index % 2 === 0;
          return (
            <div key={job.id} className={`relative flex flex-col md:flex-row gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Timeline Dot */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-white border-4 border-emerald-500 rounded-full -ml-[7px] mt-1.5 z-10 shadow-sm"></div>

              {/* Content Card */}
              <div className="ml-12 md:ml-0 md:w-1/2 p-8 bg-white border border-slate-200 rounded-2xl hover:border-emerald-200 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 group">
                <div className="flex flex-col gap-1 mb-4">
                  <h3 className="text-xl font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">
                    {job.role}
                  </h3>
                  <div className="text-lg font-medium text-slate-600">
                    {job.company}
                  </div>
                  <div className="flex items-center text-slate-400 text-sm gap-2 mt-1 font-medium uppercase tracking-wide">
                    <Calendar size={14} />
                    <span>{job.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-3">
                  {job.description.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-600 text-sm leading-relaxed">
                      <ChevronRight size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Empty space for the other side of the timeline on desktop */}
              <div className="hidden md:block md:w-1/2"></div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Experience;