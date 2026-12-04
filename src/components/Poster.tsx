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

/** Motif illustrations for each Original, built from the project's own architecture. */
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
        <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />
        {project.motif === 'shield' && (
          <g transform="translate(232 40)" fill="none" stroke={a} strokeOpacity="0.85">
            <path d="M58 0 L116 22 V78 C116 120 90 146 58 160 C26 146 0 120 0 78 V22 Z" strokeWidth="2" />
            <path d="M58 16 L102 33 V78 C102 111 82 132 58 144 C34 132 14 111 14 78 V33 Z" strokeWidth="1" strokeOpacity="0.4" />
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1="30" x2={i % 2 ? 72 : 86} y1={56 + i * 14} y2={56 + i * 14} strokeWidth="3" strokeLinecap="round" strokeOpacity={0.35 + i * 0.1} />
            ))}
            <path d="M40 124 l12 12 l26 -28" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {project.motif === 'flow' && (
          <g fill="none" stroke={a}>
            <rect x="200" y="56" width="150" height="94" rx="12" strokeWidth="2" strokeOpacity="0.85" />
            <rect x="214" y="72" width="28" height="20" rx="4" strokeOpacity="0.7" />
            <line x1="214" x2="330" y1="124" y2="124" strokeWidth="3" strokeOpacity="0.4" strokeDasharray="18 8" />
            <g transform="translate(176 196)" fontFamily="Inter" fontSize="10" fill={a} stroke="none" letterSpacing="2">
              <circle cx="16" cy="16" r="16" fill="none" stroke={a} strokeWidth="2" />
              <path d="M34 16 h46" stroke={a} strokeWidth="2" />
              <circle cx="96" cy="16" r="16" fill="none" stroke={a} strokeWidth="2" strokeOpacity="0.8" />
              <path d="M112 8 l38 -22 M112 24 l38 22" stroke={a} strokeWidth="2" strokeOpacity="0.6" />
              <circle cx="166" cy="-18" r="10" fill={a} fillOpacity="0.8" />
              <circle cx="166" cy="50" r="10" fill="none" stroke={a} strokeWidth="2" strokeOpacity="0.5" />
            </g>
          </g>
        )}
        {project.motif === 'tenants' && (
          <g fill="none" stroke={a}>
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={196 + c * 44}
                  y={50 + r * 44}
                  width="34"
                  height="34"
                  rx="7"
                  strokeWidth="1.6"
                  strokeOpacity={0.25 + ((r + c) % 3) * 0.25}
                  fill={(r + c) % 4 === 0 ? a : 'none'}
                  fillOpacity="0.25"
                />
              )),
            )}
            <path d="M188 200 h190" strokeWidth="2" strokeOpacity="0.7" />
            <path d="M188 214 h190" strokeWidth="1" strokeOpacity="0.35" />
            <path d="M188 228 h190" strokeWidth="1" strokeOpacity="0.2" />
          </g>
        )}
        {project.motif === 'timer' && (
          <g transform="translate(290 150)" fill="none" stroke={a}>
            <circle r="86" strokeWidth="2" strokeOpacity="0.85" />
            <circle r="72" strokeWidth="1" strokeOpacity="0.35" />
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={i} x1="0" x2="0" y1="-78" y2={i % 3 ? -70 : -62} strokeWidth={i % 3 ? 1.5 : 3} strokeOpacity="0.6" transform={`rotate(${i * 30})`} />
            ))}
            <path d="M0 -72 A72 72 0 0 1 62 36" strokeWidth="6" strokeLinecap="round" strokeOpacity="0.5" />
            <line x1="0" y1="0" x2="0" y2="-52" strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="0" x2="34" y2="18" strokeWidth="3" strokeLinecap="round" />
            <circle r="5" fill={a} />
            <rect x="-12" y="-104" width="24" height="12" rx="3" strokeWidth="2" />
          </g>
        )}
        {project.motif === 'calendar' && (
          <g fill="none" stroke={a}>
            <rect x="196" y="44" width="180" height="170" rx="14" strokeWidth="2" strokeOpacity="0.85" />
            <line x1="196" x2="376" y1="82" y2="82" strokeWidth="2" strokeOpacity="0.6" />
            <line x1="236" x2="236" y1="32" y2="56" strokeWidth="4" strokeLinecap="round" />
            <line x1="336" x2="336" y1="32" y2="56" strokeWidth="4" strokeLinecap="round" />
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3, 4].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={208 + c * 33}
                  y={94 + r * 29}
                  width="24"
                  height="20"
                  rx="4"
                  strokeOpacity="0.3"
                  fill={(r === 1 && c > 0 && c < 4) || (r === 2 && c === 2) ? a : 'none'}
                  fillOpacity="0.45"
                />
              )),
            )}
          </g>
        )}
        {project.motif === 'document' && (
          <g fill="none" stroke={a}>
            <path d="M226 36 h96 l34 34 v150 h-130 Z" strokeWidth="2" strokeOpacity="0.85" />
            <path d="M322 36 v34 h34" strokeWidth="2" strokeOpacity="0.6" />
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1="246" x2={i % 2 ? 316 : 336} y1={92 + i * 18} y2={92 + i * 18} strokeWidth="3" strokeLinecap="round" strokeOpacity={0.25 + i * 0.08} />
            ))}
            <path d="M246 196 c10 -18 18 -18 22 -4 s12 14 20 -6 s10 -6 16 2 s8 2 14 -4" strokeWidth="3" strokeLinecap="round" />
            <line x1="246" x2="340" y1="206" y2="206" strokeWidth="1" strokeOpacity="0.5" />
          </g>
        )}
        {project.motif === 'sync' && (
          <g fill="none" stroke={a}>
            <rect x="190" y="90" width="70" height="90" rx="10" strokeWidth="2" strokeOpacity="0.85" />
            <rect x="318" y="90" width="70" height="90" rx="10" strokeWidth="2" strokeOpacity="0.85" />
            {[0, 1, 2].map((i) => (
              <g key={i} strokeOpacity="0.4" strokeWidth="2">
                <line x1="202" x2="248" y1={110 + i * 22} y2={110 + i * 22} />
                <line x1="330" x2="376" y1={110 + i * 22} y2={110 + i * 22} />
              </g>
            ))}
            <path d="M266 118 h44 l-10 -10" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M312 152 h-44 l10 10" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" />
            <circle cx="289" cy="226" r="18" strokeWidth="2" strokeOpacity="0.5" strokeDasharray="6 5" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Small fictional platform mark used in the nav and on cards. */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 24 32" className="h-[1.1em] w-auto" aria-hidden>
        <path d="M8 4.5h12M16.5 4.5v16c0 4-2.6 6.8-6.4 6.8-2.6 0-4.4-1.2-5.6-3.2" fill="none" stroke="#e5132b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-sans text-[0.62em] font-bold tracking-[0.36em] text-mist">SERIES</span>
    </span>
  );
}
