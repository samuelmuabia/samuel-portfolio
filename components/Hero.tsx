'use client';

import { motion } from 'framer-motion';
import { FaArrowRight, FaDownload, FaEnvelope, FaGithub, FaLanguage, FaMapMarkerAlt } from 'react-icons/fa';
import Image from 'next/image';

interface HeroProps {
  dict: {
    hero: {
      badge: string;
      name: string;
      headline: string;
      summary: string;
      location: string;
      languages: string;
      ctaWork: string;
      ctaCV: string;
      ctaContact: string;
      stats: Array<{ value: string; label: string }>;
    };
  };
}

export default function Hero({ dict }: HeroProps) {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-200 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              {dict.hero.badge}
            </span>

            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">{dict.hero.name}</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {dict.hero.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{dict.hero.summary}</p>

            <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-200">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2">
                <FaMapMarkerAlt className="text-cyan-300" aria-hidden="true" /> {dict.hero.location}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2">
                <FaLanguage className="text-cyan-300" aria-hidden="true" /> {dict.hero.languages}
              </span>
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 px-6 py-3 font-semibold text-white shadow-soft transition hover:bg-cyan-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                {dict.hero.ctaWork} <FaArrowRight aria-hidden="true" />
              </button>
              <a
                href="/cv_samuel_planet.pdf"
                download="Samuel_Muabia_Planet_CV.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-slate-950 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <FaDownload aria-hidden="true" /> {dict.hero.ctaCV}
              </a>
              <button
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <FaEnvelope aria-hidden="true" /> {dict.hero.ctaContact}
              </button>
              <a
                href="https://github.com/samuelmuabia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center justify-center rounded-xl border border-white/30 px-4 py-3 text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <FaGithub size={20} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mx-auto w-full max-w-sm lg:max-w-none"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-3 shadow-soft">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-800">
                <Image
                  src="/profile.jpg"
                  alt="Samuel Muabia Planet"
                  fill
                  className="object-cover"
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 384px, 420px"
                />
              </div>
              <div className="px-2 pb-2 pt-4">
                <p className="font-semibold">Samuel Muabia Planet</p>
                <p className="mt-1 text-sm text-slate-300">MSc Computer Science · Embedded Systems · Universität Siegen</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {dict.hero.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-5">
              <dt className="order-2 mt-1 text-sm leading-snug text-slate-300">{stat.label}</dt>
              <dd className="order-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
