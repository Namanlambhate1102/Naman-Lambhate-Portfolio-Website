import { Github, Linkedin, Mail, Code2, Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-slate-950/80 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-white font-bold text-lg" style={{ fontFamily: 'Syne, sans-serif' }}>
            <Code2 size={20} className="text-blue-400" />
            Naman Lambhate
          </div>

          <div className="flex items-center gap-4">
            <a href="https://github.com/namanlambhate" target="_blank" rel="noreferrer" className="p-2 text-slate-500 hover:text-white transition-colors" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com/in/namanlambhate" target="_blank" rel="noreferrer" className="p-2 text-slate-500 hover:text-white transition-colors" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="mailto:namanlambhate888@gmail.com" className="p-2 text-slate-500 hover:text-white transition-colors" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>

          <p className="text-slate-600 text-xs flex items-center gap-1.5">
            &copy; {year} Naman Lambhate. Built with
            <Heart size={12} className="text-red-400 fill-red-400" />
            React & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
