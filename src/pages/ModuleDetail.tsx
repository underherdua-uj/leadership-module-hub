import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LED_MODULES } from '../data/ledModules';
import { 
  ArrowLeft, 
  CheckCircle2, 
  HelpCircle, 
  BookOpen, 
  ListChecks, 
  Target, 
  Briefcase, 
  Users, 
  MessageSquareQuote,
  GraduationCap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const ModuleDetail = () => {
  const { id } = useParams();
  const module = LED_MODULES.find(m => m.id === id);

  if (!module) return <Navigate to="/modules" />;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="relative h-[450px]">
        <img 
          src={module.image} 
          className="w-full h-full object-cover" 
          alt={module.title}
        />
        <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <Link to="/modules" className="inline-flex items-center text-yellow-500 mb-8 hover:text-yellow-400 font-bold transition-colors">
              <ArrowLeft className="mr-2 h-5 w-5" /> Back to Curriculum
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <Badge className="mb-4 bg-yellow-500 text-slate-900 font-black px-4 py-1 uppercase tracking-widest text-xs">
                Module Overview
              </Badge>
              <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
                {module.title}
              </h1>
              <p className="text-xl text-slate-200 font-medium leading-relaxed">
                {module.description}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-24 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Objective Section */}
            <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white">
              <CardHeader className="bg-blue-900 p-8 text-white">
                <div className="flex items-center gap-3 text-yellow-500 mb-2">
                  <Target className="h-6 w-6" />
                  <span className="font-bold uppercase tracking-widest text-sm">Learning Objective</span>
                </div>
                <CardTitle className="text-2xl font-bold">What We Aim to Achieve</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <p className="text-xl text-slate-700 leading-relaxed italic font-medium">
                  "{module.objective}"
                </p>
              </CardContent>
            </Card>

            {/* Lessons Section */}
            <div className="space-y-8">
              <h2 className="text-3xl font-black text-slate-900 flex items-center gap-4">
                <BookOpen className="h-8 w-8 text-blue-800" />
                Curriculum Lessons
              </h2>
              
              {module.lessons.map((lesson, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <Card className="border-none shadow-lg rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300">
                    <CardHeader className="bg-slate-50 border-b border-slate-100 p-8">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3 text-blue-800">
                          <span className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-900 font-black text-lg">
                            {idx + 1}
                          </span>
                          <span className="font-bold uppercase tracking-widest text-sm">Lesson Focus</span>
                        </div>
                      </div>
                      <CardTitle className="text-2xl md:text-3xl font-black text-slate-900">{lesson.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 bg-white space-y-8">
                      <div className="space-y-4">
                        <h4 className="text-blue-900 font-black uppercase text-xs tracking-widest">Explanation</h4>
                        <p className="text-gray-700 text-lg leading-relaxed">{lesson.explanation}</p>
                      </div>

                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                          <h5 className="text-slate-900 font-black mb-4 flex items-center gap-2 uppercase text-xs tracking-widest">
                            <ListChecks className="h-4 w-4 text-blue-600" /> Key Concepts
                          </h5>
                          <ul className="space-y-3">
                            {lesson.keyConcepts.map((concept, cIdx) => (
                              <li key={cIdx} className="flex items-start gap-3">
                                <CheckCircle2 className="h-4 w-4 mt-1 text-green-600 shrink-0" />
                                <span className="text-slate-700 font-bold text-sm">{concept}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-100">
                          <h5 className="text-yellow-900 font-black mb-4 flex items-center gap-2 uppercase text-xs tracking-widest">
                            <Briefcase className="h-4 w-4 text-yellow-700" /> Real-Life Application
                          </h5>
                          <p className="text-yellow-950 text-sm font-medium leading-relaxed italic">
                            {lesson.realLifeApplication}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Case Study Section */}
            <div className="space-y-8">
              <h2 className="text-3xl font-black text-slate-900 flex items-center gap-4">
                <Users className="h-8 w-8 text-blue-800" />
                Practical Case Study
              </h2>
              <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white">
                <div className="h-3 bg-gradient-to-r from-blue-900 via-yellow-500 to-blue-900"></div>
                <CardContent className="p-10 space-y-8">
                  <div>
                    <h3 className="text-3xl font-black text-slate-900 mb-6">{module.caseStudy.title}</h3>
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-blue-900 font-black uppercase text-xs tracking-widest mb-2">The Situation</h4>
                        <p className="text-slate-700 text-lg leading-relaxed">{module.caseStudy.situation}</p>
                      </div>
                      <div className="bg-red-50 p-6 rounded-2xl border-l-8 border-red-500">
                        <h4 className="text-red-900 font-black uppercase text-xs tracking-widest mb-2">The Problem</h4>
                        <p className="text-red-950 text-lg font-bold leading-relaxed">{module.caseStudy.problem}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-slate-100">
                    <h4 className="text-slate-900 font-black uppercase text-xs tracking-widest mb-6">Discussion Questions</h4>
                    <div className="grid gap-4">
                      {module.caseStudy.discussionQuestions.map((q, idx) => (
                        <div key={idx} className="flex items-start gap-4 bg-slate-50 p-5 rounded-xl">
                          <MessageSquareQuote className="h-6 w-6 text-blue-600 shrink-0" />
                          <p className="text-slate-800 font-bold italic">"{q}"</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">
            {/* Learning Outcomes Sidebar */}
            <Card className="border-none shadow-xl rounded-[2rem] bg-slate-900 text-white overflow-hidden">
              <CardHeader className="p-8 pb-4">
                <div className="flex items-center gap-3 text-yellow-500 mb-2">
                  <GraduationCap className="h-6 w-6" />
                  <span className="font-bold uppercase tracking-widest text-sm">Outcomes</span>
                </div>
                <CardTitle className="text-2xl font-black">What You'll Master</CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                <ul className="space-y-4">
                  {module.learningOutcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-1 text-yellow-500">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>
                      <span className="text-slate-200 font-bold leading-tight">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Activities Sidebar */}
            <Card className="border-none shadow-xl rounded-[2rem] bg-yellow-500 overflow-hidden">
              <CardHeader className="p-8 pb-4">
                <div className="flex items-center gap-3 text-slate-900 mb-2">
                  <Briefcase className="h-6 w-6" />
                  <span className="font-bold uppercase tracking-widest text-sm">Practical Action</span>
                </div>
                <CardTitle className="text-2xl font-black text-slate-900">Module Activity</CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                {module.activities.map((act, idx) => (
                  <div key={idx} className="space-y-4">
                    <h4 className="font-black text-slate-900 text-xl">{act.title}</h4>
                    <div className="bg-white/30 backdrop-blur-sm p-5 rounded-2xl border border-white/20 text-slate-900">
                      <p className="font-bold mb-3 uppercase text-[10px] tracking-widest text-slate-800">Instructions:</p>
                      <p className="font-bold text-sm leading-relaxed mb-4">{act.instructions}</p>
                      <p className="font-bold mb-3 uppercase text-[10px] tracking-widest text-slate-800">Objective:</p>
                      <p className="font-medium text-xs leading-relaxed">{act.objective}</p>
                    </div>
                  </div>
                ))}
                <Link to="/apply" className="block mt-8">
                  <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-7 rounded-2xl transition-all shadow-xl">
                    Apply for this Module
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Reflection Sidebar */}
            <Card className="border-none shadow-xl rounded-[2rem] bg-white overflow-hidden">
              <CardHeader className="p-8 pb-4">
                <div className="flex items-center gap-3 text-blue-800 mb-2">
                  <HelpCircle className="h-6 w-6" />
                  <span className="font-bold uppercase tracking-widest text-sm">Deep Dive</span>
                </div>
                <CardTitle className="text-2xl font-black text-slate-900">Self-Reflection</CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <div className="space-y-6">
                  {module.reflectionQuestions.map((q, idx) => (
                    <div key={idx} className="border-l-4 border-yellow-500 pl-4 py-1">
                      <p className="text-slate-700 italic font-bold">"{q}"</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="p-8 bg-blue-50 rounded-[2rem] shadow-inner border border-blue-100">
              <h4 className="font-black text-blue-900 mb-4 uppercase text-xs tracking-widest">Certification Path</h4>
              <p className="text-blue-800 text-sm font-bold mb-6 leading-relaxed">Completion of this module contributes 25% towards your Certified Ethical Leader (CEL) designation at Haramaya University.</p>
              <Button variant="outline" className="w-full border-blue-200 text-blue-900 font-black py-6 rounded-2xl cursor-not-allowed opacity-60">
                Module Assessment Available Soon
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleDetail;