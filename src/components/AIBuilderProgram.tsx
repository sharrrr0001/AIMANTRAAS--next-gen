import { useEffect, useRef } from 'react';
import { Cpu, Bot, Target, Server, Rocket, ArrowRight } from 'lucide-react';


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
    icon: Cpu,
    title: 'AI Foundations & Prompt Engineering',
    desc: 'Build a strong understanding of modern AI systems and how to use them effectively.',
    bg: '#eef6ff',
    iconColor: '#2563eb',
    cols: 'sm:col-span-1 md:col-span-4',
  },
  {
    icon: Bot,

    title: 'AI Agents & Automation',
    desc: 'Learn to create intelligent workflows, assistants, and automated business processes.',
    bg: '#eff7ff',
    iconColor: '#2563eb',
    cols: 'sm:col-span-1 md:col-span-4',
    cta: true,
  },
  {
    icon: Rocket,
    title: 'Real-World Projects',
    desc: 'Build practical solutions that demonstrate your skills to employers and clients.',
    bg: '#f0fdf7',
    iconColor: '#059669',
    cols: 'sm:col-span-1 md:col-span-4',
    cta: true,
  },
  {
    icon: Server,
    title: 'Claude & Enterprise AI',
    desc: 'Understand how organizations leverage AI to improve productivity, decision-making, and innovation.',
    bg: '#f3f0ff',
    iconColor: '#4338ca',
    cols: 'sm:col-span-2 md:col-span-8',
    cta: true,
  },
  {
    icon: Target,
    title: 'Future-Ready Skills',
    desc: 'Develop the skills leading AI teams, startups, and enterprises are actively hiring for.',
    bg: '#fff7e4',
    iconColor: '#c2410c',
    cols: 'sm:col-span-2 md:col-span-4',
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
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-6">
            {modules.map((m, i) => (
              <div
                key={m.title}
                className={`${m.cols} group card-hover h-full rounded-[24px] border border-transparent bg-white/90 p-8 shadow-sm transition-all duration-200 ease-out`}
                style={{ background: m.bg, transitionDelay: `${i * 0.05}s` }}
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div
                      className="mb-6 flex h-12 w-12 items-center justify-center rounded-[20px] transition-all duration-200 group-hover:scale-[1.04]"
                      style={{ background: `${m.iconColor}18` }}
                    >
                      <m.icon size={22} color={m.iconColor} className="transition-transform duration-200 group-hover:-rotate-6" />
                    </div>
                    <h4 className="text-base font-semibold text-[#0b0b0b] mb-3">{m.title}</h4>
                    <p className="text-sm leading-6 text-[#475569]">{m.desc}</p>
                  </div>

                  {m.cta ? (
                    <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-[#2563eb]">
                      Learn more
                      <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  ) : null}
                </div>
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
                href="/ai-builder-program"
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
