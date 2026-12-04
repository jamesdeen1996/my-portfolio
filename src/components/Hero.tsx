import { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { certifications, profile, projects, yearsExperience, type ProfileId } from '../data/portfolio';
import { useFinePointer, useReducedMotionPref } from '../hooks/useMedia';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';
import { SeriesMark } from './Poster';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } } };
const item = {
  hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
};

export default function Hero({ onPlay, onResume, profileId }: { onPlay: () => void; onResume: () => void; profileId: ProfileId }) {
  const ref = useRef<HTMLElement>(null);
  const fine = useFinePointer();
  const { scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const blackout = useTransform(scrollYProgress, [0.35, 1], [0, 1]);

  // pointer parallax (desktop)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const imgRotY = useTransform(px, [-1, 1], [-4, 4]);
  const imgRotX = useTransform(py, [-1, 1], [3, -3]);
  const imgShiftX = useTransform(px, [-1, 1], [-10, 10]);
  const chipX = useTransform(px, [-1, 1], [18, -18]);
  const chipY = useTransform(py, [-1, 1], [12, -12]);
  const glowX = useTransform(px, [-1, 1], ['-6%', '6%']);

  // Drag to turn the portrait in 3D (it springs back on release); double-click for a full 360° spin.
  const spin = useMotionValue(0);
  const reduced = useReducedMotionPref();
  const video = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const showVideo = !!profile.portraitVideo && !videoFailed;
  const playVideo = () => {
    const v = video.current;
    if (!v || (!v.paused && !v.ended)) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  };
  // Play the turn-and-smile once the portrait has revealed itself.
  useEffect(() => {
    if (!showVideo || reduced) return;
    const t = window.setTimeout(playVideo, 1400);
    return () => clearTimeout(t);
  }, [showVideo, reduced]);
  const drag = useRef<{ x: number; base: number } | null>(null);
  const [spinning, setSpinning] = useState(false);
  const springBack = () => animate(spin, Math.round(spin.get() / 360) * 360, { type: 'spring', stiffness: 90, damping: 14 });
  const fullSpin = () => {
    if (spinning) return;
    setSpinning(true);
    animate(spin, spin.get() + 360, { duration: 1.4, ease: EASE, onComplete: () => { spin.set(0); setSpinning(false); playVideo(); } });
  };

  const meta = [`Since ${profile.careerStart}`, `${yearsExperience}+ Years`, `${projects.length} Originals`, `${certifications.length} Certifications`];

  // One chip per certification, three down each side of the portrait.
  const slots = [
    { pos: 'left-[0%] top-[16%]', depth: 1 },
    { pos: 'right-[0%] top-[12%]', depth: -1 },
    { pos: 'left-[-4%] top-[38%]', depth: 0.7 },
    { pos: 'right-[-4%] top-[34%]', depth: -0.7 },
    { pos: 'left-[2%] top-[60%]', depth: 0.5 },
    { pos: 'right-[2%] top-[56%]', depth: -0.5 },
  ];
  const floating = certifications.slice(0, slots.length).map((c, i) => ({
    text: c.name.replace('Salesforce Certified ', ''),
    sub: `Certified · ${c.issued}`,
    ...slots[i],
  }));

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden"
      onPointerMove={(e) => {
        if (!fine) return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      {/* atmosphere */}
      <motion.div aria-hidden className="absolute inset-0" style={{ x: glowX }}>
        <div className="absolute right-[-10%] top-[-10%] h-[90vh] w-[80vw] rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.38),rgba(229,19,43,0.08)_55%,transparent)] blur-2xl lg:right-[-4%] lg:w-[60vw]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(90,20,120,0.25),transparent)] blur-2xl" />
      </motion.div>
      <Particles className="z-[1]" />
      <div aria-hidden className="absolute inset-0 z-[1] overflow-hidden">
        <span className="light-streak left-[40%] top-[22%] w-[50vw]" style={{ animationDelay: '1.2s' }} />
        <span className="light-streak left-[30%] top-[64%] w-[40vw]" style={{ animationDelay: '3.6s' }} />
        <span className="light-streak left-[55%] top-[44%] w-[30vw]" style={{ animationDelay: '5.2s' }} />
      </div>

      {/* portrait */}
      <motion.div
        className="absolute inset-x-0 top-12 z-[2] flex h-[64svh] items-end justify-center sm:h-[70svh] lg:bottom-0 lg:left-auto lg:right-[3vw] lg:top-20 lg:h-auto lg:w-[54vw] xl:right-[6vw] xl:w-[48vw]"
        style={{ y: imgY, scale: imgScale, opacity: fade }}
      >
        <motion.div
          className="relative h-full w-full lg:h-[86vh]"
          style={{ rotateY: imgRotY, rotateX: imgRotX, x: imgShiftX, transformPerspective: 1200 }}
          initial={{ clipPath: 'inset(100% -30% -10% -30%)', opacity: 0 }}
          animate={{ clipPath: 'inset(-30% -30% -10% -30%)', opacity: 1 }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.1 }}
        >
          {/* rim light ring */}
          <div aria-hidden className="absolute bottom-[8%] left-1/2 h-[78%] w-[78%] -translate-x-1/2 rounded-full border border-crimson-2/20 shadow-[0_0_120px_rgba(229,19,43,0.35),inset_0_0_80px_rgba(229,19,43,0.18)]" />
          <motion.div
            className="absolute inset-0 cursor-grab touch-pan-y select-none active:cursor-grabbing"
            style={{ rotateY: spin, transformStyle: 'preserve-3d', transformPerspective: 1400 }}
            data-cursor="drag"
            title="Drag to turn · double-click to spin"
            onPointerDown={(e) => {
              if (spinning) return;
              drag.current = { x: e.clientX, base: spin.get() };
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!drag.current) return;
              spin.set(drag.current.base + (e.clientX - drag.current.x) * 0.45);
            }}
            onPointerUp={() => {
              if (!drag.current) return;
              drag.current = null;
              springBack();
            }}
            onPointerCancel={() => {
              drag.current = null;
              springBack();
            }}
            onDoubleClick={fullSpin}
            onMouseEnter={() => fine && playVideo()}
          >
          {showVideo && (
            <video
              ref={video}
              src={profile.portraitVideo!.src}
              poster={profile.portraitVideo!.poster}
              muted
              playsInline
              preload="auto"
              aria-label={`${profile.portrait.alt}, animated`}
              onError={() => setVideoFailed(true)}
              className="pointer-events-none absolute bottom-0 left-1/2 h-[182%] w-auto max-w-none -translate-x-1/2"
              style={{
                backfaceVisibility: 'hidden',
                maskImage: 'radial-gradient(ellipse 46% 40% at 50% 74%, #000 62%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 46% 40% at 50% 74%, #000 62%, transparent 100%)',
              }}
            />
          )}
          <img
            hidden={showVideo}
            draggable={false}
            style={{ backfaceVisibility: 'hidden' }}
            src={profile.portrait.src}
            srcSet={profile.portrait.srcSet}
            sizes="(max-width: 1024px) 100vw, 54vw"
            alt={profile.portrait.alt}

            className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)] [mask-image:linear-gradient(to_bottom,black_62%,transparent_97%)]"
          />
          {/* back of the card, seen mid-spin */}
          <div
            aria-hidden
            className="absolute bottom-[8%] left-1/2 flex h-[78%] w-[78%] flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_40%,#5a0b1b,#14060a_65%,#07070a)] text-center"
            style={{ transform: 'translateX(-50%) rotateY(180deg)', backfaceVisibility: 'hidden' }}
          >
            <span className="font-display text-[clamp(4rem,10vw,9rem)] leading-none text-bone">JD</span>
            <span className="mt-2 text-[11px] font-bold tracking-[0.4em] text-crimson-2">SALESFORCE DEVELOPER</span>
          </div>
          {/* crimson rim light on the image edge */}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_30%,rgba(255,61,90,0.16),transparent_70%)] mix-blend-screen" />
          </motion.div>

          {/* floating UI chips */}
          {floating.map((f, i) => (
            <FloatChip key={f.text} {...f} index={i} mx={chipX} my={chipY} />
          ))}
        </motion.div>
      </motion.div>

      {/* readability gradients */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[40svh] z-[3] h-[36svh] bg-gradient-to-b from-transparent via-ink/70 to-ink lg:hidden" />
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[3] hidden bg-[linear-gradient(90deg,var(--color-ink)_0%,rgba(7,7,10,0.7)_32%,transparent_58%)] lg:block" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-48 bg-gradient-to-t from-ink to-transparent" />

      {/* copy */}
      <motion.div
        className="gutter relative z-[4] flex min-h-[100svh] flex-col justify-end pb-16 pt-[54svh] sm:pb-20 lg:max-w-[52vw] lg:justify-center lg:pb-0 lg:pt-24"
        style={{ y: textY, opacity: fade }}
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item} className="mb-3 text-lg">
          <SeriesMark />
        </motion.div>
        <motion.h1 variants={item} className="whitespace-nowrap font-display leading-[0.82] tracking-[0.02em] text-bone" style={{ fontSize: 'clamp(3.4rem, 9.5vw, 9rem)' }}>
          <span className="shimmer-text">{profile.firstName}</span>
        </motion.h1>
        <motion.p variants={item} className="mt-1 font-sans text-sm font-bold tracking-[0.62em] text-crimson-2 sm:text-base">
          {profile.seriesTag}
        </motion.p>

        <motion.div variants={item} className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-medium text-mist">
          <span className="rounded border border-white/25 px-1.5 py-px text-[10px] font-bold tracking-wider text-bone">SF</span>
          {meta.map((m, i) => (
            <span key={m} className="flex items-center gap-3">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-smoke" />}
              {m}
            </span>
          ))}
        </motion.div>

        <motion.p variants={item} className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-bone/90 sm:text-xs sm:tracking-[0.34em]">
          {profile.tagline.join(' • ')}
        </motion.p>

        <motion.p variants={item} className="mt-4 max-w-xl text-[15px] leading-relaxed text-bone/80 sm:text-base">
          {profile.intro}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
          <Magnetic>
            <button
              type="button"
              data-cursor="play"
              onClick={onPlay}
              className="flex min-h-12 items-center gap-3 rounded-md bg-bone px-6 py-3 text-[15px] font-bold text-ink transition hover:bg-white sm:px-8"
            >
              <span className="text-lg">▶</span> Play Intro
            </button>
          </Magnetic>
          <Magnetic>
            {profileId === 'recruiter' ? (
              <button type="button" onClick={onResume} className="glass flex min-h-12 items-center gap-3 rounded-md px-6 py-3 text-[15px] font-semibold text-bone transition hover:bg-white/15 sm:px-8">
                <span className="text-lg">⤓</span> View Resume
              </button>
            ) : (
              <button
                type="button"
                onClick={() => scrollTo('#originals')}
                className="glass flex min-h-12 items-center gap-3 rounded-md px-6 py-3 text-[15px] font-semibold text-bone transition hover:bg-white/15 sm:px-8"
              >
                <span className="text-xl leading-none">＋</span> My Work
              </button>
            )}
          </Magnetic>
          <button
            type="button"
            onClick={() => scrollTo('#about')}
            aria-label="More info"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-lg text-bone transition hover:border-bone hover:bg-white/10"
          >
            ⓘ
          </button>
        </motion.div>
      </motion.div>

      <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-[5] bg-ink" style={{ opacity: blackout }} />
    </section>
  );
}

type MV = ReturnType<typeof useTransform<number, number>>;

function FloatChip({ text, sub, pos, depth, index, mx, my }: { text: string; sub: string; pos: string; depth: number; index: number; mx: MV; my: MV }) {
  const x = useTransform(mx, (n: number) => n * depth);
  const y = useTransform(my, (n: number) => n * depth);
  return (
    <motion.div
      className={`absolute hidden rounded-xl border border-white/15 bg-[rgba(10,10,14,0.72)] px-3.5 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md md:block ${pos}`}
      style={{ x, y }}
      initial={{ opacity: 0, filter: 'blur(6px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.9, delay: 1.2 + index * 0.12, ease: EASE }}
    >
      <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}>
        <p className="flex items-center gap-2 text-[13px] font-semibold text-bone">
          <span className="text-[#4cc9ff]">✓</span>
          {text}
        </p>
        <p className="mt-0.5 pl-5 text-[9px] uppercase tracking-[0.2em] text-mist">{sub}</p>
      </motion.div>
    </motion.div>
  );
}
