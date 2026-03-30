import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Info, Calendar, Users, Trophy, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const Apply = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
      toast.success("Application submitted successfully!");
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-12 rounded-[3rem] shadow-2xl text-center border border-slate-100"
        >
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="h-10 w-10" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Application Received!</h2>
          <p className="text-gray-600 mb-8 font-medium">
            Thank you for your interest in the LED-Hub Pilot Cohort at Haramaya University. Our selection committee will review your motivation and academic background. You will receive an email regarding your status soon.
          </p>
          <Button 
            onClick={() => window.location.href = '/'}
            className="w-full bg-slate-900 font-bold py-6 rounded-xl"
          >
            Return Home
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight"
          >
            Join the <span className="text-blue-900">Pilot Hub</span>
          </motion.h1>
          <p className="text-slate-600 text-xl font-medium leading-relaxed">
            Applications for the first cohort at Haramaya University are now open. We are looking for 20-30 high-potential students to master our new 4-module leadership curriculum.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Info Side */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-blue-900 text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-yellow-500 rounded-full blur-[60px] opacity-20"></div>
              <div className="flex items-center gap-3 mb-8 text-yellow-500 font-black uppercase tracking-widest text-xs">
                <Info className="h-4 w-4" />
                <span>Program Details</span>
              </div>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <BookOpen className="h-6 w-6 text-yellow-500" />
                  </div>
                  <div>
                    <p className="font-black text-lg">Curriculum Status</p>
                    <p className="text-blue-200 text-sm font-medium">Full 4-module program ready for delivery.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Users className="h-6 w-6 text-yellow-500" />
                  </div>
                  <div>
                    <p className="font-black text-lg">Target Cohort</p>
                    <ul className="text-blue-200 text-xs font-bold list-disc ml-4 mt-2 space-y-2">
                      <li>Haramaya University students (all departments).</li>
                      <li>Proven interest in ethics and community service.</li>
                      <li>Commitment to all 28 curriculum lessons.</li>
                    </ul>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Trophy className="h-6 w-6 text-yellow-500" />
                  </div>
                  <div>
                    <p className="font-black text-lg">Certification</p>
                    <p className="text-blue-200 text-sm font-medium">Participants receive the LED-Hub Ethical Leadership Certificate upon completion.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-500 p-10 rounded-[2.5rem] shadow-xl text-slate-900">
              <h3 className="text-2xl font-black mb-6">Why Apply?</h3>
              <ul className="space-y-5 font-bold text-sm">
                <li className="flex gap-4 items-center"><div className="p-1 bg-slate-900 rounded text-white"><CheckCircle className="h-4 w-4" /></div> Hands-on Leadership Experience</li>
                <li className="flex gap-4 items-center"><div className="p-1 bg-slate-900 rounded text-white"><CheckCircle className="h-4 w-4" /></div> Ethical Decision-Making Mastery</li>
                <li className="flex gap-4 items-center"><div className="p-1 bg-slate-900 rounded text-white"><CheckCircle className="h-4 w-4" /></div> Local Community Impact Launchpad</li>
                <li className="flex gap-4 items-center"><div className="p-1 bg-slate-900 rounded text-white"><CheckCircle className="h-4 w-4" /></div> Networking with Like-Minded Peers</li>
              </ul>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-10 md:p-14 rounded-[2.5rem] shadow-2xl border border-slate-100 h-full"
            >
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="text-slate-900 font-black ml-1 text-xs uppercase tracking-widest">Full Name</Label>
                    <Input 
                      id="name" 
                      placeholder="Enter your full name" 
                      required 
                      className="rounded-2xl border-slate-200 focus:border-blue-900 focus:ring-blue-900 py-7 px-6 text-lg"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="department" className="text-slate-900 font-black ml-1 text-xs uppercase tracking-widest">Academic Department</Label>
                    <Input 
                      id="department" 
                      placeholder="e.g., Law, Medicine, Agriculture" 
                      required 
                      className="rounded-2xl border-slate-200 focus:border-blue-900 focus:ring-blue-900 py-7 px-6 text-lg"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-slate-900 font-black ml-1 text-xs uppercase tracking-widest">Student Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="yourname@haramaya.edu.et" 
                      required 
                      className="rounded-2xl border-slate-200 focus:border-blue-900 focus:ring-blue-900 py-7 px-6 text-lg"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="studentId" className="text-slate-900 font-black ml-1 text-xs uppercase tracking-widest">Student ID Number</Label>
                    <Input 
                      id="studentId" 
                      placeholder="HU/XXX/XX" 
                      required 
                      className="rounded-2xl border-slate-200 focus:border-blue-900 focus:ring-blue-900 py-7 px-6 text-lg"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="motivation" className="text-slate-900 font-black ml-1 text-xs uppercase tracking-widest">Leadership Motivation</Label>
                  <p className="text-xs text-slate-500 mb-4">Briefly explain why you want to be part of the first LED-Hub cohort and what leadership challenge you want to tackle.</p>
                  <Textarea 
                    id="motivation" 
                    placeholder="Share your vision for leadership and community impact..." 
                    required 
                    className="rounded-2xl border-slate-200 focus:border-blue-900 focus:ring-blue-900 min-h-[220px] p-6 text-lg leading-relaxed"
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-blue-900 hover:bg-blue-800 text-white font-black py-9 rounded-[2rem] text-xl shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  {loading ? "Processing..." : "Submit Application"}
                  {!loading && <Send className="ml-3 h-6 w-6" />}
                </Button>
                <p className="text-center text-slate-400 text-xs font-bold">Haramaya University Pilot Cohort 2024/25</p>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Apply;