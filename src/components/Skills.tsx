"use client";
import React from 'react';

import { motion } from 'framer-motion';
import { Cpu, Server, Layout, Database, Smartphone, ShieldCheck } from 'lucide-react';

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Layout className="w-6 h-6 text-blue-500" />,
    skills: ["React 19", "Next.js", "Tailwind CSS", "TypeScript"]
  },
  {
    title: "Backend Architecture",
    icon: <Server className="w-6 h-6 text-purple-500" />,
    skills: ["Java / Spring Boot", "Python / Django", "Node.js", "RESTful APIs"]
  },
  {
    title: "Database Management",
    icon: <Database className="w-6 h-6 text-emerald-500" />,
    skills: ["PostgreSQL", "Flyway", "Redis", "MongoDB"]
  },
  {
    title: "Security & Systems",
    icon: <ShieldCheck className="w-6 h-6 text-red-500" />,
    skills: ["CCTV Integration", "Alarm Systems", "Network Security", "Cloud Armor"]
  },
  {
    title: "Mobile Development",
    icon: <Smartphone className="w-6 h-6 text-amber-500" />,
    skills: ["Flutter", "Dart", "React Native", "Firebase"]
  },
  {
    title: "DevOps & Cloud",
    icon: <Cpu className="w-6 h-6 text-cyan-500" />,
    skills: ["Docker", "Vercel", "AWS", "CI/CD Pipelines"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mb-16">
        <h2 className="text-3xl font-bold tracking-tight mb-4">Technical Arsenal</h2>
        <div className="h-1.5 w-16 bg-blue-600 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="p-8 rounded-[2rem] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
              {category.icon}
            </div>
            <h3 className="text-xl font-bold mb-4">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span 
                  key={skill} 
                  className="px-3 py-1 text-xs font-semibold rounded-lg bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}