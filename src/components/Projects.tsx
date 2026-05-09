"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
   
  ExternalLink, 
  Star, 
  GitFork, 
  BookText, 
  ChevronRight,
  Code2
} from 'lucide-react';

import type { GithubRepo } from '@/lib/github';

export default function Projects({ repos }: { repos: GithubRepo[] }) {
  // We'll take the first 4 as "Pinned/Featured" and the rest for the sidebar
  const featured = repos.slice(0, 4);
  const sidebarList = repos.slice(0, 8); // Showing last 8 in sidebar for balance

  return (
    <section id="projects" className="py-24">
        <div className="mb-16">
        <h2 className="text-3xl font-bold tracking-tight mb-4">Projects</h2>
        <div className="h-1.5 w-16 bg-blue-600 rounded-full" />
        </div>
      <div className="flex flex-col md:flex-row gap-8 items-start">
        
        {/* LEFT SIDEBAR: Repository List */}
        <div className="w-full md:w-1/3 bg-slate-900/50 border border-slate-800 rounded-3xl overflow-hidden backdrop-blur-sm">
          <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/80">
            <div className="flex items-center gap-2 font-bold text-sm text-slate-200">
              <BookText size={16} className="text-blue-500" />
              Repositories
            </div>
            <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded-full text-slate-400">
              {repos.length}
            </span>
          </div>

          <div className="divide-y divide-slate-800/50 max-h-[600px] overflow-y-auto custom-scrollbar">
            {sidebarList.map((repo) => (
              <div key={repo.id} className="p-5 hover:bg-blue-600/5 transition-colors group cursor-pointer">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-sm text-slate-300 group-hover:text-blue-400 transition-colors truncate pr-2">
                    {repo.name.replace(/-/g, ' ')}
                  </h4>
                  <span className="text-[9px] border border-slate-700 px-1.5 py-0.5 rounded text-slate-500 uppercase">
                    Public
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 mb-2">
                  Updated {new Date(repo.updated_at).toLocaleDateString()}
                </p>
                <div className="flex items-center gap-3">
                   <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-yellow-500" />
                      <span className="text-[10px] text-slate-400">{repo.language || 'JS'}</span>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT CONTENT: Pinned Projects Grid */}
        <div className="w-full md:w-2/3">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              Pinned Projects
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featured.map((repo, index) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-900/40 border border-slate-800 p-6 rounded-3xl hover:border-blue-500/30 hover:bg-slate-900/60 transition-all group flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <Code2 size={18} className="text-blue-500" />
                    <h4 className="font-bold text-slate-200 group-hover:text-white transition-colors">
                      {repo.name.replace(/-/g, ' ')}
                    </h4>
                  </div>
                  <span className="text-[9px] bg-slate-800/50 border border-slate-700 px-2 py-0.5 rounded text-slate-500 uppercase">
                    Public
                  </span>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed mb-6 flex-grow">
                  {repo.description || "Building secure and scalable solutions using modern backend architectures."}
                </p>

                {/* Simulated Tags from Topics or Manual Mapping */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {repo.topics?.slice(0, 3).map(topic => (
                    <span key={topic} className="text-[9px] font-bold bg-blue-500/5 text-blue-400 border border-blue-500/10 px-2 py-1 rounded-md">
                      {topic.toUpperCase()}
                    </span>
                  )) || (
                    <>
                      <span className="text-[9px] font-bold bg-blue-500/5 text-blue-400 border border-blue-500/10 px-2 py-1 rounded-md tracking-wider">SPRING BOOT</span>
                      <span className="text-[9px] font-bold bg-blue-500/5 text-blue-400 border border-blue-500/10 px-2 py-1 rounded-md tracking-wider">POSTGRESQL</span>
                    </>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800/50">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-slate-500">
                       <div className="w-2 h-2 rounded-full bg-blue-500" />
                       <span className="text-[10px] font-bold">{repo.language}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-500">
                      <Star size={12} /> {repo.stargazers_count}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-500">
                      <GitFork size={12} /> {repo.forks_count}
                    </div>
                  </div>
                  
                  <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-colors">
                    Demo <ExternalLink size={12} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
             whileHover={{ x: 5 }}
             className="mt-12 flex justify-center"
          >
            <a href="https://github.com/stevekibe" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors">
              View all repositories <ChevronRight size={16} className="text-blue-500" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}