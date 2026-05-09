"use client";
import React from 'react';
import { Code2, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-slate-200 dark:border-slate-800">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            <Code2 size={16} />
          </div>
          <span className="font-bold tracking-tighter">Stephen.dev</span>
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          © {currentYear} — Built with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> in Nairobi
        </p>

        <div className="flex gap-8 text-sm font-medium text-slate-400">
          <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
          <a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}