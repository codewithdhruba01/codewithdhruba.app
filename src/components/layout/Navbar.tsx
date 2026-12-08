import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Search } from 'lucide-react';
import useUIStore from '../../store/useUIStore';
import useAppStore from '../../store/useAppStore';
import useThemeStore from '../../store/useThemeStore';
import ThemeSwitch from '../common/ThemeSwitch';

const Navbar = () => {
  const location = useLocation();
  const { isMobileMenuOpen, toggleMobileMenu, setMobileMenuOpen, setCommandPaletteOpen } = useUIStore();
  const { setActiveLink } = useAppStore();
  const { theme, toggleTheme } = useThemeStore();
  const isDark = theme === 'dark';

  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const isBlogContentPage = (location.pathname.startsWith('/blog/') && location.pathname !== '/blog') || location.pathname.startsWith('/thoughts/');

  // Track scroll progress for mobile bottom bar ring
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, progress)));
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Play click audio sound from public/Audio/
  const playClickSound = () => {
    const audio = new Audio('/Audio/link_sound.mp3');
    audio.volume = 0.1; // Lower volume for a very soft and pleasant click
    audio.play().catch((err) => console.log('Audio play blocked or failed:', err));
  };

  // Keyboard shortcut for command palette
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        setCommandPaletteOpen(true);
      }
      if (event.key === 'Escape') {
        setCommandPaletteOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleLocationChange = () => {
      setActiveLink(window.location.pathname);
    };

    window.addEventListener('popstate', handleLocationChange);

    handleLocationChange();

    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const navLinks = [
    { href: '/', text: 'Home' },
    { href: '/experience', text: 'Work' },
    { href: '/blog', text: 'Blog' },
    { href: '/photos', text: 'Gallery' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md transition-colors duration-200">
        <div className="max-w-[690px] mx-auto w-full px-6">
          <div className="flex justify-between items-center h-16">
            {/* Left: Logo & Links */}
            <div className="flex items-center gap-8">
              <div className="flex-shrink-0">
                <Link to="/" onClick={playClickSound}>
                  <img src="/assets/logo.png" alt="Logo" className="h-9 w-auto" />
                </Link>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-1 font-outfit text-sm">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => {
                      setActiveLink(link.href);
                      playClickSound();
                    }}
                    className="px-3 py-1.5 rounded-md transition-all duration-300 font-medium text-muted-foreground hover:text-foreground"
                  >
                    {link.text}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Side: Search, ThemeSwitch & Mobile Menu Trigger */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Desktop Search Button */}
              <div className="hidden md:flex items-center">
                <button
                  onClick={() => {
                    setCommandPaletteOpen(true);
                    playClickSound();
                  }}
                  className="pl-3.5 pr-1.5 py-1 rounded-xl bg-card border border-border hover:bg-accent transition-all duration-200 flex items-center gap-3 text-sm font-hanken font-medium shadow-sm"
                  title="Search (Ctrl+K)"
                >
                  <span className="text-muted-foreground">Search</span>
                  <span className="bg-muted text-muted-foreground text-[11px] px-2 py-0.5 rounded-md font-sans border border-border/40">
                    Ctrl+K
                  </span>
                </button>
              </div>

              {/* Theme Toggle Button */}
              <ThemeSwitch />

              {/* Mobile menu button (remains in the top navbar) */}
              <div className="md:hidden">
                <button
                  onClick={() => {
                    toggleMobileMenu();
                    playClickSound();
                  }}
                  className="p-1.5 rounded-lg text-foreground hover:text-foreground/80 focus:outline-none transition-transform duration-300 ease-in-out flex items-center justify-center"
                  aria-label="Toggle Menu"
                >
                  <i
                    className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} text-[22px] leading-none transition-transform duration-300 ease-in-out ${
                      isMobileMenuOpen ? 'rotate-90' : 'rotate-0'
                    }`}
                  ></i>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Navigation Dropdown (from top navbar) */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out border-b border-border/40 ${
              isMobileMenuOpen ? 'max-h-96 opacity-100 py-3' : 'max-h-0 opacity-0 py-0'
            }`}
          >
            <div className="px-2 space-y-1">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => {
                    setActiveLink(link.href);
                    setMobileMenuOpen(false);
                    playClickSound();
                  }}
                  className={`block px-3 py-2 rounded-md transition-all font-hind duration-300 transform text-muted-foreground hover:text-foreground hover:bg-accent ${
                    isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                  }`}
                  style={{
                    transitionDelay: isMobileMenuOpen ? `${index * 50}ms` : '0ms',
                  }}
                >
                  {link.text}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Floating Search Bar */}
      {!isBlogContentPage && (
        <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-max max-w-[calc(100vw-24px)] select-none pointer-events-auto">
          {/* Main Floating Capsule */}
          <div className="flex items-center gap-2.5 p-1.5 pr-3.5 rounded-full bg-white/95 dark:bg-[#121213]/95 border border-neutral-200 dark:border-[#27272A] backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.12)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.7)]">
            {/* Inner Search Pill */}
            <button
              onClick={() => {
                setCommandPaletteOpen(true);
                playClickSound();
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200/80 dark:bg-[#222225] dark:hover:bg-[#2A2A2E] transition-colors duration-200 cursor-pointer"
            >
              <Search
                className="w-3.5 h-3.5 text-neutral-500 dark:text-[#9A9AA0] shrink-0"
                strokeWidth={2.2}
              />
              <span className="text-[13px] font-hanken font-normal text-neutral-600 dark:text-[#9A9AA0] whitespace-nowrap">
                Ask me anything
              </span>
              <span className="hidden min-[350px]:flex items-center gap-1 ml-0.5 shrink-0">
                <kbd className="px-1.5 py-0.5 text-[10.5px] font-mono leading-none rounded-[5px] bg-white dark:bg-[#333337] text-neutral-600 dark:text-[#A1A1AA] border border-neutral-200/80 dark:border-white/5">
                  Ctrl
                </kbd>
                <kbd className="px-1.5 py-0.5 text-[10.5px] font-mono leading-none rounded-[5px] bg-white dark:bg-[#333337] text-neutral-600 dark:text-[#A1A1AA] border border-neutral-200/80 dark:border-white/5">
                  K
                </kbd>
              </span>
            </button>

            {/* Vertical Divider */}
            <div className="w-[1px] h-4 bg-neutral-200 dark:bg-[#2A2A2E] shrink-0" />

            {/* Right Action Icons */}
            <div className="flex items-center gap-2.5">
              {/* Theme Toggle */}
              <button
                onClick={(e) => {
                  toggleTheme(e);
                  playClickSound();
                }}
                className="p-1 text-neutral-600 hover:text-neutral-900 dark:text-[#B4B4BC] dark:hover:text-white transition-colors duration-200 flex items-center justify-center cursor-pointer"
                aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
              >
                {isDark ? (
                  <Sun className="w-[17px] h-[17px]" strokeWidth={1.9} />
                ) : (
                  <Moon className="w-[17px] h-[17px]" strokeWidth={1.9} />
                )}
              </button>

              {/* Circular Scroll Progress Ring */}
              <button
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  playClickSound();
                }}
                className="p-0.5 flex items-center justify-center cursor-pointer shrink-0 transition-transform active:scale-95"
                aria-label="Scroll to Top"
                title="Scroll to Top"
              >
                <svg className="w-[21px] h-[21px] -rotate-90" viewBox="0 0 24 24">
                  <circle
                    cx="12"
                    cy="12"
                    r="9.5"
                    className="stroke-neutral-200 dark:stroke-[#2D2D31]"
                    strokeWidth="2.8"
                    fill="transparent"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="9.5"
                    className="stroke-neutral-900 dark:stroke-[#E4E4E7] transition-all duration-200 ease-out"
                    strokeWidth="2.8"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 9.5}
                    strokeDashoffset={
                      2 * Math.PI * 9.5 - (Math.max(12, scrollProgress) / 100) * (2 * Math.PI * 9.5)
                    }
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
