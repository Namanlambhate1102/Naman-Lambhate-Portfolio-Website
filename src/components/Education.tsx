import { GraduationCap, Calendar, Award } from 'lucide-react';

const education = [
  {
    institution: 'IPS Academy Institute of Technology and Research',
    location: 'Indore, Madhya Pradesh',
    degree: 'Bachelor of Technology',
    field: 'Computer Science & Engineering (Data Science)',
    period: '2021 – 2025',
    metric: 'SGPA: 6.2',
    metricLabel: 'Graduation GPA',
    highlight: true,
  },
  {
    institution: 'New South Wales Public School',
    location: 'Indore, Madhya Pradesh',
    degree: 'Higher Secondary Certificate (HSC)',
    field: 'M.P. Board of Secondary Education',
    period: '2020 – 2021',
    metric: '66.8%',
    metricLabel: 'Board Score',
    highlight: false,
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-3">My Background</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
            <span className="text-gradient">Education</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-md mx-auto text-sm leading-relaxed">
            Academic foundations that shaped my technical thinking and problem-solving approach.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/60 via-blue-500/20 to-transparent hidden md:block" />

          <div className="space-y-8">
            {education.map((e, i) => (
              <div key={i} className="relative md:pl-20">
                {/* Circle dot on timeline */}
                <div className="hidden md:flex absolute left-0 top-8 w-12 h-12 rounded-full glass border border-blue-500/30 items-center justify-center">
                  <GraduationCap size={20} className="text-blue-400" />
                </div>

                <div className={`glass rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${e.highlight ? 'border-blue-500/25 hover:border-blue-500/50 hover:shadow-blue-900/20' : 'border-white/8 hover:border-white/15'}`}>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {e.highlight && (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/20">
                            Latest
                          </span>
                        )}
                        <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                          <Calendar size={12} />
                          {e.period}
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
                        {e.institution}
                      </h3>
                      <p className="text-blue-400 text-sm font-medium mb-0.5">{e.degree}</p>
                      <p className="text-slate-400 text-sm">{e.field}</p>
                      <p className="text-slate-500 text-xs mt-1">{e.location}</p>
                    </div>

                    <div className="flex-shrink-0 text-right">
                      <div className="glass rounded-xl p-4 border border-white/8 inline-block">
                        <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1 justify-end">
                          <Award size={12} className="text-amber-400" />
                          {e.metricLabel}
                        </div>
                        <div className="text-2xl font-bold text-gradient" style={{ fontFamily: 'Syne, sans-serif' }}>
                          {e.metric}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
