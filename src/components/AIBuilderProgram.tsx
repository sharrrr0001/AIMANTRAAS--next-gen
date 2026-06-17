import { useEffect, useRef } from 'react';
import { Brain, Bot, Zap, Building2, Rocket, ArrowRight } from 'lucide-react';

function useFadeUp(ref: React.RefObject<Element>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
}

const modules = [
  {
    icon: Brain,
    title: 'AI Foundations & Prompt Engineering',
    desc: 'Build a strong understanding of modern AI systems and how to use them effectively.',
    bg: '#eff6ff',
    iconColor: '#2563eb',
    span: 'col-span-1',
  },
  {
    icon: Bot,
    title: 'AI Agents & Automation',
    desc: 'Learn to create intelligent workflows, assistants, and automated business processes.',
    bg: '#f0f9ff',
    iconColor: '#0284c7',
    span: 'col-span-1',
  },
  {
    icon: Building2,
    title: 'Claude & Enterprise AI',
    desc: 'Understand how organizations leverage AI to improve productivity, decision-making, and innovation.',
    bg: '#eef2ff',
    iconColor: '#4338ca',
    span: 'col-span-1 md:col-span-2',
  },
  {
    icon: Rocket,
    title: 'Real-World Projects',
    desc: 'Apply your knowledge by building practical solutions that showcase your skills to employers and clients.',
    bg: '#f0fdf4',
    iconColor: '#059669',
    span: 'col-span-1',
  },
  {
    icon: Zap,
    title: 'Future-Ready Skills',
    desc: 'Develop the complete skill set that leading AI companies, startups, and enterprises are actively hiring for.',
    bg: '#fffbeb',
    iconColor: '#d97706',
    span: 'col-span-1',
  },
];

const targetAudience = [
  'Students',
  'Recent Graduates',
  'Aspiring AI Professionals',
  'Career Switchers',
  'Tech Enthusiasts',
];

const whyChoose = [
  'Learn from industry professionals',
  'Build portfolio-worthy projects',
  'Gain exposure to real business use cases',
  'Develop future-ready AI skills',
  'Join a community of ambitious builders',
];

export default function AIBuilderProgram() {
  const headRef = useRef<HTMLDivElement>(null);
  const modulesRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useFadeUp(headRef as React.RefObject<Element>);
  useFadeUp(modulesRef as React.RefObject<Element>);
  useFadeUp(bottomRef as React.RefObject<Element>);

  return (
    <section id="student" className="py-24 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={headRef} className="fade-up mb-16">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#6b7280] mb-4">
            Student Program
          </p>
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a0a0a] leading-tight mb-4">
                AI Builder{' '}
                <span className="text-[#2563eb]">Program</span>
              </h2>
              <p className="text-base text-[#4b5563] leading-relaxed">
                The future belongs to people who can build with AI, not just use it.
                Designed for students, aspiring professionals, and career switchers who want to develop
                practical, industry-relevant AI skills.
              </p>
            </div>
            <div className="pt-2">
              <p className="text-base text-[#4b5563] leading-relaxed">
                Learn directly from industry professionals, enterprise architects, and AI practitioners
                who work on real-world systems every day.
              </p>
            </div>
          </div>
        </div>

        {/* Bento grid */}
        <div ref={modulesRef} className="fade-up mb-20">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#6b7280] mb-8">What You'll Learn</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {modules.map((m, i) => (
              <div
                key={m.title}
                className={`card-hover rounded-2xl p-7 border border-white/80 ${m.span}`}
                style={{ background: m.bg, transitionDelay: `${i * 0.1}s` }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${m.iconColor}18` }}
                >
                  <m.icon size={20} color={m.iconColor} />
                </div>
                <h4 className="text-base font-bold text-[#0a0a0a] mb-2">{m.title}</h4>
                <p className="text-sm text-[#4b5563] leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why + Who grid */}
        <div ref={bottomRef} className="fade-up grid md:grid-cols-2 gap-8">
          <div className="bg-[#f8fafc] rounded-3xl p-8 border border-[#e5e7eb]">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#6b7280] mb-6">Why Students Choose AIMantraas</h3>
            <ul className="flex flex-col gap-3">
              {whyChoose.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-[#374151]">
                  <span className="w-5 h-5 rounded-full bg-[#dbeafe] flex items-center justify-center flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#eff6ff] rounded-3xl p-8 border border-[#bfdbfe]">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#6b7280] mb-6">Who Is This For?</h3>
            <div className="flex flex-wrap gap-2.5 mb-8">
              {targetAudience.map((a) => (
                <span
                  key={a}
                  className="px-4 py-2 bg-white rounded-full text-sm font-medium text-[#1d4ed8] border border-[#bfdbfe]"
                >
                  {a}
                </span>
              ))}
            </div>
            <div className="pt-4 border-t border-[#bfdbfe]">
              <p className="text-sm text-[#4b5563] mb-4">
                Most people learn AI. Few learn how to build with it.
                <strong className="text-[#0a0a0a]"> Become one of them.</strong>
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#2563eb] text-white font-semibold text-sm rounded-[14px] hover:bg-[#1d4ed8] transition-all duration-200 shadow-sm hover:shadow-lg hover:shadow-blue-200"
              >
                Explore Program
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
