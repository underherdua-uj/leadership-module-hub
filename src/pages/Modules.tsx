import React from 'react';
import { motion } from 'framer-motion';
import { LED_MODULES } from '../data/ledModules';
import { Shield, Scale, MessageSquare, Globe, ArrowRight, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const iconMap: Record<string, any> = {
  Shield: Shield,
  Scale: Scale,
  MessageSquare: MessageSquare,
  Globe: Globe,
};

const Modules = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="mb-4 bg-yellow-500 text-slate-900 font-black px-4 py-1 uppercase tracking-widest text-xs">
              The Core Curriculum
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tight">
              Leadership <span className="text-blue-900">Mastery</span>
            </h1>
            <p className="text-slate-600 text-xl font-medium leading-relaxed">
              A comprehensive, four-pillar curriculum designed to transform university students into ethical, influential leaders ready to impact their communities.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {LED_MODULES.map((module, index) => {
            const Icon = iconMap[module.icon];
            return (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-slate-100 group hover:shadow-2xl transition-all duration-500"
              >
                <div className="h-72 relative overflow-hidden">
                  <img 
                    src={module.image} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    alt={module.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent"></div>
                  <div className="absolute bottom-8 left-8 flex items-center gap-4">
                    <div className="p-4 bg-yellow-500 rounded-2xl shadow-2xl transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                      <Icon className="h-8 w-8 text-slate-900" />
                    </div>
                    <div>
                      <span className="text-white font-black tracking-widest uppercase text-xs block mb-1 opacity-80">Phase 0{index + 1}</span>
                      <h3 className="text-2xl font-black text-white">{module.title}</h3>
                    </div>
                  </div>
                </div>
                <div className="p-10">
                  <p className="text-slate-600 mb-10 text-lg leading-relaxed font-medium line-clamp-3">
                    {module.shortDescription}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-10">
                    {module.learningOutcomes.slice(0, 3).map((outcome, oIdx) => (
                      <span key={oIdx} className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-900 text-xs font-black uppercase tracking-wider">
                        <GraduationCap className="h-3 w-3 mr-1" /> {outcome.split(' ')[0]} Focus
                      </span>
                    ))}
                  </div>

                  <Link to={`/modules/${module.id}`}>
                    <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-7 rounded-2xl group text-lg transition-all shadow-xl active:scale-[0.98]">
                      Access Training Module <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-2" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Scalability note */}
        <div className="mt-24 p-12 bg-blue-900 rounded-[3rem] shadow-2xl overflow-hidden relative group">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-yellow-500 rounded-full blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-black mb-4 text-white">Join the Pilot Cohort</h3>
              <p className="text-blue-100 text-lg font-medium max-w-xl">
                Applications are currently open for students at Haramaya University to participate in the first full delivery of this curriculum.
              </p>
            </div>
            <Link to="/apply">
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-black px-10 py-8 rounded-2xl text-xl shadow-2xl transition-all hover:scale-105 active:scale-95">
                Apply Now
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modules;