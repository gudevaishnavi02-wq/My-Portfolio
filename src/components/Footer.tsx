import React from 'react';
import { playClickSound } from '../utils/audio';
import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';

interface FooterProps {
  onNavigateToTab: (tab: 'home' | 'about' | 'skills' | 'work' | 'contact') => void;
}

export function Footer({ onNavigateToTab }: FooterProps) {
  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-slate-200 pt-12 pb-8 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200">
          {/* Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-700 flex items-center justify-center text-white font-black text-sm shadow-xs">
              VG
            </div>
            <div>
              <span className="font-extrabold text-lg text-blue-900 uppercase tracking-wider block">
                Vaishnavi Gude
              </span>
              <span className="text-xs font-mono text-slate-600 font-bold block">
                Full Stack Java Developer Portfolio
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold uppercase tracking-wider text-slate-600">
            {(['home', 'about', 'skills', 'work', 'contact'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => onNavigateToTab(tab)}
                className="hover:text-blue-700 transition cursor-pointer"
              >
                {tab === 'work' ? 'My Work' : tab}
              </button>
            ))}
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="p-3 bg-slate-100 hover:bg-blue-700 hover:text-white text-slate-700 border border-slate-200 rounded-2xl transition duration-200 cursor-pointer shadow-2xs flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* BOTTOM SOCIALS & COPYRIGHT */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-slate-500 font-medium">
            © {new Date().getFullYear()} Vaishnavi Gude. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-slate-600">
            <a href="mailto:gudevaishnavi02@gmail.com" onClick={playClickSound} title="Email Vaishnavi Gude" className="hover:text-blue-700 transition">
              <Mail className="w-4 h-4" />
            </a>
            <a href="tel:7671883975" onClick={playClickSound} title="Call Vaishnavi Gude" className="hover:text-blue-700 transition">
              <Phone className="w-4 h-4" />
            </a>
            <a href="https://github.com/gudevaishnavi02-wq" target="_blank" rel="noopener noreferrer" onClick={playClickSound} title="GitHub Profile" className="hover:text-blue-700 transition">
              <Github className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com/in/gude-vaishnavi-a55ba23b6" target="_blank" rel="noopener noreferrer" onClick={playClickSound} title="LinkedIn Profile" className="hover:text-blue-700 transition">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
