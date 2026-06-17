import { ArrowRight, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

type Headline = { line1: string; line2: string };

const HEADLINES: Headline[] = [
  { line1: 'Learn From Builders.',        line2: 'Become One.' },
  { line1: "Don't Just Use AI.",          line2: 'Build With It.' },
  { line1: 'The Future Needs Builders.',  line2: 'Become One.' },
  { line1: 'Build Agents.',               line2: 'Automate Tomorrow.' },
  { line1: 'Learn AI That Works.',        line2: 'In The Real World.' },
  { line1: 'Stop Watching AI Happen.',    line2: 'Start Building It.' },
  { line1: 'Your AI Career',              line2: 'Starts Here.' },
  { line1: "AI Won't Replace You.",       line2: 'But Builders Will Lead.' },
  { line1: 'Turn AI Curiosity into',      line2: 'Career Power.' },
  { line1: 'Master AI Skills.',           line2: 'Shape Your Future.' },
];

const HERO_IMAGE = '/ChatGPT_Image_Jun_17,_2026_at_07_40_27_PM.png';

const CX = 840, CY = 310;

const RINGS = [
  { r: 220, dur: 18, color: '#3b82f6', dotColor: '#2563eb', dotR: 5,   lineOpacity: 0.14, dotOpacity: 0.75 },
  { r: 155, dur: 12, color: '#0891b2', dotColor: '#0891b2', dotR: 3.5, lineOpacity: 0.12, dotOpacity: 0.6 },
  { r: 88,  dur: 7,  color: '#2563eb', dotColor: '#60a5fa', dotR: 3,   lineOpacity: 0.18, dotOpacity: 0.8 },
];

const NODES = [
  { x: 930, y: 172 }, { x: 1062, y: 248 }, { x: 988, y: 432 },
  { x: 758, y: 202 }, { x: 1118, y: 368 },
];

const DATA_LINES: [number, number, number, number][] = [
  [NODES[0].x, NODES[0].y, CX, CY],
  [NODES[1].x, NODES[1].y, CX, CY],
  [NODES[2].x, NODES[2].y, CX, CY],
  [NODES[3].x, NODES[3].y, NODES[0].x, NODES[0].y],
  [NODES[1].x, NODES[1].y, NODES[4].x, NODES[4].y],
];

function OrbitalLayer() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 8 }}
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMid meet"
    >
      {NODES.map((pt, i) => (
        <g key={i}>
          <circle cx={pt.x} cy={pt.y} r="3" fill="#2563eb">
            <animate attributeName="opacity" values="0.2;0.65;0.2" dur={`${2.2 + i * 0.35}s`} repeatCount="indefinite" />
          </circle>
          <circle cx={pt.x} cy={pt.y} r="5" fill="none" stroke="#2563eb" strokeWidth="1">
            <animate attributeName="r" values="3;9;3" dur={`${3 + i * 0.3}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.25;0;0.25" dur={`${3 + i * 0.3}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}

      {DATA_LINES.map(([x1, y1, x2, y2], i) => {
        const len = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3b82f6" strokeWidth="0.7" strokeDasharray="5 10" opacity="0.22">
            <animate attributeName="strokeDashoffset" from={String(len)} to="0" dur={`${1.8 + i * 0.4}s`} repeatCount="indefinite" />
          </line>
        );
      })}

      {RINGS.map((ring, i) => (
        <g key={i}>
          <circle cx={CX} cy={CY} r={ring.r} fill="none" stroke={ring.color} strokeWidth="0.8" strokeDasharray="6 14" opacity={ring.lineOpacity} />
          <g>
            <animateTransform attributeName="transform" type="rotate" from={`0 ${CX} ${CY}`} to={`360 ${CX} ${CY}`} dur={`${ring.dur}s`} repeatCount="indefinite" />
            <circle cx={CX + ring.r} cy={CY} r={ring.dotR} fill={ring.dotColor} opacity={ring.dotOpacity} />
          </g>
          <g>
            <animateTransform attributeName="transform" type="rotate" from={`180 ${CX} ${CY}`} to={`-180 ${CX} ${CY}`} dur={`${ring.dur * 1.5}s`} repeatCount="indefinite" />
            <circle cx={CX + ring.r} cy={CY} r={ring.dotR * 0.55} fill={ring.dotColor} opacity={ring.dotOpacity * 0.45} />
          </g>
        </g>
      ))}

      <circle cx={CX} cy={CY} r="8" fill="#3b82f6" opacity="0.12">
        <animate attributeName="r" values="6;14;6" dur="3.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.08;0.25;0.08" dur="3.5s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex(i => (i + 1) % HEADLINES.length);
        setVisible(true);
      }, 700);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const hl = HEADLINES[index];

  return (
    <section className="relative overflow-hidden bg-white" style={{ minHeight: '100svh' }}>

      {/* Full-bleed image: right 62%, bleeds to all edges */}
      <div className="absolute right-0 top-0 bottom-0" style={{ width: '62%' }}>
        <img
          src={HERO_IMAGE}
          alt="Humans collaborating with AI at AIMantraas"
          className="w-full h-full object-cover object-center block"
        />
        <div
          className="absolute inset-y-0 left-0"
          style={{
            width: '60%',
            background: 'linear-gradient(to right, white 5%, rgba(255,255,255,0.82) 45%, rgba(255,255,255,0.2) 80%, transparent 100%)',
          }}
        />
        <div className="absolute inset-0" style={{ background: 'rgba(248,250,255,0.06)' }} />
      </div>

      <OrbitalLayer />

      {/* Text content — left column, top-anchored below navbar */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8" style={{ paddingTop: '124px' }}>
        <div className="pb-20" style={{ maxWidth: '540px' }}>

          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#eff6ff] border border-[#bfdbfe] text-[11px] font-semibold text-[#1d4ed8] tracking-wide mb-5">
            AI Education
            <span className="w-1 h-1 rounded-full bg-[#93c5fd]" />
            AI Builders
            <span className="w-1 h-1 rounded-full bg-[#93c5fd]" />
            Workforce Transformation
          </span>

          <p className="text-[11px] font-bold text-[#6b7280] tracking-[0.2em] uppercase mb-4">
            Training Arena for Next-Gen Builders
          </p>

          {/* Fixed-height headline container — text is centered inside it */}
          <div
            className="flex items-center mb-6"
            style={{ minHeight: '7rem' }}
          >
            <h1
              className="text-4xl md:text-5xl lg:text-[50px] font-extrabold text-[#0a0a0a] leading-[1.12] tracking-tight"
              style={{
                transition: 'opacity 0.8s ease-in-out',
                opacity: visible ? 1 : 0,
              }}
            >
              {hl.line1}
              <br />
              <span className="text-[#2563eb]">{hl.line2}</span>
            </h1>
          </div>

          <p className="text-base text-[#4b5563] leading-relaxed mb-8" style={{ maxWidth: '440px' }}>
            Master AI with industry professionals, enterprise architects, and corporate leaders
            who build real-world systems every day — technical or not.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <a
              href="#programs"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#2563eb] text-white font-semibold text-sm rounded-[14px] hover:bg-[#1d4ed8] transition-all duration-200 shadow-sm hover:shadow-lg hover:shadow-blue-200"
            >
              Join a Program
              <ArrowRight size={16} />
            </a>
            <a
              href="#corporate"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0a0a0a] font-semibold text-sm rounded-[14px] border border-[#e5e7eb] hover:border-[#2563eb] hover:text-[#2563eb] transition-all duration-200 shadow-sm"
            >
              Explore Corporate Training
              <ChevronRight size={16} />
            </a>
          </div>

          <div className="flex items-center gap-8 pt-6 border-t border-[#f3f4f6]">
            {[
              { value: '500+', label: 'Learners' },
              { value: '3',    label: 'Programs' },
              { value: '100%', label: 'Practical' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-2xl font-bold text-[#2563eb]">{stat.value}</span>
                <span className="text-xs text-[#6b7280] font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
