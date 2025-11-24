import React from 'react';
import { SKILLS_DATA } from '../constants';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xl">
        <p className="text-emerald-600 font-bold mb-1">{label}</p>
        <p className="text-slate-600 text-sm">Proficiency: <span className="font-semibold text-slate-900">{payload[0].value}%</span></p>
      </div>
    );
  }
  return null;
};

const Skills: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto py-12 px-6 lg:px-12 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-16">
         <span className="w-12 h-1 bg-emerald-500 rounded-full"></span>
         <h2 className="text-3xl font-bold text-slate-900">Skills & Expertise</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Chart Section */}
        <div className="h-[450px] w-full bg-white rounded-3xl border border-slate-200 shadow-sm relative p-4">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={SKILLS_DATA}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="name" tick={{ fill: '#475569', fontSize: 13, fontWeight: 500 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar
                name="Skill Level"
                dataKey="level"
                stroke="#10b981"
                strokeWidth={3}
                fill="#10b981"
                fillOpacity={0.2}
              />
              <Tooltip content={<CustomTooltip />} cursor={false} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* List Section */}
        <div className="space-y-8">
          <div className="space-y-6">
            {SKILLS_DATA.map((skill) => (
                <div key={skill.name} className="group">
                <div className="flex justify-between mb-2">
                    <span className="text-slate-700 font-bold group-hover:text-emerald-600 transition-colors">{skill.name}</span>
                    <span className="text-slate-400 text-sm font-medium">{skill.level}%</span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                    />
                </div>
                </div>
            ))}
          </div>

          {/* Stats Grid - Updated to be responsive and better aligned text */}
          <div className="pt-8 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group cursor-default flex flex-col items-center justify-center">
               <div className="text-3xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">2025</div>
               <div className="text-xs text-slate-500 uppercase tracking-wider mt-2 font-semibold">Graduate</div>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group cursor-default flex flex-col items-center justify-center">
               <div className="text-3xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">2</div>
               <div className="text-xs text-slate-500 uppercase tracking-wider mt-2 font-semibold">Degrees</div>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group cursor-default flex flex-col items-center justify-center">
               <div className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors whitespace-nowrap">Native / B2</div>
               <div className="text-xs text-slate-500 uppercase tracking-wider mt-2 font-semibold">Spanish / English</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;