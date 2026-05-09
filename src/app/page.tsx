import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import About from '@/components/About';
import { USER_DATA } from '@/lib/data';
import { getGithubRepos } from '@/lib/github';

export default async function Home() {
  // Replace 'mwanikikibe' with your actual GitHub username
  const repos = await getGithubRepos('stevekibe');

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6">
        <Hero data={USER_DATA} />
        <div className="space-y-32 pb-24">
          {/* Pass the dynamic repos here */}
          <About />

          <Projects repos={repos} />
          
          <Skills />
          <Contact />
          <Footer />
        </div>
      </main>
    </div>
  );
}