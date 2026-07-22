import React, { useState } from 'react';
import { JobApplication, ApplicationStatus, JobOpening } from '../types';
import { ThemeStyle } from '../utils/themes';
import { playClickSound } from '../utils/audio';
import { 
  Trophy, TrendingUp, DollarSign, Calendar, Users, 
  ChevronRight, Award, Flame, Star, Percent, Building2, Briefcase, MapPin, ExternalLink
} from 'lucide-react';

interface TrackerStatsProps {
  theme: ThemeStyle;
  applications: JobApplication[];
  jobOpenings?: JobOpening[];
  onNavigateToPortal?: () => void;
}

export function TrackerStats({ theme, applications, jobOpenings = [], onNavigateToPortal }: TrackerStatsProps) {
  const [activeTooltip, setActiveTooltip] = useState<number | null>(null);

  // Computations
  const totalCount = applications.length;
  const wishlistCount = applications.filter(a => a.status === 'WISHLIST').length;
  const appliedCount = applications.filter(a => a.status === 'APPLIED').length;
  const interviewCount = applications.filter(a => a.status === 'INTERVIEWING').length;
  const offerCount = applications.filter(a => a.status === 'OFFER').length;
  const rejectCount = applications.filter(a => a.status === 'REJECTED').length;

  const totalSalary = applications.reduce((sum, app) => sum + app.salary, 0);
  const avgSalary = totalCount > 0 ? totalSalary / totalCount : 0;
  const maxSalary = totalCount > 0 ? Math.max(...applications.map(a => a.salary)) : 0;

  // Conversion percentages
  const conversionRate = appliedCount > 0 ? (offerCount / appliedCount) * 100 : 0;
  const interviewRate = appliedCount > 0 ? (interviewCount / appliedCount) * 100 : 0;

  // Sorting for salary bar chart
  const salaryData = [...applications]
    .sort((a, b) => b.salary - a.salary)
    .slice(0, 6); // Top 6 salaries

  // Group job openings by company to show which company has the roles currently
  const companyRolesMap = jobOpenings.reduce((acc, job) => {
    if (!acc[job.company]) {
      acc[job.company] = {
        name: job.company,
        roles: [],
        locations: new Set<string>(),
        avgSalary: 0,
        totalSalary: 0
      };
    }
    acc[job.company].roles.push(job);
    acc[job.company].locations.add(job.location);
    acc[job.company].totalSalary += job.salary;
    acc[job.company].avgSalary = Math.round(acc[job.company].totalSalary / acc[job.company].roles.length);
    return acc;
  }, {} as Record<string, { name: string; roles: JobOpening[]; locations: Set<string>; avgSalary: number; totalSalary: number }>);

  const companyList = Object.values(companyRolesMap).map(c => ({
    ...c,
    avgSalary: Math.round(c.totalSalary / c.roles.length),
    locationList: Array.from(c.locations)
  })).sort((a, b) => b.roles.length - a.roles.length);

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* KPI Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1 */}
        <div className={`p-4 border rounded-2xl shadow-md relative overflow-hidden transition hover:scale-101 ${theme.panelBg}`}>
          <div className="absolute right-3 top-3 opacity-10">
            <Trophy className="w-12 h-12 text-indigo-400" />
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Total Active Leads</span>
          <span className="text-2xl font-black text-slate-100 mt-1 block">{totalCount}</span>
          <p className="text-[10px] text-indigo-400 font-medium mt-1">✓ Connected SQL repository records</p>
        </div>

        {/* KPI 2 */}
        <div className={`p-4 border rounded-2xl shadow-md relative overflow-hidden transition hover:scale-101 ${theme.panelBg}`}>
          <div className="absolute right-3 top-3 opacity-10">
            <DollarSign className="w-12 h-12 text-emerald-400" />
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Average Base Salary</span>
          <span className="text-2xl font-black text-slate-100 mt-1 block">
            ${avgSalary.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </span>
          <p className="text-[10px] text-emerald-400 font-medium mt-1">
            🚀 Peak Opportunity: ${maxSalary.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </p>
        </div>

        {/* KPI 3 */}
        <div className={`p-4 border rounded-2xl shadow-md relative overflow-hidden transition hover:scale-101 ${theme.panelBg}`}>
          <div className="absolute right-3 top-3 opacity-10">
            <TrendingUp className="w-12 h-12 text-amber-400" />
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Interview Conversion</span>
          <span className="text-2xl font-black text-slate-100 mt-1 block">
            {interviewRate.toFixed(0)}%
          </span>
          <p className="text-[10px] text-amber-400 font-medium mt-1">
            ⚡ {interviewCount} active rounds scheduled
          </p>
        </div>

        {/* KPI 4 */}
        <div className={`p-4 border rounded-2xl shadow-md relative overflow-hidden transition hover:scale-101 ${theme.panelBg}`}>
          <div className="absolute right-3 top-3 opacity-10">
            <Percent className="w-12 h-12 text-rose-400" />
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Offer Securing Rate</span>
          <span className="text-2xl font-black text-slate-100 mt-1 block">
            {conversionRate.toFixed(0)}%
          </span>
          <p className="text-[10px] text-rose-400 font-medium mt-1">
            🏆 {offerCount} signed contracts
          </p>
        </div>

      </div>

      {/* Main Interactive Charts container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* Left Chart: Top Salary Distribution (7 columns) */}
        <div className={`lg:col-span-7 p-5 border rounded-2xl shadow-lg flex flex-col justify-between ${theme.panelBg}`}>
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-300 flex items-center gap-1.5 mb-1">
              <Award className="w-4 h-4 text-emerald-400 animate-pulse" /> Salary distribution by target leads
            </h3>
            <p className="text-[10px] text-slate-500 mb-5">Comparison metrics of the highest base compensation values ($ USD / yr)</p>
          </div>

          {salaryData.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-500 border border-dashed border-slate-850 rounded-xl min-h-[220px]">
              <span className="text-xs uppercase font-bold tracking-widest mb-1">No Salary Records</span>
              <p className="text-[10px]">Add tracking entries in the Kanban or STDIN helper to render graphs.</p>
            </div>
          ) : (
            <div className="space-y-4 flex-1 flex flex-col justify-center">
              {salaryData.map((app, idx) => {
                const pct = maxSalary > 0 ? (app.salary / maxSalary) * 100 : 0;
                const isHovered = activeTooltip === idx;

                return (
                  <div 
                    key={app.id} 
                    className="space-y-1 group cursor-pointer"
                    onMouseEnter={() => { playClickSound(); setActiveTooltip(idx); }}
                    onMouseLeave={() => setActiveTooltip(null)}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-200 group-hover:text-indigo-400 transition truncate max-w-[220px]">
                        {app.company} <span className="font-normal text-slate-400 text-[10px]">({app.title})</span>
                      </span>
                      <span className="font-mono font-black text-slate-100">
                        ${app.salary.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </span>
                    </div>
                    
                    {/* Visual custom animated bar */}
                    <div className="w-full h-3.5 bg-black/40 rounded-full overflow-hidden border border-slate-900 relative">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 relative ${
                          app.status === 'OFFER' ? 'bg-gradient-to-r from-emerald-600 to-teal-500' :
                          app.status === 'INTERVIEWING' ? 'bg-gradient-to-r from-amber-600 to-orange-500' :
                          'bg-gradient-to-r from-indigo-600 to-indigo-500'
                        }`}
                        style={{ width: `${pct}%` }}
                      >
                        {/* Dynamic glint reflection effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent w-full animate-shimmer"></div>
                      </div>

                      {/* Tooltip detail overlay */}
                      {isHovered && (
                        <div className="absolute top-0 right-3 bottom-0 flex items-center justify-center animate-fadeIn">
                          <span className="text-[8px] font-mono font-extrabold uppercase bg-slate-950 text-indigo-300 px-1.5 py-0.5 rounded border border-indigo-950">
                            ID #{app.id} | Stage: {app.status}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="border-t border-slate-900 mt-5 pt-3 flex items-center justify-between text-[10px] text-slate-500">
            <span>Graph displays up to 6 leading compensations</span>
            <span className="font-mono">SQL ledger logs sync OK</span>
          </div>
        </div>

        {/* Right Chart: Funnel progression rates (5 columns) */}
        <div className={`lg:col-span-5 p-5 border rounded-2xl shadow-lg flex flex-col justify-between ${theme.panelBg}`}>
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-300 flex items-center gap-1.5 mb-1">
              <Flame className="w-4 h-4 text-indigo-400 animate-pulse" /> Application Funnel
            </h3>
            <p className="text-[10px] text-slate-500 mb-5">Stage volume totals showing progression density</p>
          </div>

          <div className="space-y-3.5 flex-1 flex flex-col justify-center">
            
            {/* Wishlist Funnel row */}
            <div className="flex items-center justify-between text-xs bg-black/20 p-2.5 rounded-xl border border-slate-900">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-sky-500"></div>
                <span className="text-slate-300 font-bold">1. Wishlist / Leads</span>
              </div>
              <span className="font-mono font-black text-slate-100">{wishlistCount}</span>
            </div>

            {/* Applied Funnel row */}
            <div className="flex items-center justify-between text-xs bg-black/20 p-2.5 rounded-xl border border-slate-900">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500"></div>
                <span className="text-slate-300 font-bold">2. Applied Outbox</span>
              </div>
              <span className="font-mono font-black text-slate-100">{appliedCount}</span>
            </div>

            {/* Interviewing Funnel row */}
            <div className="flex items-center justify-between text-xs bg-black/20 p-2.5 rounded-xl border border-slate-900">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></div>
                <span className="text-slate-300 font-bold">3. Interviewing Loop</span>
              </div>
              <span className="font-mono font-black text-slate-100">{interviewCount}</span>
            </div>

            {/* Offers Funnel row */}
            <div className="flex items-center justify-between text-xs bg-black/20 p-2.5 rounded-xl border border-slate-900">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                <span className="text-slate-300 font-bold">4. Contracts Offered</span>
              </div>
              <span className="font-mono font-black text-slate-100 text-emerald-400">{offerCount} 🎉</span>
            </div>

            {/* Rejected Funnel row */}
            <div className="flex items-center justify-between text-xs bg-black/20 p-2.5 rounded-xl border border-slate-900">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                <span className="text-slate-300 font-bold">5. Rejected/Archived</span>
              </div>
              <span className="font-mono font-black text-slate-100">{rejectCount}</span>
            </div>

          </div>

          <div className="bg-indigo-950/20 border border-indigo-950/40 p-2.5 rounded-lg text-[10px] text-indigo-300 leading-normal mt-5 flex items-start gap-1.5">
            <Star className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0 mt-0.5" />
            <p>Ensure you practice with our <strong>Java interview simulator</strong> in the next tab to convert active interviews to secured offers!</p>
          </div>
        </div>

      </div>

      {/* NEW BENTO SECTION: CORPORATE ROLES MAP BY COMPANY */}
      <div className={`p-5 border rounded-2xl shadow-lg ${theme.panelBg}`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5 border-b border-slate-900 pb-3">
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-200 flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-indigo-400" />
              Corporate Partners & Current Role Matrix
            </h3>
            <p className="text-[10px] text-slate-500 mt-0.5">Direct representation of active recruiter roles currently cached in our simulated Spanner repository</p>
          </div>

          {onNavigateToPortal && (
            <button
              onClick={() => { playClickSound(); onNavigateToPortal(); }}
              className="text-[9px] font-bold text-indigo-400 hover:text-indigo-300 transition flex items-center gap-1 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-lg cursor-pointer active:scale-95"
            >
              <span>Explore Opportunities Board</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          )}
        </div>

        {companyList.length === 0 ? (
          <div className="py-8 text-center text-slate-500 border border-dashed border-slate-850 rounded-xl">
            <span className="text-xs uppercase font-bold tracking-widest mb-1 block">No Active Recruiter Openings</span>
            <p className="text-[10px]">Add seeds inside the Spring REST controller module to populate database.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {companyList.map((company) => {
              // Custom letter colors based on letters
              const charCode = company.name.charCodeAt(0) || 0;
              const colorHue = charCode % 4;
              const badgeColors = 
                colorHue === 0 ? 'from-indigo-600 to-indigo-500 shadow-indigo-500/10' :
                colorHue === 1 ? 'from-emerald-600 to-emerald-500 shadow-emerald-500/10' :
                colorHue === 2 ? 'from-amber-600 to-amber-500 shadow-amber-500/10' :
                'from-rose-600 to-rose-500 shadow-rose-500/10';

              return (
                <div 
                  key={company.name}
                  className="bg-black/30 border border-slate-900 p-4 rounded-xl flex flex-col justify-between space-y-3.5 hover:border-slate-800 transition shadow-md group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${badgeColors} flex items-center justify-center font-black text-sm text-white shadow-md`}>
                        {company.name[0]}
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-black text-slate-200 block truncate group-hover:text-indigo-400 transition">
                          {company.name}
                        </span>
                        <div className="flex items-center gap-1.5 text-[9px] text-slate-500 mt-0.5">
                          <MapPin className="w-3 h-3 shrink-0 text-slate-600" />
                          <span className="truncate">{company.locationList.join(', ')}</span>
                        </div>
                      </div>
                    </div>

                    <span className="px-2 py-0.5 text-[9px] font-mono font-black bg-indigo-500/15 text-indigo-400 border border-indigo-500/25 rounded-md shrink-0">
                      {company.roles.length} {company.roles.length === 1 ? 'Role' : 'Roles'}
                    </span>
                  </div>

                  {/* List of current roles as individual micro-cards */}
                  <div className="space-y-1.5">
                    <span className="text-[8px] font-extrabold uppercase tracking-widest text-slate-600 block">Available Roles</span>
                    <div className="space-y-1">
                      {company.roles.map((role) => (
                        <div key={role.id} className="flex items-center justify-between text-[10px] bg-black/40 border border-slate-950 px-2 py-1.5 rounded-lg">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <Briefcase className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                            <span className="text-slate-300 font-bold truncate">{role.title}</span>
                          </div>
                          <span className="text-[9px] font-mono font-extrabold text-emerald-400 shrink-0">
                            ${(role.salary / 1000).toFixed(0)}k
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-900/60 flex items-center justify-between text-[9px]">
                    <span className="text-slate-500">Average Compensation:</span>
                    <strong className="text-slate-200 font-mono">${company.avgSalary.toLocaleString()}</strong>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}

