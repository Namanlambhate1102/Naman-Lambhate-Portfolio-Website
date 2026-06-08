import { ExternalLink, Github, Bot, Users, CloudSun } from 'lucide-react';

const projects = [
  {
    title: 'AI Chatbot',
    type: 'Personal Project',
    icon: Bot,
    color: 'blue',
    description:
      'An interactive conversational AI chatbot platform built with ReactJS and Tailwind CSS. Integrated production LLM REST endpoints from Gemini and OpenAI to evaluate user prompts and deliver contextual text-generation streams with minimal latency.',
    bullets: [
      'Integrated Gemini & OpenAI API endpoints for real-time LLM streaming',
      'Built clean frontend state architecture for reliable conversation history',
      'High-performance client interface with zero layout jank',
    ],
    tags: ['ReactJS', 'Tailwind CSS', 'JavaScript', 'Gemini API', 'OpenAI API'],
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Student Management System',
    type: 'Academic Project',
    icon: Users,
    color: 'emerald',
    description:
      'A comprehensive admin dashboard engineered to structure, track, and manage large operational student datasets. Features fully modular client-side CRUD subsystems with real-time UI synchronization using React Context API.',
    bullets: [
      'Full CRUD with real-time UI sync via Context API',
      'Systematic lookup filtration and clean data state management',
      'Responsive admin dashboard design for large datasets',
    ],
    tags: ['ReactJS', 'JavaScript', 'Tailwind CSS', 'Context API'],
    image: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Weather API Application',
    type: 'Frontend Project',
    icon: CloudSun,
    color: 'amber',
    description:
      'An asynchronous web interface connecting to external REST endpoints to retrieve and visualize live global meteorological metrics. Features dynamic data-binding that alters layout styling based on API payload parameters.',
    bullets: [
      'Async REST calls to OpenWeatherMap API for live global data',
      'Dynamic UI transformations based on weather conditions',
      'Robust error handling for invalid locations and network failures',
    ],
    tags: ['JavaScript', 'HTML', 'CSS', 'Bootstrap', 'OpenWeatherMap API'],
    image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const colorMap: Record<string, { border: string; badge: string; icon: string; glow: string }> = {
  blue: {
    border: 'hover:border-blue-500/40',
    badge: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
    icon: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    glow: 'hover:shadow-blue-900/30',
  },
  emerald: {
    border: 'hover:border-emerald-500/40',
    badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    icon: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    glow: 'hover:shadow-emerald-900/30',
  },
  amber: {
    border: 'hover:border-amber-500/40',
    badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    icon: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
    glow: 'hover:shadow-amber-900/30',
  },
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-950/50 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-3">What I've Built</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
            Key <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-md mx-auto text-sm leading-relaxed">
            A selection of projects that demonstrate my skills across frontend development and AI integration.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-7">
          {projects.map((p) => {
            const Icon = p.icon;
            const c = colorMap[p.color];
            return (
              <div
                key={p.title}
                className={`glass rounded-2xl border border-white/5 ${c.border} ${c.glow} overflow-hidden glass-hover flex flex-col transition-all duration-300 hover:shadow-xl`}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/60 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${c.badge}`}>
                      {p.type}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1 gap-4">
                  {/* Title row */}
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg border ${c.icon}`}>
                      <Icon size={16} />
                    </div>
                    <h3 className="font-bold text-white text-lg" style={{ fontFamily: 'Syne, sans-serif' }}>
                      {p.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed">{p.description}</p>

                  {/* Bullets */}
                  <ul className="space-y-2 flex-1">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0 mt-1.5" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md bg-white/5 text-slate-400 text-xs font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Footer links */}
                  <div className="flex gap-3 pt-1">
                    <a
                      href="https://github.com/namanlambhate"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                    >
                      <Github size={14} />
                      Source
                    </a>
                    <a
                      href="https://github.com/namanlambhate"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-400 transition-colors"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/namanlambhate"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10 text-slate-300 text-sm font-medium hover:border-blue-500/40 hover:text-white transition-all duration-200"
          >
            <Github size={16} />
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
