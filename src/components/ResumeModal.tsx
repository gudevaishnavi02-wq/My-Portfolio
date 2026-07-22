import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { playClickSound } from '../utils/audio';
import { 
  FileText, 
  Download, 
  Printer, 
  X, 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  Award, 
  GraduationCap, 
  Briefcase, 
  Cpu,
  MapPin,
  HeartHandshake,
  FolderCode,
  Info
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    playClickSound();
    window.print();
  };

  const handleDownloadText = () => {
    playClickSound();
    const resumeText = `
G. VAISHNAVI
Full Stack Java Developer
Hyderabad, Telangana, India   |   +91 76718 83975   |   gudevaishnavi02@gmail.com
LinkedIn: linkedin.com/in/gude-vaishnavi-a55ba23b6   |   GitHub: github.com/gudevaishnavi02-wq

PROFESSIONAL SUMMARY
Computer Science graduate (B.Tech, 2025) with hands-on experience building full-stack applications using Java, Spring Boot, and SQL, plus three AI/deep-learning academic projects combining Java, OpenCV, and DeepLearning4J. Brings 6 months of professional HR experience, contributing strong communication and organizational skills. Seeking an entry-level Software Engineer / Full Stack Java Developer role.

TECHNICAL SKILLS
• Languages: Java, JavaScript, SQL
• Java Technologies: JDBC, Servlets, Hibernate, Spring Framework, Spring Boot
• Frontend: HTML5, CSS3, JavaScript, Responsive Web Design
• Database: MySQL, SQL
• Fundamentals: Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), Git & GitHub
• Tools: Eclipse IDE, VS Code, Git, GitHub

ACADEMIC PROJECTS
Efficient Image Caption Generation System Using Deep Learning   |   Java, OpenCV, DeepLearning4J (DL4J), Maven
• Developed an AI-powered image caption generation system using Java.
• Applied OpenCV for image preprocessing and feature extraction; integrated DeepLearning4J to generate captions from images.

CAPTCHA Generation and Recognition System   |   Java, OpenCV, DeepLearning4J, Java Swing
• Developed a secure CAPTCHA generation and recognition application with random alphanumeric CAPTCHA images.
• Implemented image preprocessing and segmentation using OpenCV; applied DeepLearning4J for character recognition.

AI-Based Line Segment Detection System   |   Java, OpenCV, DeepLearning4J
• Designed an AI-based application for detecting line segments in digital images.
• Applied OpenCV for preprocessing/feature extraction and deep learning techniques to improve detection accuracy.
• Developed modular, reusable Java components for the application.

20+ Full Stack & JavaScript Projects   |   Java, JavaScript, HTML5, CSS3
• Built 20+ interactive webpages and mini/intermediate-level applications using Java and JavaScript, focused on dynamic UI behavior and responsive design.
• Notable examples: Online Job Portal, Tic-Tac-Toe Game, Diet Planner.

PROFESSIONAL EXPERIENCE
HR Executive   |   SiliconSemSlice   |   August 5, 2025 – December 5, 2025
• Managed recruitment, including sourcing, screening, interview scheduling, and onboarding.
• Maintained employee records, HR documentation, and attendance; assisted with payroll processing.
• Prepared offer and appointment letters; coordinated with hiring managers and cross-functional teams.
• Maintained recruitment reports using Microsoft Excel.

EDUCATION
Bachelor of Technology (B.Tech), Computer Science and Engineering
Kasireddy Narayanreddy College of Engineering and Research   |   Graduated 2025

CERTIFICATIONS
• Design and Verification Using Verilog — SavvyChip Technologies (OPC) Private Limited

VOLUNTEERING
Robotics Volunteer, Soham Academy
• Taught basic robotics to government school students during engineering studies through hands-on STEM sessions.

ADDITIONAL INFORMATION
• Areas of Interest: Full Stack Java Development, Software Development, Artificial Intelligence, Backend Development, Robotics
• Languages: English, Telugu
`.trim();

    const element = document.createElement("a");
    const file = new Blob([resumeText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "G_Vaishnavi_Resume.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        
        {/* PRINTABLE RESUME MODAL CONTAINER */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-white border border-slate-200 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-auto"
        >
          {/* MODAL ACTION BAR - HIDDEN DURING PRINT */}
          <div className="p-4 sm:p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between shrink-0 print:hidden">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 border border-blue-200 rounded-xl text-blue-700">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                  G. Vaishnavi - Official Resume
                </h3>
                <p className="text-xs text-slate-500">
                  Preview, download plain text, or print / save as PDF.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDownloadText}
                className="px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Download className="w-4 h-4 text-white" />
                <span className="hidden sm:inline">Download Resume (TXT)</span>
                <span className="sm:hidden">Download</span>
              </button>

              <button
                onClick={handlePrint}
                className="px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl transition flex items-center gap-1.5 cursor-pointer border border-slate-300"
              >
                <Printer className="w-4 h-4 text-blue-700" />
                <span className="hidden sm:inline">Print / PDF</span>
                <span className="sm:hidden">PDF</span>
              </button>

              <button
                onClick={() => { playClickSound(); onClose(); }}
                className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 rounded-xl transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* SCROLLABLE RESUME CONTENT BODY */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-7 bg-white text-slate-800 text-sm print:bg-white print:text-black print:p-0 print:overflow-visible">
            
            {/* RESUME HEADER */}
            <div className="border-b border-slate-200 print:border-black pb-6 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h1 className="text-3xl font-extrabold text-blue-900 print:text-black tracking-tight">
                    G. VAISHNAVI
                  </h1>
                  <p className="text-sm font-mono font-bold text-blue-700 print:text-black">
                    Full Stack Java Developer
                  </p>
                  <p className="text-xs text-slate-500 flex items-center gap-1 pt-0.5">
                    <MapPin className="w-3 h-3 text-blue-700" />
                    <span>Hyderabad, Telangana, India</span>
                  </p>
                </div>

                <div className="text-xs space-y-1 font-mono text-slate-600 print:text-black">
                  <p className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-blue-700 print:text-black" />
                    <span>gudevaishnavi02@gmail.com</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-blue-700 print:text-black" />
                    <span>+91 76718 83975</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-600 print:text-black pt-1">
                <a href="https://www.linkedin.com/in/gude-vaishnavi-a55ba23b6" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-blue-700">
                  <Linkedin className="w-3.5 h-3.5 text-blue-700" />
                  <span>linkedin.com/in/gude-vaishnavi-a55ba23b6</span>
                </a>
                <span>•</span>
                <a href="https://github.com/gudevaishnavi02-wq" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-blue-700">
                  <Github className="w-3.5 h-3.5 text-blue-700" />
                  <span>github.com/gudevaishnavi02-wq</span>
                </a>
              </div>
            </div>

            {/* SUMMARY */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 print:text-black border-b border-slate-200 pb-1">
                Professional Summary
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 print:text-black leading-relaxed">
                Computer Science graduate (B.Tech, 2025) with hands-on experience building full-stack applications using Java, Spring Boot, and SQL, plus three AI/deep-learning academic projects combining Java, OpenCV, and DeepLearning4J. Brings 6 months of professional HR experience, contributing strong communication and organizational skills. Seeking an entry-level Software Engineer / Full Stack Java Developer role.
              </p>
            </div>

            {/* TECHNICAL SKILLS */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 print:text-black border-b border-slate-200 pb-1 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-blue-700 print:text-black" />
                <span>Technical Skills</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1">
                  <span className="font-bold text-slate-900 block">• Languages</span>
                  <p className="text-slate-600">Java, JavaScript, SQL</p>
                </div>
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1">
                  <span className="font-bold text-slate-900 block">• Java Technologies</span>
                  <p className="text-slate-600">JDBC, Servlets, Hibernate, Spring Framework, Spring Boot</p>
                </div>
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1">
                  <span className="font-bold text-slate-900 block">• Frontend & Databases</span>
                  <p className="text-slate-600">HTML5, CSS3, JavaScript, Responsive Web Design, MySQL, SQL</p>
                </div>
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1">
                  <span className="font-bold text-slate-900 block">• Fundamentals & Tools</span>
                  <p className="text-slate-600">Data Structures & Algorithms (DSA), OOPs, Git & GitHub, Eclipse IDE, VS Code</p>
                </div>
              </div>
            </div>

            {/* ACADEMIC PROJECTS */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 print:text-black border-b border-slate-200 pb-1 flex items-center gap-1.5">
                <FolderCode className="w-4 h-4 text-blue-700 print:text-black" />
                <span>Academic Projects</span>
              </h2>
              
              <div className="space-y-3 text-xs">
                {/* Project 1 */}
                <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="font-bold text-slate-900 text-sm">Efficient Image Caption Generation System Using Deep Learning</span>
                    <span className="text-blue-700 font-mono text-[11px] font-semibold">Java, OpenCV, DeepLearning4J (DL4J), Maven</span>
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-slate-700 leading-relaxed">
                    <li>Developed an AI-powered image caption generation system using Java.</li>
                    <li>Applied OpenCV for image preprocessing and feature extraction; integrated DeepLearning4J to generate captions from images.</li>
                  </ul>
                </div>

                {/* Project 2 */}
                <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="font-bold text-slate-900 text-sm">CAPTCHA Generation and Recognition System</span>
                    <span className="text-blue-700 font-mono text-[11px] font-semibold">Java, OpenCV, DeepLearning4J, Java Swing</span>
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-slate-700 leading-relaxed">
                    <li>Developed a secure CAPTCHA generation and recognition application with random alphanumeric CAPTCHA images.</li>
                    <li>Implemented image preprocessing and segmentation using OpenCV; applied DeepLearning4J for character recognition.</li>
                  </ul>
                </div>

                {/* Project 3 */}
                <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="font-bold text-slate-900 text-sm">AI-Based Line Segment Detection System</span>
                    <span className="text-blue-700 font-mono text-[11px] font-semibold">Java, OpenCV, DeepLearning4J</span>
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-slate-700 leading-relaxed">
                    <li>Designed an AI-based application for detecting line segments in digital images.</li>
                    <li>Applied OpenCV for preprocessing/feature extraction and deep learning techniques to improve detection accuracy.</li>
                    <li>Developed modular, reusable Java components for the application.</li>
                  </ul>
                </div>

                {/* Project 4 */}
                <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="font-bold text-slate-900 text-sm">20+ Full Stack & JavaScript Projects</span>
                    <span className="text-blue-700 font-mono text-[11px] font-semibold">Java, JavaScript, HTML5, CSS3</span>
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-slate-700 leading-relaxed">
                    <li>Built 20+ interactive webpages and mini/intermediate-level applications using Java and JavaScript, focused on dynamic UI behavior and responsive design.</li>
                    <li>Notable examples: Online Job Portal, Tic-Tac-Toe Game, Diet Planner.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* PROFESSIONAL EXPERIENCE */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 print:text-black border-b border-slate-200 pb-1 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-blue-700 print:text-black" />
                <span>Professional Experience</span>
              </h2>
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-200 pb-2">
                  <div>
                    <span className="font-bold text-slate-900 text-sm">HR Executive</span>
                    <span className="text-blue-700 font-bold block sm:inline sm:ml-2">• SiliconSemSlice</span>
                  </div>
                  <span className="text-slate-500 font-mono text-[11px]">August 5, 2025 – December 5, 2025</span>
                </div>
                <ul className="list-disc pl-4 space-y-1 text-slate-700 leading-relaxed">
                  <li>Managed recruitment, including sourcing, screening, interview scheduling, and onboarding.</li>
                  <li>Maintained employee records, HR documentation, and attendance; assisted with payroll processing.</li>
                  <li>Prepared offer and appointment letters; coordinated with hiring managers and cross-functional teams.</li>
                  <li>Maintained recruitment reports using Microsoft Excel.</li>
                </ul>
              </div>
            </div>

            {/* EDUCATION */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 print:text-black border-b border-slate-200 pb-1 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-blue-700 print:text-black" />
                <span>Education</span>
              </h2>
              <div className="text-xs sm:text-sm bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <p className="font-bold text-slate-900">Bachelor of Technology (B.Tech), Computer Science and Engineering</p>
                  <span className="text-slate-500 font-mono text-[11px]">Graduated 2025</span>
                </div>
                <p className="text-blue-700 text-xs font-semibold">Kasireddy Narayanreddy College of Engineering and Research</p>
              </div>
            </div>

            {/* CERTIFICATIONS & VOLUNTEERING */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 print:text-black border-b border-slate-200 pb-1 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-blue-700 print:text-black" />
                  <span>Certifications</span>
                </h2>
                <div className="text-xs bg-slate-50 border border-slate-200 p-3.5 rounded-xl">
                  <p className="font-bold text-slate-900">Design and Verification Using Verilog</p>
                  <p className="text-slate-500">SavvyChip Technologies (OPC) Private Limited</p>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 print:text-black border-b border-slate-200 pb-1 flex items-center gap-1.5">
                  <HeartHandshake className="w-4 h-4 text-blue-700 print:text-black" />
                  <span>Volunteering</span>
                </h2>
                <div className="text-xs bg-slate-50 border border-slate-200 p-3.5 rounded-xl space-y-1">
                  <p className="font-bold text-slate-900">Robotics Volunteer, Soham Academy</p>
                  <p className="text-slate-600 leading-relaxed">Taught basic robotics to government school students during engineering studies through hands-on STEM sessions.</p>
                </div>
              </div>
            </div>

            {/* ADDITIONAL INFORMATION */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 print:text-black border-b border-slate-200 pb-1 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-blue-700 print:text-black" />
                <span>Additional Information</span>
              </h2>
              <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl space-y-1 text-xs text-slate-700">
                <p><strong className="text-slate-900">• Areas of Interest:</strong> Full Stack Java Development, Software Development, Artificial Intelligence, Backend Development, Robotics</p>
                <p><strong className="text-slate-900">• Languages:</strong> English, Telugu</p>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}


