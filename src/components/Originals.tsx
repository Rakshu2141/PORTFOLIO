import { useRef } from 'react';
import { motion } from 'framer-motion';
import { profile, projects, type Project } from '../data/portfolio';
import { EASE, RevealText } from './fx';
import ProjectCard from './ProjectCard';
import { RailArrows } from './Rail';

/**
 * ORIGINALS — a snap rail you move with the ‹ › buttons (or swipe on touch).
 * The page scrolls normally past it; nothing hijacks the wheel.
 */
export default function Originals({ onOpen }: { onOpen: (p: Project) => void }) {
  const rail = useRef<HTMLDivElement>(null);
  return (
    <div className="overflow-x-clip">
      <div className="gutter mb-6 flex items-end justify-between gap-6">
        <Intro />
        <RailArrows rail={rail} label="project" />
      </div>
      <motion.div
        ref={rail}
        className="rail gutter flex scroll-pl-[var(--gutter)] snap-x snap-mandatory gap-4 overflow-x-auto pb-6 lg:gap-8"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onOpen={() => onOpen(p)} />
        ))}
        <Outro />
      </motion.div>
    </div>
  );
}

function Intro() {
  return (
    <div className="flex min-w-0 flex-1 flex-col justify-center">
      <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
        <span className="h-px w-8 bg-crimson-2" /> {projects.length} Originals · Academic projects
      </p>
      <RevealText as="h2" text="ORIGINALS" className="font-display text-[clamp(3.5rem,9vw,8rem)] leading-[0.85] text-bone" />
      <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-mist">
        From the resume — NLP, supply-chain analytics, crime analytics, security and machine learning. Open any title for the full story.
      </p>
    </div>
  );
}

function Outro() {
  return (
    <a
      href={profile.links.github}
      target="_blank"
      rel="noreferrer"
      data-cursor="link"
      className="group flex aspect-[3/4] w-[70vw] shrink-0 snap-start flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-white/15 text-center transition hover:border-crimson-2/60 sm:w-[44vw] lg:aspect-auto lg:h-[66vh] lg:w-[24vw]"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 text-2xl text-bone transition group-hover:scale-110 group-hover:border-crimson-2 group-hover:text-crimson-2">↗</span>
      <span className="font-display text-3xl tracking-wide text-bone">More on GitHub</span>
      <span className="text-xs text-mist">{profile.links.github.replace('https://', '')}</span>
    </a>
  );
}
