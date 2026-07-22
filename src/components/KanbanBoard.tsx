import React, { useState } from 'react';
import { JobApplication, ApplicationStatus, JobType } from '../types';
import { ThemeStyle } from '../utils/themes';
import { playClickSound, playSuccessSound, playFailureSound } from '../utils/audio';
import { 
  Briefcase, Calendar, MapPin, DollarSign, Plus, Search, 
  Trash2, ArrowRight, ArrowLeft, Filter, Sparkles, CheckCircle2, XCircle, AlertCircle
} from 'lucide-react';

interface KanbanBoardProps {
  theme: ThemeStyle;
  applications: JobApplication[];
  onAddApplication: (app: JobApplication) => void;
  onUpdateStatus: (id: string, status: ApplicationStatus) => void;
  onDeleteApplication: (id: string) => void;
}

const COLUMNS: { id: ApplicationStatus; name: string; color: string; bg: string }[] = [
  { id: 'WISHLIST', name: 'Wishlist', color: 'text-sky-400 border-sky-500/20', bg: 'bg-sky-500/5' },
  { id: 'APPLIED', name: 'Applied', color: 'text-indigo-400 border-indigo-500/20', bg: 'bg-indigo-500/5' },
  { id: 'INTERVIEWING', name: 'Interviewing', color: 'text-amber-400 border-amber-500/20', bg: 'bg-amber-500/5' },
  { id: 'OFFER', name: 'Offer Secured', color: 'text-emerald-400 border-emerald-500/20', bg: 'bg-emerald-500/5' },
  { id: 'REJECTED', name: 'Archive / Rejected', color: 'text-rose-400 border-rose-500/20', bg: 'bg-rose-500/5' }
];

export function KanbanBoard({
  theme,
  applications,
  onAddApplication,
  onUpdateStatus,
  onDeleteApplication
}: KanbanBoardProps) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [company, setCompany] = useState('');
  const [title, setTitle] = useState('');
  const [salary, setSalary] = useState('');
  const [jobType, setJobType] = useState<JobType>('FULL_TIME');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');

  // Resume parsing score simulator states
  const [analyzedAppId, setAnalyzedAppId] = useState<string | null>(null);
  const [parsing, setParsing] = useState(false);
  const [parsedScore, setParsedScore] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !title.trim()) return;

    const parsedSalary = parseFloat(salary.replace(/[^0-9.]/g, '')) || 75000;

    const newApp: JobApplication = {
      id: Math.random().toString(36).substring(2, 10).toUpperCase(),
      company: company.trim(),
      title: title.trim(),
      salary: parsedSalary,
      status: 'WISHLIST',
      appliedDate: new Date().toISOString().split('T')[0],
      location: location.trim() || 'Remote',
      jobType: jobType,
      notes: notes.trim() || 'Ready to apply!',
      interviewRounds: 0
    };

    onAddApplication(newApp);
    playSuccessSound();

    // Reset Form
    setCompany('');
    setTitle('');
    setSalary('');
    setLocation('');
    setNotes('');
    setShowAddForm(false);
  };

  const shiftStatus = (id: string, currentStatus: ApplicationStatus, direction: 'LEFT' | 'RIGHT') => {
    const currentIndex = COLUMNS.findIndex(col => col.id === currentStatus);
    let nextIndex = currentIndex + (direction === 'RIGHT' ? 1 : -1);

    if (nextIndex >= 0 && nextIndex < COLUMNS.length) {
      const nextStatus = COLUMNS[nextIndex].id;
      onUpdateStatus(id, nextStatus);
      
      if (nextStatus === 'OFFER') playSuccessSound();
      else if (nextStatus === 'REJECTED') playFailureSound();
      else playClickSound();
    }
  };

  const simulateResumeParsing = (appId: string) => {
    playClickSound();
    setAnalyzedAppId(appId);
    setParsing(true);
    setParsedScore(null);

    // Dynamic delay for parser (under 2 secs)
    setTimeout(() => {
      const randomScore = Math.floor(68 + Math.random() * 28); // 68 - 96
      setParsedScore(randomScore);
      setParsing(false);
      playSuccessSound();
    }, 1200);
  };

  const filteredApps = applications.filter(app => {
    const matchesSearch = app.company.toLowerCase().includes(search.toLowerCase()) || 
                          app.title.toLowerCase().includes(search.toLowerCase()) ||
                          app.location.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'ALL' || app.jobType === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      
      {/* Search, Filter, and Add Job Toolbar */}
      <div className={`p-4 border rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg ${theme.panelBg}`}>
        <div className="flex flex-1 flex-col sm:flex-row items-stretch gap-3">
          
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by company, role, location..."
              className="w-full bg-black/40 border border-slate-800 text-slate-200 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:border-indigo-500 focus:outline-none transition-all"
            />
          </div>

          {/* Job Type Filter */}
          <div className="flex items-center gap-2 bg-black/40 border border-slate-800 px-3 py-1.5 rounded-xl">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="bg-transparent border-none text-slate-300 text-xs focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Contracts</option>
              <option value="FULL_TIME">Full Time</option>
              <option value="PART_TIME">Part Time</option>
              <option value="CONTRACT">Contract</option>
              <option value="INTERNSHIP">Internship</option>
            </select>
          </div>

        </div>

        {/* Add Application Button */}
        <button
          onClick={() => { playClickSound(); setShowAddForm(!showAddForm); }}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-95 shadow-md shadow-indigo-950/20"
        >
          <Plus className="w-4 h-4" />
          <span>Add Application</span>
        </button>
      </div>

      {/* Slide down Add Application Form */}
      {showAddForm && (
        <form onSubmit={handleSubmit} className={`p-5 border rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-3 gap-4 animate-fadeIn ${theme.panelBg}`}>
          <div className="col-span-1 md:col-span-3 pb-2 border-b border-slate-800 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Plus className="w-4 h-4 text-indigo-400" /> Track New SQL Row Entry
            </h3>
            <button 
              type="button" 
              onClick={() => setShowAddForm(false)}
              className="text-xs text-slate-500 hover:text-slate-300"
            >
              Cancel
            </button>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Company Name *</label>
            <input
              type="text"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Google"
              className="w-full bg-black/40 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2 focus:border-indigo-500 focus:outline-none transition"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Role / Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Backend Developer"
              className="w-full bg-black/40 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2 focus:border-indigo-500 focus:outline-none transition"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Base Salary ($/yr)</label>
            <input
              type="text"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              placeholder="e.g. 110,000"
              className="w-full bg-black/40 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2 focus:border-indigo-500 focus:outline-none transition"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Contract Mode</label>
            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value as JobType)}
              className="w-full bg-black/40 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-2 focus:border-indigo-500 focus:outline-none transition"
            >
              <option value="FULL_TIME">Full Time</option>
              <option value="PART_TIME">Part Time</option>
              <option value="CONTRACT">Contract</option>
              <option value="INTERNSHIP">Internship</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Office Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Mountain View, CA / Remote"
              className="w-full bg-black/40 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2 focus:border-indigo-500 focus:outline-none transition"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Notes / Milestones</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ref link, interview dates..."
              className="w-full bg-black/40 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2 focus:border-indigo-500 focus:outline-none transition"
            />
          </div>

          <div className="col-span-1 md:col-span-3 pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition active:scale-95 shadow-md shadow-emerald-950/10"
            >
              Insert Database Entry
            </button>
          </div>
        </form>
      )}

      {/* Kanban Grid Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
        {COLUMNS.map(column => {
          const columnApps = filteredApps.filter(a => a.status === column.id);

          return (
            <div 
              key={column.id} 
              className={`rounded-2xl border flex flex-col p-3 shadow-sm min-h-[420px] transition-all duration-300 ${theme.panelBg} ${column.bg}`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-slate-900">
                <span className={`text-[11px] font-extrabold uppercase tracking-widest ${column.color}`}>
                  {column.name}
                </span>
                <span className={`px-2 py-0.5 text-[10px] font-mono rounded-full font-bold ${theme.badge}`}>
                  {columnApps.length}
                </span>
              </div>

              {/* Column Cards */}
              <div className="flex-1 space-y-3.5 overflow-y-auto max-h-[500px] scrollbar-thin pr-1">
                {columnApps.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center p-6 text-center text-slate-600 border border-dashed border-slate-850 rounded-xl">
                    <Briefcase className="w-6 h-6 mb-1.5 opacity-30" />
                    <span className="text-[10px] uppercase font-bold tracking-wider">Empty State</span>
                  </div>
                ) : (
                  columnApps.map(app => {
                    const isSelectedForParsing = analyzedAppId === app.id;

                    return (
                      <div
                        key={app.id}
                        className={`p-3.5 rounded-xl border bg-black/30 border-slate-850 hover:border-slate-800 transition-all duration-200 shadow-md group relative overflow-hidden`}
                      >
                        {/* Interactive Sparkle Header */}
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <h4 className="text-xs font-black text-slate-100 truncate group-hover:text-indigo-400 transition">
                            {app.company}
                          </h4>
                          <span className="text-[8px] font-mono font-bold text-slate-500 uppercase">
                            #{app.id}
                          </span>
                        </div>

                        {/* Title & Type badge */}
                        <p className="text-[11px] text-slate-300 font-medium leading-tight mb-2.5">
                          {app.title}
                        </p>

                        {/* Job Parameters */}
                        <div className="space-y-1 text-[10px] text-slate-400 font-sans">
                          <div className="flex items-center gap-1.5">
                            <DollarSign className="w-3 h-3 text-emerald-500" />
                            <span className="font-mono text-slate-200">
                              ${app.salary.toLocaleString(undefined, { maximumFractionDigits: 0 })}/yr
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3 h-3 text-sky-400" />
                            <span className="truncate">{app.location}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3 h-3 text-indigo-400" />
                            <span>Applied: {app.appliedDate}</span>
                          </div>
                        </div>

                        {/* Badges */}
                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          <span className={`text-[8px] font-mono px-2 py-0.5 rounded uppercase font-extrabold ${
                            app.jobType === 'FULL_TIME' ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/15' :
                            app.jobType === 'INTERNSHIP' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/15' :
                            'bg-slate-800 text-slate-400'
                          }`}>
                            {app.jobType.replace('_', ' ')}
                          </span>

                          {/* Dynamic Interactive resume scan button */}
                          <button
                            onClick={() => simulateResumeParsing(app.id)}
                            className="text-[8px] font-mono bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/15 px-2 py-0.5 rounded uppercase font-black tracking-wider transition-all"
                          >
                            Scan Resume
                          </button>
                        </div>

                        {/* Live parsing indicator overlay */}
                        {isSelectedForParsing && (parsing || parsedScore !== null) && (
                          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-[1px] p-2 flex flex-col items-center justify-center text-center select-none z-10 animate-fadeIn">
                            {parsing ? (
                              <div className="space-y-1.5">
                                <div className="w-5 h-5 border-2 border-t-sky-500 border-slate-800 rounded-full animate-spin mx-auto"></div>
                                <p className="text-[9px] font-mono text-sky-300 uppercase tracking-widest animate-pulse">Running ATS scan...</p>
                              </div>
                            ) : (
                              <div className="space-y-1.5 animate-fadeIn">
                                <div className="flex items-center justify-center gap-1">
                                  <Sparkles className="w-3 h-3 text-amber-400 animate-bounce" />
                                  <span className="text-xs font-black text-white">{parsedScore}% Match</span>
                                </div>
                                <p className="text-[9px] text-slate-300 max-w-[120px] leading-tight">
                                  {parsedScore! > 85 ? '👑 Highly aligned with job description!' : '⚠️ Needs Java keywords adjustment.'}
                                </p>
                                <button
                                  onClick={() => { playClickSound(); setAnalyzedAppId(null); setParsedScore(null); }}
                                  className="text-[8px] uppercase font-bold text-rose-400 hover:underline pt-0.5"
                                >
                                  Close Scan
                                </button>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Card Footer: Notes text */}
                        {app.notes && (
                          <p className="mt-3.5 pt-2 border-t border-slate-900 text-[10px] text-slate-500 italic truncate" title={app.notes}>
                            "{app.notes}"
                          </p>
                        )}

                        {/* Column Transition triggers */}
                        <div className="mt-3.5 pt-2 border-t border-slate-900 flex items-center justify-between gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          {/* Left transition */}
                          <button
                            disabled={column.id === 'WISHLIST'}
                            onClick={() => shiftStatus(app.id, app.status, 'LEFT')}
                            className="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-white disabled:opacity-20 transition"
                            title="Shift Status Left"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </button>

                          {/* Delete application */}
                          <button
                            onClick={() => { playFailureSound(); onDeleteApplication(app.id); }}
                            className="p-1 hover:bg-rose-950/40 rounded text-slate-500 hover:text-rose-400 transition"
                            title="Remove application log"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          {/* Right transition */}
                          <button
                            disabled={column.id === 'REJECTED'}
                            onClick={() => shiftStatus(app.id, app.status, 'RIGHT')}
                            className="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-white disabled:opacity-20 transition"
                            title="Shift Status Right"
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
