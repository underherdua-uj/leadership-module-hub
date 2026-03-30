import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle2, Lightbulb, BookOpen, Target, ArrowRight } from 'lucide-react';
import { LeadershipModule } from '../types/leadership';
import { motion } from 'framer-motion';

interface RuleDetailProps {
  rule: LeadershipModule;
}

export const RuleDetail: React.FC<RuleDetailProps> = ({ rule }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8 pb-12"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 rounded-xl text-primary">
             <BookOpen className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">{rule.title}</h1>
        </div>
        <p className="text-xl text-slate-600 leading-relaxed max-w-3xl">
          {rule.explanation}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Key Takeaways
          </h2>
          <div className="space-y-3">
            {rule.keyTakeaways.map((point, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3 p-4 bg-white border border-slate-100 rounded-xl shadow-sm"
              >
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">{point}</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            Case Study
          </h2>
          <Card className="border-none shadow-md bg-gradient-to-br from-slate-50 to-white">
            <CardHeader className="pb-2">
              <Badge variant="secondary" className="w-fit mb-2">CASE STUDY</Badge>
              <CardTitle className="text-lg text-slate-800">{rule.caseStudy.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-slate-600">
              <div>
                <strong className="text-slate-900 block mb-1">Description:</strong>
                {rule.caseStudy.description}
              </div>
              <div className="p-3 bg-primary/5 rounded-lg border border-primary/10">
                <strong className="text-primary block mb-1">The Outcome:</strong>
                {rule.caseStudy.outcome}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>

      <div className="pt-6 border-t border-slate-100">
        <div className="bg-slate-900 text-white p-8 rounded-2xl overflow-hidden relative">
          <div className="relative z-10 max-w-2xl">
            <h3 className="text-2xl font-bold mb-4">Action Plan</h3>
            <div className="space-y-2 mb-6">
              {rule.actionPlan.map((step, idx) => (
                <p key={idx} className="text-slate-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full" />
                  {step}
                </p>
              ))}
            </div>
            <button className="flex items-center gap-2 bg-white text-slate-900 px-6 py-3 rounded-full font-semibold hover:bg-slate-100 transition-colors">
              Take Action <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-full bg-primary/20 blur-3xl rounded-full -mr-32 -mt-32"></div>
        </div>
      </div>
    </motion.div>
  );
};