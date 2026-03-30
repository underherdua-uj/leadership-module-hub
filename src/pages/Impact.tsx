import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../data/ledModules';
import { MapPin, Calendar, TrendingUp, Heart, Globe2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Impact = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter"
          >
            Pilot <span className="text-yellow-500">Impact</span> Scope
          </motion.h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg font-medium">
            Our model is designed for tangible results. During the pilot phase at Haramaya University, we will track and report on early-stage outcomes.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            { label: "Total Service Hours", value: "Pilot cohort launching", icon: Heart },
            { label: "Target Partners", value: "Pilot cohort launching", icon: MapPin },
            { label: "Lives Benefited", value: "Pilot cohort launching", icon: TrendingUp },
            { label: "Active Initiatives", value: "Pilot cohort launching", icon: Globe2 },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 text-center flex flex-col items-center hover:shadow-xl transition-all">
              <div className="p-4 bg-blue-50 text-blue-900 rounded-2xl mb-4">
                <stat.icon className="h-8 w-8" />
              </div>
              <div className="text-2xl font-black text-slate-900 tracking-tighter mb-1">{stat.value}</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-widest font-black">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="h-full border-none shadow-xl hover:shadow-2xl transition-all rounded-[3rem] overflow-hidden flex flex-col group hover:-translate-y-2">
                <div className="bg-slate-900 p-8 flex justify-between items-center text-white">
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-yellow-500 flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5" /> {project.date}
                  </span>
                  <div className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-black tracking-widest">PILOT_V1</div>
                </div>
                <CardHeader className="p-10 pb-4">
                  <div className="flex items-center gap-2 text-blue-600 font-black uppercase text-[10px] tracking-widest mb-4">
                    <MapPin className="h-3 w-3" /> {project.location}
                  </div>
                  <CardTitle className="text-3xl font-black text-slate-900 mb-2 leading-tight">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="px-10 pb-10 flex-grow">
                  <p className="text-gray-600 mb-8 font-medium leading-relaxed italic opacity-80">"{project.description}"</p>
                  <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100 transition-colors group-hover:bg-blue-50">
                    <h5 className="text-blue-900 font-black text-xs uppercase mb-3 flex items-center gap-2 tracking-widest">
                      <TrendingUp className="h-4 w-4" /> Impact Outcome
                    </h5>
                    <p className="text-slate-800 font-bold leading-relaxed">{project.impact}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Submit Project CTA */}
        <div className="mt-20 bg-blue-900 p-16 rounded-[4rem] text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full -mr-48 -mt-48 blur-[80px]"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -ml-48 -mb-48 blur-[80px]"></div>
          
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tighter relative z-10">Ready to Launch Your Legacy?</h2>
          <p className="text-blue-200 font-medium mb-10 max-w-xl mx-auto text-lg relative z-10">
            The LED-Hub pilot provides a platform for student-led initiatives to be developed and tested.
          </p>
          <Link to="/apply" className="relative z-10">
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-black px-12 py-8 text-2xl rounded-2xl shadow-2xl transition-all hover:scale-105">
              Apply for Pilot Cohort
            </Button>
          </Link>
          <p className="mt-8 text-blue-400 text-xs font-black uppercase tracking-[0.3em] relative z-10">Pilot Phase: Initial Development</p>
        </div>
      </div>
    </div>
  );
};

export default Impact;