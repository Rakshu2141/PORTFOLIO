import { useEffect, useState, type RefObject } from 'react';

/** Tracks whether a horizontal rail can still scroll in either direction. */
function useRailEdges(rail: RefObject<HTMLDivElement | null>) {
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () => {
      setCanLeft(el.scrollLeft > 8);
      setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [rail]);

  return { canLeft, canRight };
}

/** Desktop arrow controls for a horizontal rail. Hidden on touch, where swiping is native. */
export function RailButtons({ rail }: { rail: RefObject<HTMLDivElement | null> }) {
  const { canLeft, canRight } = useRailEdges(rail);

  const page = (dir: 1 | -1) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  const base =
    'absolute top-8 bottom-8 z-20 hidden w-[var(--gutter)] min-w-10 items-center justify-center bg-gradient-to-r text-3xl text-bone opacity-0 transition duration-300 group-hover/rail:opacity-100 focus-visible:opacity-100 hover:text-white [@media(hover:hover)]:flex';

  return (
    <>
      {canLeft && (
        <button type="button" aria-label="Scroll left" onClick={() => page(-1)} className={`${base} left-0 from-ink/90 to-transparent`}>
          ‹
        </button>
      )}
      {canRight && (
        <button type="button" aria-label="Scroll right" onClick={() => page(1)} className={`${base} right-0 from-transparent to-ink/90`}>
          ›
        </button>
      )}
    </>
  );
}

/** Always-visible previous / next buttons that move a rail by exactly one card. Hidden on phones, where swiping is native. */
export function RailArrows({ rail, label }: { rail: RefObject<HTMLDivElement | null>; label: string }) {
  const { canLeft, canRight } = useRailEdges(rail);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el || el.children.length < 2) return;
    const [a, b] = [el.children[0] as HTMLElement, el.children[1] as HTMLElement];
    el.scrollBy({ left: dir * (b.offsetLeft - a.offsetLeft), behavior: 'smooth' });
  };

  const btn =
    'focus-ring hidden h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/30 text-2xl leading-none text-bone backdrop-blur transition hover:border-bone enabled:hover:scale-105 disabled:cursor-not-allowed disabled:opacity-30 sm:flex';

  return (
    <div className="flex shrink-0 gap-3">
      <button type="button" aria-label={`Previous ${label}`} data-cursor={canLeft ? 'link' : undefined} disabled={!canLeft} onClick={() => step(-1)} className={btn}>
        ‹
      </button>
      <button type="button" aria-label={`Next ${label}`} data-cursor={canRight ? 'link' : undefined} disabled={!canRight} onClick={() => step(1)} className={btn}>
        ›
      </button>
    </div>
  );
}
