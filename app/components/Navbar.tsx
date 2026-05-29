'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'AI Control Tower', href: '/ai-control-tower' },
  { label: 'Industries', href: '/industries' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact Us', href: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <div className="fixed top-0 inset-x-0 z-50 pt-0 px-4 sm:px-6 lg:px-8 pointer-events-none">
      {/* Floating pill container */}
      <div
        className={[
          'max-w-7xl mx-auto rounded-[20px] bg-white pointer-events-auto transition-all duration-300',
          scrolled
            ? 'shadow-[0_8px_40px_rgba(0,0,0,0.13)] border border-gray-100/90'
            : 'shadow-[0_4px_28px_rgba(0,0,0,0.09)] border border-gray-100/70',
        ].join(' ')}
      >
        {/* Main bar */}
        <div className="px-5 sm:px-7 lg:px-8">
          <div className="flex items-center justify-between h-[62px] lg:h-[70px]">

            {/* Logo */}
            <Link
              href="/"
              className="text-[#0D1B2E] text-xl font-bold tracking-tight select-none flex-shrink-0"
              onClick={closeMenu}
            >
              ValueSetu
            </Link>

            {/* Desktop nav links */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className={[
                    'relative px-3.5 py-2 text-[0.875rem] font-medium whitespace-nowrap rounded-xl transition-all duration-200',
                    isActive(href)
                      ? 'text-[#E85D04]'
                      : 'text-[#0D1B2E] hover:text-[#E85D04] hover:bg-orange-50/70',
                  ].join(' ')}
                >
                  {label}
                  {isActive(href) && (
                    <span className="absolute bottom-[3px] left-1/2 -translate-x-1/2 w-[18px] h-[2.5px] bg-[#E85D04] rounded-full" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Right slot */}
            <div className="flex items-center gap-3 flex-shrink-0">
              {/* Desktop CTA */}
              <Link
                href="/contact"
                className="hidden lg:inline-flex items-center gap-1.5 px-5 py-[10px] rounded-full bg-[#E85D04] text-white text-sm font-semibold whitespace-nowrap hover:bg-[#cf5003] active:scale-[0.97] transition-all duration-200 shadow-[0_2px_8px_rgba(232,93,4,0.35)]"
              >
                Talk to an Expert
              </Link>

              {/* Hamburger — mobile/tablet only */}
              <button
                type="button"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen((v) => !v)}
                className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] rounded-xl hover:bg-gray-100 transition-colors duration-200 flex-shrink-0"
              >
                <span
                  className={[
                    'block w-[22px] h-[2px] bg-[#0D1B2E] rounded-full origin-center transition-transform duration-300',
                    menuOpen ? 'translate-y-[7px] rotate-45' : '',
                  ].join(' ')}
                />
                <span
                  className={[
                    'block w-[22px] h-[2px] bg-[#0D1B2E] rounded-full transition-all duration-200',
                    menuOpen ? 'opacity-0 scale-x-0' : '',
                  ].join(' ')}
                />
                <span
                  className={[
                    'block w-[22px] h-[2px] bg-[#0D1B2E] rounded-full origin-center transition-transform duration-300',
                    menuOpen ? '-translate-y-[7px] -rotate-45' : '',
                  ].join(' ')}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown */}
        <div
          id="mobile-menu"
          className={[
            'lg:hidden overflow-hidden transition-all duration-300 ease-in-out',
            menuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0',
          ].join(' ')}
        >
          <div className="border-t border-gray-100 px-5 sm:px-7 pt-3 pb-6 rounded-b-[28px]">
            <nav className="flex flex-col">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={closeMenu}
                  className={[
                    'text-[0.9375rem] font-medium py-3 px-3 rounded-xl transition-colors duration-200',
                    isActive(href)
                      ? 'text-[#E85D04] bg-orange-50'
                      : 'text-[#0D1B2E] hover:bg-gray-50 hover:text-[#E85D04]',
                  ].join(' ')}
                >
                  {label}
                </Link>
              ))}
            </nav>

            <div className="mt-4 pt-4 border-t border-gray-100">
              <Link
                href="/contact"
                onClick={closeMenu}
                className="flex items-center justify-center w-full py-3 rounded-full bg-[#E85D04] text-white text-sm font-semibold hover:bg-[#cf5003] active:scale-[0.98] transition-all duration-200 shadow-[0_2px_8px_rgba(232,93,4,0.30)]"
              >
                Talk to an Expert
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
