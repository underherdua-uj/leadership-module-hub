import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Modules', path: '/modules' },
    { name: 'Impact', path: '/impact' },
    { name: 'Pilot Program', path: '/pilot-program' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className="bg-slate-900 border-b border-yellow-500/30 sticky top-0 z-50 transition-all backdrop-blur-md bg-slate-900/95 shadow-lg shadow-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group transition-all">
              <GraduationCap className="h-10 w-10 text-yellow-500 transition-transform group-hover:scale-110" />
              <span className="text-white font-black text-2xl tracking-tighter">LED-<span className="text-yellow-500">HUB</span></span>
            </Link>
          </div>
          
          <div className="hidden lg:block">
            <div className="ml-10 flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-2 rounded-xl text-sm font-black transition-all uppercase tracking-widest ${
                    location.pathname === link.path
                      ? 'text-yellow-500 bg-white/5 border border-yellow-500/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="ml-6">
                <Link to="/apply">
                  <Button className="bg-yellow-500 hover:bg-yellow-600 text-slate-950 font-black px-6 py-5 rounded-xl shadow-lg shadow-yellow-500/20 transition-all hover:scale-105">
                    Join Program <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-gray-400 hover:text-white hover:bg-slate-800 transition-all focus:outline-none ring-2 ring-transparent active:ring-yellow-500/50"
            >
              {isOpen ? <X className="h-7 w-7 text-yellow-500" /> : <Menu className="h-7 w-7 text-yellow-500" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-slate-900 border-t border-yellow-500/10 px-4 pt-4 pb-8 space-y-2 absolute top-20 left-0 w-full shadow-2xl h-screen overflow-y-auto animate-in slide-in-from-top-5 duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-5 py-4 rounded-2xl text-lg font-black uppercase tracking-widest transition-all ${
                location.pathname === link.path
                  ? 'text-yellow-500 bg-white/5 border border-yellow-500/20 shadow-inner'
                  : 'text-gray-400 hover:text-white hover:bg-slate-800/50 border border-transparent'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-6">
            <Link
              to="/apply"
              onClick={() => setIsOpen(false)}
              className="block"
            >
              <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-950 font-black py-7 text-xl rounded-2xl shadow-xl">
                Join Program Now
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;