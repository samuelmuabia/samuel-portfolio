'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';

interface NavbarProps {
  dict: {
    nav: {
      home: string;
      highlights: string;
      skills: string;
      experience: string;
      projects: string;
      education: string;
      contact: string;
    };
  };
}

export default function Navbar({ dict }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const currentLang = pathname?.split('/')[1] === 'de' ? 'de' : 'en';
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { id: 'home', label: dict.nav.home },
    { id: 'highlights', label: dict.nav.highlights },
    { id: 'skills', label: dict.nav.skills },
    { id: 'experience', label: dict.nav.experience },
    { id: 'projects', label: dict.nav.projects },
    { id: 'education', label: dict.nav.education },
    { id: 'contact', label: dict.nav.contact },
  ];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const toggleLanguage = () => {
    const newLang = currentLang === 'en' ? 'de' : 'en';
    router.push(`/${newLang}`);
  };

  const barClass = scrolled
    ? 'bg-white/95 text-slate-950 shadow-md backdrop-blur'
    : 'bg-slate-950/80 text-white backdrop-blur';
  const linkClass = scrolled
    ? 'text-slate-700 hover:text-cyan-700'
    : 'text-slate-200 hover:text-white';

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${barClass}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href={`/${currentLang}`} className="text-base font-bold tracking-tight sm:text-lg">
          Samuel Muabia Planet
        </Link>

        <div className="hidden items-center gap-5 xl:flex">
          {links.map((link) => (
            <button key={link.id} onClick={() => scrollToSection(link.id)} className={`text-sm font-medium transition ${linkClass}`}>
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            aria-label={currentLang === 'en' ? 'Auf Deutsch wechseln' : 'Switch to English'}
            className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
              scrolled
                ? 'border-slate-300 text-slate-700 hover:border-cyan-700 hover:text-cyan-700'
                : 'border-white/30 text-white hover:bg-white/10'
            }`}
          >
            {currentLang === 'en' ? 'DE' : 'EN'}
          </button>
          <button
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="rounded-lg p-2 xl:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-slate-200 bg-white text-slate-900 xl:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full rounded-lg px-4 py-2.5 text-left font-medium transition hover:bg-cyan-50 hover:text-cyan-800"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
