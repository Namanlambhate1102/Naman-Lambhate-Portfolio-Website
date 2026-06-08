import { useRef, useEffect, useState } from 'react';
import { Layers, Cpu } from 'lucide-react';

const frontendSkills = [
  { name: 'ReactJS', level: 88 },
  { name: 'JavaScript', level: 85 },
  { name: 'Tailwind CSS', level: 90 },
  { name: 'HTML5 & CSS3', level: 92 },
  { name: 'Bootstrap', level: 78 },
  
];

const toolsSkills = [
  { name: 'Git & GitHub', level: 84 },
  { name: 'OpenAI API', level: 80 },
  { name: 'Gemini API', level: 82 },
  { name: 'Claude AI', level: 76 },
  { name: 'Bolt.new', level: 75 },
  { name: 'REST APIs', level: 83 },
];

const tags = [
  'HTML', 'CSS', 'JavaScript', 'ReactJS', 'Tailwind CSS',
  'Bootstrap', 'Git', 'GitHub', 'OpenAI', 'Gemini API',
  'Claude AI', 'Bolt.new', 'Context API', 'REST APIs',
];

function SkillRow({ name, level, visible }: { name: string; level: number; visible: boolean }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-slate-300 font-medium">{name}</span>
        <span className="text-xs text-slate-500 font-mono">{level}%</span>
      </div>
      <div className="skill-bar">
        <div
          className="skill-bar-fill"
          style={{
            width: `${level}%`,
            transform: visible ? 'scaleX(1)' : 'scaleX(0)',
            transition: 'transform 1s ease',
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-3">What I Know</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-md mx-auto text-sm leading-relaxed">
            A curated set of tools and technologies I use to design and ship great software.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-14">
          {/* Frontend */}
          <div className="glass rounded-2xl p-8 border border-white/5">
            <div className="flex items-center gap-3 mb-7">
              <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <Layers size={18} className="text-blue-400" />
              </div>
              <h3 className="font-semibold text-white text-base">Languages & Frameworks</h3>
            </div>
            <div className="space-y-5">
              {frontendSkills.map((s) => (
                <SkillRow key={s.name} {...s} visible={visible} />
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="glass rounded-2xl p-8 border border-white/5">
            <div className="flex items-center gap-3 mb-7">
              <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                <Cpu size={18} className="text-cyan-400" />
              </div>
              <h3 className="font-semibold text-white text-base">Developer Tools & AI</h3>
            </div>
            <div className="space-y-5">
              {toolsSkills.map((s) => (
                <SkillRow key={s.name} {...s} visible={visible} />
              ))}
            </div>
          </div>
        </div>

        {/* Tag cloud */}
        <div className="flex flex-wrap justify-center gap-3">
          {tags.map((tag, i) => (
            <span
              key={tag}
              className="px-3.5 py-1.5 rounded-full glass border border-white/8 text-xs text-slate-300 font-medium hover:border-blue-500/40 hover:text-blue-300 transition-all duration-200 cursor-default"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
