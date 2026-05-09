import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { USER_DATA } from '@/lib/data';

export default function Home() {
  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen selection:bg-blue-100 selection:text-blue-900">
      {/* 
          The Navbar is fixed to the top, so it stays outside the main container 
      */}
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-6">
        
        <Hero data={USER_DATA} />
        
       
        <div className="space-y-32 pb-24">
          <Projects projects={USER_DATA.projects} />
          
          <Skills />
          
          <Contact />
          
          <Footer />
        </div>
      </main>
    </div>
  );
}