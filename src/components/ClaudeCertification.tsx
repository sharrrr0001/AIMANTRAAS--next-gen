import { useEffect, useRef, useState } from 'react';
import { Brain, Zap, Shield, Link2, BarChart3, ArrowRight } from 'lucide-react';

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

function useCountUp(target: number, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 1200;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [active, target]);
  return count;
}

const masteryItems = [
  { icon: Brain, title: 'Claude Architecture & Enterprise Design', desc: 'Design scalable AI solutions using Claude\'s capabilities, APIs, and deployment patterns.', color: '#dbeafe', iconColor: '#2563eb' },
  { icon: Zap, title: 'Advanced Prompt Engineering', desc: 'Develop reliable, structured, and production-ready prompting strategies.', color: '#bae6fd', iconColor: '#0284c7' },
  { icon: Shield, title: 'AI Safety & Governance', desc: 'Understand security, alignment, responsible AI practices, and enterprise risk management.', color: '#e0e7ff', iconColor: '#4338ca' },
  { icon: Link2, title: 'Workflows, Integrations & Automation', desc: 'Connect Claude with tools, data sources, workflows, and business systems.', color: '#cffafe', iconColor: '#0891b2' },
  { icon: BarChart3, title: 'Real-World Solution Architecture', desc: 'Learn how enterprise teams design, deploy, monitor, and scale AI applications.', color: '#d1fae5', iconColor: '#059669' },
];

const stats = [
  { value: 6, label: 'Exam Domains', suffix: '' },
  { value: 4, label: 'Weeks Prep', suffix: '' },
  { value: 3, label: 'Mock Exams', suffix: '' },
  { value: 20, label: 'Hands-On Labs', suffix: '+' },
  { value: 100, label: 'Domain Coverage', suffix: '%' },
];

function StatCard({ value, label, suffix }: { value: number; label: string; suffix: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const count = useCountUp(value, active);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setActive(true); observer.disconnect(); } },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="bg-white rounded-2xl px-5 py-5 text-center border border-[#e5e7eb] shadow-sm">
      <div className="text-3xl font-extrabold text-[#2563eb] mb-1">
        {count}{suffix}
      </div>
      <div className="text-xs text-[#6b7280] font-medium">{label}</div>
    </div>
  );
}

export default function ClaudeCertification() {
  const headRef = useRef<HTMLDivElement>(null);
  const masteryRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useFadeUp(headRef as React.RefObject<Element>);
  useFadeUp(masteryRef as React.RefObject<Element>);
  useFadeUp(statsRef as React.RefObject<Element>);

  return (
    <section id="certification" className="py-24 lg:py-36 bg-[#f0f7ff]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={headRef} className="fade-up mb-16">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#6b7280] mb-4">
            Certification Preparation
          </p>
          <div className="grid lg:grid-cols-2 gap-8 items-end">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a0a0a] leading-tight mb-4">
                Claude Certified{' '}
                <span className="text-[#2563eb]">Architect</span>
              </h2>
              <p className="text-base text-[#4b5563] leading-relaxed max-w-xl">
                Master the knowledge, skills, and architectural thinking required to design enterprise-grade
                AI systems with Claude. Built for professionals who want to move beyond prompting and become
                trusted AI solution architects.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#bfdbfe] shadow-sm">
              <p className="text-sm font-semibold text-[#0a0a0a] mb-3">Why This Certification Matters</p>
              <p className="text-sm text-[#4b5563] leading-relaxed mb-4">
                The Claude Certified Architect credential validates your ability to build production-ready AI
                solutions using Anthropic's ecosystem, best practices, and enterprise frameworks.
              </p>
              <p className="text-sm font-bold text-[#0a0a0a]">
                It is not just a certification.{' '}
                <span className="text-[#2563eb]">It is proof that you can architect AI systems that deliver real business value.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div ref={statsRef} className="fade-up grid grid-cols-2 md:grid-cols-5 gap-4 mb-16">
          {stats.map((s) => (
            <StatCard key={s.label} value={s.value} label={s.label} suffix={s.suffix} />
          ))}
        </div>

        {/* What you'll master */}
        <div ref={masteryRef} className="fade-up">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#6b7280] mb-8">What You'll Master</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {masteryItems.map((item, i) => (
              <div
                key={item.title}
                className="card-hover rounded-2xl p-6 border border-white bg-white shadow-sm"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: item.color }}
                >
                  <item.icon size={18} color={item.iconColor} />
                </div>
                <h4 className="text-sm font-bold text-[#0a0a0a] mb-2">{item.title}</h4>
                <p className="text-xs text-[#4b5563] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Preparation approach */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 border border-[#bfdbfe]">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#6b7280] mb-6">Our Preparation Approach</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
              {[
                'Official exam-aligned curriculum',
                'Hands-on implementation labs',
                'Guided architecture reviews',
                'Mock examinations and performance feedback',
                'Live mentoring from industry professionals',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-[#374151]">
                  <span className="w-5 h-5 rounded-full bg-[#dbeafe] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" />
                  </span>
                  {item}
                </div>
              ))}
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-[#0a0a0a] mb-2">
                Pass the Exam. Build the Expertise.{' '}
                <span className="text-[#2563eb]">Lead the Next Generation of AI Solutions.</span>
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 mt-4 px-7 py-3.5 bg-[#2563eb] text-white font-semibold text-sm rounded-[14px] hover:bg-[#1d4ed8] transition-all duration-200 shadow-sm hover:shadow-lg hover:shadow-blue-200"
              >
                Start Your Certification Journey
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
