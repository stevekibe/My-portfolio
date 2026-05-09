"use client";
import React from 'react';

import { motion } from 'framer-motion';
import { ExternalLink, Layers } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string;
  github?: string;
}

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="py-20">
      <div className="flex flex-col gap-4 mb-12">
        <h2 className="text-3xl font-bold tracking-tight">Featured Work</h2>
        <div className="h-1 w-20 bg-blue-600 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative bg-slate-50 dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-all shadow-sm hover:shadow-xl"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm">
                <Layers className="text-blue-600 w-6 h-6" />
              </div>
              <div className="flex gap-3">
                {project.github && (
                  <a href={project.github} className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                    <FaGithub size={20} />
                  </a>
                )}
                <a href={project.link} className="text-slate-400 hover:text-blue-600 transition-colors">
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span 
                  key={t} 
                  className="px-3 py-1 rounded-full bg-white dark:bg-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-500 border border-slate-100 dark:border-slate-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}