import React from 'react';
import { EXPERIENCE_DATA, EDUCATION_DATA } from '../constants';
import { Calendar, ChevronRight, GraduationCap, Briefcase } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 lg:px-12 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-16">
         <span className="w-12 h-1 bg-emerald-500 rounded-full"></span>
         <h2 className="text-3xl font-bold text-slate-900">Education & Experience</h2>
      </div>
      
      <div className="space-y-16">
        
        {/* Education - Prioritized for Entry Level */}
        <div>
            <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                    <GraduationCap size={20} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Education</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {EDUCATION_DATA.map((edu) => (
                    <div key={edu.id} className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-emerald-200 transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/50 group flex flex-col">
                        <div className="mb-4">
                            <div className="text-sm font-bold text-emerald-600 mb-1 uppercase tracking-wider">{edu.period}</div>
                            <h4 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{edu.degree}</h4>
                            <p className="text-slate-600 font-medium">{edu.school}</p>
                        </div>
                        <p className="text-slate-500 text-sm leading-relaxed mt-auto pt-4 border-t border-slate-100">
                            {edu.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>

        {/* Professional Experience */}
        <div>
            <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                    <Briefcase size={20} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Internship Experience</h3>
            </div>

            <div className="relative space-y-8 border-l-2 border-slate-200 ml-4 pl-8 md:pl-12 pb-4">
                {EXPERIENCE_DATA.map((job) => (
                <div key={job.id} className="relative">
                    {/* Timeline Dot */}
                    <div className="absolute -left-[41px] md:-left-[57px] top-0 w-4 h-4 bg-white border-4 border-emerald-500 rounded-full shadow-sm mt-1.5"></div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 hover:border-emerald-200 transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/50 group">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
                            <div>
                                <h4 className="text-xl font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">
                                    {job.role}
                                </h4>
                                <div className="text-lg font-medium text-slate-600">
                                    {job.company}
                                </div>
                            </div>
                            <div className="flex items-center text-slate-400 text-sm gap-2 font-medium uppercase tracking-wide bg-slate-50 px-3 py-1 rounded-full self-start">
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
                </div>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};

export default Experience;