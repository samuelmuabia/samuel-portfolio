'use client';

import { motion } from 'framer-motion';
import {
  FaCloud,
  FaCode,
  FaDatabase,
  FaLayerGroup,
  FaMicrochip,
  FaVial,
} from 'react-icons/fa';
import SectionHeading from './SectionHeading';

interface SkillsProps {
  dict: {
    skills: {
      title: string;
      subtitle: string;
      categories: Array<{ title: string; items: string[] }>;
    };
  };
}

const icons = [FaCode, FaLayerGroup, FaVial, FaCloud, FaDatabase, FaMicrochip];

export default function Skills({ dict }: SkillsProps) {
  return (
    <section id="skills" className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={dict.skills.title} subtitle={dict.skills.subtitle} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {dict.skills.categories.map((category, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex rounded-xl bg-cyan-700/10 p-2.5 text-cyan-800">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-slate-950">{category.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={category.title}>
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
