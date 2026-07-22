import React from 'react';
import { motion } from 'motion/react';
import { playClickSound } from '../utils/audio';
import { ArrowRight, Mail, Phone, Github, Linkedin, FolderGit2, Sparkles, Layers, Cpu, Server, Code, FileDown } from 'lucide-react';
import vaishnaviProfile from '../assets/images/vaishnavi_profile_1784566767309.jpg';

interface HomeSectionProps {
  onNavigateToProjects: () => void;
  onNavigateToContact: () => void;
  onOpenResume: () => void;
}

export function HomeSection({ onNavigateToProjects, onNavigateToContact, onOpenResume }: HomeSectionProps) {
  const projectHighlights = [
    {
      title: "Full-Stack Java & Spring Boot Apps",
      count: "8+ Projects",
      icon: <Server className="w-5 h-5 text-blue-700" />,
      desc: "Microservices, REST APIs, Hibernate ORM mappings, and SQL database integrations."
    },
    {
      title: "AI & Academic Deep Learning",
      count: "3 Core Simulators",
      icon: <Cpu className="w-5 h-5 text-blue-700" />,
      desc: "Captcha generator engine, Image Caption system with LSTM/ResNet50, and Line Segment Regressors."
    },
    {
      title: "JavaScript & Web Utilities",
      count: "10+ Projects",
      icon: <Code className="w-5 h-5 text-blue-700" />,
      desc: "Interactive React dashboards, Kanban boards, job portals, and real-time tools."
    },
    {
      title: "HR & Work Management Tools",
      count: "3+ Portals",
      icon: <Layers className="w-5 h-5 text-blue-700" />,
      desc: "Recruitment tracking system, job application boards, and candidate management tools."
    }
  ];

  const handleDownloadResume = () => {
    playClickSound();
    onOpenResume();
  };

  return (
    <div className="space-y-10">
      {/* IMMERSIVE HERO BLOCK WITH OFFICIAL LIGHT BLUE & WHITE THEME */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-white border border-slate-200 p-6 sm:p-12 shadow-sm"
      >
        {/* Subtle grid lines background decor */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {/* SIDE BY SIDE LAYOUT - TEXT LEFT, PHOTO RIGHT ON DESKTOP */}
        <div className="relative flex flex-col-reverse md:flex-row items-center justify-between gap-8 md:gap-12 max-w-5xl mx-auto py-2">
          
          {/* TEXT & HERO DETAILS COLUMN (LEFT SIDE ON DESKTOP) */}
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left space-y-4">
            
            {/* SINGLE LINE BADGE */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 border border-blue-200/80 text-blue-800 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              <span>Computer Science Student & Java Developer</span>
            </div>

            <div className="space-y-1.5">
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-blue-950 font-sans leading-tight">
                Vaishnavi Gude
              </h1>
              <p className="text-base sm:text-lg text-blue-800 font-mono font-bold tracking-tight">
                Full Stack Java Developer | 20+ Projects
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl">
                Computer Science & Engineering graduate specializing in Full Stack Java development, Spring Boot, REST APIs, SQL databases, and AI academic projects with 6 months of professional HR experience.
              </p>
            </div>

            {/* QUICK ACTIONS */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <button
                onClick={handleDownloadResume}
                className="px-6 py-3.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm uppercase tracking-widest rounded-xl transition active:scale-95 flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <FileDown className="w-4 h-4 text-white" />
                <span>Download Resume</span>
              </button>

              <button
                onClick={() => { playClickSound(); onNavigateToProjects(); }}
                className="px-5 py-3.5 bg-slate-100 hover:bg-slate-200 border border-slate-300/80 text-slate-800 font-bold text-xs sm:text-sm uppercase tracking-widest rounded-xl transition active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span>View 20+ Projects</span>
                <ArrowRight className="w-4 h-4 text-slate-600" />
              </button>

              <button
                onClick={() => { playClickSound(); onNavigateToContact(); }}
                className="px-5 py-3.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold text-xs sm:text-sm uppercase tracking-widest rounded-xl transition active:scale-95 cursor-pointer"
              >
                Contact Me
              </button>
            </div>
          </div>

          {/* PROFILE PHOTO COLUMN (RIGHT SIDE ON DESKTOP) */}
          <div className="flex flex-col items-center justify-center space-y-4 shrink-0">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 opacity-20 group-hover:opacity-40 blur-md transition duration-500"></div>
              <div className="relative rounded-2xl overflow-hidden border-4 border-slate-100 bg-slate-100 shadow-md w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center">
                <img 
                  src={vaishnaviProfile} 
                  alt="Vaishnavi Gude" 
                  className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Quick Contact Micro-Badges */}
            <div className="flex items-center gap-3 bg-slate-100 border border-slate-200 rounded-full px-4 py-2 shadow-2xs">
              <a href="mailto:gudevaishnavi02@gmail.com" onClick={playClickSound} title="Email Vaishnavi Gude" className="text-slate-600 hover:text-blue-700 transition">
                <Mail className="w-4 h-4" />
              </a>
              <span className="h-3 w-[1px] bg-slate-300" />
              <a href="tel:7671883975" onClick={playClickSound} title="Call Vaishnavi Gude" className="text-slate-600 hover:text-blue-700 transition">
                <Phone className="w-4 h-4" />
              </a>
              <span className="h-3 w-[1px] bg-slate-300" />
              <a href="https://github.com/gudevaishnavi02-wq" target="_blank" rel="noopener noreferrer" onClick={playClickSound} title="GitHub Profile" className="text-slate-600 hover:text-blue-700 transition">
                <Github className="w-4 h-4" />
              </a>
              <span className="h-3 w-[1px] bg-slate-300" />
              <a href="https://www.linkedin.com/in/gude-vaishnavi-a55ba23b6" target="_blank" rel="noopener noreferrer" onClick={playClickSound} title="LinkedIn Profile" className="text-slate-600 hover:text-blue-700 transition">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </motion.div>

      {/* 20+ PROJECTS HIGHLIGHT SECTION ON HOME PAGE */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 border border-blue-200 rounded-2xl text-blue-700">
              <FolderGit2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-wider text-blue-900">
                20+ Projects
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                A rich catalog of Full Stack, AI Deep Learning, and JavaScript applications.
              </p>
            </div>
          </div>

          <button
            onClick={() => { playClickSound(); onNavigateToProjects(); }}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-blue-700 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-blue-700" />
            <span>Explore All Projects</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {projectHighlights.map((item, idx) => (
            <div 
              key={idx}
              className="bg-slate-50 border border-slate-200 hover:border-blue-400 p-5 rounded-2xl space-y-3 transition group flex flex-col justify-between hover:shadow-xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="p-2 bg-white rounded-xl border border-slate-200 group-hover:border-blue-300 transition">
                    {item.icon}
                  </div>
                  <span className="text-[11px] font-mono font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
                    {item.count}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <button
                onClick={() => { playClickSound(); onNavigateToProjects(); }}
                className="text-[11px] font-bold text-blue-700 flex items-center gap-1 group-hover:underline pt-2 cursor-pointer"
              >
                <span>View category projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
