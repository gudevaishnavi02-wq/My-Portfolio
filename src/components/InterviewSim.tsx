import React, { useState } from 'react';
import { InterviewQuestion, JobApplication, ApplicationStatus } from '../types';
import { ThemeStyle } from '../utils/themes';
import { playClickSound, playSuccessSound, playFailureSound, playResetSound } from '../utils/audio';
import { 
  Cpu, Award, Sparkles, CheckCircle, AlertOctagon, HelpCircle, 
  ArrowRight, RefreshCw, Star, Terminal, Send, Plus
} from 'lucide-react';

interface InterviewSimProps {
  theme: ThemeStyle;
  onAddOffer: (app: JobApplication) => void;
}

const QUESTIONS: InterviewQuestion[] = [
  {
    id: 1,
    question: "What is the primary mechanism of Java Serialization in the 'JobTrackerApp'?",
    options: [
      "Compressing database entries into a high-density zip archive",
      "Converting the state of structured Java objects into an ordered byte stream for file output",
      "Compiling raw java code into standard JVM-readable bytecode files",
      "Routing network sockets automatically between database thread clusters"
    ],
    correctAnswer: 1,
    explanation: "Serialization converts Java objects (like our list of job applications) into bytes so they can be securely written to files (like 'job_tracker_data.ser') and reconstructed later during application startups."
  },
  {
    id: 2,
    question: "To prevent SQL Injection attacks inside our JDBC helper, which statement style must be strictly preferred?",
    options: [
      "Concatenating raw input strings directly onto the SQL statement query",
      "Using standard Statements with manual string replacement algorithms",
      "Employing 'PreparedStatement' with typed positional parameters (?)",
      "Exporting data arrays to raw external XML files before SQL queries"
    ],
    correctAnswer: 2,
    explanation: "PreparedStatements escape the input values automatically, separating database commands from input string parameters, which fully eliminates the possibility of injection attacks."
  },
  {
    id: 3,
    question: "Which keyword prevents a specific class field (e.g. sensitive contact emails) from being saved during Serialization?",
    options: [
      "volatile",
      "transient",
      "synchronized",
      "final"
    ],
    correctAnswer: 1,
    explanation: "Marking a field as 'transient' instructs the JVM's ObjectOutputStream to ignore that field, preventing it from being serialized or saved."
  },
  {
    id: 4,
    question: "What does the Event Dispatch Thread (EDT) handle in Java Swing visual interfaces?",
    options: [
      "Automating background SQL write commands on separate servers",
      "Drawing, rendering, and processing user interface events in a thread-safe sequence",
      "Managing garbage collection allocations on system heap contexts",
      "Compiling the raw code classes asynchronously inside IDE caches"
    ],
    correctAnswer: 1,
    explanation: "Swing is single-threaded. The Event Dispatch Thread guarantees thread safety by coordinating all visual paint updates and action listeners on a dedicated thread."
  },
  {
    id: 5,
    question: "What class structure provides high-efficiency key-value lookups for Job Application ID strings?",
    options: [
      "ArrayList",
      "HashMap",
      "LinkedList",
      "Stack"
    ],
    correctAnswer: 1,
    explanation: "A HashMap stores associations with O(1) constant-time average search efficiency, which makes it perfect for finding specific jobs by an arbitrary string code index."
  }
];

export function InterviewSim({ theme, onAddOffer }: InterviewSimProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizState, setQuizState] = useState<'START' | 'QUIZ' | 'END'>('START');

  const startQuiz = () => {
    playResetSound();
    setScore(0);
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setQuizState('QUIZ');
  };

  const handleAnswerClick = (index: number) => {
    if (isAnswered) return;
    playClickSound();
    setSelectedOpt(index);
  };

  const confirmAnswer = () => {
    if (selectedOpt === null || isAnswered) return;
    
    setIsAnswered(true);
    const correct = selectedOpt === QUESTIONS[currentIdx].correctAnswer;
    
    if (correct) {
      setScore(prev => prev + 1);
      playSuccessSound();
    } else {
      playFailureSound();
    }
  };

  const handleNext = () => {
    playClickSound();
    if (currentIdx + 1 < QUESTIONS.length) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setQuizState('END');
      if (score >= 4) playSuccessSound();
      else playFailureSound();
    }
  };

  const importOfferToBoard = () => {
    playSuccessSound();
    const mockCompanies = ["Netflix", "Meta", "Amazon", "Apple", "Uber", "Microsoft"];
    const mockTitles = ["Java Backend Architect", "Staff JVM Engineer", "Senior API Engineer", "Distributed Systems Engineer"];
    const randomCompany = mockCompanies[Math.floor(Math.random() * mockCompanies.length)];
    const randomTitle = mockTitles[Math.floor(Math.random() * mockTitles.length)];
    
    // Set simulated salary based on score
    const salaryAward = score === 5 ? 150000 : score === 4 ? 125000 : 105000;

    const newOffer: JobApplication = {
      id: Math.random().toString(36).substring(2, 10).toUpperCase(),
      company: randomCompany,
      title: randomTitle,
      salary: salaryAward,
      status: 'OFFER',
      appliedDate: new Date().toISOString().split('T')[0],
      location: "San Francisco, CA",
      jobType: "FULL_TIME",
      notes: `🏆 Secured with an interview score of ${score}/5 in simulator!`,
      interviewRounds: 1
    };

    onAddOffer(newOffer);
    alert(`🎉 Congratulations! Generated offer: ${newOffer.title} at ${newOffer.company} ($${newOffer.salary.toLocaleString()}/yr) has been saved into your Kanban Board!`);
  };

  return (
    <div className={`p-6 border rounded-2xl shadow-xl max-w-3xl mx-auto flex flex-col items-center justify-center text-center ${theme.panelBg} transition-all`}>
      
      {/* Quiz Intro Screen */}
      {quizState === 'START' && (
        <div className="space-y-5 py-4 max-w-md animate-fadeIn">
          <div className="mx-auto w-16 h-16 bg-indigo-500/15 border border-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center animate-pulse">
            <Cpu className="w-8 h-8" />
          </div>
          
          <div className="space-y-1">
            <span className="text-[9px] font-mono font-black uppercase tracking-widest text-indigo-400 px-2.5 py-0.5 bg-indigo-950/40 border border-indigo-900/30 rounded-full">
              Simulator Sandbox
            </span>
            <h2 className="text-lg font-black text-slate-100">Java Developer Technical Interview</h2>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Simulate a real-time developer vetting loop. Face 5 high-end conceptual questions covering 
            <strong> Object-Oriented Design, Java Serialization, Collections, JDBC prepared streams, and Multi-threading</strong>. 
          </p>

          <div className="bg-black/40 border border-slate-900 p-3 rounded-xl text-[10px] text-slate-500 text-left space-y-1.5 font-mono">
            <p>✓ <strong>Perfect Score (5/5)</strong>: Generates Senior Offer ($150k)</p>
            <p>✓ <strong>Uplifting Score (4/5)</strong>: Generates Mid-Level Offer ($125k)</p>
            <p>✓ <strong>Struggling (&lt;3/5)</strong>: Requires code schema revision</p>
          </div>

          <button
            onClick={startQuiz}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition active:scale-95 shadow-md shadow-indigo-950/20 uppercase tracking-wide"
          >
            Initiate Interview Session
          </button>
        </div>
      )}

      {/* Quiz Running Screen */}
      {quizState === 'QUIZ' && (
        <div className="w-full text-left space-y-5 animate-fadeIn">
          
          {/* Header Progress bar */}
          <div className="flex items-center justify-between text-xs border-b border-slate-900 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse"></span>
              <span className="font-bold text-slate-300">Question {currentIdx + 1} of {QUESTIONS.length}</span>
            </div>
            <span className="text-[10px] bg-slate-950 font-mono px-2 py-0.5 border border-slate-850 text-slate-400 rounded-full">
              Interviewer: Nodding
            </span>
          </div>

          {/* Question Text */}
          <h3 className="text-sm font-bold text-slate-100 leading-snug">
            {QUESTIONS[currentIdx].question}
          </h3>

          {/* Options list */}
          <div className="space-y-2.5">
            {QUESTIONS[currentIdx].options.map((option, idx) => {
              let btnStyle = "border-slate-850 hover:border-slate-750 bg-black/20 text-slate-300";
              
              if (selectedOpt === idx) {
                btnStyle = "border-indigo-600 bg-indigo-950/20 text-indigo-300";
              }

              if (isAnswered) {
                if (idx === QUESTIONS[currentIdx].correctAnswer) {
                  btnStyle = "border-emerald-600 bg-emerald-950/20 text-emerald-400 font-bold";
                } else if (selectedOpt === idx) {
                  btnStyle = "border-rose-600 bg-rose-950/20 text-rose-400 line-through";
                } else {
                  btnStyle = "border-slate-850 bg-black/10 text-slate-500 opacity-60";
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => handleAnswerClick(idx)}
                  className={`w-full text-left p-3 rounded-xl border text-xs transition duration-200 flex items-start gap-2.5 ${btnStyle}`}
                >
                  <span className="font-mono text-slate-500 font-bold mt-0.5">{String.fromCharCode(65 + idx)}.</span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          {/* Answer explanations */}
          {isAnswered && (
            <div className="p-3 bg-black/40 border border-slate-850 rounded-xl space-y-1 animate-fadeIn">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5 text-indigo-400" /> Takeaway Concept
              </h4>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                {QUESTIONS[currentIdx].explanation}
              </p>
            </div>
          )}

          {/* Footer controls */}
          <div className="pt-3 border-t border-slate-900 flex justify-end gap-2">
            {!isAnswered ? (
              <button
                onClick={confirmAnswer}
                disabled={selectedOpt === null}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-xs rounded-xl transition active:scale-95"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition active:scale-95 flex items-center gap-1"
              >
                <span>{currentIdx + 1 === QUESTIONS.length ? 'Finish Evaluation' : 'Next Question'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </div>
      )}

      {/* Quiz End Screen */}
      {quizState === 'END' && (
        <div className="space-y-5 py-4 max-w-md animate-fadeIn">
          
          <div className="relative mb-2">
            <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center border ${
              score >= 4 
                ? 'bg-emerald-500/15 border-emerald-500/20 text-emerald-400' 
                : 'bg-amber-500/15 border-amber-500/20 text-amber-400'
            }`}>
              <Award className="w-8 h-8 animate-bounce" />
            </div>
            
            {score === 5 && (
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-yellow-400 animate-pulse"
              >
                <Sparkles className="w-16 h-16" />
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <span className="text-[9px] font-mono font-black uppercase tracking-widest text-emerald-400 px-2.5 py-0.5 bg-emerald-950/40 border border-emerald-900/30 rounded-full">
              Result Released
            </span>
            <h3 className="text-lg font-black text-slate-100">
              {score === 5 ? '👑 PERFECT SENIOR OFFER SECURED!' :
               score === 4 ? '🎉 MID-LEVEL OFFER SECURED!' :
               '⚠️ RE-EVALUATION RECOMMENDED'}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              You scored <strong>{score} out of 5</strong>. The automated hiring system has processed your performance matrix.
            </p>
          </div>

          {score >= 4 ? (
            <div className="bg-black/40 border border-slate-900 rounded-xl p-3.5 space-y-3">
              <p className="text-[10px] text-slate-400 font-mono text-left leading-relaxed">
                "Our hiring committee was highly impressed by your command over JVM Event Dispatch threads and secure Prepared SQL statement bindings."
              </p>
              
              <button
                onClick={importOfferToBoard}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-[11px] font-bold transition active:scale-95 flex items-center justify-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Save This Secured Offer into Board</span>
              </button>
            </div>
          ) : (
            <p className="text-[11px] text-slate-500 italic">
              "We recommend revising abstract class serialization patterns and SQLite JDBC drivers. Complete the test again to earn a board-saveable offer."
            </p>
          )}

          <div className="pt-2">
            <button
              onClick={startQuiz}
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition active:scale-95 flex items-center justify-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry Interview Evaluation</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
