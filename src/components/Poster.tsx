import type { ReactNode } from 'react';
import type { Palette, Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * No stock imagery: every card is art-directed from its palette.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/** Key-art illustration for each Original: a simple drawing of what the project is about. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.55" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="237" cy="150" r="130" fill={`url(#g-${project.id})`} />
        {project.motif === 'sentiment' && (
          <g transform="translate(4.6 39.6) scale(0.83)" fill="none" stroke={a} strokeLinecap="round" strokeLinejoin="round">
            <rect x="206" y="46" width="150" height="70" rx="14" strokeWidth="2" strokeOpacity="0.85" />
            <path d="M232 116 l-8 18 l26 -18" strokeWidth="2" strokeOpacity="0.85" />
            <path d="M226 70 h84 M226 86 h108 M226 102 h60" strokeWidth="3" strokeOpacity="0.4" />
            <circle cx="344" cy="52" r="13" fill={a} fillOpacity="0.25" strokeWidth="2" />
            <path d="M344 46 v12 M338 52 h12" strokeWidth="2.4" />
            <rect x="186" y="150" width="140" height="62" rx="14" strokeWidth="2" strokeOpacity="0.55" />
            <path d="M290 150 l8 -16 l14 16" strokeWidth="2" strokeOpacity="0.55" />
            <path d="M206 172 h90 M206 188 h60" strokeWidth="3" strokeOpacity="0.3" />
            <circle cx="318" cy="214" r="13" strokeWidth="2" strokeOpacity="0.7" />
            <path d="M312 214 h12" strokeWidth="2.4" strokeOpacity="0.7" />
            <path d="M350 160 v50 M362 176 v34 M374 190 v20" strokeWidth="6" strokeOpacity="0.45" />
          </g>
        )}
        {project.motif === 'dashboard' && (
          <g transform="translate(4 36) scale(0.82)" fill="none" stroke={a} strokeLinecap="round" strokeLinejoin="round">
            <rect x="190" y="44" width="188" height="150" rx="12" strokeWidth="2" strokeOpacity="0.85" />
            {[34, 58, 44, 78, 62, 96].map((h, i) => (
              <rect key={i} x={208 + i * 26} y={172 - h} width="16" height={h} rx="3" strokeWidth="1.6" strokeOpacity="0.6" fill={a} fillOpacity={0.12 + i * 0.05} />
            ))}
            <path d="M214 120 L240 104 L266 114 L292 82 L318 92 L344 64" strokeWidth="2.4" strokeOpacity="0.9" />
            <circle cx="344" cy="64" r="4" fill={a} stroke="none" />
            {[0, 1, 2].map((i) => (
              <rect key={i} x={190 + i * 66} y="208" width="56" height="26" rx="6" strokeWidth="1.6" strokeOpacity="0.5" />
            ))}
          </g>
        )}
        {project.motif === 'map' && (
          <g transform="translate(-28.6 13.8) scale(0.98)" fill="none" stroke={a} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="282" cy="150" r="22" strokeWidth="1.6" strokeOpacity="0.7" />
            <circle cx="282" cy="150" r="44" strokeWidth="1.4" strokeOpacity="0.4" />
            <circle cx="282" cy="150" r="68" strokeWidth="1.2" strokeOpacity="0.22" strokeDasharray="4 6" />
            <path d="M282 150 C282 150 258 124 258 104 a24 24 0 0 1 48 0 C306 124 282 150 282 150 z" strokeWidth="2.2" strokeOpacity="0.9" fill={a} fillOpacity="0.18" />
            <circle cx="282" cy="104" r="8" strokeWidth="2" strokeOpacity="0.9" />
            <path d="M192 60 h54 M192 74 h38 M192 88 h64" strokeWidth="3" strokeOpacity="0.35" />
          </g>
        )}
        {project.motif === 'lock' && (
          <g transform="translate(-0.4 31.7) scale(0.876)" fill="none" stroke={a} strokeLinecap="round" strokeLinejoin="round">
            <rect x="236" y="96" width="92" height="76" rx="12" strokeWidth="2.2" strokeOpacity="0.9" fill={a} fillOpacity="0.12" />
            <path d="M254 96 v-22 a28 28 0 0 1 56 0 v22" strokeWidth="2.2" strokeOpacity="0.9" />
            <circle cx="282" cy="128" r="9" strokeWidth="2" strokeOpacity="0.9" />
            <path d="M282 137 v14" strokeWidth="2.4" strokeOpacity="0.9" />
            {[0, 1, 2].map((i) => (
              <g key={i} strokeOpacity={0.8 - i * 0.2}>
                <rect x={190 + i * 62} y="200" width="38" height="24" rx="5" strokeWidth="1.8" />
                <path d={`M${232 + i * 62} 212 h14 m-5 -5 l5 5 l-5 5`} strokeWidth="1.8" />
              </g>
            ))}
          </g>
        )}
        {project.motif === 'ensemble' && (
          <g transform="translate(-18.8 14) scale(0.907)" fill="none" stroke={a} strokeLinecap="round" strokeLinejoin="round">
            <rect x="214" y="64" width="136" height="30" rx="8" strokeWidth="1.8" strokeOpacity="0.9" fill={a} fillOpacity="0.2" />
            <rect x="200" y="106" width="164" height="30" rx="8" strokeWidth="1.8" strokeOpacity="0.65" fill={a} fillOpacity="0.12" />
            <rect x="186" y="148" width="192" height="30" rx="8" strokeWidth="1.8" strokeOpacity="0.4" />
            <path d="M250 94 v12 M282 94 v12 M314 94 v12 M232 136 v12 M282 136 v12 M332 136 v12" strokeWidth="1.6" strokeOpacity="0.5" />
            <path d="M186 212 h46 l10 -22 l16 44 l14 -34 l8 12 h98" strokeWidth="2.4" strokeOpacity="0.9" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Small fictional platform mark used in the nav and on cards. */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap ${className}`}>
      <svg viewBox="0 0 24 32" className="h-[1.1em] w-auto" aria-hidden>
        <path d="M18 6c-1.8-1.8-4-2.6-6.5-2.6C7.6 3.4 5 5.6 5 9c0 7.6 14 4.6 14 11.6 0 3-2.8 5-6.4 5-3 0-5.4-1.2-7.2-3" fill="none" stroke="#e5132b" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <span className="font-sans text-[0.62em] font-bold tracking-[0.36em] text-mist">MY JOURNEY</span>
    </span>
  );
}
