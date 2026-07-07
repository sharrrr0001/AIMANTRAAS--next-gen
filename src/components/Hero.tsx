import { ArrowRight } from 'lucide-react';

const HERO_IMAGE = '/ChatGPT_Image_Jun_17,_2026_at_07_40_27_PM.png';

function HeroIllustration() {
  return (
    <div className="relative hero-art-wrap">
      <img
        src={HERO_IMAGE}
        alt="AI engineering illustration"
        className="hero-illustration"
      />
      <div className="absolute inset-0 hero-illustration-fade" />
      <svg className="absolute left-0 top-0 w-full h-full pointer-events-none hero-particles" viewBox="0 0 900 700" fill="none" preserveAspectRatio="xMidYMid slice">
        <circle cx="120" cy="140" r="30" fill="rgba(37,99,235,0.12)" />
        <circle cx="730" cy="90" r="24" fill="rgba(37,99,235,0.08)" />
        <circle cx="640" cy="460" r="42" fill="rgba(14,165,233,0.08)" />
        <circle cx="240" cy="520" r="18" fill="rgba(59,130,246,0.1)" />
        <path d="M180 620C260 600 360 580 460 540" stroke="rgba(59,130,246,0.16)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M560 160C620 190 700 220 780 200" stroke="rgba(59,130,246,0.12)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white hero-section" style={{ minHeight: '90svh' }}>
      <div className="absolute inset-0 hero-background" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#dbeafe] bg-[#eff6ff] px-4 py-2 text-sm font-semibold text-[#1d4ed8]">
              AI Engineering Track • Portfolio Building • Industry Mentorship
            </span>

            <p className="mt-6 text-sm uppercase tracking-[0.3em] text-[#6b7280] font-semibold">
              Training arena for next-gen builders
            </p>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#0a0a0a] sm:text-5xl lg:text-[4.4rem] leading-[1.02] max-w-[600px]">
              Attract The Job You Want.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#475569] sm:text-lg">
              Build AI systems, enterprise workflows, and portfolio-ready projects with a premium engineering curriculum designed for ambitious professionals.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <a
                href="/ai-builder-program"
                className="inline-flex items-center justify-center rounded-[18px] bg-[#2563eb] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2563eb]/15 transition duration-200 hover:bg-[#1d4ed8]"
              >
                Enroll Now
                <ArrowRight size={16} className="ml-2" />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center rounded-[18px] border border-[#c7dafe] bg-white px-7 py-3.5 text-sm font-semibold text-[#0a0a0a] transition duration-200 hover:border-[#2563eb] hover:text-[#2563eb]"
              >
                View Pricing
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 text-sm text-[#4b5563]">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 shadow-sm border border-[#e5e7eb]">
                ✓ Live mentorship
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 shadow-sm border border-[#e5e7eb]">
                ✓ Portfolio projects
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 shadow-sm border border-[#e5e7eb]">
                ✓ Career support
              </span>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <HeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
