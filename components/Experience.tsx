'use client';

import { motion } from 'framer-motion';
import { FaBriefcase, FaMapMarkerAlt } from 'react-icons/fa';
import SectionHeading from './SectionHeading';

interface ExperienceProps {
  dict: {
    experience: {
      title: string;
      subtitle: string;
      roles: Array<{
        title: string;
        company: string;
        period: string;
        location: string;
        achievements: string[];
      }>;
    };
  };
}

export default function Experience({ dict }: ExperienceProps) {
  return (
    <section id="experience" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={dict.experience.title} subtitle={dict.experience.subtitle} />

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute bottom-0 left-5 top-0 hidden w-px bg-cyan-200 md:block" aria-hidden="true" />
          <div className="space-y-6">
            {dict.experience.roles.map((role, index) => (
              <motion.article
                key={`${role.title}-${role.period}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className="relative md:pl-16"
              >
                <span
                  className="absolute left-5 top-8 hidden h-3.5 w-3.5 -translate-x-1/2 rounded-full border-4 border-white bg-cyan-700 shadow md:block"
                  aria-hidden="true"
                />
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:bg-white hover:shadow-soft sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="hidden rounded-xl bg-cyan-700/10 p-3 text-cyan-800 sm:inline-flex">
                        <FaBriefcase size={19} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-xl font-bold text-slate-950">{role.title}</h3>
                        <p className="mt-1 font-semibold text-cyan-800">{role.company}</p>
                      </div>
                    </div>
                    <div className="text-sm text-slate-600 sm:text-right">
                      <p className="font-semibold text-slate-800">{role.period}</p>
                      <p className="mt-1 inline-flex items-center gap-1.5">
                        <FaMapMarkerAlt aria-hidden="true" /> {role.location}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {role.achievements.map((achievement) => (
                      <li key={achievement} className="flex items-start gap-3 leading-relaxed text-slate-700">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-700" aria-hidden="true" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
