import { Linkedin, Instagram, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <img
                src="/AIMantraas_side_by_side_transparent.png"
                alt="AIMantraas"
                className="h-[72px] w-auto object-contain brightness-0 invert"
                style={{ maxWidth: '364px' }}
              />
            </div>
            <p className="text-sm text-[#6b7280] leading-relaxed max-w-xs">
              AIMantraas helps students, professionals, and organizations build AI systems and
              enterprise AI capabilities through industry-led training programs.
            </p>
            <div className="flex gap-4 mt-6">
              {[
                { icon: Linkedin, href: 'https://www.linkedin.com/company/aimantraas/', label: 'LinkedIn' },
                { icon: Instagram, href: 'https://www.instagram.com/aimantraas', label: 'Instagram' },
                { icon: Twitter, href: 'https://x.com/AIMantraas', label: 'X' },
                { icon: Mail, href: 'mailto:claudius.aimantraas@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center hover:bg-[#2563eb] transition-colors duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">Programs</h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: 'AI Builder Program', href: '#student' },
                { label: 'Corporate AI Training', href: '#corporate' },
                { label: 'Claude Certification', href: '#certification' },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-[#6b7280] hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">Company</h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: 'About Us', href: '#about' },
                { label: 'Apply Now', href: '#contact' },
                { label: 'Contact Us', href: '#contact' },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-[#6b7280] hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#6b7280]">
            &copy; {new Date().getFullYear()} AIMantraas. All rights reserved.
          </p>
          <p className="text-xs text-[#4b5563]">
            Training Arena for Next Gen Builders
          </p>
        </div>
      </div>
    </footer>
  );
}
