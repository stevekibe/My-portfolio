"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  GraduationCap, 
  MapPin, 
  Briefcase, 
  Code2,
  Info,
  Calendar,
  ChevronRight
} from 'lucide-react';

interface ExperienceDetail {
  subtitle: string;
  date: string;
  points: string[];
}

interface FactDetail {
  title: string;
  sections: ExperienceDetail[];
}

interface FactItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
  details: FactDetail;
}

export default function About() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const facts: FactItem[] = [
    { 
      id: 'edu',
      icon: <GraduationCap size={20} />, 
      label: "Education", 
      value: "BSc. IT @ MKU", 
      color: "text-blue-600 bg-blue-600/10",
      details: {
        title: "Academic Background",
        sections: [
          {
            subtitle: "Bachelor of Science in Information Technology",
            date: "2023 – Present",
            points: ["Mount Kenya University", "Focus: Advanced Software Engineering & Systems"]
          },
          {
            subtitle: "Diploma in Information Communication Technology",
            date: "2019 – 2022",
            points: ["NIBS Technical College", "Awarded Credit (KNEC)"]
          },
          {
            subtitle: "Immersive Training in Programming",
            date: "2018",
            points: ["Moringa School", "Foundational software development principles"]
          }
        ]
      }
    },
    { 
      id: 'exp',
      icon: <Briefcase size={20} />, 
      label: "Experience", 
      value: "Lead Tech @ Parma", 
      color: "text-indigo-600 bg-indigo-600/10",
      details: {
        title: "Professional Tenure",
        sections: [
          {
            subtitle: "Metropolitan Hospital | Backend Developer",
            date: "April 2026 – Present",
            points: [
              "Developing core patient and doctor management APIs using Spring Boot and PostgreSQL.",
              "Implementing database version control using Flyway for seamless migrations.",
              "Optimizing system performance through advanced JPA entity management."
            ]
          },
          {
            subtitle: "Parma Technologies | Lead Technician & Founder",
            date: "May 2025 – Present",
            points: [
              "Overseeing configuration and deployment of critical security technology.",
              "Engineered systems linking biometric authentication with time solutions.",
              "Ensuring 99.9% operational uptime for client infrastructure."
            ]
          },
          {
            subtitle: "Kenyatta University | Attaché Trainee",
            date: "Sept 2022 – Dec 2022",
            points: [
              "Managed ICT lab operations for 50+ workstations.",
              "Facilitated technical support for the student portal system."
            ]
          }
        ]
      }
    },
    { 
      id: 'loc',
      icon: <MapPin size={20} />, 
      label: "Location", 
      value: "Nairobi, Kenya", 
      color: "text-emerald-600 bg-emerald-600/10",
      details: {
        title: "Current Base",
        sections: [
          {
            subtitle: "Nairobi, Kenya",
            date: "Resident",
            points: [
              "Operating within the Mihango area",
              "Available for local and remote technical collaborations",
              "Utilizing high-speed Zuku Fiber infrastructure"
            ]
          }
        ]
      }
    },
    { 
      id: 'spec',
      icon: <Code2 size={20} />, 
      label: "Specialty", 
      value: "Backend Architecture", 
      color: "text-amber-600 bg-amber-600/10",
      details: {
        title: "Technical Focus",
        sections: [
          {
            subtitle: "Software & Systems",
            date: "Core Stack",
            points: [
              "Backend: Java (Spring Boot) & Python (Django/Django REST)",
              "AI: Computer Vision (Plant Doc project using EfficientNet-B3)",
              "Integration: Biometrics, CCTV, and Dahua/Risco security systems"
            ]
          }
        ]
      }
    }
  ];

  return (
    <section id="about" className="py-24">
        <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">About Me</h2>
        <div className="h-1.5 w-16 bg-blue-600 rounded-full" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT: Photo Placeholder */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600/20 to-indigo-600/20 rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-100 transition-opacity" />
          <div className="relative aspect-square md:aspect-[4/5] rounded-[2.5rem] bg-slate-100 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 dark:text-slate-600">
              <User size={80} strokeWidth={1} className="mb-4 opacity-20" />
              <p className="text-[10px] font-bold uppercase tracking-[0.2em]">Visual Identity</p>
            </div>
            <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/10 dark:bg-slate-900/40 backdrop-blur-md rounded-2xl border border-white/10 hidden md:block">
              <p className="text-[10px] font-bold text-blue-500 dark:text-blue-400 uppercase tracking-tighter mb-1">Guiding Principle</p>
              <p className="text-sm font-medium italic text-slate-800 dark:text-slate-200">
                &quot;Solving real-world problems through secure, efficient code.&quot;
              </p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT: Biography & Fact Grid */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div>
            <h2 className="text-4xl font-bold tracking-tight mb-4">A bit about me</h2>
            <div className="h-1.5 w-16 bg-blue-600 rounded-full mb-8" />
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              I am a technology professional and IT student currently based in <strong>Nairobi, Kenya</strong>. My journey is fueled by a passion for backend engineering and the intricate world of physical security integration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative">
            {facts.map((item) => (
              <div 
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-blue-500/30 transition-all cursor-help group"
              >
                <div className={`p-2 rounded-lg ${item.color}`}>
                  {item.icon}
                </div>
                <div className="flex-grow">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</p>
                    <Info size={12} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-sm font-semibold">{item.value}</p>
                </div>

                <AnimatePresence>
                  {hoveredId === item.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute z-[60] bottom-full left-0 mb-6 w-[320px] md:w-[450px] p-6 bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-700 pointer-events-none"
                    >
                      <h4 className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-4">
                        {item.details.title}
                      </h4>
                      <div className="space-y-6">
                        {item.details.sections.map((section, idx) => (
                          <div key={idx} className="space-y-2">
                            <div className="flex justify-between items-start">
                              <h5 className="text-[13px] font-bold text-slate-900 dark:text-white leading-tight">
                                {section.subtitle}
                              </h5>
                              <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 whitespace-nowrap ml-4">
                                <Calendar size={10} /> {section.date}
                              </span>
                            </div>
                            <ul className="space-y-1.5">
                              {section.points.map((point, pIdx) => (
                                <li key={pIdx} className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed flex items-start gap-2">
                                  <ChevronRight size={10} className="mt-1 text-blue-500 shrink-0" />
                                  {point}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="absolute top-full left-6 -translate-y-px w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white dark:border-t-slate-800" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}