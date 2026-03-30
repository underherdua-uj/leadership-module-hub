import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Mail, 
  MapPin
} from 'lucide-react';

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

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const Footer = () => {
  const socialLinks = [
    { 
      name: 'LinkedIn', 
      url: 'https://www.linkedin.com/in/urgesa-jemal-debase-329576379?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
      icon: <LinkedInIcon className="h-5 w-5" />
    },
    { 
      name: 'Facebook', 
      url: 'https://www.facebook.com/urgesa.jemal.2025',
      icon: <FacebookIcon className="h-5 w-5" />
    },
    { 
      name: 'Instagram', 
      url: 'https://www.instagram.com/urgesajemal4?igsh=MXZkbjc4amFldWdoYQ==',
      icon: <InstagramIcon className="h-5 w-5" />
    },
    { 
      name: 'TikTok', 
      url: 'https://www.tiktok.com/@urgesa_jemal?_r=1&_t=ZS-9574yFg15U4',
      icon: <TikTokIcon className="h-5 w-5" />
    }
  ];

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8 border-t border-yellow-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <GraduationCap className="h-8 w-8 text-yellow-500" />
              <span className="text-white font-bold text-xl tracking-tight">LED-<span className="text-yellow-500">Hub</span></span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Developing the next generation of ethical and visionary leaders at Haramaya University and beyond.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-yellow-500 font-bold mb-6">Platform</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/modules" className="hover:text-white transition-colors">Training Modules</Link></li>
              <li><Link to="/impact" className="hover:text-white transition-colors">Impact Stories</Link></li>
              <li><Link to="/apply" className="hover:text-white transition-colors">Apply Now</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Initiative</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-yellow-500 font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-yellow-500" />
                <a href="mailto:urgesajemal4@gmail.com" className="hover:text-white transition-colors">urgesajemal4@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-yellow-500" />
                <span>Haramaya University, Ethiopia</span>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-yellow-500 font-bold mb-6">Follow Us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a 
                  key={social.name}
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 bg-slate-800 rounded-full hover:bg-slate-700 text-yellow-500 transition-colors"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-16 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Leadership & Ethics Development Hub (LED-Hub). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;