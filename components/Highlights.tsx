'use client';

import { motion } from 'framer-motion';
import {
  FaChartLine,
  FaCode,
  FaGraduationCap,
  FaLanguage,
  FaMobileAlt,
  FaRocket,
} from 'react-icons/fa';
import SectionHeading from './SectionHeading';

interface HighlightsProps {
  dict: {
    highlights: {
      title: string;
      subtitle: string;
      items: Array<{ title: string; description: string }>;
    };
  };
}

const icons = [FaRocket, FaChartLine, FaCode, FaGraduationCap, FaLanguage, FaMobileAlt];

export default function Highlights({ dict }: HighlightsProps) {
  return (
    <section id="highlights" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={dict.highlights.title} subtitle={dict.highlights.subtitle} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dict.highlights.items.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-cyan-200 hover:bg-white hover:shadow-soft"
              >
                <div className="mb-4 inline-flex rounded-xl bg-cyan-700/10 p-3 text-cyan-800">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
