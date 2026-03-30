import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Target, 
  Calendar,
  Users,
  Rocket,
  MapPin,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

const PilotProgram = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative py-32 bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[150px] -mr-96 -mt-96"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-yellow-500/10 rounded-full blur-[120px] -ml-48 -mb-48"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center px-6 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 mb-8 font-black uppercase tracking-widest text-[10px]"
            >
              Current Status: Enrollment Active
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-8xl font-black mb-10 tracking-tighter leading-none"
            >
              Haramaya University <br/><span className="text-yellow-500">Pilot Launch</span>
            </motion.h1>
            <div className="space-y-6 mb-12">
              <p className="text-2xl md:text-3xl font-bold text-white leading-tight">
                Transforming the campus leadership landscape through a full-scale curriculum rollout.
              </p>
              <p className="text-xl text-blue-200 max-w-2xl mx-auto font-medium leading-relaxed">
                The first cohort of 20-30 students will undergo intensive training in foundations, ethics, communication, and social impact.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/apply">
                <Button className="bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-black px-12 py-8 text-xl rounded-2xl shadow-2xl transition-all hover:scale-105">
                  Apply for the Cohort
                </Button>
              </Link>
              <Link to="/modules">
                <Button variant="outline" className="border-white/20 hover:bg-white/10 text-white font-black px-12 py-8 text-xl rounded-2xl backdrop-blur-sm">
                  View Full Curriculum
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pilot Scope Summary */}
      <section className="-mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: "Target Hub", value: "Haramaya Univ.", icon: MapPin },
            { label: "First Cohort", value: "30 Students", icon: Users },
            { label: "Total Lessons", value: "28 Sessions", icon: ShieldCheck },
            { label: "Impact Goal", value: "Community-Led", icon: Target },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 flex flex-col items-center text-center transition-transform hover:-translate-y-2">
              <div className="p-4 bg-blue-50 text-blue-900 rounded-2xl mb-6">
                <stat.icon className="h-8 w-8" />
              </div>
              <div className="text-2xl font-black text-slate-900 tracking-tighter mb-2">{stat.value}</div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Implementation Focus */}
      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-10">
            <div>
              <Badge className="mb-6 bg-blue-900 text-white font-black px-4 py-1 uppercase tracking-widest text-[10px]">
                Strategic Roadmap
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-tight">
                How the Pilot Phase <br/>Operates at Haramaya
              </h2>
            </div>
            <p className="text-slate-600 font-medium text-xl leading-relaxed">
              We are not just teaching theory; we are implementing a rigorous leadership training system designed for the Ethiopian youth context.
            </p>
            <div className="space-y-6">
              {[
                { title: "Intensive Curriculum", desc: "28 detailed lessons across 4 core leadership modules." },
                { title: "Ethics First Approach", desc: "Focus on integrity-based problem solving and anti-corruption." },
                { title: "Action-Based Learning", desc: "Mandatory practical activities and real-world case studies." },
                { title: "Sustainability Focus", desc: "Preparing students to launch and maintain community projects." }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-6 bg-white p-6 rounded-3xl shadow-lg border border-slate-50">
                  <div className="mt-1 p-2 bg-yellow-100 rounded-lg">
                    <CheckCircle2 className="h-6 w-6 text-yellow-700" />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 text-lg">{item.title}</h4>
                    <p className="text-slate-500 font-medium text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-blue-900 p-12 md:p-16 rounded-[4rem] text-white shadow-[0_50px_100px_-20px_rgba(30,58,138,0.3)] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12">
              <Rocket className="h-20 w-20 text-yellow-500/10" />
            </div>
            <h3 className="text-3xl font-black mb-12 flex items-center gap-4">
              <Zap className="h-8 w-8 text-yellow-500" /> Phase 1 Timeline
            </h3>
            <div className="space-y-12 relative before:absolute before:left-[11px] before:top-4 before:bottom-4 before:w-0.5 before:bg-blue-700">
              <div className="relative pl-10">
                <div className="absolute left-0 top-1.5 w-6 h-6 bg-yellow-500 rounded-full border-4 border-blue-900"></div>
                <h4 className="text-yellow-500 font-black uppercase text-[10px] tracking-widest mb-2">Stage 1</h4>
                <p className="text-2xl font-black mb-2">Curriculum Deployment</p>
                <p className="text-blue-200 font-medium">Full 4-module curriculum finalized and ready for the first delivery.</p>
              </div>
              <div className="relative pl-10 opacity-70">
                <div className="absolute left-0 top-1.5 w-6 h-6 bg-blue-700 rounded-full border-4 border-blue-900"></div>
                <h4 className="text-blue-400 font-black uppercase text-[10px] tracking-widest mb-2">Stage 2</h4>
                <p className="text-2xl font-black mb-2">Cohort Selection</p>
                <p className="text-blue-300 font-medium">Applications processed from all departments at Haramaya University.</p>
              </div>
              <div className="relative pl-10 opacity-70">
                <div className="absolute left-0 top-1.5 w-6 h-6 bg-blue-700 rounded-full border-4 border-blue-900"></div>
                <h4 className="text-blue-400 font-black uppercase text-[10px] tracking-widest mb-2">Stage 3</h4>
                <p className="text-2xl font-black mb-2">Workshop Immersion</p>
                <p className="text-blue-300 font-medium">Intensive sessions focusing on foundations, ethics, and project design.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-yellow-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-yellow-500/10">
          <div className="grid grid-cols-12 h-full opacity-10">
            {[...Array(12)].map((_, i) => <div key={i} className="border-r border-slate-900 h-full"></div>)}
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-black text-slate-950 mb-10 tracking-tighter">Start Your Journey</h2>
          <p className="text-slate-950 text-2xl font-bold mb-14 max-w-2xl mx-auto leading-relaxed">
            Be among the first students to graduate from the LED-Hub leadership program.
          </p>
          <div className="flex justify-center gap-6">
            <Link to="/apply">
              <Button className="bg-slate-950 hover:bg-slate-900 text-white font-black px-12 py-8 text-xl rounded-2xl transition-all hover:scale-110 shadow-2xl">
                Begin Application
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PilotProgram;