import { useEffect, useState } from 'react';

const LOGO =
  'M13 8H146C205 10 247 58 247 122C247 192 197 242 134 242H11L13 145H42V211H143C186 209 218 172 217 125C217 77 186 41 143 39H43V75H144C165 79 181 99 181 125C181 154 162 175 138 175H78L79 145H132C143 144 150 135 150 125C150 114 143 105 132 105H13Z';

const KEYFRAMES = `
@keyframes logo-draw { to { stroke-dashoffset: 0; } }
@keyframes logo-fill { to { clip-path: inset(0 0 0 0); } }
@keyframes logo-settle { 50% { transform: scale(1.07); } }
`;

interface LoaderProps {
  /** Minimum duration the loader stays visible in milliseconds */
  minDuration?: number;
}

export default function Loader({ minDuration = 2800 }: LoaderProps) {
  const [done, setDone] = useState<boolean>(false);
  const [unmounted, setUnmounted] = useState<boolean>(false);

  useEffect(() => {
    const start = Date.now();
    let hideTimer: number | undefined;
    let unmountTimer: number | undefined;

    const finish = (): void => {
      setDone(true);
      unmountTimer = window.setTimeout(() => setUnmounted(true), 750);
    };

    const hide = (): void => {
      window.clearTimeout(hideTimer);
      const wait = Math.max(0, minDuration - (Date.now() - start));
      hideTimer = window.setTimeout(finish, wait);
    };

    // Never get stuck on slow external assets
    const fallback = window.setTimeout(finish, 6000);

    if (document.readyState === 'complete') {
      hide();
    } else {
      window.addEventListener('load', hide);
    }

    return () => {
      window.removeEventListener('load', hide);
      window.clearTimeout(hideTimer);
      window.clearTimeout(unmountTimer);
      window.clearTimeout(fallback);
    };
  }, [minDuration]);

  useEffect(() => {
    if (done) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [done]);

  if (unmounted) return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      className={`fixed inset-0 z-[9999] grid place-content-center bg-background text-foreground transition-all duration-700 ${
        done ? 'invisible opacity-0 pointer-events-none' : 'visible opacity-100'
      }`}
    >
      <style>{KEYFRAMES}</style>
      <svg
        viewBox="0 0 258 250"
        className="w-[min(20vw,92px)] sm:w-[min(16vw,105px)] overflow-visible animate-[logo-settle_0.6s_ease-in-out_2s] motion-reduce:animate-none"
      >
        <path
          d={LOGO}
          pathLength={1}
          className="fill-none stroke-current stroke-[2.5] [stroke-dasharray:1] [stroke-dashoffset:1] animate-[logo-draw_1.5s_cubic-bezier(0.6,0,0.3,1)_0.1s_forwards] motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]"
        />
        <path
          d={LOGO}
          className="fill-current [clip-path:inset(0_100%_0_0)] animate-[logo-fill_0.8s_cubic-bezier(0.7,0,0.2,1)_1.4s_forwards] motion-reduce:animate-none motion-reduce:[clip-path:none]"
        />
      </svg>
    </div>
  );
}
