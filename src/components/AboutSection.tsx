import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, CheckCircle2 } from 'lucide-react';

export function AboutSection() {
  const coreHighlights = [
    {
      title: "B.Tech Computer Science Student",
      desc: "Strong foundation in CS fundamentals, Object-Oriented Programming, and Data Structures."
    },
    {
      title: "Java Full Stack Developer",
      desc: "Hands-on experience with Java, Spring Boot, Hibernate ORM, SQL databases, and React."
    },
    {
      title: "20+ Hands-On Projects",
      desc: "Built diverse web applications, academic AI systems, and interactive utility tools."
    },
    {
      title: "HR & Recruitment Exposure",
      desc: "Practical experience in HR operations, team coordination, and professional communication."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 text-slate-800"
    >
      {/* SIMPLE BIOGRAPHY CARD */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-blue-50 border border-blue-200 text-blue-800 rounded-full text-xs font-bold uppercase tracking-widest">
            <GraduationCap className="w-4 h-4 text-blue-700" />
            <span>Profile Overview</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold text-blue-950 leading-tight">
            Hi, I'm <span className="text-blue-700">Vaishnavi Gude</span>
          </h3>

          <p className="text-base sm:text-lg text-slate-800 leading-relaxed font-medium">
            A Computer Science & Engineering graduate from <span className="text-blue-900 font-bold">Kasireddy Narayanreddy College of Engineering and Research</span> and a passionate <span className="text-blue-700 font-bold">Full Stack Java Developer</span>.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            I specialize in crafting robust backend microservices with Java, Spring Boot, Hibernate ORM, and SQL databases, combined with responsive modern React front-ends. Additionally, I bring 6 months of professional HR Executive experience at SiliconSemSlice, contributing strong communication, organization, and cross-functional team skills.
          </p>
        </div>
      </div>

      {/* QUICK HIGHLIGHT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {coreHighlights.map((item, idx) => (
          <div 
            key={idx}
            className="bg-white border border-slate-200 hover:border-blue-300 p-5 rounded-2xl space-y-2 transition shadow-2xs"
          >
            <div className="flex items-center gap-2 text-blue-700">
              <CheckCircle2 className="w-4.5 h-4.5 shrink-0" />
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                {item.title}
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 pl-6 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
