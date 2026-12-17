import { useEffect, useState } from 'react';

const LOGO =
  'M13 8H146C205 10 247 58 247 122C247 192 197 242 134 242H11L13 145H42V211H143C186 209 218 172 217 125C217 77 186 41 143 39H43V75H144C165 79 181 99 181 125C181 154 162 175 138 175H78L79 145H132C143 144 150 135 150 125C150 114 143 105 132 105H13Z';

// Centerline strokes that pour ink smoothly along the D's outer and inner curves
const OUTER_FLOW =
  'M10 23.5H144C197 24 232 67 232 124C232 181 190 225 138 226.5H27V143';
const INNER_FLOW =
  'M28 36V90H138C155 91 165.5 107 165.5 125C165.5 143 153 159 135 160H76';

const KEYFRAMES = `
@keyframes logo-draw { to { stroke-dashoffset: 0; } }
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
        className="w-[min(20vw,92px)] sm:w-[min(16vw,105px)] overflow-visible animate-[logo-settle_0.55s_ease-in-out_2.25s] motion-reduce:animate-none"
      >
        <defs>
          <mask id="logo-round-fill-mask" maskUnits="userSpaceOnUse">
            <rect width="258" height="250" fill="black" />
            <path
              d={OUTER_FLOW}
              pathLength={1}
              fill="none"
              stroke="white"
              strokeWidth="38"
              strokeLinecap="butt"
              strokeLinejoin="miter"
              className="[stroke-dasharray:1] [stroke-dashoffset:1] animate-[logo-draw_0.75s_cubic-bezier(0.65,0,0.35,1)_1.2s_forwards] motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]"
            />
            <path
              d={INNER_FLOW}
              pathLength={1}
              fill="none"
              stroke="white"
              strokeWidth="38"
              strokeLinecap="butt"
              strokeLinejoin="miter"
              className="[stroke-dasharray:1] [stroke-dashoffset:1] animate-[logo-draw_0.55s_cubic-bezier(0.65,0,0.35,1)_1.75s_forwards] motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]"
            />
          </mask>
        </defs>

        <path
          d={LOGO}
          pathLength={1}
          className="fill-none stroke-current stroke-[2.5] [stroke-dasharray:1] [stroke-dashoffset:1] animate-[logo-draw_1.4s_cubic-bezier(0.6,0,0.3,1)_0.1s_forwards] motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]"
        />
        <path
          d={LOGO}
          mask="url(#logo-round-fill-mask)"
          className="fill-current"
        />
      </svg>
    </div>
  );
}
