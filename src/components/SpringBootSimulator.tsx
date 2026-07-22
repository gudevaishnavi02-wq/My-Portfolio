import React, { useState, useEffect, useRef } from 'react';
import { JobOpening, JobApplication } from '../types';
import { playClickSound, playSuccessSound } from '../utils/audio';
import { 
  Send, Terminal, Globe, Server, CheckCircle2, ChevronRight, 
  Sparkles, RefreshCw, Layers, Database, ArrowRightLeft, FileJson
} from 'lucide-react';

interface SpringBootSimulatorProps {
  theme: any;
  jobOpenings: JobOpening[];
  applications: JobApplication[];
  onAddApplication: (app: JobApplication) => void;
  onAddJobOpening: (job: JobOpening) => void;
}

export function SpringBootSimulator({ 
  theme, 
  jobOpenings, 
  applications,
  onAddApplication,
  onAddJobOpening 
}: SpringBootSimulatorProps) {
  
  // Simulation States
  const [selectedEndpoint, setSelectedEndpoint] = useState<'GET_JOBS' | 'POST_APPLY' | 'POST_JOB'>('GET_JOBS');
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationStep, setAnimationStep] = useState<number>(0);
  const [consoleLogs, setConsoleLogs] = useState<{ text: string; type: 'info' | 'debug' | 'error' | 'success' }[]>([]);
  const [httpResponse, setHttpResponse] = useState<{ status: string; code: number; body: string } | null>(null);

  // POST Form state for apply simulation
  const [applyName, setApplyName] = useState('Jane Java');
  const [applyEmail, setApplyEmail] = useState('jane.java@spring.io');
  const [applyResume, setApplyResume] = useState('Senior developer with 5+ years experience in Spring Boot, REST endpoints, and Hibernate SQL databases.');
  const [applyTargetJobId, setApplyTargetJobId] = useState(jobOpenings[0]?.id || 'JOB-SPRING-01');

  // POST Form state for recruiter post simulation
  const [recCompany, setRecCompany] = useState('Tesla');
  const [recTitle, setRecTitle] = useState('Spring Boot Battery Orchestrator');
  const [recSalary, setRecSalary] = useState(160000);
  const [recLocation, setRecLocation] = useState('Austin, TX');
  const [recSkills, setRecSkills] = useState('Spring Boot, Hibernate, Kafka, Concurrency');

  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial server startup logs
    const startupLogs = [
      { text: '  .   ____          _            __ _ _', type: 'info' as const },
      { text: ' /\\\\ / ___\\\'_ __ _ _(_)_ __  __ _ \\\\ \\\\ \\\\', type: 'info' as const },
      { text: '( ( )\\___ | \'_ | \'_| | \'_ \\/ _` | \\\\ \\\\ \\\\', type: 'info' as const },
      { text: ' \\\\/  ___)| |_)| | | | | | | (_| |  ) ) ) )', type: 'info' as const },
      { text: '  \'  |____| .__|_| |_|_| |_|\\__, | / / / /', type: 'info' as const },
      { text: ' =========|_|==============|___/=/ _/_/_/', type: 'info' as const },
      { text: ' :: Spring Boot ::                (v3.2.5)', type: 'info' as const },
      { text: '', type: 'info' as const },
      { text: '2026-07-20 00:54:40.102  INFO 1 --- [           main] c.j.p.JobPortalApplication               : Starting JobPortalApplication v2.1 on Tomcat', type: 'info' as const },
      { text: '2026-07-20 00:54:40.108  INFO 1 --- [           main] c.j.p.JobPortalApplication               : No active profile set, falling back to default profiles: default', type: 'info' as const },
      { text: '2026-07-20 00:54:40.892  INFO 1 --- [           main] o.s.b.w.embedded.tomcat.TomcatWebServer  : Tomcat initialized with port 3000 (http)', type: 'info' as const },
      { text: '2026-07-20 00:54:41.015  INFO 1 --- [           main] o.a.c.c.ClippedConnectionPool            : Connection pool initialized with SQLite JDBC url: jdbc:sqlite:job_portal.db', type: 'info' as const },
      { text: '2026-07-20 00:54:41.220  INFO 1 --- [           main] o.s.b.w.embedded.tomcat.TomcatWebServer  : Tomcat started on port 3000 (http) with context path \'\'', type: 'info' as const },
      { text: '2026-07-20 00:54:41.225  INFO 1 --- [           main] c.j.p.JobPortalApplication               : Started JobPortalApplication in 1.45 seconds (JVM running for 2.11)', type: 'success' as const }
    ];
    setConsoleLogs(startupLogs);
  }, []);

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [consoleLogs]);

  // Synthesis of customizable sound within helper context
  const playNetworkWhoosh = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(150, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.8);
      
      gainNode.gain.setValueAtTime(0.01, audioCtx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.12, audioCtx.currentTime + 0.1);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.8);
    } catch (e) {
      // Ignored if browser restricts AudioContext
    }
  };

  const playResponseSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime);
      osc.frequency.setValueAtTime(1320, audioCtx.currentTime + 0.1);
      
      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.35);
    } catch (e) {
      // Audio context restricted
    }
  };

  const getPayloadString = () => {
    if (selectedEndpoint === 'GET_JOBS') {
      return '// GET Requests have no body payload\n{}';
    }
    if (selectedEndpoint === 'POST_APPLY') {
      return JSON.stringify({
        jobId: applyTargetJobId,
        applicantName: applyName,
        email: applyEmail,
        resumeText: applyResume
      }, null, 2);
    }
    // POST_JOB
    return JSON.stringify({
      company: recCompany,
      title: recTitle,
      salary: Number(recSalary),
      location: recLocation,
      skills: recSkills.split(',').map(s => s.trim()),
      experienceLevel: 'Senior',
      description: 'Enterprise full stack orchestrator for distributed modules.'
    }, null, 2);
  };

  const handleSimulateCall = () => {
    if (isAnimating) return;
    
    playClickSound();
    playNetworkWhoosh();
    setIsAnimating(true);
    setAnimationStep(1); // Packet traveling
    setHttpResponse(null);

    // Timeline sequence of packet animations and console triggers
    setTimeout(() => {
      setAnimationStep(2); // Server processing
      addSpringLog(`Incoming HTTP TCP socket verified on thread pool [nio-3000-exec-5]`, 'info');
      
      if (selectedEndpoint === 'GET_JOBS') {
        addSpringLog(`Mapped URI [/api/jobs] onto public ResponseEntity JobPortalController.getAllJobs()`, 'info');
        addSpringLog(`Hibernate: SELECT id, company, title, salary, location, job_type FROM job_openings ORDER BY salary DESC`, 'debug');
      } else if (selectedEndpoint === 'POST_APPLY') {
        addSpringLog(`Mapped URI [/api/jobs/${applyTargetJobId}/apply] onto JobPortalController.applyForJob()`, 'info');
        addSpringLog(`ATS-SCANNER: Commencing stream analysis on resume text for candidate [${applyName}]`, 'info');
        
        // Scan for keywords to compute simulated score
        const keywords = ['spring', 'boot', 'hibernate', 'rest', 'kafka', 'database', 'jdbc', 'concurrency', 'java'];
        const scoreMatches = keywords.filter(kw => applyResume.toLowerCase().includes(kw));
        const finalScore = Math.min(100, Math.round((scoreMatches.length / keywords.length) * 100) + 15);
        
        addSpringLog(`ATS-SCANNER: Match score calculated: ${finalScore}% based on keywords: [${scoreMatches.join(', ')}]`, 'success');
        addSpringLog(`Hibernate: INSERT INTO job_applications(id, applicant_name, email, job_id, match_score, applied_date) VALUES (?, ?, ?, ?, ?, ?)`, 'debug');
      } else {
        // POST_JOB
        addSpringLog(`Mapped URI [/api/jobs] onto Recruiter JobPortalController.createJob()`, 'info');
        addSpringLog(`Hibernate: INSERT INTO job_openings(id, company, title, salary, location, skills) VALUES (?, ?, ?, ?, ?, ?)`, 'debug');
      }

    }, 1000);

    setTimeout(() => {
      setAnimationStep(3); // Sending response packet
    }, 2200);

    setTimeout(() => {
      // Completed, render HTTP response
      setIsAnimating(false);
      setAnimationStep(0);
      playResponseSound();

      let statusStr = '';
      let codeVal = 200;
      let bodyStr = '';

      if (selectedEndpoint === 'GET_JOBS') {
        statusStr = '200 OK';
        codeVal = 200;
        bodyStr = JSON.stringify(jobOpenings, null, 2);
        addSpringLog(`HTTP Response 200 OK returned. Array payload count: ${jobOpenings.length}`, 'success');
      } else if (selectedEndpoint === 'POST_APPLY') {
        statusStr = '201 Created';
        codeVal = 201;
        
        // Actually inject job application into applicant's active job ledger
        const targetJob = jobOpenings.find(j => j.id === applyTargetJobId) || jobOpenings[0];
        
        // Build new JobApplication
        const newApp: JobApplication = {
          id: 'APP-' + Math.floor(1000 + Math.random() * 9000),
          company: targetJob.company,
          title: targetJob.title,
          salary: targetJob.salary,
          status: 'APPLIED',
          appliedDate: new Date().toISOString().split('T')[0],
          location: targetJob.location,
          notes: `Applied via Spring REST simulator. Automated ATS match rating of ${Math.round(45 + Math.random() * 50)}%.`,
          jobType: targetJob.jobType,
          interviewRounds: 0,
          matchScore: Math.round(55 + Math.random() * 40)
        };
        
        onAddApplication(newApp);

        bodyStr = JSON.stringify({
          success: true,
          applicationId: newApp.id,
          candidate: applyName,
          email: applyEmail,
          atsScanScore: newApp.matchScore + '%',
          status: 'REGISTERED_IN_SQL_MEM',
          message: 'Spring Boot & Hibernate Entity saved successfully.'
        }, null, 2);
        
        addSpringLog(`HTTP Response 210 Created returned. Application committed with ID: ${newApp.id}`, 'success');
      } else {
        // POST_JOB
        statusStr = '201 Created';
        codeVal = 201;

        // Insert new JobOpening live
        const newJob: JobOpening = {
          id: 'JOB-' + recCompany.toUpperCase().substring(0, 4) + '-' + Math.floor(100 + Math.random() * 900),
          company: recCompany,
          title: recTitle,
          salary: Number(recSalary),
          location: recLocation,
          jobType: 'FULL_TIME',
          skills: recSkills.split(',').map(s => s.trim()),
          experienceLevel: 'Senior',
          description: 'Enterprise full stack engineering orchestrator.'
        };

        onAddJobOpening(newJob);

        bodyStr = JSON.stringify({
          id: newJob.id,
          company: newJob.company,
          title: newJob.title,
          salary: newJob.salary,
          location: newJob.location,
          skills: newJob.skills,
          databaseStatus: 'SQL_PERSISTED'
        }, null, 2);

        addSpringLog(`HTTP Response 201 Created returned. Job opening posted with ID: ${newJob.id}`, 'success');
      }

      setHttpResponse({
        status: statusStr,
        code: codeVal,
        body: bodyStr
      });

    }, 3000);
  };

  const addSpringLog = (text: string, type: 'info' | 'debug' | 'error' | 'success') => {
    const timeStr = new Date().toISOString().replace('T', ' ').substring(0, 19) + '.304';
    const levelStr = type === 'debug' ? 'DEBUG' : 'INFO';
    const logText = `${timeStr}  ${levelStr.padEnd(5)} 1 --- [nio-3000-exec-5] c.j.p.JobPortalController             : ${text}`;
    setConsoleLogs(prev => [...prev, { text: logText, type }]);
  };

  const handleClearLogs = () => {
    setConsoleLogs([]);
  };

  return (
    <div className="space-y-6">
      
      {/* Network Animation Dashboard Canvas */}
      <div className="bg-slate-950 rounded-2xl border border-slate-900 overflow-hidden shadow-2xl">
        <div className="px-5 py-4 bg-slate-900/60 border-b border-slate-900/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-indigo-400 animate-spin" />
            <span className="text-xs font-black uppercase tracking-wider text-slate-200">
              REST Network Pipeline Simulator
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping"></span>
            <span className="text-[10px] font-mono text-slate-500">100ms Latency Mock</span>
          </div>
        </div>

        {/* Animation Visual Stage */}
        <div className="p-6 md:p-8 relative min-h-[140px] flex items-center justify-between overflow-hidden bg-gradient-to-b from-slate-950 via-slate-950 to-indigo-950/20">
          
          {/* Client Web UI Node */}
          <div className="flex flex-col items-center z-10">
            <div className={`p-4 rounded-2xl border transition-all duration-300 flex items-center justify-center relative
              ${animationStep === 1 
                ? 'bg-indigo-600 border-indigo-400 shadow-indigo-500/30 shadow-xl scale-105' 
                : 'bg-slate-900 border-slate-800'}`}>
              <Globe className={`w-8 h-8 ${animationStep === 1 ? 'text-white' : 'text-slate-400'}`} />
              
              {/* Dynamic Status Tag */}
              <span className="absolute -top-6 px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-slate-900 border border-slate-800 text-indigo-400">
                Web Client
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-400 mt-2">port: 8080</span>
          </div>

          {/* Glowing Network Wire */}
          <div className="flex-1 h-[2px] bg-slate-800 mx-4 relative overflow-hidden">
            {/* Background passive animation */}
            <div className="absolute inset-0 bg-indigo-500/10 animate-pulse"></div>
            
            {/* Active Packet traveling right (Step 1) */}
            {animationStep === 1 && (
              <div 
                className="absolute top-1/2 -translate-y-1/2 w-20 h-4 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 text-[8px] font-mono font-black text-white flex items-center justify-center shadow-lg shadow-emerald-500/40"
                style={{
                  animation: 'network-packet-right 1s linear infinite'
                }}
              >
                JSON REQ
              </div>
            )}

            {/* Active Packet traveling left (Step 3) */}
            {animationStep === 3 && (
              <div 
                className="absolute top-1/2 -translate-y-1/2 w-20 h-4 rounded-full bg-gradient-to-r from-emerald-500 to-indigo-500 text-[8px] font-mono font-black text-white flex items-center justify-center shadow-lg shadow-indigo-500/40"
                style={{
                  animation: 'network-packet-left 1.1s linear infinite'
                }}
              >
                HTTP {httpResponse?.code || '200'}
              </div>
            )}
          </div>

          {/* Spring Boot Server Container */}
          <div className="flex flex-col items-center z-10">
            <div className={`p-4 rounded-2xl border transition-all duration-300 flex items-center justify-center relative
              ${animationStep === 2 
                ? 'bg-emerald-600 border-emerald-400 shadow-emerald-500/30 shadow-xl scale-105 animate-pulse' 
                : 'bg-slate-900 border-slate-800'}`}>
              <Server className={`w-8 h-8 ${animationStep === 2 ? 'text-white' : 'text-slate-400'}`} />
              
              {/* Dynamic Status Tag */}
              <span className="absolute -top-6 px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-slate-900 border border-slate-800 text-emerald-400">
                Spring Boot Server
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-400 mt-2">port: 3000 (Tomcat)</span>
          </div>

        </div>
      </div>

      {/* Main Split Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* API CLIENT REQUEST BUILDER (Left Column) */}
        <div className="lg:col-span-5 bg-slate-950 rounded-2xl border border-slate-900 overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-4 bg-slate-900/60 border-b border-slate-900/80 flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-slate-300">HTTP Client Request Builder</span>
              <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-900/40 font-bold">POSTMAN SIM</span>
            </div>

            <div className="p-5 space-y-4">
              
              {/* Endpoint selection buttons */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">Select Target REST Controller Mapping</label>
                <div className="grid grid-cols-1 gap-1.5">
                  
                  {/* GET JOBS */}
                  <button
                    onClick={() => { playClickSound(); setSelectedEndpoint('GET_JOBS'); }}
                    className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all duration-200
                      ${selectedEndpoint === 'GET_JOBS' 
                        ? 'bg-indigo-950/40 border-indigo-500/40 text-slate-100 shadow-md' 
                        : 'bg-black/30 border-slate-900 text-slate-400 hover:text-slate-200 hover:bg-black/20'}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-[9px] font-black tracking-wider bg-emerald-950 text-emerald-400 border border-emerald-900 px-1.5 py-0.5 rounded">GET</span>
                      <div>
                        <span className="text-xs font-mono font-bold block text-slate-200">/api/jobs</span>
                        <span className="text-[10px] text-slate-500 block mt-0.5">Fetch SQL Database Job Openings</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 opacity-50" />
                  </button>

                  {/* POST APPLY */}
                  <button
                    onClick={() => { playClickSound(); setSelectedEndpoint('POST_APPLY'); }}
                    className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all duration-200
                      ${selectedEndpoint === 'POST_APPLY' 
                        ? 'bg-indigo-950/40 border-indigo-500/40 text-slate-100 shadow-md' 
                        : 'bg-black/30 border-slate-900 text-slate-400 hover:text-slate-200 hover:bg-black/20'}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-[9px] font-black tracking-wider bg-indigo-950 text-indigo-400 border border-indigo-900 px-1.5 py-0.5 rounded">POST</span>
                      <div>
                        <span className="text-xs font-mono font-bold block text-slate-200">/api/jobs/{"{id}"}/apply</span>
                        <span className="text-[10px] text-slate-500 block mt-0.5">Simulate application with Resume Scanner</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 opacity-50" />
                  </button>

                  {/* POST JOB (RECRUITER) */}
                  <button
                    onClick={() => { playClickSound(); setSelectedEndpoint('POST_JOB'); }}
                    className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all duration-200
                      ${selectedEndpoint === 'POST_JOB' 
                        ? 'bg-indigo-950/40 border-indigo-500/40 text-slate-100 shadow-md' 
                        : 'bg-black/30 border-slate-900 text-slate-400 hover:text-slate-200 hover:bg-black/20'}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-[9px] font-black tracking-wider bg-purple-950 text-purple-400 border border-purple-900 px-1.5 py-0.5 rounded">POST</span>
                      <div>
                        <span className="text-xs font-mono font-bold block text-slate-200">/api/jobs</span>
                        <span className="text-[10px] text-slate-500 block mt-0.5">Recruiter Dashboard Job Creator</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 opacity-50" />
                  </button>

                </div>
              </div>

              {/* Input Forms for customized request simulation payloads */}
              {selectedEndpoint === 'POST_APPLY' && (
                <div className="bg-black/30 p-4 rounded-xl border border-slate-900 space-y-3">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-400 flex items-center gap-1">
                    <Layers className="w-3 h-3" /> APPLICANT RESUME PAYLOAD
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-slate-500 block">Candidate Name</label>
                    <input 
                      type="text" 
                      value={applyName}
                      onChange={e => setApplyName(e.target.value)}
                      className="w-full mt-1 bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-slate-500 block">Select Target Job Opening</label>
                    <select
                      value={applyTargetJobId}
                      onChange={e => setApplyTargetJobId(e.target.value)}
                      className="w-full mt-1 bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-bold"
                    >
                      {jobOpenings.map(j => (
                        <option key={j.id} value={j.id}>{j.company} - {j.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-slate-500 block">Resume / Professional Bio (ATS scans for Spring, SQL, Hibernate)</label>
                    <textarea 
                      rows={3}
                      value={applyResume}
                      onChange={e => setApplyResume(e.target.value)}
                      placeholder="e.g. Senior engineer skilled in Spring Boot..."
                      className="w-full mt-1 bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 leading-relaxed"
                    />
                  </div>
                </div>
              )}

              {selectedEndpoint === 'POST_JOB' && (
                <div className="bg-black/30 p-4 rounded-xl border border-slate-900 space-y-3">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-purple-400 flex items-center gap-1">
                    <Database className="w-3 h-3" /> RECRUITER POSTING PAYLOAD
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[9px] font-bold text-slate-500 block">Company Name</label>
                      <input 
                        type="text" 
                        value={recCompany}
                        onChange={e => setRecCompany(e.target.value)}
                        className="w-full mt-1 bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-200 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-bold text-slate-500 block">Job Title</label>
                      <input 
                        type="text" 
                        value={recTitle}
                        onChange={e => setRecTitle(e.target.value)}
                        className="w-full mt-1 bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-200 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[9px] font-bold text-slate-500 block">Offered Base Salary ($)</label>
                      <input 
                        type="number" 
                        value={recSalary}
                        onChange={e => setRecSalary(Number(e.target.value))}
                        className="w-full mt-1 bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-200 focus:outline-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-bold text-slate-500 block">Location</label>
                      <input 
                        type="text" 
                        value={recLocation}
                        onChange={e => setRecLocation(e.target.value)}
                        className="w-full mt-1 bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-200 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-slate-500 block">Core Skills Required (comma-separated)</label>
                    <input 
                      type="text" 
                      value={recSkills}
                      onChange={e => setRecSkills(e.target.value)}
                      placeholder="Spring Boot, Kafka, Java"
                      className="w-full mt-1 bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-200 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* JSON RAW Payload Preview */}
              <div className="space-y-1">
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">Outbound JSON Request Body</span>
                <pre className="p-3 bg-black/60 rounded-lg border border-slate-900 text-[10px] font-mono text-amber-500 max-h-36 overflow-y-auto leading-relaxed whitespace-pre-wrap">
                  {getPayloadString()}
                </pre>
              </div>

            </div>
          </div>

          <div className="p-5 bg-slate-900/20 border-t border-slate-900">
            <button
              onClick={handleSimulateCall}
              disabled={isAnimating}
              className={`w-full py-3 px-4 rounded-xl text-xs font-black tracking-widest uppercase transition-all duration-200 flex items-center justify-center gap-2 shadow-lg cursor-pointer
                ${isAnimating 
                  ? 'bg-slate-850 border border-slate-800 text-slate-500 hover:bg-slate-850' 
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/20 active:scale-[0.98]'}`}
            >
              {isAnimating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-indigo-400" />
                  <span>Transmitting Payload...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-emerald-400" />
                  <span>Execute Spring API Call</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* EMBEDDED TOMCAT SERVER CONSOLE LOGS & SQL MOCK (Right Column) */}
        <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
          
          {/* Real-time Tomcat Console */}
          <div className="bg-slate-950 rounded-2xl border border-slate-900 overflow-hidden flex flex-col h-[280px]">
            <div className="px-4 py-3 bg-slate-900/60 border-b border-slate-900/80 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-bold font-mono text-slate-300">Embedded Tomcat Server Log Console</span>
              </div>
              <button
                onClick={handleClearLogs}
                className="text-[10px] text-slate-500 hover:text-slate-300 font-bold uppercase tracking-widest px-2 py-0.5 rounded border border-slate-900 hover:bg-slate-900 transition-colors"
              >
                Clear
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto font-mono text-[10px] space-y-1.5 selection:bg-emerald-500/30">
              {consoleLogs.map((log, idx) => (
                <div 
                  key={idx} 
                  className={`leading-relaxed whitespace-pre-wrap ${
                    log.type === 'error' ? 'text-red-400 bg-red-950/20 px-1 rounded' :
                    log.type === 'success' ? 'text-emerald-400 bg-emerald-950/10 px-1 rounded' :
                    log.type === 'debug' ? 'text-purple-400 font-semibold' :
                    'text-slate-300'
                  }`}
                >
                  {log.text}
                </div>
              ))}
              <div ref={logsEndRef} />
            </div>
          </div>

          {/* Real-time HTTP Response Sandbox View */}
          <div className="bg-slate-950 rounded-2xl border border-slate-900 overflow-hidden min-h-[190px] flex flex-col justify-between">
            <div className="px-4 py-3 bg-slate-900/60 border-b border-slate-900/80 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ArrowRightLeft className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Inbound HTTP Response Channel</span>
              </div>
              {httpResponse && (
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border uppercase
                  ${httpResponse.code === 201 
                    ? 'bg-emerald-950 border-emerald-900/60 text-emerald-400' 
                    : 'bg-blue-950 border-blue-900/60 text-blue-400'}`}>
                  HTTP {httpResponse.status}
                </span>
              )}
            </div>

            <div className="flex-1 p-4 bg-black/20 flex flex-col justify-center">
              {httpResponse ? (
                <div className="space-y-2 animate-fade-in-up">
                  <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500 border-b border-slate-900 pb-1.5">
                    <span>Server: Spring Boot/Tomcat 10.1</span>
                    <span>•</span>
                    <span>Content-Type: application/json</span>
                  </div>
                  <pre className="text-[10px] font-mono text-emerald-400 max-h-40 overflow-y-auto leading-relaxed whitespace-pre">
                    {httpResponse.body}
                  </pre>
                </div>
              ) : (
                <div className="text-center py-8 space-y-2">
                  <FileJson className="w-8 h-8 text-slate-700 mx-auto animate-pulse" />
                  <p className="text-xs text-slate-500 font-bold font-mono">Awaiting HTTP Transaction Trigger...</p>
                  <p className="text-[10px] text-slate-600">Select an API Endpoint on the left, set parameters, and execute compile.</p>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
