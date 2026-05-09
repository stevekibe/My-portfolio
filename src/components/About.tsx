"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  GraduationCap, 
  MapPin, 
  Briefcase, 
  Code2 
} from 'lucide-react';

interface FactItem {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}

export default function About() {
  const facts: FactItem[] = [
    { 
      icon: <GraduationCap size={20} />, 
      label: "Education", 
      value: "BSc. IT @ MKU", 
      color: "text-blue-600 bg-blue-600/10" 
    },
    { 
      icon: <Briefcase size={20} />, 
      label: "Experience", 
      value: "Lead Tech @ Parma", 
      color: "text-indigo-600 bg-indigo-600/10" 
    },
    { 
      icon: <MapPin size={20} />, 
      label: "Location", 
      value: "Nairobi, Kenya", 
      color: "text-emerald-600 bg-emerald-600/10" 
    },
    { 
      icon: <Code2 size={20} />, 
      label: "Specialty", 
      value: "Backend Architecture", 
      color: "text-amber-600 bg-amber-600/10" 
    }
  ];

  return (
    <section id="about" className="py-24">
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

        {/* RIGHT: Biography */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div>
            <h2 className="text-4xl font-bold tracking-tight mb-4">A bit about me</h2>
            <div className="h-1.5 w-16 bg-blue-600 rounded-full mb-8" />
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              I am a technology professional and IT student currently based in <strong>Nairobi, Kenya</strong>. My journey is fueled by a passion for backend engineering and the intricate world of physical security integration.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Whether I&apos;m debugging a Spring Boot repository pattern or configuring hardware for Parma Technologies, I focus on building systems that are inherently secure.
            </p>
          </div>

          {/* Fact Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {facts.map((item) => (
              <div 
                key={item.label}
                className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-blue-500/30 transition-colors"
              >
                <div className={`p-2 rounded-lg ${item.color}`}>
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</p>
                  <p className="text-sm font-semibold">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}