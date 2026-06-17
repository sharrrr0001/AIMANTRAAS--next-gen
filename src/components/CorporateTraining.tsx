import { useEffect, useRef } from 'react';
import { CheckCircle, ArrowRight, Settings, Users, BarChart3, Lightbulb, TrendingUp } from 'lucide-react';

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

const approach = [
  {
    num: '01',
    title: 'Assess',
    desc: 'Understand your organization\'s AI readiness, current capabilities, and strategic goals.',
    icon: BarChart3,
  },
  {
    num: '02',
    title: 'Architect',
    desc: 'Design a learning experience aligned with your people, workflows, and business objectives.',
    icon: Settings,
  },
  {
    num: '03',
    title: 'Accelerate',
    desc: 'Enable teams to confidently adopt AI, improve productivity, and drive measurable outcomes.',
    icon: TrendingUp,
  },
];

const whyChoose = [
  { icon: Settings, title: 'Built Around Your Business', desc: 'No generic curriculum. Every program is designed around your team\'s objectives, challenges, tools, and industry context.' },
  { icon: Users, title: 'Learning That Matches Every Role', desc: 'From executives and managers to engineers and operational teams, each learning path is tailored to what matters most.' },
  { icon: Lightbulb, title: 'Practical, Industry-Relevant', desc: 'Every concept is connected to real use cases, helping teams understand not just what AI can do, but how it creates value.' },
  { icon: BarChart3, title: 'Measurable Business Impact', desc: 'Track adoption, skill growth, and organizational readiness through structured assessments and executive reporting.' },
  { icon: CheckCircle, title: 'Beyond The Workshop', desc: 'Our engagement doesn\'t end when the training does. We support teams through implementation, adoption, and continuous learning.' },
];

const industries = [
  'FinTech', 'Healthcare', 'Manufacturing', 'SaaS', 'EdTech',
  'Consulting', 'E-Commerce', 'Legal', 'Government',
];

export default function CorporateTraining() {
  const headRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const industriesRef = useRef<HTMLDivElement>(null);

  useFadeUp(headRef as React.RefObject<Element>);
  useFadeUp(leftRef as React.RefObject<Element>);
  useFadeUp(rightRef as React.RefObject<Element>);
  useFadeUp(industriesRef as React.RefObject<Element>);

  return (
    <section id="corporate" className="py-24 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={headRef} className="fade-up mb-20">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#6b7280] mb-4">
            Enterprise Training
          </p>
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a0a0a] leading-tight">
                Custom Corporate{' '}
                <span className="text-[#2563eb]">AI Training</span>
              </h2>
            </div>
            <div className="flex flex-col justify-end">
              <p className="text-base text-[#4b5563] leading-relaxed">
                The biggest challenge in AI adoption isn't technology. It's people. Organizations are investing
                heavily in AI, yet many teams struggle to turn that investment into meaningful outcomes —
                because the workforce isn't prepared to use them effectively.
              </p>
            </div>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Left: Approach timeline */}
          <div ref={leftRef} className="fade-up">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#6b7280] mb-8">Our Approach</h3>
            <div className="flex flex-col gap-0">
              {approach.map((step, i) => (
                <div key={step.num} className="flex gap-6 group">
                  <div className="flex flex-col items-center">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[#eff6ff] border border-[#bfdbfe] group-hover:bg-[#2563eb] group-hover:border-[#2563eb] transition-all duration-300 flex-shrink-0"
                    >
                      <step.icon size={18} className="text-[#2563eb] group-hover:text-white transition-colors" />
                    </div>
                    {i < approach.length - 1 && (
                      <div className="w-px h-10 bg-gradient-to-b from-[#bfdbfe] to-transparent mt-1" />
                    )}
                  </div>
                  <div className="pb-10">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold text-[#2563eb]">{step.num}</span>
                      <h4 className="text-lg font-bold text-[#0a0a0a]">{step.title}</h4>
                    </div>
                    <p className="text-sm text-[#4b5563] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#2563eb] text-white font-semibold text-sm rounded-[14px] hover:bg-[#1d4ed8] transition-all duration-200 shadow-sm hover:shadow-lg hover:shadow-blue-200 mt-4"
            >
              Schedule a Discovery Call
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Right: Why choose */}
          <div ref={rightRef} className="fade-up">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#6b7280] mb-8">Why Organizations Choose AIMantraas</h3>
            <div className="flex flex-col gap-4">
              {whyChoose.map((item, i) => (
                <div
                  key={item.title}
                  className="flex gap-4 p-5 rounded-2xl bg-[#f8fafc] border border-[#e5e7eb] hover:border-[#bfdbfe] hover:bg-[#eff6ff] transition-all duration-200"
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <div className="w-9 h-9 rounded-xl bg-[#dbeafe] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <item.icon size={16} color="#2563eb" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0a0a0a] mb-1">{item.title}</h4>
                    <p className="text-xs text-[#4b5563] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Industries */}
        <div ref={industriesRef} className="fade-up">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#6b7280] mb-6 text-center">
            Industries We Work With
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {industries.map((ind) => (
              <span
                key={ind}
                className="px-4 py-2 rounded-full text-sm font-medium text-[#4b5563] bg-[#f8fafc] border border-[#e5e7eb] hover:border-[#bfdbfe] hover:text-[#1d4ed8] hover:bg-[#eff6ff] transition-all duration-200 cursor-default"
              >
                {ind}
              </span>
            ))}
          </div>
          <p className="text-center mt-10 text-base text-[#4b5563]">
            The future belongs to organizations that can learn and adapt faster than the market.
            <br />
            <strong className="text-[#0a0a0a]">We're here to help your team become one of them.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
