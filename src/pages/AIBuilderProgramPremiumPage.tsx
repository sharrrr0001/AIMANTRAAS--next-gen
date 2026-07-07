import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, CheckCircle, ChevronRight, Download } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function useScrollReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add('visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useCountUp(target: number, durationMs = 900) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);
  return value;
}

type Stat = { label: string; value: number; suffix?: string };

const pricing = {
  seatsLabel: 'Limited Seats',
  seats: '20–25 Students',
  original: '₹75,000',
  current: '₹55,000',
};

const beforeAfter = {
  before: ['No Clear Direction', 'Generic Resume', 'No Projects', 'No Portfolio', 'Low Confidence', 'Hard to Get Hired'],
  after: ['AI Project Portfolio', 'Strong GitHub Profile', 'Interview Confidence', 'LinkedIn Optimization', 'Job Search Strategy', 'AI Builder Mindset'],
};

export default function AIBuilderProgramPremiumPage() {
  useScrollReveal();

  // Sticky enroll scroll
  const enrollRef = useRef<HTMLDivElement | null>(null);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSticky(y > 600);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToEnroll = () => {
    enrollRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Stats with count-up (simple: start when visible)
  const [statsVisible, setStatsVisible] = useState(false);
  const statsWrapRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!statsWrapRef.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setStatsVisible(true);
        });
      },
      { threshold: 0.25 }
    );
    io.observe(statsWrapRef.current);
    return () => io.disconnect();
  }, []);

  const stats: Stat[] = useMemo(
    () => [
      { value: 500, suffix: '+', label: 'Learners Empowered' },
      { value: 10, suffix: '+', label: 'Workshops Conducted' },
      { value: 100, suffix: '%', label: 'Practical Learning' },
    ],
    []
  );

  const v0 = useCountUp(statsVisible ? stats[0].value : 0, 1000);
  const v1 = useCountUp(statsVisible ? stats[1].value : 0, 900);
  const v2 = useCountUp(statsVisible ? stats[2].value : 0, 1100);

  // Enrollment form (local state; submission will reuse existing ContactForm logic later)
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    collegeOrCompany: '',
    currentRole: '',
    experienceLevel: 'Beginner',
    why: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.fullName || !form.email || !form.phone || !form.why) {
      setError('Please fill required fields.');
      return;
    }

    // Local UX only (premium page). If you want to reuse Web3Forms + reCAPTCHA,
    // you can wire it here similarly to ContactForm.tsx.
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 900));
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const [ticking, setTicking] = useState(true);
  const [countdown, setCountdown] = useState({ d: 1, h: 12, m: 30 });
  useEffect(() => {
    if (!ticking) return;
    const end = Date.now() + 1000 * 60 * 60 * 36; // 36h placeholder
    const id = window.setInterval(() => {
      const diff = Math.max(0, end - Date.now());
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      setCountdown({ d, h, m });
      if (diff <= 0) {
        setTicking(false);
        window.clearInterval(id);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [ticking]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden pt-24 pb-24 bg-white" style={{ minHeight: '100svh' }}>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.18),transparent_20%),radial-gradient(circle_at_22%_80%,rgba(56,189,248,0.12),transparent_30%),radial-gradient(circle_at_92%_40%,rgba(59,130,246,0.12),transparent_45%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-95">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 640" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="heroLine" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(37,99,235,0.24)" />
                <stop offset="100%" stopColor="rgba(37,99,235,0)" />
              </linearGradient>
            </defs>
            <path d="M100 170C240 120 360 148 500 118C640 88 760 66 880 92C1000 118 1060 44 1160 28" stroke="url(#heroLine)" strokeWidth="1.5" opacity="0.5" />
            {[{ x1: 150, y1: 90, x2: 240, y2: 160 }, { x1: 520, y1: 110, x2: 620, y2: 172 }, { x1: 830, y1: 92, x2: 948, y2: 150 }].map((line, idx) => (
              <line key={idx} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} stroke="rgba(37,99,235,0.18)" strokeWidth="1" strokeDasharray="6 10" />
            ))}
            {[{ cx: 180, cy: 110, r: 4 }, { cx: 620, cy: 165, r: 5 }, { cx: 920, cy: 72, r: 3 }].map((dot, idx) => (
              <circle key={idx} cx={dot.cx} cy={dot.cy} r={dot.r} fill="rgba(37,99,235,0.24)" />
            ))}
          </svg>
        </div>

        <div className="absolute inset-y-0 right-0 hidden lg:block lg:w-[62%]">
          <div className="absolute inset-0">
            <img
              src="/ChatGPT_Image_Jun_17,_2026_at_07_40_27_PM.png"
              alt="AI Builder Program"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-white via-white/80 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />
            <div className="absolute left-12 top-16 h-28 w-28 rounded-full bg-[#eff6ff]/70 blur-3xl" />
            <div className="absolute left-24 bottom-28 h-24 w-24 rounded-full bg-[#dbeafe]/70 blur-3xl" />
            <div className="absolute right-16 top-32 h-20 w-20 rounded-full bg-[#22d3ee]/20 blur-3xl" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative lg:pr-[58%]">
            <div className="relative" data-reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#bfdbfe] bg-[#eff6ff]/80 px-4 py-1.5 text-[11px] font-semibold text-[#1d4ed8] tracking-wide shadow-sm shadow-[#bfdbfe]/20">
                Elite AI Engineering Track
                <span className="h-1.5 w-1.5 rounded-full bg-[#93c5fd]" />
                Premium Mentorship
                <span className="h-1.5 w-1.5 rounded-full bg-[#93c5fd]" />
                Portfolio to Interview
              </div>

              <h1 className="relative mt-6 max-w-3xl text-5xl md:text-6xl font-extrabold leading-[1.02] tracking-tight text-[#0a0a0a]">
                Attract The{' '}
                <span className="relative inline-flex text-[#2563eb]">
                  Job You Want
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[radial-gradient(circle,_rgba(37,99,235,0.24),transparent_80%)] blur-3xl" />
                </span>
                .
              </h1>

              <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-[#4b5563]">
                AI is changing every industry. Junior jobs are disappearing.
                <br />
                The next generation won’t compete with AI—they’ll{' '}
                <span className="font-semibold text-[#0a0a0a]">build with it</span>.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[32px] border border-white/70 bg-white/80 p-6 shadow-[0_0_50px_rgba(37,99,235,0.10)] backdrop-blur-2xl">
                  <p className="text-sm font-semibold text-[#0a0a0a]">Be The Builder. Not The Replacement.</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {['Faster learning', 'Real projects', 'Career guidance', 'Mentors who ship'].map((t) => (
                      <span key={t} className="rounded-full border border-[#e5e7eb] bg-[#f8fafc] px-3 py-1.5 text-xs font-medium text-[#374151]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-[32px] border border-white/75 bg-white/55 p-4 shadow-[0_0_40px_rgba(37,99,235,0.12)] backdrop-blur-2xl">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(37,99,235,0.18),transparent_45%)]" />
                  <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-2">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-[#6b7280]">Early Builder Offer</p>
                      <p className="text-2xl font-extrabold text-[#2563eb]">{countdown.d}d {countdown.h}h {countdown.m}m</p>
                    </div>
                    <div className="rounded-2xl bg-[#eff6ff]/85 px-4 py-2 text-sm font-semibold text-[#0a0a0a] border border-white/75">
                      Limited seats remain
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 relative inline-flex flex-wrap gap-3 rounded-[32px] border border-white/85 bg-white/80 px-2 py-2 shadow-[0_0_45px_rgba(37,99,235,0.16)] backdrop-blur-2xl">
                <div className="pointer-events-none absolute inset-0 rounded-[32px] bg-[radial-gradient(circle_at_center,_rgba(37,99,235,0.18),transparent_50%)]" />
                <div className="relative z-10 flex flex-wrap gap-3">
                  <button
                    onClick={scrollToEnroll}
                    className="inline-flex items-center gap-2 rounded-[16px] bg-[#2563eb] px-7 py-3 text-sm font-bold text-white transition-all hover:bg-[#1d4ed8]"
                  >
                    Enroll Now
                    <ArrowRight size={16} />
                  </button>
                  <a
                    href="#pricing"
                    className="inline-flex items-center gap-2 rounded-[16px] border border-white/75 bg-white/80 px-7 py-3 text-sm font-semibold text-[#0a0a0a] transition-all hover:bg-white"
                  >
                    View Pricing
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-14 overflow-visible">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {[
                  ['AI Engineer', 'translate-x-0'],
                  ['AI Solutions Architect', '-translate-x-6'],
                  ['AI Product Builder', 'translate-x-6'],
                  ['AI Automation Specialist', '-translate-x-3'],
                  ['Applied AI Developer', 'translate-x-3'],
                ].map(([title, shift], i) => (
                  <div
                    key={title}
                    data-reveal
                    className={`relative rounded-[28px] border border-white/80 bg-white/70 p-5 shadow-[0_30px_90px_rgba(37,99,235,0.12)] backdrop-blur-xl ${shift} animate-float`}
                    style={{ animationDuration: `${4 + i * 0.3}s` }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-[#eff6ff] text-lg font-bold text-[#2563eb] shadow-[0_20px_60px_rgba(37,99,235,0.08)]">
                        {title.toString().split(' ').map((word) => word[0]).join('')}
                      </div>
                      <p className="font-semibold text-[#0a0a0a]">{title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative mt-10 lg:mt-16">
            <div className="mx-auto max-w-md rounded-[32px] border border-white/70 bg-white/65 p-6 shadow-[0_45px_120px_rgba(37,99,235,0.12)] backdrop-blur-2xl lg:absolute lg:right-[10%] lg:top-[40%] lg:-translate-y-1/2">
              <div className="grid grid-cols-3 gap-4 text-center">
                {[{ value: `${v0}+`, label: 'Learners Empowered' }, { value: `${v1}+`, label: 'Workshops Conducted' }, { value: `${v2}%`, label: 'Practical Learning' }].map((stat, index) => (
                  <div key={index} className="rounded-[24px] bg-white/80 px-4 py-5">
                    <div className="text-3xl font-extrabold text-[#2563eb]">{stat.value}</div>
                    <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6b7280]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 lg:hidden px-6">
          <div className="relative overflow-hidden rounded-[32px]">
            <img
              src="/ChatGPT_Image_Jun_17,_2026_at_07_40_27_PM.png"
              alt="AI Builder Program"
              className="w-full object-cover object-center"
            />
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent" />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.14),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.08),transparent_35%),#ffffff]" data-reveal>
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.65),transparent_25%)]" />
          <div className="absolute left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-[#38bdf8]/20 blur-3xl" />
          <div className="absolute right-0 top-1/3 h-56 w-56 rounded-full bg-[#2563eb]/10 blur-3xl" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 700" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="timelineGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                <stop offset="35%" stopColor="#3b82f6" stopOpacity="0.18" />
                <stop offset="65%" stopColor="#22d3ee" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M200 560C360 520 520 480 680 520C820 560 920 420 980 380" stroke="url(#timelineGlow)" strokeWidth="8" opacity="0.35" strokeLinecap="round" />
            {[
              { cx: 200, cy: 560 },
              { cx: 360, cy: 520 },
              { cx: 520, cy: 480 },
              { cx: 680, cy: 520 },
              { cx: 820, cy: 560 },
              { cx: 980, cy: 380 },
            ].map((point, idx) => (
              <circle key={idx} cx={point.cx} cy={point.cy} r="6" fill="#ffffff" stroke="#3b82f6" strokeWidth="2" opacity="0.85" />
            ))}
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#2563eb] mb-4">Transformation Story</p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-950">From Uncertain Student to Industry-Ready AI Builder</h2>
            <p className="mt-6 text-base md:text-lg text-slate-600 max-w-2xl leading-relaxed">
              The difference isn't talent. It's learning from builders, building real projects, and becoming someone companies want to hire.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[1.05fr_1fr_1.05fr] items-start">
            <div className="relative overflow-hidden rounded-[32px] bg-slate-950/5 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.06)]" data-reveal>
              <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/60 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 text-slate-950">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-900/10 text-xl text-slate-950">?</div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-[#2563eb]">Where Most Students Are Today</p>
                    <h3 className="mt-3 text-2xl font-bold">Confused, stuck, and directionless.</h3>
                  </div>
                </div>

                <div className="mt-10 grid gap-3">
                  {beforeAfter.before.map((item) => (
                    <div key={item} className="inline-flex items-center gap-3 rounded-full bg-[#fef2f2] px-4 py-3 text-sm text-[#831843] shadow-sm shadow-[#fbcfe8]/80 border border-[#fee2e7]">
                      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
                      {item}
                    </div>
                  ))}
                </div>

              </div>
              <div className="pointer-events-none absolute -right-10 top-8 hidden xl:block h-40 w-40 rounded-full bg-[#2563eb]/10 blur-3xl" />
            </div>

            <div className="relative overflow-hidden rounded-[32px] bg-slate-950/5 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.06)]" data-reveal>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.08),transparent_55%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.06),transparent_55%)]" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 text-slate-950">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#eff6ff] text-xl text-[#2563eb]">⚡</div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-[#2563eb]">AIMantraas Transformation</p>
                    <h3 className="mt-3 text-2xl font-bold">Learn. Build. Deploy. Get Hired.</h3>
                  </div>
                </div>

                <div className="mt-10 space-y-3">
                  {['Live Mentorship', 'Real-World Projects', 'AI Portfolio', 'Mock Interviews', 'Career Guidance', 'Job Assistance'].map((item) => (
                    <div key={item} className="group flex items-center justify-between rounded-[28px] bg-white px-4 py-4 shadow-sm transition-transform duration-300 hover:-translate-y-1">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-3.5 w-3.5 rounded-full bg-[#22d3ee] text-white text-[10px] font-semibold">✓</span>
                        <span className="text-sm font-semibold text-slate-950">{item}</span>
                      </div>
                      <span className="text-[11px] font-semibold uppercase text-[#2563eb]">Done</span>
                    </div>
                  ))}
                </div>

              </div>
            </div>

            <div className="relative overflow-hidden rounded-[32px] bg-slate-950/5 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.06)]" data-reveal>
              <div className="absolute inset-0 bg-gradient-to-l from-white/90 via-white/70 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 text-slate-950">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-700 text-xl">✓</div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-[#16a34a]">Who You'll Become</p>
                    <h3 className="mt-3 text-2xl font-bold">A confident AI Builder.</h3>
                  </div>
                </div>

                <div className="mt-10 space-y-3">
                  {[...beforeAfter.after, 'Career Ready'].map((item) => (
                    <div key={item} className="group flex items-center justify-between rounded-[28px] bg-white px-4 py-4 shadow-sm transition-transform duration-300 hover:-translate-y-1">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-3.5 w-3.5 rounded-full bg-emerald-500 shadow-[0_0_16px_rgba(34,197,94,0.25)]" />
                        <span className="text-sm font-semibold text-slate-950">{item}</span>
                      </div>
                      <span className="text-[11px] font-semibold uppercase text-emerald-600">Ready</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pointer-events-none absolute left-5 bottom-5 h-24 w-24 rounded-full bg-[#16a34a]/10 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* CAREER ACCELERATOR */}
      <section className="py-20 bg-white" data-reveal>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#6b7280] mb-4">What You’ll Build</p>
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Hands-on systems that look like product work.</h2>
          <div className="mt-10 grid md:grid-cols-5 gap-4">
            {[
              ['AI Applications', 'glass'],
              ['AI Assistants', 'assistant'],
              ['Knowledge Systems', 'knowledge'],
              ['Workflow Automation', 'workflow'],
              ['Capstone Project', 'capstone'],
            ].map(([t, k], i) => (
              <div
                key={t}
                data-reveal
                className="group rounded-3xl border border-[#e5e7eb] bg-[#f8fafc] p-6 card-hover"
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#e5e7eb] flex items-center justify-center overflow-hidden relative">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(37,99,235,0.35),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(34,211,238,0.2),transparent_55%)] opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="relative z-10 text-[#2563eb] font-extrabold">{k[0].toUpperCase()}</span>
                  </div>
                  <h3 className="font-bold text-[#0a0a0a]">{t}</h3>
                </div>
                <p className="mt-3 text-sm text-[#4b5563] leading-relaxed">
                  {k === 'glass' && 'Build production-ready AI features with clean interfaces.'}
                  {k === 'assistant' && 'Ship assistants that follow instructions with reliability.'}
                  {k === 'knowledge' && 'Design RAG stacks for grounded answers and citations.'}
                  {k === 'workflow' && 'Automate workflows using agents and tool calling.'}
                  {k === 'capstone' && 'Create a capstone employers can evaluate in minutes.'}
                </p>
                <div className="mt-4 h-1 w-full bg-[#e5e7eb] rounded-full overflow-hidden">
                  <div className="h-full w-0 group-hover:w-[70%] transition-[width] duration-500 bg-gradient-to-r from-[#2563eb] to-[#22d3ee]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER ACCELERATOR */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#6b7280] mb-4">Career Accelerator</p>
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Mock interviews + portfolio + job strategy.</h2>
          <div className="mt-10 grid md:grid-cols-5 gap-4">
            {[
              ['Mock Interviews', 'MI'],
              ['LinkedIn Optimization', 'LI'],
              ['Outreach Strategy', 'OS'],
              ['Job Assistance', 'JA'],
              ['Industry Mentorship', 'IM'],
            ].map(([t, tag], i) => (
              <div key={t} data-reveal className="rounded-3xl bg-white border border-[#e5e7eb] p-6 card-hover" style={{ transitionDelay: `${i * 85}ms` }}>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold text-[#2563eb] bg-[#eff6ff] border border-[#bfdbfe]">{tag}</span>
                  <div className="w-12 h-12 rounded-2xl bg-[#eff6ff] border border-[#bfdbfe] flex items-center justify-center overflow-hidden">
                    <div className="w-10 h-10 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(37,99,235,0.45),transparent_60%)] animate-float" />
                  </div>
                </div>
                <h3 className="mt-4 font-bold text-[#0a0a0a]">{t}</h3>
                <p className="mt-2 text-sm text-[#4b5563]">{t === 'Mock Interviews' ? 'Feedback that upgrades your answers and delivery.' : t === 'LinkedIn Optimization' ? 'Positioning + keyword targeting recruiters scan.' : t === 'Outreach Strategy' ? 'Message frameworks that convert without spam.' : t === 'Job Assistance' ? 'Guided applications and hiring-signal tuning.' : 'Mentors who review, iterate, and unblock.'}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FUTURE OF AI CAREERS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#6b7280] mb-4">Future of AI Careers</p>
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight" data-reveal>
                The Future Belongs To <span className="text-[#2563eb]">Builders</span>, Not Followers.
              </h2>
              <p className="mt-6 text-base text-[#4b5563] leading-relaxed" data-reveal>
                AI Engineer hiring is accelerating. We train you to build systems—so you can compete in the new hiring reality.
              </p>
            </div>
            <div className="rounded-[24px] border border-[#e5e7eb] bg-[#f8fafc] p-6" data-reveal>
              <div className="flex items-baseline gap-3">
                <div className="text-5xl font-extrabold text-[#2563eb]">500%</div>
                <div className="text-sm font-semibold text-[#6b7280]">Growth in AI Engineer Jobs</div>
              </div>
              <svg viewBox="0 0 520 220" className="w-full mt-6" aria-label="AI hiring growth graph">
                <defs>
                  <linearGradient id="area" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#2563eb" stopOpacity="0.35" />
                    <stop offset="1" stopColor="#22d3ee" stopOpacity="0.25" />
                  </linearGradient>
                </defs>
                <g stroke="#c7d2fe" opacity="0.7">
                  {[40, 80, 120, 160, 200].map((y) => (
                    <line key={y} x1="20" x2="500" y1={y} y2={y} />
                  ))}
                </g>
                <path
                  d="M20 180 C90 150, 140 150, 200 120 C260 90, 320 80, 380 50 C430 25, 460 20, 500 30 L500 210 L20 210 Z"
                  fill="url(#area)"
                />
                <path
                  d="M20 180 C90 150, 140 150, 200 120 C260 90, 320 80, 380 50 C430 25, 460 20, 500 30"
                  stroke="#2563eb"
                  strokeWidth="4"
                  fill="none"
                >
                  <animate attributeName="stroke-dasharray" from="0 1000" to="1000 0" dur="1.8s" fill="freeze" />
                </path>
                {[
                  { x: 200, y: 120 },
                  { x: 320, y: 80 },
                  { x: 500, y: 30 },
                ].map((p, i) => (
                  <g key={i}>
                    <circle cx={p.x} cy={p.y} r="8" fill="#2563eb" opacity="0.15" />
                    <circle cx={p.x} cy={p.y} r="5" fill="#2563eb">
                      <animate attributeName="r" values="5;10;5" dur={`${1.6 + i * 0.5}s`} repeatCount="indefinite" />
                    </circle>
                  </g>
                ))}
              </svg>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-[#6b7280] font-medium">Demand trend</span>
                <span className="text-xs text-[#2563eb] font-semibold">Now → Next</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mx-auto overflow-hidden rounded-[24px] bg-white shadow-[0_28px_80px_rgba(15,23,42,0.08)] max-w-[1200px] border border-[#e5e7eb]/70" data-reveal>
            <img
              src="/technology-stack.png.png"
              alt="AIMantraas Technology Stack covering Python, Claude, OpenAI, LangChain, MCP, RAG, React, Docker, MongoDB, PostgreSQL and modern AI development tools."
              loading="lazy"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section className="py-20 bg-white" id="roadmap">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#6b7280] mb-4">Learning Roadmap</p>
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight" data-reveal>From foundations to capstone-ready builder.</h2>
          <div className="mt-12 grid lg:grid-cols-3 gap-10 items-start">
            <div className="lg:col-span-2">
              <div className="relative pl-6">
                <div className="absolute left-2 top-3 bottom-3 w-px bg-gradient-to-b from-[#2563eb] via-[#22d3ee] to-transparent" />
                {[
                  'Foundation','Prompt Engineering','Claude','AI Agents','Automation','RAG','MCP','Deployment','Capstone'
                ].map((step, i) => (
                  <div key={step} data-reveal className="mb-6 flex gap-4 items-start" style={{ transitionDelay: `${i * 80}ms` }}>
                    <div className="w-10 h-10 rounded-2xl bg-white border border-[#e5e7eb] flex items-center justify-center">
                      <span className="text-[#2563eb] font-extrabold">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <div>
                      <p className="font-bold text-[#0a0a0a]">{step}</p>
                      <p className="text-sm text-[#4b5563]">{step === 'Foundation' ? 'AI literacy and system thinking.' : step === 'Prompt Engineering' ? 'Turn intent into instructions.' : step === 'Claude' ? 'Build safer, structured workflows.' : step === 'AI Agents' ? 'Tool-using agents that act.' : step === 'Automation' ? 'From idea to automated execution.' : step === 'RAG' ? 'Grounded answers with retrieval.' : step === 'MCP' ? 'Connect tools through modern interfaces.' : step === 'Deployment' ? 'Ship to environments that matter.' : 'Capstone that proves job readiness.'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[24px] border border-[#e5e7eb] bg-[#f8fafc] p-6" data-reveal>
              <p className="text-sm font-bold text-[#0a0a0a]">Learning Experience</p>
              <div className="mt-4 space-y-3">
                {['Enrollment','Live Sessions','Assignments','Projects','Mentorship','Hackathons','Mock Interviews','Capstone','Certification','Career Support'].map((x, i) => (
                  <div key={x} className="flex items-center gap-3">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#dbeafe] border border-[#bfdbfe]" />
                    <div className="text-sm text-[#4b5563]">{x}</div>
                    <div className="ml-auto text-xs font-bold text-[#2563eb] opacity-80">{i + 1}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f8fafc]" id="pricing">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#6b7280] mb-4">Pricing</p>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight" data-reveal>
                Premium outcomes. Limited seats.
              </h2>
              <div className="mt-6 rounded-[24px] border border-[#e5e7eb] bg-white p-6" data-reveal>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-[#0a0a0a]">{pricing.seatsLabel}</p>
                    <p className="text-sm text-[#4b5563] mt-1">{pricing.seats}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6b7280]">Early Builder Offer</p>
                    <div className="mt-1 text-[#2563eb] font-extrabold">
                      {countdown.d}d {countdown.h}h {countdown.m}m
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex items-end gap-4">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#6b7280]">Original Price</div>
                    <div className="text-xl font-bold text-[#6b7280] line-through">{pricing.original}</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#6b7280]">Current Price</div>
                    <div className="text-4xl font-extrabold text-[#0a0a0a]">{pricing.current}</div>
                  </div>
                </div>
                <p className="mt-4 text-sm text-[#4b5563]">
                  Includes mentorship, labs, capstone evaluation, interview prep, and job assistance for 6 months.
                </p>
              </div>
            </div>

            <div>
              <div className="rounded-[24px] border border-[#e5e7eb] bg-white p-6" data-reveal>
                <p className="text-sm font-bold text-[#0a0a0a]">Program Highlights</p>
                <ul className="mt-4 space-y-3">
                  {[
                    '8 Weekends',
                    '32+ Live Hours',
                    'Hands-on Labs',
                    'Capstone Project',
                    'Mock Interviews',
                    'LinkedIn Strategy',
                    '6 Months Job Assistance',
                  ].map((x) => (
                    <li key={x} className="flex items-start gap-3">
                      <span className="mt-1 w-5 h-5 rounded-full bg-[#eff6ff] border border-[#bfdbfe] flex items-center justify-center">
                        <CheckCircle size={14} color="#2563eb" />
                      </span>
                      <span className="text-sm text-[#0a0a0a] font-semibold">{x}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <button onClick={scrollToEnroll} className="w-full inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#2563eb] text-white font-bold text-sm rounded-[16px] hover:bg-[#1d4ed8] transition-all shadow-sm hover:shadow-lg">
                    Start Enrollment
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ENROLLMENT */}
      <section ref={enrollRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8" id="enroll">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div className="lg:pr-6">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#6b7280] mb-4">Enrollment</p>
              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight" data-reveal>
                Start Your AI Builder Journey Today
              </h2>
              <p className="mt-5 text-base text-[#4b5563] leading-relaxed" data-reveal>
                Applications are reviewed by our admissions team. Once selected, you'll receive onboarding details,
                mentorship information, and your learning roadmap.
              </p>

              <div className="mt-8 rounded-[24px] border border-[#e5e7eb] bg-[#f8fafc] p-6" data-reveal>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    ['AI Engineer', 'Career growth via builder projects.'],
                    ['Live Mentorship', 'Feedback that makes you ship.' ],
                    ['Learning Dashboard', 'Track progress with clarity.'],
                    ['Certification', 'Capstone-reviewed proof of skill.'],
                    ['Portfolio building', 'Artifacts recruiters can review.'],
                    ['Career support', 'Job assistance for 6 months.'],
                  ].map(([t, d], i) => (
                    <div key={t} className="rounded-2xl border border-[#e5e7eb] bg-white p-4 card-hover" style={{ transitionDelay: `${i * 40}ms` }}>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#0a0a0a]">{t}</span>
                        <span className="w-9 h-9 rounded-2xl bg-[#eff6ff] border border-[#bfdbfe] flex items-center justify-center">✨</span>
                      </div>
                      <p className="text-xs text-[#4b5563] mt-2 leading-relaxed">{d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              {!submitted ? (
                <div className="rounded-[24px] border border-[#e5e7eb] bg-white p-6" data-reveal>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold text-[#0a0a0a]">Application Form</p>
                      <p className="text-xs text-[#6b7280] mt-1">This takes ~3 minutes.</p>
                    </div>
                    <button type="button" className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563eb] hover:text-[#1d4ed8]">
                      <Download size={16} />
                      Download Curriculum
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <Field label="Full Name *">
                        <input className="w-full px-4 py-3.5 rounded-2xl border border-[#e5e7eb] focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#dbeafe]" value={form.fullName} onChange={(e) => setForm((s) => ({ ...s, fullName: e.target.value }))} />
                      </Field>
                      <Field label="Email Address *">
                        <input type="email" className="w-full px-4 py-3.5 rounded-2xl border border-[#e5e7eb] focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#dbeafe]" value={form.email} onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))} />
                      </Field>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <Field label="Phone Number *">
                        <input type="tel" className="w-full px-4 py-3.5 rounded-2xl border border-[#e5e7eb] focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#dbeafe]" value={form.phone} onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))} />
                      </Field>
                      <Field label="College / Company">
                        <input className="w-full px-4 py-3.5 rounded-2xl border border-[#e5e7eb] focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#dbeafe]" value={form.collegeOrCompany} onChange={(e) => setForm((s) => ({ ...s, collegeOrCompany: e.target.value }))} />
                      </Field>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <Field label="Current Role">
                        <input className="w-full px-4 py-3.5 rounded-2xl border border-[#e5e7eb] focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#dbeafe]" value={form.currentRole} onChange={(e) => setForm((s) => ({ ...s, currentRole: e.target.value }))} />
                      </Field>
                      <Field label="Experience Level">
                        <select className="w-full px-4 py-3.5 rounded-2xl border border-[#e5e7eb] focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#dbeafe]" value={form.experienceLevel} onChange={(e) => setForm((s) => ({ ...s, experienceLevel: e.target.value }))}>
                          {['Beginner','Intermediate','Advanced'].map((x) => (
                            <option key={x} value={x}>{x}</option>
                          ))}
                        </select>
                      </Field>
                    </div>

                    <Field label="Why do you want to join? *">
                      <textarea className="w-full px-4 py-3.5 rounded-2xl border border-[#e5e7eb] min-h-[120px] resize-none focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#dbeafe]" value={form.why} onChange={(e) => setForm((s) => ({ ...s, why: e.target.value }))} />
                    </Field>

                    {error && <p className="text-sm text-red-600">{error}</p>}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-4 bg-[#2563eb] text-white font-bold text-base rounded-[14px] hover:bg-[#1d4ed8] transition-all shadow-sm hover:shadow-lg disabled:opacity-70"
                    >
                      {loading ? 'Submitting...' : 'Enroll Now'}
                      <ArrowRight size={18} />
                    </button>
                  </form>
                </div>
              ) : (
                <div className="rounded-[24px] border border-[#e5e7eb] bg-white p-6" data-reveal>
                  <div className="text-center py-6">
                    <div className="w-16 h-16 bg-[#dbeafe] rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle size={40} color="#2563eb" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#0a0a0a] mb-3">✔ Application Received</h3>
                    <p className="text-[#4b5563] text-base leading-relaxed mb-6">
                      We'll contact you within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ fullName: '', email: '', phone: '', collegeOrCompany: '', currentRole: '', experienceLevel: 'Beginner', why: '' });
                      }}
                      className="text-sm text-[#2563eb] font-medium hover:underline"
                    >
                      Submit another application
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Enroll */}
      {sticky && (
        <button
          onClick={scrollToEnroll}
          className="fixed bottom-6 right-6 z-[60] px-5 py-3 bg-[#2563eb] text-white font-bold text-sm rounded-[16px] shadow-lg hover:bg-[#1d4ed8] transition-all"
          aria-label="Enroll Now"
        >
          Enroll Now
        </button>
      )}

      <Footer />

      {/* Inline page-specific reveal animation */}
      <style>{`
        [data-reveal]{opacity:0; transform: translateY(20px); transition: opacity .6s ease, transform .6s ease;}
        [data-reveal].visible{opacity:1; transform: translateY(0);}
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="text-sm font-semibold text-[#374151] mb-2">{label}</div>
      {children}
    </label>
  );
}

