import React from 'react';
import { motion } from 'motion/react';
import { 
  Database, 
  Globe, 
  Terminal, 
  CheckCircle2, 
  Sparkles,
  Server,
  Cpu
} from 'lucide-react';

interface SkillItem {
  name: string;
  keyPoints: string[];
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

export function SkillsSection() {
  const skillCategories: SkillCategory[] = [
    {
      title: 'SQL & Relational Databases',
      icon: <Database className="w-5 h-5 text-blue-700" />,
      skills: [
        {
          name: 'SQL Querying',
          keyPoints: ['SELECT, WHERE, ORDER BY', 'GROUP BY & Aggregations', 'Subqueries & Nested Joins', 'Query Execution']
        },
        {
          name: 'Database Design',
          keyPoints: ['Primary & Foreign Keys', 'Table Normalization (1NF-3NF)', 'Entity Relationships', 'Schema Optimization']
        },
        {
          name: 'Database Management',
          keyPoints: ['PostgreSQL & MySQL', 'Indexes (B-Tree)', 'ACID Transactions', 'CRUD Operations']
        }
      ]
    },
    {
      title: 'Core Java Programming',
      icon: <Cpu className="w-5 h-5 text-blue-700" />,
      skills: [
        {
          name: 'Core Java Fundamentals',
          keyPoints: ['OOPs (Inheritance, Encapsulation)', 'Polymorphism & Abstraction', 'Exception Handling', 'Packages & Interfaces']
        },
        {
          name: 'Data Structures & Algorithms',
          keyPoints: ['Arrays & Strings', 'ArrayList & LinkedList', 'Searching & Sorting', 'HashMap & HashSet']
        },
        {
          name: 'Advanced Java Concepts',
          keyPoints: ['Collections Framework', 'Java 8 Streams & Lambdas', 'Multi-threading Basics', 'Generics & I/O']
        }
      ]
    },
    {
      title: 'Spring Boot & Backend Frameworks',
      icon: <Server className="w-5 h-5 text-blue-700" />,
      skills: [
        {
          name: 'Spring Boot',
          keyPoints: ['RESTful Web Services', 'Dependency Injection (@Autowired)', 'Controller Mappings (@GetMapping)', 'Spring Annotations']
        },
        {
          name: 'Hibernate & ORM',
          keyPoints: ['Entity Mapping (@Entity)', 'JPA Repositories', 'HQL / JPQL Queries', 'Transaction Management']
        }
      ]
    },
    {
      title: 'Web & Front-End Development',
      icon: <Globe className="w-5 h-5 text-blue-700" />,
      skills: [
        {
          name: 'React.js & JavaScript',
          keyPoints: ['Functional Components', 'React Hooks (useState, useEffect)', 'Props & State Management', 'ES6 Async / Await']
        },
        {
          name: 'HTML5, CSS3 & Tailwind CSS',
          keyPoints: ['Responsive Layouts', 'Flexbox & CSS Grid', 'Tailwind Utility Classes', 'Modern UI Styling']
        }
      ]
    },
    {
      title: 'Tools & Development Utilities',
      icon: <Terminal className="w-5 h-5 text-blue-700" />,
      skills: [
        {
          name: 'Developer Tools',
          keyPoints: ['Git & GitHub Version Control', 'Maven Build Management', 'VS Code & Eclipse IDEs', 'Postman API Testing']
        }
      ]
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 text-slate-800"
    >
      {/* HEADER STATEMENT */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex items-center gap-3">
        <div className="p-2.5 bg-blue-50 border border-blue-200 rounded-xl text-blue-700">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Technical Skills & Key Keywords
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            A simplified overview of programming languages, databases, frameworks, and developer tools.
          </p>
        </div>
      </div>

      {/* CATEGORIZED SKILLS GRID WITH SIMPLE SHORT KEYWORDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category, idx) => (
          <div 
            key={idx} 
            className="bg-white border border-slate-200 hover:border-blue-300 transition-all rounded-2xl p-6 space-y-5 shadow-2xs flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                <div className="p-2 bg-slate-100 rounded-xl border border-slate-200">
                  {category.icon}
                </div>
                <h4 className="text-base font-bold text-blue-900 tracking-wide">
                  {category.title}
                </h4>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2 bg-slate-50 border border-slate-200 p-4 rounded-xl">
                    <h5 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-700" />
                      {skill.name}
                    </h5>

                    {/* SHORT KEYWORD CHIPS */}
                    <div className="flex flex-wrap gap-1.5 pt-1 pl-6">
                      {skill.keyPoints.map((point, pIdx) => (
                        <span 
                          key={pIdx}
                          className="text-[11px] font-mono bg-white text-slate-700 border border-slate-200 px-2.5 py-1 rounded-md shadow-2xs"
                        >
                          {point}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
