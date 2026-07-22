import React, { useState, useMemo } from 'react';
import { Project, VIBE_PROJECTS } from '../data/projectsData';
import { playClickSound } from '../utils/audio';
import { Search, Filter, Copy, Check, FileCode, ChevronRight } from 'lucide-react';

export function VibeProjectsGrid() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = useMemo(() => [
    { id: 'all', label: 'All Projects' },
    { id: 'springboot', label: 'Spring Boot' },
    { id: 'spring', label: 'Spring IoC' },
    { id: 'hibernate', label: 'Hibernate' },
    { id: 'corejava', label: 'Core Java' },
    { id: 'sql', label: 'SQL' },
    { id: 'dsa', label: 'DSA / Algorithms' }
  ], []);

  const filteredProjects = useMemo(() => {
    return VIBE_PROJECTS.filter(project => {
      const matchesSearch = 
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const handleCopyCode = (project: Project) => {
    if (project.snippet) {
      navigator.clipboard.writeText(project.snippet);
      setCopiedId(project.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div className="space-y-6 text-slate-800">
      {/* SEARCH & CATEGORY FILTERING RAIL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs">
        {/* Search Bar */}
        <div className="lg:col-span-4 relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search 20+ projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 font-medium transition"
          />
        </div>

        {/* Categories Carousel / Tabs */}
        <div className="lg:col-span-8 flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { playClickSound(); setSelectedCategory(cat.id); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wide border transition-all shrink-0 cursor-pointer active:scale-95
                ${selectedCategory === cat.id 
                  ? 'bg-blue-700 border-blue-700 text-white shadow-xs font-bold' 
                  : 'bg-slate-100 border-slate-200/80 text-slate-600 hover:text-blue-700 hover:bg-slate-200/80'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* FILTER COUNT STATUS */}
      <div className="flex items-center justify-between text-xs font-mono text-slate-500">
        <span className="flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-blue-700" />
          <span>MATCHED PROJECTS: <strong className="text-slate-900 font-bold">{filteredProjects.length} / 19</strong></span>
        </span>
        <span className="hidden sm:inline">Filtered core projects catalog</span>
      </div>

      {/* PROJECTS RESPONSIVE GRID - CLEAN WHITE CARDS WITH BLUE ACCENTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProjects.map((project) => {
          // Dynamic category badge styles
          const badgeStyles = 
            project.category === 'springboot' ? 'bg-blue-50 text-blue-700 border-blue-200' :
            project.category === 'spring' ? 'bg-sky-50 text-sky-700 border-sky-200' :
            project.category === 'hibernate' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' :
            project.category === 'corejava' ? 'bg-slate-100 text-slate-800 border-slate-300' :
            project.category === 'sql' ? 'bg-blue-100 text-blue-900 border-blue-300' :
            'bg-emerald-50 text-emerald-800 border-emerald-200';

          return (
            <div 
              key={project.id}
              className="bg-white border border-slate-200 hover:border-blue-400 p-5 rounded-2xl flex flex-col justify-between space-y-4 shadow-2xs hover:shadow-md transition-all duration-200 group"
            >
              <div className="space-y-3">
                {/* Header categories */}
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-1 rounded-lg text-[9px] font-mono font-bold border uppercase tracking-wider ${badgeStyles}`}>
                    {project.category === 'springboot' ? 'Spring Boot' :
                     project.category === 'spring' ? 'Spring IoC' :
                     project.category === 'hibernate' ? 'Hibernate' :
                     project.category === 'corejava' ? 'Core Java' :
                     project.category === 'sql' ? 'SQL' : 'DSA / Algo'}
                  </span>

                  <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                    Thread-Safe
                  </span>
                </div>

                {/* Title */}
                <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-blue-700 transition truncate">
                  {project.title}
                </h4>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed font-medium line-clamp-3">
                  {project.description}
                </p>

                {/* Tags mapping */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 bg-slate-50 text-slate-600 font-mono text-[9px] rounded-md border border-slate-200 font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats metric list and Blueprint expander */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                {project.metrics && project.metrics.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    {project.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="bg-slate-50 p-2 rounded-xl border border-slate-200 text-center">
                        <span className="text-[8px] text-slate-500 uppercase tracking-wider block font-bold">{m.label}</span>
                        <strong className="text-blue-900 font-bold block mt-0.5 text-xs">{m.val}</strong>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  onClick={() => { playClickSound(); setSelectedProject(selectedProject?.id === project.id ? null : project); }}
                  className="w-full py-2.5 bg-slate-100 hover:bg-blue-50 border border-slate-200 text-slate-700 hover:text-blue-700 text-xs font-bold uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FileCode className="w-3.5 h-3.5 text-blue-700" />
                  <span>{selectedProject?.id === project.id ? 'Close Code Blueprint' : 'Examine Code Blueprint'}</span>
                  <ChevronRight className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${selectedProject?.id === project.id ? 'rotate-90' : ''}`} />
                </button>
              </div>

              {/* EXPANDED BLUEPRINT COMPARTMENT */}
              {selectedProject?.id === project.id && (
                <div className="col-span-1 md:col-span-2 lg:col-span-3 mt-4 pt-4 border-t border-slate-200 animate-fadeIn space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-600 uppercase tracking-wider font-bold">
                      Java Class Implementation
                    </span>
                    <button
                      onClick={() => handleCopyCode(project)}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-blue-700 border border-slate-300 rounded-lg text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
                    >
                      {copiedId === project.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-600">COPIED!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-blue-700" />
                          <span>COPY CODE</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto text-xs font-mono text-slate-200 scrollbar-thin max-h-52 leading-relaxed">
                    <code>{project.snippet}</code>
                  </pre>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
