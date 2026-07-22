import React, { useState, useEffect } from 'react';
import { playClickSound } from './utils/audio';

// Import our beautiful modular sections
import { HomeSection } from './components/HomeSection';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { VibeProjectsGrid } from './components/VibeProjectsGrid';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

// Import Academic project simulators
import { CaptchaGenerator } from './components/CaptchaGenerator';
import { ImageCaptionGenerator } from './components/ImageCaptionGenerator';
import { LineSegmentRegressor } from './components/LineSegmentRegressor';

import { 
  Code2, GraduationCap, Cpu, Layers, Trophy, FileDown
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'achievements' | 'skills' | 'work' | 'contact'>('home');
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Toggle for Academic vs Vibe projects inside the Work section
  const [workSubTab, setWorkSubTab] = useState<'academic' | 'vibe'>('academic');
  // Selected Academic project sub-tab
  const [academicSubTab, setAcademicSubTab] = useState<'captcha' | 'caption' | 'segment'>('captcha');

  // Track scroll position to update active navigation tab dynamically
  useEffect(() => {
    const sections = ['home', 'about', 'achievements', 'skills', 'work', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const id of sections) {
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(id as any);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTabChange = (tab: 'home' | 'about' | 'achievements' | 'skills' | 'work' | 'contact') => {
    playClickSound();
    setActiveTab(tab);
    const element = document.getElementById(tab);
    if (element) {
      // Smoothly scroll to the target section with custom offset
      const yOffset = -90; 
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen font-sans bg-slate-50 text-slate-800 flex flex-col justify-between">
      
      <div>
        {/* OFFICIAL STICKY HEADER BAR */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-3.5 shadow-xs">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            
            {/* Logo Name Moniker */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-9 h-9 rounded-xl bg-blue-700 text-white font-extrabold flex items-center justify-center shadow-sm text-xs tracking-wider">
                VG
              </div>
              <div>
                <span className="font-extrabold text-base text-blue-900 uppercase tracking-wider block leading-none">
                  Vaishnavi Gude
                </span>
                <span className="text-[11px] font-mono text-blue-700 font-bold uppercase tracking-wider block leading-none mt-1 whitespace-nowrap">
                  CS Graduate & Java Developer
                </span>
              </div>
            </div>

            {/* Core Desktop Navigation Bar with click-to-scroll */}
            <nav className="hidden md:flex items-center gap-1 bg-slate-100 border border-slate-200/80 p-1 rounded-xl">
              {(['home', 'about', 'achievements', 'skills', 'work', 'contact'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => handleTabChange(tab)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer whitespace-nowrap
                    ${activeTab === tab 
                      ? 'bg-blue-700 text-white shadow-sm' 
                      : 'text-slate-600 hover:text-blue-700 hover:bg-slate-200/60'}`}
                >
                  {tab === 'work' ? 'My Work' : tab === 'achievements' ? 'Achievements' : tab}
                </button>
              ))}
            </nav>

            {/* Right Action: Download Resume */}
            <button
              onClick={() => { playClickSound(); setIsResumeOpen(true); }}
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer shadow-sm shrink-0"
            >
              <FileDown className="w-4 h-4 text-white" />
              <span>Resume</span>
            </button>

          </div>
        </header>

        {/* MOBILE FLOATING NAV BAR */}
        <div className="md:hidden sticky top-16 z-35 bg-white/95 backdrop-blur-md border-b border-slate-200 p-2 overflow-x-auto scrollbar-none flex gap-1.5 justify-start shadow-xs">
          {(['home', 'about', 'achievements', 'skills', 'work', 'contact'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shrink-0 whitespace-nowrap
                ${activeTab === tab ? 'bg-blue-700 text-white shadow-xs' : 'text-slate-600 hover:text-blue-700'}`}
            >
              {tab === 'work' ? 'My Work' : tab === 'achievements' ? 'Achievements' : tab}
            </button>
          ))}
          <button
            onClick={() => { playClickSound(); setIsResumeOpen(true); }}
            className="px-3 py-2 bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition cursor-pointer shrink-0 flex items-center gap-1 shadow-xs"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>
        </div>

        {/* CORE WRAPPED BODY CONTAINER WITH STACKED SECTIONS */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-20 space-y-16">
          
          {/* SECTION 1: HOME */}
          <section id="home" className="scroll-mt-24">
            <HomeSection 
              onNavigateToProjects={() => handleTabChange('work')}
              onNavigateToContact={() => handleTabChange('contact')}
              onOpenResume={() => setIsResumeOpen(true)}
            />
          </section>

          {/* SECTION 2: ABOUT */}
          <section id="about" className="scroll-mt-24 space-y-4">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wider text-blue-900 flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-blue-700" />
                About Me
              </h2>
              <p className="text-sm text-slate-600 mt-1">Simple overview of Vaishnavi Gude's CS background and engineering journey.</p>
            </div>
            <AboutSection />
          </section>

          {/* SECTION 3: ACHIEVEMENTS & WHY HIRE ME */}
          <section id="achievements" className="scroll-mt-24 space-y-4">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wider text-blue-900 flex items-center gap-2">
                <Trophy className="w-6 h-6 text-blue-700" />
                Achievements & Hire Me
              </h2>
              <p className="text-sm text-slate-600 mt-1">Recognitions, certifications, project highlights, and key hiring value propositions.</p>
            </div>
            <AchievementsSection />
          </section>

          {/* SECTION 4: SKILLS */}
          <section id="skills" className="scroll-mt-24 space-y-4">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wider text-blue-900 flex items-center gap-2">
                <Cpu className="w-6 h-6 text-blue-700" />
                Technical Skills
              </h2>
              <p className="text-sm text-slate-600 mt-1">A simplified breakdown of core computer science languages, frameworks, and tools.</p>
            </div>
            <SkillsSection />
          </section>

          {/* SECTION 5: MY WORK (ACADEMICS + 20+ PROJECTS) */}
          <section id="work" className="scroll-mt-24 space-y-6">
            
            {/* WORK HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wider text-blue-900 flex items-center gap-2">
                  <Layers className="w-6 h-6 text-blue-700" />
                  Engineering Portfolio
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  A rich catalog containing 3 active academic simulators and 20+ core projects.
                </p>
              </div>

              {/* Sub-tab toggler */}
              <div className="flex gap-1.5 bg-slate-100 border border-slate-200 p-1.5 rounded-xl w-fit">
                <button
                  onClick={() => { playClickSound(); setWorkSubTab('academic'); }}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition cursor-pointer ${workSubTab === 'academic' ? 'bg-blue-700 text-white shadow-xs' : 'text-slate-600 hover:text-blue-700'}`}
                >
                  Academic Simulators
                </button>
                <button
                  onClick={() => { playClickSound(); setWorkSubTab('vibe'); }}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition cursor-pointer ${workSubTab === 'vibe' ? 'bg-blue-700 text-white shadow-xs' : 'text-slate-600 hover:text-blue-700'}`}
                >
                  20+ Projects
                </button>
              </div>
            </div>

            {/* IF ACADEMIC SUBTAB SELECTED */}
            {workSubTab === 'academic' && (
              <div className="space-y-6 animate-fadeIn">
                
                {/* SELECT ACADEMIC SIMULATOR TO SHOW */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* CAPTCHA card */}
                  <button
                    onClick={() => { playClickSound(); setAcademicSubTab('captcha'); }}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer active:scale-95 group ${
                      academicSubTab === 'captcha' 
                        ? 'bg-blue-50/80 border-blue-600 shadow-sm ring-1 ring-blue-600' 
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-[10px] font-mono font-bold text-blue-700 block uppercase tracking-widest mb-1.5">Project #1</span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 block group-hover:text-blue-700 transition">Captcha Generation Engine</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-normal line-clamp-2">Distorts characters, equations, and noise maps using AWT transform vectors.</p>
                  </button>

                  {/* Captioning card */}
                  <button
                    onClick={() => { playClickSound(); setAcademicSubTab('caption'); }}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer active:scale-95 group ${
                      academicSubTab === 'caption' 
                        ? 'bg-blue-50/80 border-blue-600 shadow-sm ring-1 ring-blue-600' 
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-[10px] font-mono font-bold text-blue-700 block uppercase tracking-widest mb-1.5">Project #2</span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 block group-hover:text-blue-700 transition">Image Caption System</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-normal line-clamp-2">Passes images to ResNet50 CNN, parsing attention bounds through LSTM sequential cells.</p>
                  </button>

                  {/* Line segment card */}
                  <button
                    onClick={() => { playClickSound(); setAcademicSubTab('segment'); }}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer active:scale-95 group ${
                      academicSubTab === 'segment' 
                        ? 'bg-blue-50/80 border-blue-600 shadow-sm ring-1 ring-blue-600' 
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-[10px] font-mono font-bold text-blue-700 block uppercase tracking-widest mb-1.5">Project #3</span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 block group-hover:text-blue-700 transition">Prediction Correction Segments</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-normal line-clamp-2">Plots coordinate vectors to evaluate Least Squares trendlines with error metrics.</p>
                  </button>
                </div>

                {/* ACTIVE ACADEMIC SIMULATOR WIDGET STAGE */}
                <div className="bg-white border border-slate-200 p-2 rounded-3xl shadow-xs">
                  {academicSubTab === 'captcha' && <CaptchaGenerator />}
                  {academicSubTab === 'caption' && <ImageCaptionGenerator />}
                  {academicSubTab === 'segment' && <LineSegmentRegressor />}
                </div>

              </div>
            )}

            {/* IF 20+ VIBE PROJECTS SUBTAB SELECTED */}
            {workSubTab === 'vibe' && (
              <VibeProjectsGrid />
            )}

          </section>

          {/* SECTION 6: CONTACT & INTERACTIVE MESSAGE BOX */}
          <section id="contact" className="scroll-mt-24 space-y-4">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wider text-blue-900">Get In Touch</h2>
              <p className="text-sm text-slate-600 mt-1">Send a message directly to my inbox or connect via official channels.</p>
            </div>
            <ContactSection />
          </section>

        </main>
      </div>

      {/* FOOTER */}
      <Footer onNavigateToTab={handleTabChange} />

      {/* RESUME DOWNLOAD & PREVIEW MODAL */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

    </div>
  );
}
