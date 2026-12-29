'use client';

import { motion } from 'framer-motion';
import { FaCode, FaExternalLinkAlt, FaGithub, FaMobileAlt } from 'react-icons/fa';
import Image from 'next/image';
import SectionHeading from './SectionHeading';

interface ProjectsProps {
  dict: {
    projects: {
      title: string;
      subtitle: string;
      note: string;
      visitProject: string;
      viewCode: string;
      items: Array<{
        title: string;
        description: string;
        technologies: string[];
        liveUrl: string;
        codeUrl: string;
        image: string;
        category: string;
        status: string;
      }>;
    };
  };
}

export default function Projects({ dict }: ProjectsProps) {
  return (
    <section id="projects" className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={dict.projects.title} subtitle={dict.projects.subtitle} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dict.projects.items.map((project, index) => {
            const isFeatured = index < 2;
            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="relative h-44 shrink-0 overflow-hidden bg-slate-950 sm:h-48">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      unoptimized
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-cyan-950 to-cyan-800 px-6 text-center text-white">
                      {index === 0 ? (
                        <FaMobileAlt size={38} className="text-cyan-300" aria-hidden="true" />
                      ) : (
                        <FaCode size={38} className="text-cyan-300" aria-hidden="true" />
                      )}
                      <p className="mt-4 text-lg font-bold leading-snug">{project.title}</p>
                    </div>
                  )}
                  <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-slate-950/85 px-2.5 py-1 text-xs font-semibold text-white">
                      {project.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        isFeatured ? 'bg-emerald-600 text-white' : 'bg-white/90 text-slate-800'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold leading-snug text-slate-950">{project.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">{project.description}</p>

                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="rounded-full bg-cyan-700/10 px-2.5 py-1 text-xs font-medium text-cyan-900">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {(project.liveUrl || project.codeUrl) && (
                    <div className="mt-5 flex flex-wrap gap-4 border-t border-slate-100 pt-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-800 transition hover:text-cyan-600"
                        >
                          <FaExternalLinkAlt size={13} aria-hidden="true" /> {dict.projects.visitProject}
                        </a>
                      )}
                      {project.codeUrl && (
                        <a
                          href={project.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition hover:text-cyan-700"
                        >
                          <FaGithub size={16} aria-hidden="true" /> {dict.projects.viewCode}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-slate-500">{dict.projects.note}</p>
      </div>
    </section>
  );
}
