import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, Target, Lightbulb } from 'lucide-react';
import { LeadershipModule } from '../types/leadership';

interface RuleWithCaseStudyProps {
  module: LeadershipModule;
}

export const RuleWithCaseStudy: React.FC<RuleWithCaseStudyProps> = ({ module }) => {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      {/* Detailed Explanation */}
      <section>
        <div className="flex items-center gap-3 mb-6 text-indigo-600">
          <BookOpen className="w-7 h-7" />
          <h3 className="text-2xl font-black tracking-tight">The Core Concept</h3>
        </div>
        <div className="space-y-6">
          <p className="text-slate-600 leading-relaxed text-xl italic font-medium border-l-4 border-indigo-200 pl-6 py-2">
            "{module.description}"
          </p>
          <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 text-slate-700 text-lg leading-relaxed whitespace-pre-line shadow-inner">
            {module.explanation}
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 md:p-12 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl shadow-indigo-200">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Award className="w-40 h-40" />
        </div>
        <div className="relative z-10">
          <div className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-md text-white text-xs font-black rounded-full mb-6 uppercase tracking-[0.2em]">
            Real-World Impact
          </div>
          <h3 className="text-3xl font-black mb-6 leading-tight">{module.caseStudy.title}</h3>
          <p className="text-indigo-50 text-lg mb-8 leading-relaxed font-medium">
            {module.caseStudy.description}
          </p>
          <div className="bg-black/20 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
            <h4 className="font-black text-white uppercase text-xs tracking-widest mb-3 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              The Outcome
            </h4>
            <p className="text-indigo-100 text-base leading-relaxed italic">
              {module.caseStudy.outcome}
            </p>
          </div>
        </div>
      </section>

      {/* Grid for Takeaways and Action Plan */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Key Takeaways */}
        <section className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6 text-emerald-600">
            <Lightbulb className="w-7 h-7" />
            <h3 className="text-xl font-black">Key Takeaways</h3>
          </div>
          <div className="space-y-4">
            {module.keyTakeaways.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="mt-1.5 w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                <span className="text-slate-600 font-medium leading-relaxed">{item}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Action Plan */}
        <section className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6 text-amber-600">
            <Target className="w-7 h-7" />
            <h3 className="text-xl font-black">Action Steps</h3>
          </div>
          <div className="space-y-4">
            {module.actionPlan.map((action, idx) => (
              <div key={idx} className="flex gap-4 p-4 bg-amber-50/50 rounded-2xl border border-amber-100/50">
                <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-black text-sm">
                  {idx + 1}
                </div>
                <p className="text-slate-700 text-sm font-semibold pt-1.5">{action}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};