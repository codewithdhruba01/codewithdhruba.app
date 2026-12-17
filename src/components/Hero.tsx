import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Earth, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  GithubIcon,
  LinkedinIcon,
  XIcon,
} from './icons/SocialIcons';
import TerminalIcon from './svgs/TerminalIcon';
import TypeScript from './svgs/TypeScript';
import NodeJs from './svgs/NodeJs';
import NextJs from './svgs/NextJs';
import { Tooltip, TooltipTrigger, TooltipContent } from './ui/tooltip';

import ScrollReveal from './ui/ScrollReveal';
import DitherBanner from './ui/DitherBanner';
import { loadingTick, metricUp, tinyTick } from '../lib/sounds';
import useUIStore from '../store/useUIStore';

const getKolkataTime = () =>
  new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
    .format(new Date())
    .toLowerCase();

const Hero = () => {
  const { isSoundEnabled, toggleSound } = useUIStore();
  const [kolkataTime, setKolkataTime] = useState<string>(getKolkataTime);
  const [githubFollowers, setGithubFollowers] = useState<number | null>(null);
  const [copiedTerminal, setCopiedTerminal] = useState(false);
  const [avatarTheme, setAvatarTheme] = useState<'logo' | 'avatar'>(() => {
    const saved = localStorage.getItem('avatar_theme');
    return (saved as 'logo' | 'avatar') || 'logo';
  });

  const handleThemeClick = () => {
    metricUp();
    setAvatarTheme((prev) => {
      const next = prev === 'logo' ? 'avatar' : 'logo';
      localStorage.setItem('avatar_theme', next);
      return next;
    });
  };

  const handleSoundToggle = () => {
    const willEnable = !isSoundEnabled;
    toggleSound();
    if (willEnable) tinyTick();
  };

  const handleCopyTerminal = () => {
    loadingTick();
    navigator.clipboard.writeText('npx codewithdhruba');
    setCopiedTerminal(true);
    setTimeout(() => setCopiedTerminal(false), 2000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setKolkataTime(getKolkataTime());
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetch('https://api.github.com/users/codewithdhruba01')
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data.followers === 'number') {
          setGithubFollowers(data.followers);
        }
      })
      .catch((err) => console.error('Failed to fetch GitHub followers:', err));
  }, []);

  const formatFollowers = (count: number | null) => {
    if (count === null) return '2.2k';
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  return (
    <section
      id="home"
      className="relative bg-background pt-20 md:pt-24 pb-6 md:pb-8"
    >
      <ScrollReveal className="max-w-[690px] mx-auto w-full px-6 flex flex-col">
        <div className="relative w-full rounded-xl overflow-hidden aspect-[13/5] sm:aspect-[3/1]">
          <DitherBanner />
          <div className="absolute inset-0 flex items-center justify-center p-4 z-10 pointer-events-none">
            <p className="font-serif italic text-white/95 text-center text-sm sm:text-base md:text-lg max-w-md md:max-w-xl leading-relaxed select-none">
              "Hanging with problem"
            </p>
          </div>
        </div>

        <div className="relative px-4 flex justify-between items-end -mt-12 md:-mt-14 z-10">
          <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-card shadow-md bg-muted">
            <motion.img
              src="/assets/avaterlogo.webp"
              alt="Dhrubaraj Pati"
              initial={false}
              animate={{
                opacity: avatarTheme === 'logo' ? 1 : 0,
                filter: avatarTheme === 'logo' ? 'blur(0px)' : 'blur(10px)',
                scale: avatarTheme === 'logo' ? 1 : 1.05,
              }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className={`absolute inset-0 w-full h-full object-cover ${
                avatarTheme === 'logo' ? 'pointer-events-auto z-10' : 'pointer-events-none z-0'
              }`}
              fetchPriority="high"
              loading="eager"
            />
            <motion.img
              src="/assets/Monochrome.webp"
              alt="Dhrubaraj Pati"
              initial={false}
              animate={{
                opacity: avatarTheme === 'avatar' ? 1 : 0,
                filter: avatarTheme === 'avatar' ? 'blur(0px)' : 'blur(10px)',
                scale: avatarTheme === 'avatar' ? 1 : 1.05,
              }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className={`absolute inset-0 w-full h-full object-cover ${
                avatarTheme === 'avatar' ? 'pointer-events-auto z-10' : 'pointer-events-none z-0'
              }`}
              fetchPriority="high"
              loading="eager"
            />
          </div>

          <div className="pb-2 md:pb-3 flex items-center gap-1.5 text-[15px] sm:text-sm font-hanken font-normal text-muted-foreground select-none">
            <span>Kolkata, IN</span>
            <span className="h-3.5 w-[1px] bg-border" aria-hidden="true" />
            <span className="tabular-nums">{kolkataTime}</span>
          </div>
        </div>

        {/* Name, Title, Buttons & Icons aligned vertically like reference layout */}
        <div className="mt-5 px-1">
          <h2 className="text-[28px] sm:text-2xl font-hanken font-bold tracking-tight text-foreground flex items-center gap-2">
            <span>Dhrubaraj Pati</span>
            <Tooltip>
              <TooltipTrigger>
                <button
                  onClick={handleCopyTerminal}
                  className="p-1 rounded-md text-muted-foreground hover:text-foreground transition-colors cursor-pointer flex items-center justify-center focus:outline-none"
                  aria-label="Copy npx codewithdhruba"
                >
                  <TerminalIcon size={22} className="stroke-current" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p>{copiedTerminal ? 'Copied npx codewithdhruba!' : 'npx codewithdhruba'}</p>
              </TooltipContent>
            </Tooltip>
          </h2>
          <p className="mt-1 font-hanken text-[16px] sm:text-[17px] leading-snug tracking-normal text-muted-foreground">
            engineer • developer • builder
          </p>

          {/* Action Button & Minimal Social Icons Row */}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-foreground text-background hover:bg-foreground/90 font-hanken font-medium text-[13px] transition-all duration-200 shadow-sm"
            >
              <img
                src={avatarTheme === 'logo' ? '/assets/avaterlogo.webp' : '/assets/Monochrome.webp'}
                alt="Avatar"
                className="w-4 h-4 rounded-full object-cover"
              />
              <span>About Me</span>
            </Link>

            <div className="flex items-center gap-1.5">
              <Tooltip>
                <TooltipTrigger>
                  <a
                    href="https://github.com/codewithdhruba01"
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => tinyTick()}
                    className="p-1 text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center justify-center cursor-pointer"
                    aria-label="GitHub"
                  >
                    <GithubIcon size="19" className="w-[19px] h-[19px] stroke-current" />
                  </a>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>GitHub {formatFollowers(githubFollowers)}</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger>
                  <a
                    href="https://x.com/codewithdhruba"
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => tinyTick()}
                    className="p-1 text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center justify-center cursor-pointer"
                    aria-label="X (Twitter)"
                  >
                    <XIcon size="17" className="w-[17px] h-[17px] fill-current" />
                  </a>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>X (Twitter) 117</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger>
                  <a
                    href="https://www.linkedin.com/in/dhrubaraj-pati/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => tinyTick()}
                    className="p-1 text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center justify-center cursor-pointer"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon size={19} className="w-[19px] h-[19px]" />
                  </a>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>LinkedIn 1.2K</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger>
                  <button
                    onClick={handleThemeClick}
                    className="p-1 text-muted-foreground hover:text-foreground transition-all duration-200 flex items-center justify-center cursor-pointer hover:rotate-45"
                    aria-label="Change Avatar Theme"
                  >
                    <Earth className="w-[19px] h-[19px]" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Change Avatar</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger>
                  <button
                    onClick={handleSoundToggle}
                    className="p-1 text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center justify-center cursor-pointer"
                    aria-label={isSoundEnabled ? 'Mute Sound' : 'Unmute Sound'}
                  >
                    {isSoundEnabled ? (
                      <Volume2 className="w-[19px] h-[19px]" />
                    ) : (
                      <VolumeX className="w-[19px] h-[19px]" />
                    )}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>{isSoundEnabled ? 'Sound On' : 'Sound Off'}</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </div>
        </div>

        {/* Bio Section */}
        <div className="mt-8 sm:mt-9 px-1 space-y-4 text-base sm:text-[15.5px] leading-relaxed font-hanken text-muted-foreground">
          <p>
            I&apos;m a{' '}
            <span className="text-foreground font-medium">22 Year old AI with Full-Stack Developer</span>{' '}
            building scalable, high-performance web applications with{' '}
            <a
              href="https://www.typescriptlang.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="w-[17px] h-[17px] rounded-[4px] bg-[#007acc] overflow-hidden inline-flex items-center justify-center align-middle -translate-y-[1px] mr-1.5 shadow-xs transition-transform duration-200 ease-out group-hover:-rotate-12 group-hover:scale-110">
                <TypeScript className="w-full h-full" />
              </span>TypeScript
            </a>
            ,{' '}
            <a
              href="https://nodejs.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="w-[17px] h-[17px] rounded-[4px] bg-[#16181D] border border-black/10 dark:border-white/10 inline-flex items-center justify-center align-middle -translate-y-[1px] mr-1.5 shadow-xs transition-transform duration-200 ease-out group-hover:-rotate-12 group-hover:scale-110">
                <NodeJs className="w-3 h-3" />
              </span>Node.js
            </a>
            , and{' '}
            <a
              href="https://nextjs.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="w-[17px] h-[17px] rounded-[4px] bg-white border border-black/10 dark:border-transparent inline-flex items-center justify-center align-middle -translate-y-[1px] mr-1.5 shadow-xs transition-transform duration-200 ease-out group-hover:-rotate-12 group-hover:scale-110">
                <NextJs className="w-3.5 h-3.5" />
              </span>Next.js
            </a>
            .
          </p>

          <p>
            From system architecture to shipped interface, I turn complex engineering challenges into intuitive, fast products with clean code and thoughtful details.
          </p>

          <p>
            I also write technical articles and contribute to open-source tools along the way.
            <br /> Say hi{' '}
            <a
              href="https://x.com/codewithdhruba"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => tinyTick()}
              className="group inline-flex items-center gap-1.5 text-base sm:text-[15.5px] font-normal text-foreground hover:text-foreground/65 no-underline transition-colors duration-200 mt-1"
            >
              <span>Twitter</span>
            </a>{' '}
            or read my {' '}
            <Link
              to="/resume"
              onMouseEnter={() => tinyTick()}
              className="group inline-flex items-center gap-1.5 text-base sm:text-[15.5px] font-normal text-foreground hover:text-foreground/65 no-underline transition-colors duration-200 mt-1"
            >
              <span>resume</span>
              <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 ease-out" />
            </Link>
          </p>

          <p>
            Open to impactful roles and collaborations.{' '}
            <Link
              to="/contact"
              onMouseEnter={() => tinyTick()}
              className="text-foreground font-medium underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
            >
              Let&apos;s talk.
            </Link>
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
};

export default Hero;
