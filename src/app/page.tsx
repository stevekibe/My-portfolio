import { USER_DATA } from '@/lib/data';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white">
      <Navbar />
      <div className="max-w-5xl mx-auto px-6">
        <Hero data={USER_DATA} />
        <Projects projects={USER_DATA.projects} />
      </div>
    </main>
  );
}