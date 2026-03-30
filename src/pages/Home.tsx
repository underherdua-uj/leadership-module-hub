import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Users, Lightbulb, TrendingUp, CheckCircle, Handshake, MessageSquareQuote, GraduationCap, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { PARTNERS } from '../data/ledModules';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[95vh] flex items-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/b5271dc7-48a5-4d36-aa36-c5171bc7fa2f/hero-image-f98f6c80-1774849508123.webp" 
            className="w-full h-full object-cover opacity-40"
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center px-6 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 mb-10 backdrop-blur-md">
              <Star className="h-4 w-4 mr-3 animate-pulse text-yellow-400" />
              <span className="text-xs font-black tracking-[0.2em] uppercase">Enrollment Open: Haramaya University Pilot</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-10 leading-[0.95] tracking-tighter">
              Lead with <span className="text-yellow-500">Purpose.</span><br />
              Decide with <span className="text-yellow-500 text-glow">Ethics.</span>
            </h1>
            <p className="text-2xl text-slate-300 mb-12 max-w-2xl leading-relaxed font-medium">
              The Leadership & Ethics Development Hub (LED-Hub) is a premier platform empowering the next generation of African leaders through a rigorous, 4-pillar ethical certification.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/apply">
                <Button className="bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-black px-12 py-9 text-2xl rounded-2xl shadow-[0_20px_50px_rgba(234,179,8,0.3)] transition-all hover:scale-105 active:scale-95">
                  Apply for the Hub <ArrowRight className="ml-3 h-6 w-6" />
                </Button>
              </Link>
              <Link to="/modules">
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 px-12 py-9 text-2xl rounded-2xl backdrop-blur-sm border-2 font-black transition-all">
                  Explore Curriculum
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Ribbon */}
      <section className="bg-blue-900 py-12 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[ 
              { label: "Enrollment Phase", value: "Pilot Active", icon: ShieldCheck },
              { label: "Target Capacity", value: "30 Students", icon: Users },
              { label: "Hub Location", value: "Haramaya Univ.", icon: GraduationCap }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center group">
                <div className="text-yellow-500 mb-3 opacity-50 transition-opacity group-hover:opacity-100">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-4xl font-black text-white tracking-tighter mb-1">{stat.value}</div>
                <div className="text-blue-300 text-[10px] font-black uppercase tracking-[0.3em]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners/Institutional Alignment */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-12">
            Strategic Partnerships
          </p>
          <div className="flex flex-wrap justify-center items-center gap-16">
            {PARTNERS.map((partner, idx) => (
              <div key={idx} className="flex flex-col items-center gap-3 group grayscale hover:grayscale-0 transition-all">
                <div className="flex items-center gap-3 text-2xl font-black text-slate-900">
                  <Handshake className="h-8 w-8 text-blue-900" />
                  {partner.name}
                </div>
                <span className="text-[10px] text-slate-400 font-black tracking-[0.2em] uppercase">{partner.type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Badge className="mb-6 bg-blue-900 text-white font-black px-4 py-1 uppercase tracking-widest text-[10px]">
                Our Mandate
              </Badge>
              <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-10 tracking-tighter leading-[1.1]">
                Cultivating the <br/><span className="text-blue-900">Ethical Vanguard</span>
              </h2>
              <div className="space-y-10">
                <p className="text-slate-600 leading-relaxed text-xl font-medium">
                  LED-Hub is not just a training program; it is a movement. We are building a community of leaders who prioritize integrity over gain and community over self.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                  {[
                    { title: "Ethical Core", desc: "A center for integrity-driven growth.", icon: CheckCircle, color: "bg-blue-100 text-blue-900" },
                    { title: "Local Solutions", desc: "Creative problem solving for Ethiopian issues.", icon: Lightbulb, color: "bg-yellow-100 text-yellow-700" },
                    { title: "Growth Path", desc: "28-lesson rigorous development track.", icon: TrendingUp, color: "bg-green-100 text-green-700" },
                    { title: "Accountability", desc: "Peer-to-peer transparency mechanisms.", icon: Users, color: "bg-purple-100 text-purple-700" }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-5">
                      <div className={`p-4 rounded-2xl ${item.color} shadow-sm`}>
                        <item.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-black text-slate-900 text-lg mb-1">{item.title}</h4>
                        <p className="text-sm text-slate-500 leading-snug font-medium">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-10 bg-yellow-500/10 rounded-[4rem] blur-[100px] -z-10"></div>
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/b5271dc7-48a5-4d36-aa36-c5171bc7fa2f/about-image-f399b218-1774849510736.webp" 
                className="rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] relative z-10 border-[16px] border-slate-50"
                alt="Leadership Workshop"
              />
              <div className="absolute -bottom-12 -right-12 bg-blue-900 p-8 rounded-[3rem] shadow-2xl z-20 hidden md:block">
                <p className="text-yellow-500 font-black text-4xl mb-1">28</p>
                <p className="text-white font-black text-[10px] uppercase tracking-widest">Practical Lessons</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-slate-950 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter">Founder's Vision</h2>
            <div className="w-24 h-1.5 bg-yellow-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="bg-white/5 border border-white/10 p-16 md:p-24 rounded-[4rem] text-center max-w-4xl mx-auto relative group hover:bg-white/10 transition-colors">
            <MessageSquareQuote className="h-20 w-20 text-yellow-500 mx-auto mb-10 opacity-20 group-hover:opacity-40 transition-opacity" />
            <p className="text-3xl md:text-4xl font-black text-white italic leading-tight mb-12">
              "Ethiopia's potential is locked within the character of its youth. LED-Hub is the key that opens the door to ethical, visionary, and courageous leadership."
            </p>
            <div>
              <p className="text-yellow-500 font-black text-xl uppercase tracking-widest mb-1">Urgesa Jemal</p>
              <p className="text-slate-400 font-bold">Founder of LED-Hub & Student Leader</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-yellow-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-yellow-400 opacity-20 skew-y-3 translate-y-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-6xl md:text-8xl font-black text-slate-950 mb-12 tracking-tighter">Lead the Change.</h2>
          <p className="text-slate-950 text-2xl font-bold mb-14 max-w-2xl mx-auto leading-relaxed">
            Secure your spot in the inaugural Haramaya University cohort and begin your journey to becoming a Certified Ethical Leader.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/apply">
              <Button className="bg-slate-950 hover:bg-slate-900 text-white font-black px-16 py-10 text-3xl rounded-[2rem] shadow-2xl transition-all hover:scale-110 active:scale-95">
                Apply Now
              </Button>
            </Link>
          </div>
          <p className="mt-12 text-slate-900 text-sm font-black uppercase tracking-[0.4em] animate-bounce">
            Limited Capacity: 30 Slots Remaining
          </p>
        </div>
      </section>
    </div>
  );
};

const Badge = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>
    {children}
  </span>
);

export default Home;