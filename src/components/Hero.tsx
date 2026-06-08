import { Github, Linkedin, Mail, MapPin, ArrowDown, Terminal } from 'lucide-react';
import { useEffect, useRef } from 'react';

const roles = ['Frontend Developer', 'React Developer', 'AI Integrations', 'Data Science Engineer'];

export default function Hero() {
  const roleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const type = () => {
      const current = roles[roleIndex];
      if (!roleRef.current) return;

      if (!deleting) {
        roleRef.current.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          deleting = true;
          timer = setTimeout(type, 1800);
          return;
        }
      } else {
        roleRef.current.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      timer = setTimeout(type, deleting ? 60 : 100);
    };

    timer = setTimeout(type, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      {/* Background glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-16 flex flex-col lg:flex-row items-center gap-16">
        {/* Left — text */}
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-blue-500/20 mb-6 animate-fade-in opacity-0-start">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-slate-400 font-medium">Open to opportunities</span>
          </div>

          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-none mb-4 animate-fade-in-up opacity-0-start delay-100"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            <span className="text-white">Naman</span>
            <br />
            <span className="text-gradient">Lambhate</span>
          </h1>

          <div className="h-8 mb-5 animate-fade-in-up opacity-0-start delay-200">
            <span className="text-xl text-slate-300 font-medium">
              <span ref={roleRef} />
              <span className="animate-pulse text-blue-400 ml-0.5">|</span>
            </span>
          </div>

          <p className="text-slate-400 text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8 animate-fade-in-up opacity-0-start delay-300">
            Computer Science & Engineering graduate specializing in Data Science. I build clean, performant
            web interfaces and integrate modern AI APIs to craft intelligent user experiences.
          </p>

          <div className="flex items-center gap-2 justify-center lg:justify-start text-slate-500 text-sm mb-8 animate-fade-in-up opacity-0-start delay-400">
            <MapPin size={14} className="text-blue-400 flex-shrink-0" />
            <span>Indore, Madhya Pradesh, India</span>
          </div>

          <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-10 animate-fade-in-up opacity-0-start delay-500">
            <a
              href="#projects"
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-0.5"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl glass border border-white/10 text-white font-semibold text-sm hover:border-blue-500/40 transition-all duration-200 hover:-translate-y-0.5"
            >
              Get in Touch
            </a>
          </div>

          <div className="flex items-center gap-4 justify-center lg:justify-start animate-fade-in-up opacity-0-start delay-600">
            <a
              href="https://github.com/namanlambhate"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg glass border border-white/10 text-slate-400 hover:text-white hover:border-blue-400/40 transition-all duration-200"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/namanlambhate"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg glass border border-white/10 text-slate-400 hover:text-white hover:border-blue-400/40 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:namanlambhate888@gmail.com"
              className="p-2.5 rounded-lg glass border border-white/10 text-slate-400 hover:text-white hover:border-blue-400/40 transition-all duration-200"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Right — code card */}
        <div className="flex-1 max-w-md w-full animate-fade-in-up opacity-0-start delay-400">
          <div className="glass rounded-2xl overflow-hidden border border-white/8 shadow-2xl animate-float">
            {/* Window bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/5">
              <span className="w-3 h-3 rounded-full bg-red-400/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
              <span className="w-3 h-3 rounded-full bg-green-400/70" />
              <span className="ml-3 flex items-center gap-1.5 text-slate-500 text-xs">
                <Terminal size={12} />
                naman.dev
              </span>
            </div>
            {/* Code content */}
            <div className="p-6 font-mono text-sm leading-7">
              <div><span className="text-blue-400">const</span> <span className="text-cyan-300">developer</span> <span className="text-white">= {'{'}</span></div>
              <div className="pl-4"><span className="text-green-300">name</span><span className="text-white">:</span> <span className="text-orange-300">"Naman Lambhate"</span><span className="text-white">,</span></div>
              <div className="pl-4"><span className="text-green-300">role</span><span className="text-white">:</span> <span className="text-orange-300">"Frontend Developer"</span><span className="text-white">,</span></div>
              <div className="pl-4"><span className="text-green-300">stack</span><span className="text-white">: [</span></div>
              <div className="pl-8"><span className="text-orange-300">"ReactJS"</span><span className="text-white">,</span> <span className="text-orange-300">"Tailwind"</span><span className="text-white">,</span></div>
              <div className="pl-8"><span className="text-orange-300">"JavaScript"</span><span className="text-white">,</span> <span className="text-orange-300">"HTML5 & CSS3"</span><span className="text-white">]</span></div>
              <div className="pl-4"><span className="text-white">],</span></div>
              <div className="pl-4"><span className="text-green-300">Claude.AI</span><span className="text-white">: [</span><span className="text-orange-300">"Gemini.AI"</span><span className="text-white">, </span><span className="text-orange-300">"OpenAI"</span><span className="text-white">, </span><span className="text-orange-300">"Claude.AI"</span><span className="text-white">],</span></div>
              <div className="pl-4"><span className="text-green-300">available</span><span className="text-white">:</span> <span className="text-green-400">true</span></div>
              <div><span className="text-white">{'}'}</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#skills"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition-colors animate-bounce"
      >
        <span className="text-xs">Scroll</span>
        <ArrowDown size={16} />
      </a>
    </section>
  );
}
