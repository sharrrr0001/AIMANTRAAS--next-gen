import { useState, useRef, useEffect } from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

declare global {
  interface Window {
    grecaptcha: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string;
const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY as string;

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

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useFadeUp(sectionRef as React.RefObject<Element>);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
    script.async = true;
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) return;
    setLoading(true);
    setError(null);

    try {
      const token = await new Promise<string>((resolve, reject) => {
        window.grecaptcha.ready(async () => {
          try {
            const t = await window.grecaptcha.execute(RECAPTCHA_SITE_KEY, { action: 'contact' });
            resolve(t);
          } catch (err) {
            reject(err);
          }
        });
      });

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: 'New Application – AIMantraas',
          name: form.name,
          email: form.email,
          phone: form.phone,
          'g-recaptcha-response': token,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setError('Something went wrong. Please try again or email us directly.');
      }
    } catch {
      setError('Something went wrong. Please try again or email us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-36 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={sectionRef} className="fade-up max-w-xl mx-auto">
          {!submitted ? (
            <>
              <div className="text-center mb-10">
                <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#6b7280] mb-4">
                  Apply Now
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0a0a0a] mb-4">
                  Apply for the <span className="text-[#2563eb]">Course</span>
                </h2>
                <p className="text-base text-[#4b5563] leading-relaxed">
                  Fill out the form below to apply for enrollment. Our team will contact you within
                  24 hours to discuss your application and next steps.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#374151] mb-2">
                    Name <span className="text-[#2563eb]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full px-4 py-3.5 rounded-2xl border border-[#e5e7eb] bg-white text-[#0a0a0a] text-sm placeholder-[#9ca3af] focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#dbeafe] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#374151] mb-2">
                    Email <span className="text-[#2563eb]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3.5 rounded-2xl border border-[#e5e7eb] bg-white text-[#0a0a0a] text-sm placeholder-[#9ca3af] focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#dbeafe] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#374151] mb-2">
                    Phone <span className="text-[#2563eb]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+1 (000) 000-0000"
                    className="w-full px-4 py-3.5 rounded-2xl border border-[#e5e7eb] bg-white text-[#0a0a0a] text-sm placeholder-[#9ca3af] focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#dbeafe] transition-all"
                  />
                </div>

                {error && (
                  <p className="text-sm text-red-600 text-center">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 w-full py-4 bg-[#2563eb] text-white font-bold text-base rounded-[14px] hover:bg-[#1d4ed8] transition-all duration-200 shadow-sm hover:shadow-lg hover:shadow-blue-200 disabled:opacity-70 mt-2"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Submitting...
                    </span>
                  ) : (
                    <>
                      Apply Now
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-[#dbeafe] rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={32} color="#2563eb" />
              </div>
              <h3 className="text-2xl font-bold text-[#0a0a0a] mb-3">Application Submitted!</h3>
              <p className="text-[#4b5563] text-base leading-relaxed mb-6">
                Thank you for applying to AIMantraas! Our team will contact you within 24 hours
                with next steps.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '' }); }}
                className="text-sm text-[#2563eb] font-medium hover:underline"
              >
                Submit another application
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
