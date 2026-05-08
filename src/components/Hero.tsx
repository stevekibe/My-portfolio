export default function Hero({ data }: { data: any }) {
  return (
    <section className="pt-32 pb-16">
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
        I build <span className="text-blue-600">secure</span>, scalable systems.
      </h1>
      <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl">
        Hi, I'm {data.name}. {data.description}
      </p>
      <div className="flex gap-4 mt-8">
        <button className="bg-slate-900 dark:bg-white dark:text-slate-900 text-white px-6 py-3 rounded-lg font-medium">
          View Projects
        </button>
        <button className="border border-slate-200 dark:border-slate-800 px-6 py-3 rounded-lg font-medium">
          Resume
        </button>
      </div>
    </section>
  );
}