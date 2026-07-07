import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const LOGO = '/AIMantraas_side_by_side_transparent.png';

function scrollToTopSmooth() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

const navLinks = [
  { label: 'Programs', href: '#programs' },
  { label: 'Claude Certification', href: '#certification' },
  { label: 'Corporate Training', href: '#corporate' },
  { label: 'Student Program', href: '#student' },
  { label: 'About Us', href: '#about' },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogoHome = () => {
    if (location.pathname === '/') {
      scrollToTopSmooth();
      return;
    }
    navigate('/');
  };
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${
        scrolled ? 'border-b border-[#e5e7eb] shadow-sm' : 'border-b border-[#f0f0f0]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between py-2 lg:py-2">
          {/* Logo */}
          <a
            href="/"
            className="flex-shrink-0 cursor-pointer transition-transform duration-200 ease-out hover:scale-[1.02] hover:shadow-[0_0_14px_rgba(37,99,235,0.35)]"
            aria-label="Go to AIMantraas Home"
            onClick={(e) => {
              e.preventDefault();
              handleLogoHome();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleLogoHome();
              }
            }}
          >
            <img
              src={LOGO}
              alt="AIMantraas — Training Arena for Next Gen Builders"
              className="h-[73px] lg:h-[104px] w-auto"
              style={{ maxWidth: '540px', objectFit: 'contain', objectPosition: 'left center' }}
            />
          </a>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-[#4b5563] hover:text-[#2563eb] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              className="inline-flex items-center px-5 py-2.5 bg-[#2563eb] text-white text-sm font-semibold rounded-[14px] hover:bg-[#1d4ed8] transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Join Now
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 text-[#4b5563]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[#e5e7eb]">
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#4b5563] py-2"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex justify-center items-center px-5 py-3 bg-[#2563eb] text-white text-sm font-semibold rounded-[14px] hover:bg-[#1d4ed8] transition-colors mt-2"
              onClick={() => setMenuOpen(false)}
            >
              Join Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
