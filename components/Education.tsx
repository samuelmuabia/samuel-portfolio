'use client';

import { motion } from 'framer-motion';
import { FaCheckCircle, FaGraduationCap, FaMapMarkerAlt } from 'react-icons/fa';
import SectionHeading from './SectionHeading';

interface EducationProps {
  dict: {
    education: {
      title: string;
      subtitle: string;
      degree: string;
      institution: string;
      description: string;
      focusTitle: string;
      focusItems: string[];
      availabilityTitle: string;
      availability: string;
    };
  };
}

export default function Education({ dict }: EducationProps) {
  const education = dict.education;

  return (
    <section id="education" className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={education.title} subtitle={education.subtitle} />

        <div className="grid gap-6 lg:grid-cols-5">
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl bg-slate-950 p-7 text-white shadow-soft sm:p-9 lg:col-span-2"
          >
            <div className="inline-flex rounded-2xl bg-cyan-500/15 p-3.5 text-cyan-300">
              <FaGraduationCap size={26} aria-hidden="true" />
            </div>
            <h3 className="mt-6 text-2xl font-bold leading-snug">{education.degree}</h3>
            <p className="mt-3 inline-flex items-center gap-2 font-medium text-cyan-200">
              <FaMapMarkerAlt aria-hidden="true" /> {education.institution}
            </p>
            <p className="mt-5 leading-relaxed text-slate-300">{education.description}</p>

            <div className="mt-8 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-5">
              <h4 className="font-bold text-emerald-200">{education.availabilityTitle}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">{education.availability}</p>
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9 lg:col-span-3"
          >
            <h3 className="text-2xl font-bold text-slate-950">{education.focusTitle}</h3>
            <ul className="mt-6 space-y-4">
              {education.focusItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-700">
                  <FaCheckCircle className="mt-1 shrink-0 text-cyan-700" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
