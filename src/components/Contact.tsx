import { Mail, Github, Linkedin, MapPin, Phone, Send, ArrowUpRight } from 'lucide-react';

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'namanlambhate888@gmail.com',
    href: 'mailto:namanlambhate888@gmail.com',
    color: 'blue',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/Namanlambhate1102',
    href: 'https://github.com/Namanlambhate1102',
    color: 'slate',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/Namanlambhate',
    href: 'https://www.linkedin.com/in/naman-lambhate-860805278?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    color: 'cyan',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 9685396911',
    href: 'tel:+919685396911',
    color: 'emerald',
  },
];

const colorMap: Record<string, { icon: string; border: string }> = {
  blue: { icon: 'bg-blue-500/10 border-blue-500/20 text-blue-400', border: 'hover:border-blue-500/40' },
  slate: { icon: 'bg-slate-500/10 border-slate-500/20 text-slate-400', border: 'hover:border-slate-400/40' },
  cyan: { icon: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400', border: 'hover:border-cyan-500/40' },
  emerald: { icon: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400', border: 'hover:border-emerald-500/40' },
};

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-3">Let's Work Together</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-md mx-auto text-sm leading-relaxed">
            I'm currently open to new opportunities. Whether you have a project or just want to say hi,
            my inbox is always open.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Left — contact cards */}
          <div className="space-y-4">
            {contactLinks.map((c) => {
              const Icon = c.icon;
              const cm = colorMap[c.color];
              return (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className={`flex items-center gap-4 p-5 glass rounded-xl border border-white/5 ${cm.border} transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg group`}
                >
                  <div className={`p-2.5 rounded-lg border ${cm.icon} flex-shrink-0 transition-transform duration-200 group-hover:scale-110`}>
                    <Icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-widest mb-0.5">{c.label}</p>
                    <p className="text-sm text-slate-300 font-medium truncate">{c.value}</p>
                  </div>
                  <ArrowUpRight size={16} className="text-slate-600 group-hover:text-slate-400 transition-colors flex-shrink-0" />
                </a>
              );
            })}

            <div className="flex items-center gap-2 pt-2 text-slate-500 text-xs">
              <MapPin size={12} className="text-blue-400 flex-shrink-0" />
              Indore, Madhya Pradesh, India
            </div>
          </div>

          {/* Right — CTA card */}
          <div className="glass rounded-2xl border border-blue-500/20 p-8 flex flex-col justify-between gap-8 bg-blue-950/20">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mb-5">
                <Send size={22} className="text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
                Ready to build something great?
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                I'm passionate about crafting high-quality interfaces and integrating intelligent AI features.
                Let's collaborate and build something amazing together.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="mailto:namanlambhate888@gmail.com"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30"
              >
                <Mail size={16} />
                Send an Email
              </a>
              <a
                href="https://linkedin.com/in/namanlambhate"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl glass border border-white/10 text-slate-300 font-semibold text-sm hover:border-blue-500/40 hover:text-white transition-all duration-200"
              >
                <Linkedin size={16} />
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
