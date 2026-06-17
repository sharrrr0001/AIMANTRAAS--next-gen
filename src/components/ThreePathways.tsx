import { useEffect, useRef } from 'react';
import { Rocket, Building2, Award, ArrowRight, Check } from 'lucide-react';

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

const pathways = [
  {
    tag: 'Individual',
    icon: Rocket,
    title: 'AI Builder Program',
    desc: 'Designed for students, professionals, and innovators who want to move beyond AI theory and start building real-world solutions.',
    details: 'Learn Claude, AI Agents, Automation, Prompt Engineering, and modern AI workflows through hands-on projects and expert-led mentorship.',
    features: ['Live Learning Sessions', 'Real-World Projects', 'Industry Mentorship', 'Future-Ready Skills'],
    cta: 'Explore Program',
    href: '#student',
    bg: '#eff6ff',
    border: '#bfdbfe',
    iconBg: '#dbeafe',
    iconColor: '#2563eb',
    tagBg: '#dbeafe',
    tagColor: '#1d4ed8',
  },
  {
    tag: 'Enterprise',
    icon: Building2,
    title: 'Corporate AI Training',
    desc: 'Help your teams adapt, innovate, and thrive in the AI era through customized learning experiences built around your business goals.',
    details: 'From leadership workshops to enterprise-wide AI adoption programs, we help organizations bridge the gap between talent and technology.',
    features: ['Leadership Workshops', 'Team Upskilling', 'AI Adoption Strategy', 'Industry-Specific Training'],
    cta: 'Explore Corporate Training',
    href: '#corporate',
    bg: '#f0f9ff',
    border: '#bae6fd',
    iconBg: '#bae6fd',
    iconColor: '#0284c7',
    tagBg: '#bae6fd',
    tagColor: '#0369a1',
  },
  {
    tag: 'Certification',
    icon: Award,
    title: 'Claude Certified Architect',
    desc: 'Prepare for Anthropic\'s prestigious Claude Certified Architect certification with a structured learning path designed by industry experts.',
    details: 'Master prompt engineering, enterprise AI systems, AI architecture, safety principles, and production-ready AI implementation.',
    features: ['Claude Architecture', 'Prompt Engineering', 'Enterprise AI Systems', 'Certification Preparation'],
    cta: 'Start Certification',
    href: '#certification',
    bg: '#eef2ff',
    border: '#c7d2fe',
    iconBg: '#c7d2fe',
    iconColor: '#4338ca',
    tagBg: '#c7d2fe',
    tagColor: '#3730a3',
  },
];

export default function ThreePathways() {
  const headRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  useFadeUp(headRef as React.RefObject<Element>);
  useFadeUp(cardsRef as React.RefObject<Element>);
  useFadeUp(bottomRef as React.RefObject<Element>);

  return (
    <section id="programs" className="py-24 lg:py-36 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={headRef} className="fade-up text-center mb-16">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#6b7280] mb-4">
            Your Journey Starts Here
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a0a0a] leading-tight mb-5">
            Three Pathways To{' '}
            <span className="text-[#2563eb]">AI Excellence</span>
          </h2>
          <p className="text-base lg:text-lg text-[#4b5563] max-w-2xl mx-auto leading-relaxed">
            Choose the path that matches your goals — whether you're building your career,
            transforming your organization, or pursuing industry-recognized AI certification.
          </p>
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="fade-up grid md:grid-cols-3 gap-6 lg:gap-8">
          {pathways.map((p, i) => (
            <div
              key={p.title}
              className="card-hover rounded-3xl p-8 border flex flex-col"
              style={{
                background: p.bg,
                borderColor: p.border,
                transitionDelay: `${i * 0.12}s`,
              }}
            >
              {/* Tag */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: p.iconBg }}
                >
                  <p.icon size={18} color={p.iconColor} />
                </div>
                <span
                  className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                  style={{ background: p.tagBg, color: p.tagColor }}
                >
                  {p.tag}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#0a0a0a] mb-3">{p.title}</h3>
              <p className="text-sm text-[#4b5563] leading-relaxed mb-3">{p.desc}</p>
              <p className="text-sm text-[#6b7280] leading-relaxed mb-6">{p.details}</p>

              <ul className="flex flex-col gap-2 mb-8 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-[#374151]">
                    <Check size={14} color={p.iconColor} strokeWidth={2.5} />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={p.href}
                className="inline-flex items-center gap-2 text-sm font-semibold transition-colors"
                style={{ color: p.iconColor }}
              >
                {p.cta}
                <ArrowRight size={15} />
              </a>
            </div>
          ))}
        </div>

        {/* Bottom statement */}
        <div ref={bottomRef} className="fade-up text-center mt-20">
          <p className="text-lg text-[#4b5563] mb-2">Not everyone follows the same path.</p>
          <p className="text-2xl font-bold text-[#0a0a0a]">
            Whatever your goal, <span className="text-[#2563eb]">AIMantraas</span> is built to help you{' '}
            <span className="italic">learn, build, and lead</span> in the age of AI.
          </p>
        </div>
      </div>
    </section>
  );
}
