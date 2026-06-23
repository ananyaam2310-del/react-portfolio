import { useState, useEffect } from 'react';

function App() {
  // Initialize theme from localStorage (saves user preference) or default to dark
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'dark';
  });

  const skills = [
    "React.js", "JavaScript (ES6+)", "HTML5 / CSS3", "Tailwind CSS", 
    "Git & GitHub", "Vite UI Development", "Python", "SQL", "Java", "C"
  ];

  // Keep localStorage and document root classes sync'd when theme changes
  useEffect(() => {
    localStorage.setItem('portfolio-theme', theme);
    
    // Explicitly toggle the class on the HTML document root for Tailwind to see
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Toggle helper function
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    // Outer layout wrapper handling light/dark modes seamlessly
    <div className="min-h-screen bg-slate-50 text-slate-800 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      
      {/* Premium Fixed Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-slate-50/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Ananya<span className="text-teal-500">.dev</span>
          </div>
          <ul className="flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <li>
              <a href="#about" className="transition-colors hover:text-teal-500 dark:hover:text-teal-400">About</a>
            </li>
            <li>
              <a href="#projects" className="transition-colors hover:text-teal-500 dark:hover:text-teal-400">Projects</a>
            </li>
            <li>
              <a href="#contact" className="transition-colors hover:text-teal-500 dark:hover:text-teal-400">Contact</a>
            </li>
            <li>
              <button 
                onClick={toggleTheme} 
                className="cursor-pointer rounded-full bg-slate-200/60 px-4 py-2 text-xs font-semibold text-slate-800 transition-all hover:bg-slate-200 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Modern Hero & Skills Block */}
      <section id="about" className="mx-auto max-w-4xl px-6 pt-24 pb-16 md:pt-32">
        <span className="text-xs font-bold tracking-widest text-teal-500 dark:text-teal-400">
          HELLO WORLD, I'M
        </span>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-6xl">
          <span className="bg-gradient-to-r from-teal-500 via-cyan-500 to-indigo-500 bg-clip-text text-transparent dark:from-teal-400 dark:via-cyan-400 dark:to-indigo-400">
            Ananya Muraleedharan
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          I am a Computer Science student and aspiring Software Engineer dedicated to writing clean, optimized code and building high-performance, interactive web applications.
        </p>
        
        <div className="mt-8 flex flex-wrap gap-4">
          <a 
            href="#projects" 
            className="rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 px-6 py-3 font-semibold text-white shadow-md shadow-teal-500/20 transition-all hover:opacity-90 dark:shadow-none"
          >
            Explore Projects
          </a>
          <a 
            href="#contact" 
            className="rounded-xl border border-slate-300 bg-transparent px-6 py-3 font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
          >
            Let's Connect
          </a>
        </div>

        {/* Core Expertise Block */}
        <div className="mt-16">
          <h4 className="text-xs font-bold tracking-wider text-slate-400 uppercase dark:text-slate-500">
            Core Expertise
          </h4>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {skills.map((skill, index) => (
              <span 
                key={index} 
                className="rounded-lg bg-slate-200/50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Projects Grid */}
      <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Featured Creations
        </h2>
        
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          
          {/* Project 1 */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-slate-900 dark:bg-slate-900/40">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Smart Save</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                A smart financial architecture application optimized for tracking personal expense vectors and projecting savings milestones efficiently.
              </p>
            </div>
            <div className="mt-6 text-xs font-medium text-teal-500 dark:text-teal-400 flex flex-wrap gap-1">
              <span>React</span> • <span>CSS Module</span> • <span>Analytics</span>
            </div>
          </div>

          {/* Project 2 */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-slate-900 dark:bg-slate-900/40">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Planner</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                An intuitive workflow management system featuring rapid task scheduling updates, client-side persistence, and structured calendars.
              </p>
            </div>
            <div className="mt-6 text-xs font-medium text-teal-500 dark:text-teal-400 flex flex-wrap gap-1">
              <span>JSX</span> • <span>Local Storage</span> • <span>UX Architecture</span>
            </div>
          </div>

          {/* Project 3 */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-slate-900 dark:bg-slate-900/40">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Portfolio Ecosystem</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                A lightning-fast web module featuring glassmorphism layout, modular code architecture, and unified CSS components built on Vite.
              </p>
            </div>
            <div className="mt-6 text-xs font-medium text-teal-500 dark:text-teal-400 flex flex-wrap gap-1">
              <span>React</span> • <span>Vite Engine</span> • <span>Responsive design</span>
            </div>
          </div>

        </div>
      </section>

      {/* Elegant Footer / Contact Section */}
      <section id="contact" className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Let's Build Together
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          I'm always looking for creative collaborations, industry projects, or engineering roles. Reach out and let's turn your concept into clear execution.
        </p>
        <div className="mt-8 flex justify-center gap-6 text-sm font-semibold text-teal-500 dark:text-teal-400">
          <a href="mailto:ananya.am2310@gmail.com" className="transition-transform hover:scale-105">Email</a>
          <a href="https://github.com/ananyaam2310-del" target="_blank" rel="noreferrer" className="transition-transform hover:scale-105">GitHub</a>
          <a href="https://www.linkedin.com/in/ananya-muraleedharan2310" target="_blank" rel="noreferrer" className="transition-transform hover:scale-105">LinkedIn</a>
        </div>
      </section>
    </div>
  );
}

export default App;