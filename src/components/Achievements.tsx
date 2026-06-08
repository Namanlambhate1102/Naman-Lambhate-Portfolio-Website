import { Trophy, BookOpen, Link2 } from 'lucide-react';

const achievements = [
  {
    title: 'Blockchain Builder Certification',
    issuer: 'MP FITT × IIT Delhi',
    description:
      'Obtained a technical certification issued via the joint collaboration of MP FITT and IIT Delhi, demonstrating proficiency in blockchain fundamentals and distributed systems.',
    icon: Trophy,
    color: 'amber',
    type: 'Certification',
    link: null,
  },
  {
    title: 'Full-Stack Web Development',
    issuer: 'Self-Directed Learning',
    description:
      'Mastered industry-standard deployment structures, dynamic client configurations, and codebase branching workflows using Git. Built and shipped multiple full-stack projects end-to-end.',
    icon: BookOpen,
    color: 'blue',
    type: 'Achievement',
    link: null,
  },
];

const colorMap: Record<string, { border: string; icon: string; badge: string }> = {
  amber: {
    border: 'hover:border-amber-500/40',
    icon: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
    badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  },
  blue: {
    border: 'hover:border-blue-500/40',
    icon: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    badge: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
  },
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-slate-950/50 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-3">Recognition</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
            Achievements &{' '}
            <span className="text-gradient">Certifications</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-md mx-auto text-sm leading-relaxed">
            Milestones and credentials earned throughout my learning journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-7 max-w-3xl mx-auto">
          {achievements.map((a) => {
            const Icon = a.icon;
            const c = colorMap[a.color];
            return (
              <div
                key={a.title}
                className={`glass rounded-2xl border border-white/5 ${c.border} p-7 glass-hover flex flex-col gap-5 transition-all duration-300`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className={`p-3 rounded-xl border ${c.icon} flex-shrink-0`}>
                    <Icon size={22} />
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${c.badge}`}>
                    {a.type}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {a.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-3">
                    <Link2 size={11} />
                    {a.issuer}
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{a.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats bar */}
        <div className="mt-16 glass rounded-2xl border border-white/5 p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '3+', label: 'Projects Built' },
              { value: '8.0', label: 'SGPA Score' },
              { value: '2', label: 'Certifications' },
              { value: '5+', label: 'Technologies' },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-1">
                <span
                  className="text-3xl font-extrabold text-gradient"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  {s.value}
                </span>
                <span className="text-slate-500 text-xs font-medium uppercase tracking-widest">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
