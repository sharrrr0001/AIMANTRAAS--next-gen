import { useEffect, useRef } from 'react';
import { GraduationCap, Briefcase, Building2 } from 'lucide-react';

function useFadeUp(ref: React.RefObject<Element>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
}

const problems = [
  {
    icon: GraduationCap,
    title: 'Students',
    desc: 'Chasing careers they don\'t fully understand.',
    color: '#eff6ff',
    iconColor: '#2563eb',
    border: '#bfdbfe',
  },
  {
    icon: Briefcase,
    title: 'Professionals',
    desc: 'Trying to stay relevant in a rapidly changing world.',
    color: '#f0f9ff',
    iconColor: '#0284c7',
    border: '#bae6fd',
  },
  {
    icon: Building2,
    title: 'Organizations',
    desc: 'Searching for talent that is increasingly difficult to find.',
    color: '#eef2ff',
    iconColor: '#4338ca',
    border: '#c7d2fe',
  },
];

export default function WhyExists() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);

  useFadeUp(headRef as React.RefObject<Element>);
  useFadeUp(cardsRef as React.RefObject<Element>);
  useFadeUp(statementRef as React.RefObject<Element>);

  return (
    <section id="about" ref={sectionRef} className="py-24 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section label */}
        <div ref={headRef} className="fade-up text-center mb-16">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#6b7280] mb-4">
            Why AIMantraas Exists
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a0a0a] leading-tight mb-6">
            The Problem Isn't Ambition.
            <br />
            <span className="text-[#2563eb]">It's Direction.</span>
          </h2>
          <p className="text-base lg:text-lg text-[#4b5563] max-w-2xl mx-auto leading-relaxed">
            A few years ago, getting a degree was enough. In today's world,{' '}
            <strong className="text-[#0a0a0a]">skills &gt;&gt;&gt;&gt;&gt; degree.</strong>
            {' '}While AI is transforming industries, most people are still being prepared
            for a world that no longer exists.
          </p>
        </div>

        {/* 3 Cards */}
        <div ref={cardsRef} className="fade-up grid md:grid-cols-3 gap-6 mb-20">
          {problems.map((p, i) => (
            <div
              key={p.title}
              className={`card-hover rounded-3xl p-8 border`}
              style={{
                background: p.color,
                borderColor: p.border,
                transitionDelay: `${i * 0.1}s`,
              }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                style={{ background: `${p.iconColor}18` }}
              >
                <p.icon size={22} color={p.iconColor} />
              </div>
              <h3 className="text-lg font-bold text-[#0a0a0a] mb-2">{p.title}</h3>
              <p className="text-[#4b5563] text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Big statement */}
        <div ref={statementRef} className="fade-up text-center">
          <div className="inline-block bg-[#eff6ff] rounded-3xl px-8 py-10 lg:px-16 lg:py-14 border border-[#bfdbfe] max-w-3xl">
            <p className="text-2xl lg:text-3xl font-bold text-[#0a0a0a] leading-snug mb-4">
              That's Why <span className="text-[#2563eb]">AIMantraas</span> Exists.
            </p>
            <p className="text-lg text-[#4b5563] mb-2">Not to create more course takers.</p>
            <p className="text-xl font-bold text-[#0a0a0a]">To create builders.</p>

            <div className="mt-8 pt-8 border-t border-[#bfdbfe] grid md:grid-cols-2 gap-6 text-left">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#6b7280] mb-2">What We Believe</p>
                <p className="text-sm text-[#4b5563] leading-relaxed">
                  The future won't belong to those who know the most. It will belong to those who can
                  <strong className="text-[#2563eb]"> learn, build, and adapt</strong> the fastest.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#6b7280] mb-2">Where We're Going</p>
                <p className="text-sm text-[#4b5563] leading-relaxed">
                  We're building a generation that doesn't just keep up with the future.
                  <strong className="text-[#0a0a0a]"> They help create it.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
