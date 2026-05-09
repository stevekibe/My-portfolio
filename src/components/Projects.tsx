"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {  ExternalLink, Star, Code } from 'lucide-react';
import {FaGithub} from 'react-icons/fa';
import type { GithubRepo } from '@/lib/github';

export default function Projects({ repos }: { repos: GithubRepo[] }) {
  return (
    <section id="projects" className="py-24">
      <div className="mb-16">
        <h2 className="text-3xl font-bold tracking-tight mb-4">Open Source Works</h2>
        <div className="h-1.5 w-16 bg-blue-600 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {repos.map((repo, index) => (
          <motion.div
            key={repo.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group p-8 rounded-[2rem] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm">
                  <Code className="text-blue-600 w-5 h-5" />
                </div>
                <div className="flex gap-3 text-slate-400">
                  <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    <FaGithub size={20} />
                  </a>
                  {repo.homepage && (
                    <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3 capitalize">
                {repo.name.replace(/-/g, ' ')}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">
                {repo.description || "No description provided."}
              </p>
            </div>

            <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 px-2 py-1 bg-blue-50 dark:bg-blue-900/30 rounded-md">
                {repo.language || "TypeScript"}
              </span>
              <div className="flex items-center gap-1 text-slate-500 text-xs font-medium">
                <Star size={14} className="text-amber-500" />
                {repo.stargazers_count}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}