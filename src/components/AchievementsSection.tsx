import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Award, Briefcase, CheckCircle2, UserCheck, Star, Zap } from 'lucide-react';

export function AchievementsSection() {
  const achievementsList = [
    {
      title: "20+ Completed Projects",
      detail: "Successfully completed 20+ Full Stack and JavaScript projects.",
      icon: <Award className="w-5 h-5 text-blue-700" />
    },
    {
      title: "AI & Deep Learning Academic Systems",
      detail: "Developed AI-based academic projects using Java and Deep Learning.",
      icon: <Zap className="w-5 h-5 text-blue-700" />
    },
    {
      title: "HR Operations & Recruitment Experience",
      detail: "Gained professional experience in HR operations and recruitment while strengthening communication and organizational skills.",
      icon: <Briefcase className="w-5 h-5 text-blue-700" />
    },
    {
      title: "Verilog Hardware Certification",
      detail: "Certified in Design and Verification Using Verilog.",
      icon: <Star className="w-5 h-5 text-blue-700" />
    }
  ];

  const hireMeReasons = [
    {
      title: "Strong Computer Science & Java Base",
      desc: "Proficient in Object-Oriented Programming, Data Structures, SQL Database design, and Spring Boot microservices."
    },
    {
      title: "Full Stack Execution Ability",
      desc: "Capable of taking a feature from SQL table schema and backend API design all the way to a sleek React front-end."
    },
    {
      title: "Blend of Tech & HR/Soft Skills",
      desc: "Unique background combining technical engineering logic with professional HR, talent recruitment, and client interaction skills."
    },
    {
      title: "Dedicated & Fast Learner",
      desc: "Proven track record of building 20+ projects, picking up new frameworks swiftly, and delivering quality code on schedule."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 text-slate-800"
    >
      {/* ACHIEVEMENTS BLOCK */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
          <div className="p-2.5 bg-blue-50 border border-blue-200 rounded-2xl text-blue-700">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-wider text-blue-900">
              Key Achievements
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Recognitions, certifications, and project accomplishments.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievementsList.map((item, index) => (
            <div 
              key={index} 
              className="bg-slate-50 border border-slate-200 hover:border-blue-400 p-5 rounded-2xl flex items-start gap-3.5 transition duration-200 group hover:shadow-2xs"
            >
              <div className="p-2 bg-white rounded-xl border border-slate-200 shrink-0 group-hover:border-blue-300 transition">
                {item.icon}
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  • {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WHY SHOULD YOU HIRE ME BLOCK */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
          <div className="p-2.5 bg-blue-50 border border-blue-200 rounded-2xl text-blue-700">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-wider text-blue-900">
              Why Should You Hire Me?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Value propositions and engineering qualities I bring to your software team.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {hireMeReasons.map((reason, idx) => (
            <div 
              key={idx} 
              className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-2 hover:border-blue-300 transition"
            >
              <div className="flex items-center gap-2 text-blue-700">
                <CheckCircle2 className="w-4.5 h-4.5 shrink-0" />
                <h4 className="text-sm font-bold text-slate-900">
                  {reason.title}
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 pl-6 leading-relaxed">
                {reason.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
