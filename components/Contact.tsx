'use client';

import { motion } from 'framer-motion';
import { FaDownload, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import SectionHeading from './SectionHeading';

interface ContactProps {
  dict: {
    contact: {
      title: string;
      message: string;
      email: string;
      github: string;
      linkedin: string;
      cv: string;
    };
  };
}

export default function Contact({ dict }: ContactProps) {
  const links = [
    {
      icon: FaEnvelope,
      label: dict.contact.email,
      value: 'samuel.planet1@gmail.com',
      href: 'mailto:samuel.planet1@gmail.com',
      external: false,
    },
    {
      icon: FaGithub,
      label: dict.contact.github,
      value: 'github.com/samuelmuabia',
      href: 'https://github.com/samuelmuabia',
      external: true,
    },
    {
      icon: FaLinkedin,
      label: dict.contact.linkedin,
      value: 'linkedin.com/in/samuel-muabia-planet',
      href: 'https://www.linkedin.com/in/samuel-muabia-planet',
      external: true,
    },
    {
      icon: FaDownload,
      label: dict.contact.cv,
      value: 'Samuel_Muabia_Planet_CV.pdf',
      href: '/cv_samuel_planet.pdf',
      external: false,
      download: true,
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-blue-600/15 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={dict.contact.title} subtitle={dict.contact.message} dark />

        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
          {links.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              {...(link.download ? { download: 'Samuel_Muabia_Planet_CV.pdf' } : {})}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="flex items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.06] p-5 transition hover:border-cyan-400/50 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <span className="inline-flex shrink-0 rounded-xl bg-cyan-500/15 p-3 text-cyan-300">
                <link.icon size={20} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{link.label}</span>
                <span className="mt-0.5 block truncate text-sm text-slate-300">{link.value}</span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
