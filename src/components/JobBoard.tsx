import React, { useState } from 'react';
import { JobOpening, JobApplication } from '../types';
import { playClickSound, playSuccessSound } from '../utils/audio';
import { 
  Briefcase, MapPin, DollarSign, Search, CheckCircle2, 
  Sparkles, FileText, UploadCloud, ChevronRight, X, Cpu, Code
} from 'lucide-react';

interface JobBoardProps {
  theme: any;
  jobOpenings: JobOpening[];
  onApply: (app: JobApplication) => void;
}

export function JobBoard({ theme, jobOpenings, onApply }: JobBoardProps) {
  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');
  const [selectedCompany, setSelectedCompany] = useState<string>('ALL');
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  
  // Apply Modal state
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [applicantName, setApplicantName] = useState('Jane Java');
  const [applicantEmail, setApplicantEmail] = useState('jane.java@spring.io');
  const [resumeText, setResumeText] = useState('');
  
  // Scanning feedback state
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState('');
  const [scanProgress, setScanProgress] = useState(0);

  // Dynamic Company Stats Calculation
  const companyStats = jobOpenings.reduce((acc, job) => {
    acc[job.company] = (acc[job.company] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const uniqueCompanies = Object.keys(companyStats);

  // Custom logo design styling for companies
  const COMPANY_LOGOS: Record<string, { letter: string; bg: string; text: string }> = {
    'Netflix': { letter: 'N', bg: 'bg-rose-950/60 border-rose-900/40 text-rose-500', text: 'text-rose-400' },
    'Google': { letter: 'G', bg: 'bg-blue-950/60 border-blue-900/40 text-blue-500', text: 'text-blue-400' },
    'Stripe': { letter: 'S', bg: 'bg-indigo-950/60 border-indigo-900/40 text-indigo-500', text: 'text-indigo-400' },
    'Adobe': { letter: 'A', bg: 'bg-red-950/60 border-red-900/40 text-red-500', text: 'text-red-400' },
    'Oracle': { letter: 'O', bg: 'bg-amber-950/60 border-amber-900/40 text-amber-500', text: 'text-amber-400' },
    'Tesla': { letter: 'T', bg: 'bg-zinc-900 border-zinc-700/40 text-zinc-300', text: 'text-zinc-200' },
  };

  const getCompanyStyle = (company: string) => {
    return COMPANY_LOGOS[company] || { 
      letter: company[0]?.toUpperCase() || '?', 
      bg: 'bg-slate-900 border-slate-800 text-slate-400', 
      text: 'text-slate-400' 
    };
  };

  // Resume presets for instant pasting
  const PRESETS = {
    junior: 'Enthusiastic entry-level Java coder. Completed university coursework in Object Oriented Programming (OOP), JUnit testing, and basic JDBC database statements. Basic familiarity with Spring Boot annotations.',
    senior: 'Senior Full-Stack Developer with 7 years architecting high-performance Java microservices. Specialized in Spring Boot dependency injection, Hibernate object relational queries, multi-threaded task scheduling, and real-time Kafka messaging queues.',
    unrelated: 'Experienced graphic designer and visual brand strategist. Skilled in Adobe Creative Suite, Figma vector layout, typography, and responsive CSS grids. Looking to pivot to database design.'
  };

  const handleApplyPreset = (type: 'junior' | 'senior' | 'unrelated') => {
    playClickSound();
    setResumeText(PRESETS[type]);
  };

  const handleOpenApplyModal = (job: JobOpening) => {
    playClickSound();
    setSelectedJob(job);
    setIsApplyModalOpen(true);
    setResumeText('');
    setIsScanning(false);
    setScanProgress(0);
  };

  const handleCloseApplyModal = () => {
    playClickSound();
    setIsApplyModalOpen(false);
    setSelectedJob(null);
  };

  const handleTriggerApplication = () => {
    if (!selectedJob) return;
    if (!resumeText.trim()) {
      alert('Please provide your resume content for the ATS parser to evaluate.');
      return;
    }

    playClickSound();
    setIsScanning(true);
    setScanProgress(0);
    
    // Simulate multi-stage scanning animation
    const stages = [
      'Initializing Tomcat request wrapper...',
      'Injecting candidate payload...',
      'Scanning for Spring Core keywords...',
      'Matching JDBC/Hibernate interfaces...',
      'Analyzing multi-threading and concurrency bindings...',
      'Finalizing database Hibernate SQL commit...'
    ];

    let progress = 0;
    const interval = setInterval(() => {
      progress += 16.6;
      setScanProgress(Math.min(100, Math.floor(progress)));
      const stageIndex = Math.min(stages.length - 1, Math.floor(progress / 17));
      setScanStatus(stages[stageIndex]);

      if (progress >= 100) {
        clearInterval(interval);
        
        // Calculate match score based on keywords
        const lowerResume = resumeText.toLowerCase();
        const techKeywords = ['spring', 'boot', 'hibernate', 'sql', 'jdbc', 'kafka', 'concurrency', 'java', 'oop', 'microservices'];
        const matches = techKeywords.filter(kw => lowerResume.includes(kw));
        const computedScore = Math.min(100, Math.max(25, Math.round((matches.length / techKeywords.length) * 100) + 15));

        // Submit to master application list
        const newApp: JobApplication = {
          id: 'APP-' + Math.floor(1000 + Math.random() * 9000),
          company: selectedJob.company,
          title: selectedJob.title,
          salary: selectedJob.salary,
          status: 'APPLIED',
          appliedDate: new Date().toISOString().split('T')[0],
          location: selectedJob.location,
          notes: `Applied with matching score: ${computedScore}%. Scanned skills: [${matches.join(', ')}].`,
          jobType: selectedJob.jobType,
          interviewRounds: 0,
          matchScore: computedScore
        };

        onApply(newApp);
        playSuccessSound();
        setIsScanning(false);
        setIsApplyModalOpen(false);
        setSelectedJob(null);
      }
    }, 450);
  };

  // Filter jobs
  const filteredJobs = jobOpenings.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLevel = selectedLevel === 'ALL' || job.experienceLevel === selectedLevel;
    const matchesCompany = selectedCompany === 'ALL' || job.company === selectedCompany;
    return matchesSearch && matchesLevel && matchesCompany;
  });

  return (
    <div className="space-y-6">
      
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row items-center gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-900/60 shadow-lg">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search by Title, Company, or Skill (Spring Boot, JVM, Kafka...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500 placeholder:text-slate-600 transition"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 shrink-0">Exp Level</span>
          <div className="flex items-center gap-1 bg-black/40 border border-slate-800 p-1 rounded-xl">
            {['ALL', 'Entry', 'Mid', 'Senior'].map((level) => (
              <button
                key={level}
                onClick={() => { playClickSound(); setSelectedLevel(level); }}
                className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-all
                  ${selectedLevel === level 
                    ? 'bg-indigo-600 text-white font-black shadow-md' 
                    : 'text-slate-500 hover:text-slate-300'}`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Current Hiring Partners / Companies */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
            Hiring Partners Directory ({uniqueCompanies.length} Active Companies)
          </span>
          {selectedCompany !== 'ALL' && (
            <button
              onClick={() => { playClickSound(); setSelectedCompany('ALL'); }}
              className="text-[9px] font-black uppercase tracking-widest text-indigo-400 hover:text-indigo-300 transition-colors bg-indigo-950/40 border border-indigo-900/40 px-2 py-0.5 rounded cursor-pointer"
            >
              Clear Filter [x]
            </button>
          )}
        </div>
        
        {/* Horizontal app-style scrollable directory */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          
          {/* ALL COMPANIES BUTTON */}
          <button
            onClick={() => { playClickSound(); setSelectedCompany('ALL'); }}
            className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl border text-left transition-all duration-300 shrink-0 cursor-pointer active:scale-95
              ${selectedCompany === 'ALL'
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white border-indigo-400 shadow-md shadow-indigo-500/10'
                : 'bg-slate-950/60 border-slate-900/60 text-slate-400 hover:text-slate-200 hover:border-slate-800'}`}
          >
            <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-black border transition-colors
              ${selectedCompany === 'ALL' ? 'bg-white/20 border-white/20 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
              ∞
            </div>
            <div>
              <span className="text-[10px] font-black block uppercase tracking-wider leading-none">All partners</span>
              <span className={`text-[9px] font-mono font-medium block mt-1 leading-none ${selectedCompany === 'ALL' ? 'text-indigo-100' : 'text-slate-500'}`}>
                {jobOpenings.length} total roles
              </span>
            </div>
          </button>

          {/* INDIVIDUAL COMPANY TILES */}
          {uniqueCompanies.map(company => {
            const count = companyStats[company];
            const isSelected = selectedCompany === company;
            const logo = getCompanyStyle(company);

            return (
              <button
                key={company}
                onClick={() => { playClickSound(); setSelectedCompany(company); }}
                className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl border text-left transition-all duration-300 shrink-0 cursor-pointer active:scale-95
                  ${isSelected
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white border-indigo-400 shadow-md shadow-indigo-500/10'
                    : 'bg-slate-950/60 border-slate-900/60 text-slate-400 hover:text-slate-200 hover:border-slate-800'}`}
              >
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-black border transition-colors ${logo.bg}`}>
                  {logo.letter}
                </div>
                <div>
                  <span className="text-[10px] font-black block uppercase tracking-wider leading-none">{company}</span>
                  <span className={`text-[9px] font-mono font-medium block mt-1 leading-none ${isSelected ? 'text-indigo-100' : 'text-slate-500'}`}>
                    {count} {count === 1 ? 'role' : 'roles'}
                  </span>
                </div>
              </button>
            );
          })}

        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-slate-950 p-5 rounded-2xl border border-slate-900 hover:border-indigo-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Decorative side border accent */}
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-indigo-600 group-hover:bg-emerald-500 transition-all"></div>

              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-indigo-400 bg-indigo-950/40 border border-indigo-900/60 px-2 py-0.5 rounded-md">
                      {job.company}
                    </span>
                    <h3 className="text-sm font-black text-slate-200 mt-2.5 group-hover:text-white transition-colors">
                      {job.title}
                    </h3>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border font-mono
                    ${job.experienceLevel === 'Senior' ? 'bg-purple-950/55 text-purple-400 border-purple-900/40' :
                      job.experienceLevel === 'Mid' ? 'bg-blue-950/55 text-blue-400 border-blue-900/40' :
                      'bg-emerald-950/55 text-emerald-400 border-emerald-900/40'}`}>
                    {job.experienceLevel}
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed mt-3 line-clamp-2">
                  {job.description}
                </p>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {job.skills.map((skill, i) => (
                    <span key={i} className="text-[9px] font-mono font-bold bg-slate-900 border border-slate-800 text-slate-500 px-2 py-0.5 rounded-md">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-900/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center text-[10px] font-semibold text-slate-400">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-slate-600" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center text-[10px] font-bold font-mono text-emerald-400">
                    <DollarSign className="w-3.5 h-3.5 mr-0.5 text-emerald-500" />
                    <span>{(job.salary / 1000).toFixed(0)}k</span>
                  </div>
                </div>

                <button
                  onClick={() => handleOpenApplyModal(job)}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600/10 hover:bg-indigo-600 text-indigo-400 hover:text-white border border-indigo-500/20 hover:border-indigo-500 text-[10px] font-black tracking-widest uppercase transition-all flex items-center gap-1 cursor-pointer active:scale-95"
                >
                  <span>Apply API</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>

            </div>
          ))
        ) : (
          <div className="col-span-full py-16 text-center space-y-3 bg-slate-950 rounded-2xl border border-slate-900">
            <Briefcase className="w-10 h-10 text-slate-700 mx-auto animate-pulse" />
            <p className="text-xs text-slate-400 font-bold font-mono">No matching Java listings found.</p>
            <p className="text-[10px] text-slate-600">Try adjusting your filters or search keywords.</p>
          </div>
        )}
      </div>

      {/* GORGEOUS MODAL: APPLY GATEWAY */}
      {isApplyModalOpen && selectedJob && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-slate-950 border border-slate-850 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl relative animate-scale-up">
            
            <button
              onClick={handleCloseApplyModal}
              disabled={isScanning}
              className="absolute right-4 top-4 p-1.5 rounded-lg bg-slate-900 text-slate-500 hover:text-slate-300 border border-slate-800 transition active:scale-90"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-6 border-b border-slate-900">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-indigo-600 text-white rounded-xl">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-black text-slate-100 flex items-center gap-1.5 uppercase">
                    Spring Boot REST Apply Gateway
                  </h2>
                  <p className="text-[10px] text-slate-500 font-medium">Automatic AST Resume parsing to Spring Boot & Hibernate SQL Entity</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-5">
              
              {/* Job Details Banner */}
              <div className="bg-indigo-950/20 border border-indigo-900/40 p-4 rounded-xl flex justify-between items-center">
                <div>
                  <span className="text-[9px] font-bold text-indigo-400 block uppercase tracking-wider">{selectedJob.company}</span>
                  <span className="text-xs font-black text-slate-200 mt-1 block">{selectedJob.title}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono font-bold text-emerald-400 block">${selectedJob.salary.toLocaleString()}</span>
                  <span className="text-[9px] text-slate-500 block mt-1">{selectedJob.location}</span>
                </div>
              </div>

              {isScanning ? (
                /* SCANNING INTERACTIVE LASER VIEW */
                <div className="py-8 space-y-6 flex flex-col items-center justify-center text-center">
                  
                  {/* Laser Beam scanner graphics */}
                  <div className="relative w-full max-w-xs h-16 bg-slate-900 rounded-lg border border-slate-850 overflow-hidden flex items-center justify-center">
                    {/* Laser wire line */}
                    <div 
                      className="absolute left-0 right-0 h-[2px] bg-emerald-400 shadow-[0_0_12px_#34d399]"
                      style={{
                        animation: 'laser-scan 1.2s ease-in-out infinite'
                      }}
                    />
                    <FileText className="w-8 h-8 text-indigo-400 animate-pulse" />
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold font-mono text-emerald-400 flex items-center gap-1.5 justify-center">
                      <Sparkles className="w-4 h-4 animate-spin" />
                      <span>{scanProgress}% - {scanStatus}</span>
                    </p>
                    <p className="text-[10px] text-slate-500">Evaluating resume keyword semantic density indexes...</p>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full max-w-xs bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-850">
                    <div 
                      className="bg-emerald-500 h-full transition-all duration-300"
                      style={{ width: `${scanProgress}%` }}
                    />
                  </div>

                </div>
              ) : (
                /* FILL APPLICATION STATE */
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[9px] font-black text-slate-500 uppercase tracking-wider block">Applicant Name</label>
                      <input
                        type="text"
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        className="w-full mt-1.5 bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-black text-slate-500 uppercase tracking-wider block">Candidate Email</label>
                      <input
                        type="email"
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        className="w-full mt-1.5 bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-bold"
                      />
                    </div>
                  </div>

                  {/* Resume box */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-[9px] font-black text-slate-500 uppercase tracking-wider block">Paste Resume Content</label>
                      <span className="text-[9px] text-slate-600 font-bold">Preset Templates:</span>
                    </div>

                    <div className="grid grid-cols-3 gap-1">
                      <button
                        onClick={() => handleApplyPreset('junior')}
                        className="py-1 text-[8px] font-extrabold uppercase tracking-widest rounded border border-slate-800 hover:border-slate-600 text-slate-400 bg-black/40 hover:text-white transition"
                      >
                        Junior Coder
                      </button>
                      <button
                        onClick={() => handleApplyPreset('senior')}
                        className="py-1 text-[8px] font-extrabold uppercase tracking-widest rounded border border-slate-800 hover:border-slate-600 text-slate-400 bg-black/40 hover:text-white transition"
                      >
                        Senior Spring
                      </button>
                      <button
                        onClick={() => handleApplyPreset('unrelated')}
                        className="py-1 text-[8px] font-extrabold uppercase tracking-widest rounded border border-slate-800 hover:border-slate-600 text-slate-400 bg-black/40 hover:text-white transition"
                      >
                        Unrelated PM
                      </button>
                    </div>

                    <textarea
                      rows={5}
                      value={resumeText}
                      onChange={(e) => setResumeText(e.target.value)}
                      placeholder="Paste details of your background here. The scanner will parse for Spring core, Hibernate API, databases, and general Java competencies."
                      className="w-full mt-2 bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 leading-relaxed placeholder:text-slate-700"
                    />
                  </div>
                </div>
              )}

            </div>

            <div className="p-6 bg-slate-900/30 border-t border-slate-900 flex justify-end gap-3">
              <button
                onClick={handleCloseApplyModal}
                disabled={isScanning}
                className="px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider text-slate-400 hover:text-slate-200 border border-slate-800 bg-black/30 hover:bg-black/20 transition disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleTriggerApplication}
                disabled={isScanning || !resumeText.trim()}
                className="px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/10 transition active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Start AST Scan
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
