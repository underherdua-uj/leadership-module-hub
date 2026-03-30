import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Target, Globe, Mail, Phone, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const About = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-blue-900 text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-800 transform skew-x-12 translate-x-1/4"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
                Leading with <span className="text-yellow-500">Purpose</span>
              </h1>
              <p className="text-xl text-blue-100 mb-10 leading-relaxed font-medium">
                LED-Hub (Leadership & Ethics Development Hub) is a dedicated initiative focused on cultivating the next generation of ethical, visionary leaders at Haramaya University and beyond.
              </p>
              <div className="flex gap-4">
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-black px-8 py-6 rounded-xl text-lg">
                  Our Mission
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white/10 font-black px-8 py-6 rounded-xl text-lg">
                  The Pilot
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square bg-yellow-500 rounded-[3rem] rotate-6 absolute inset-0"></div>
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/b5271dc7-48a5-4d36-aa36-c5171bc7fa2f/about-image-f399b218-1774849510736.webp" 
                alt="Leadership in Action"
                className="relative z-10 rounded-[3rem] object-cover w-full h-full shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">Built on Strong Foundations</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">Our hub is guided by four core pillars that shape every lesson, activity, and project we deliver.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { icon: Shield, title: "Integrity First", desc: "Ethics is not a module; it's the core of everything we do." },
            { icon: Users, title: "Servant Leadership", desc: "Leadership is defined by the value we provide to others." },
            { icon: Target, title: "Action Oriented", desc: "We prioritize practical projects over abstract theories." },
            { icon: Globe, title: "Community Impact", desc: "Our goal is measurable improvement in local communities." },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 text-center hover:border-yellow-500 transition-colors"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <item.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4">{item.title}</h3>
              <p className="text-gray-600 font-medium leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Developer/Founder Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-black mb-8 leading-tight">The Visionary Behind <br/><span className="text-yellow-500">LED-Hub</span></h2>
              <div className="space-y-6 text-blue-100 text-lg leading-relaxed font-medium">
                <p>
                  Founded by Urgesa Jemal, a passionate student and leader at Haramaya University, LED-Hub was born out of a desire to create a structured platform for leadership growth.
                </p>
                <p>
                  Urgesa believes that the youth of Ethiopia and Africa hold the key to a prosperous future, provided they are equipped with the right ethical frameworks and practical skills to lead effectively.
                </p>
              </div>
              
              <div className="mt-12 flex flex-col gap-6">
                <div className="flex items-center gap-4 group">
                  <div className="p-3 bg-blue-800 rounded-xl group-hover:bg-yellow-500 transition-colors">
                    <Phone className="h-6 w-6 text-white group-hover:text-slate-900" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-300 font-bold uppercase tracking-widest">Contact Phone</p>
                    <p className="text-xl font-black">+251 988775432</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <a href="#" className="p-4 bg-white/10 rounded-2xl hover:bg-blue-600 transition-all">
                    <LinkedInIcon className="h-6 w-6" />
                  </a>
                  <a href="#" className="p-4 bg-white/10 rounded-2xl hover:bg-blue-600 transition-all">
                    <FacebookIcon className="h-6 w-6" />
                  </a>
                  <a href="#" className="p-4 bg-white/10 rounded-2xl hover:bg-blue-600 transition-all">
                    <InstagramIcon className="h-6 w-6" />
                  </a>
                  <a href="mailto:urgesajemal4@gmail.com" className="p-4 bg-white/10 rounded-2xl hover:bg-blue-600 transition-all">
                    <Mail className="h-6 w-6" />
                  </a>
                  <a href="#" className="p-4 bg-white/10 rounded-2xl hover:bg-blue-600 transition-all">
                    <Share2 className="h-6 w-6" />
                  </a>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-yellow-500/20 rounded-[4rem] blur-2xl"></div>
              <div className="bg-blue-800/50 p-12 rounded-[4rem] border border-blue-700 relative z-10">
                <div className="mb-8">
                  <h3 className="text-3xl font-black text-yellow-500 mb-1">Urgesa Jemal</h3>
                  <p className="text-blue-200 font-bold uppercase tracking-widest text-sm">Founder & Lead Developer</p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-blue-900/50 p-4 rounded-2xl">
                    <Shield className="h-6 w-6 text-yellow-500" />
                    <span className="font-bold">Ethical Leadership Advocate</span>
                  </div>
                  <div className="flex items-center gap-4 bg-blue-900/50 p-4 rounded-2xl">
                    <Globe className="h-6 w-6 text-yellow-500" />
                    <span className="font-bold">Haramaya University Student</span>
                  </div>
                  <div className="flex items-center gap-4 bg-blue-900/50 p-4 rounded-2xl">
                    <Target className="h-6 w-6 text-yellow-500" />
                    <span className="font-bold">Project Strategist</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;