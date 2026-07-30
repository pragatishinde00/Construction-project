import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Menu, X, Sun, Moon } from 'lucide-react';
import { NexBuildLogo } from '../common/NexBuildLogo';
import { useTheme } from '../../context/ThemeContext';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from 'framer-motion';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#hero' },
  { id: 'features', label: 'Features', href: '#how-it-works' },
  { id: 'solutions', label: 'Solutions', href: '#intelligence' },
  { id: 'pricing', label: 'Pricing', href: '#cta' },
  { id: 'copilot', label: 'AI Copilot', href: '/app/designer' },
  { id: 'dashboard', label: 'Dashboard', href: '/app' },
];

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (latest > 20) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }

    const previous = scrollY.getPrevious() ?? 0;
    const direction = latest - previous;

    if (latest < 250) {
      setVisible(true);
    } else {
      if (direction < 0) {
        setVisible(true);
      } else if (direction > 0) {
        setVisible(false);
      }
    }
  });

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none w-full">
      <AnimatePresence mode="wait">
        <motion.nav
          className="pointer-events-auto flex items-center justify-between px-6 sm:px-8 md:px-12 py-3.5 sm:py-4"
          initial={{ opacity: 1, y: 0 }}
          animate={{
            width: scrolled ? '90%' : '100%',
            maxWidth: scrolled ? '1400px' : '100%',
            y: visible ? (scrolled ? 16 : 0) : -100,
            opacity: visible ? 1 : 0,
            borderRadius: scrolled ? '36px' : '0px',
            backgroundColor: scrolled
              ? theme === 'dark'
                ? 'rgba(11, 23, 18, 0.92)'
                : 'rgba(255, 255, 255, 0.88)'
              : 'rgba(255, 255, 255, 0)',
            borderColor: scrolled
              ? theme === 'dark'
                ? 'rgba(139, 182, 158, 0.2)'
                : 'rgba(24, 34, 27, 0.12)'
              : 'rgba(24, 34, 27, 0)',
            borderWidth: scrolled ? '1px' : '0px',
            boxShadow: scrolled ? '0 12px 35px rgba(0, 0, 0, 0.15)' : 'none',
          }}
          transition={{
            y: { type: 'spring', stiffness: 220, damping: 26 },
            width: { type: 'spring', stiffness: 220, damping: 28 },
            maxWidth: { type: 'spring', stiffness: 220, damping: 28 },
            borderRadius: { type: 'spring', stiffness: 220, damping: 28 },
            opacity: { duration: 0.2 },
            backgroundColor: { duration: 0.3 },
            borderColor: { duration: 0.3 },
          }}
          style={{
            backdropFilter: scrolled ? 'blur(24px)' : 'none',
            WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
            borderStyle: 'solid',
          }}
        >
          {/* LEFT — NexBuild Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shadow-md shadow-[#2E5A44]/20 group-hover:scale-105 transition-transform overflow-hidden border border-[#10271D]/10">
              <NexBuildLogo size={32} />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-heading font-extrabold text-lg tracking-tight text-[#10271D] dark:text-white">
                NexBuild
              </span>
              <span className="text-[10px] uppercase font-mono font-semibold tracking-wider px-1.5 py-0.5 rounded bg-[#2E5A44]/10 text-[#2E5A44] dark:bg-[#8BB69E]/20 dark:text-[#8BB69E] border border-[#2E5A44]/20">
                AI
              </span>
            </div>
          </Link>

          {/* CENTER — Nav Links */}
          <ul
            className="hidden md:flex items-center gap-1 text-xs font-semibold tracking-wide text-[#3F5A4C] dark:text-white/80"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {NAV_LINKS.map((link) => {
              const isExternal = link.href.startsWith('/app');
              return (
                <li
                  key={link.id}
                  className="relative px-3.5 py-2 cursor-pointer"
                  onMouseEnter={() => setHoveredNav(link.id)}
                >
                  {hoveredNav === link.id && (
                    <motion.div
                      layoutId="navHover"
                      className="absolute inset-0 rounded-full bg-[#2E5A44]/10 dark:bg-white/10 border border-[#2E5A44]/20 dark:border-white/20"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                    />
                  )}
                  {isExternal ? (
                    <Link
                      to={link.href}
                      className="relative z-10 text-[#3F5A4C] dark:text-white/80 hover:text-[#10271D] dark:hover:text-white font-medium transition-colors"
                    >
                      <span>{link.label}</span>
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="relative z-10 text-[#3F5A4C] dark:text-white/80 hover:text-[#10271D] dark:hover:text-white font-medium transition-colors"
                    >
                      <span>{link.label}</span>
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          {/* RIGHT — Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-[#10271D]/15 dark:border-white/15 text-[#3F5A4C] dark:text-white/80 hover:text-[#10271D] dark:hover:text-white hover:bg-[#FAFBF7] dark:hover:bg-white/10 transition-all cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#2D6A4F]" />}
            </button>

            <Link
              to="/login"
              className="text-xs font-semibold text-[#3F5A4C] dark:text-white/80 hover:text-[#10271D] dark:hover:text-white transition-colors px-2 py-1"
            >
              Log In
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-semibold text-xs tracking-wide shadow-md shadow-[#2E5A44]/20 hover:scale-[1.02] transition-all flex items-center gap-1.5 group"
            >
              <span>Sign Up</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#10271D] dark:text-white p-2 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </motion.nav>
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 12, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute top-16 left-4 right-4 md:hidden p-6 rounded-3xl bg-white/95 dark:bg-[#10271D]/95 border border-[#10271D]/10 dark:border-white/10 backdrop-blur-2xl pointer-events-auto flex flex-col gap-4 text-center shadow-2xl"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#10271D] dark:text-white py-2 border-b border-[#10271D]/5 dark:border-white/5 font-semibold text-sm hover:text-[#2E5A44] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={toggleTheme}
                className="px-4 py-2 rounded-xl border border-[#10271D]/15 dark:border-white/15 text-xs font-mono font-bold text-[#10271D] dark:text-white flex items-center gap-2"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#2D6A4F]" />}
                <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>
            <div className="flex flex-col gap-2 mt-2">
              <Link
                to="/signup"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 rounded-2xl bg-[#2E5A44] text-white font-semibold text-xs font-mono flex items-center justify-center gap-2 shadow-md"
              >
                Sign Up Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2 text-[#3F5A4C] dark:text-white/80 font-semibold text-xs text-center"
              >
                Log In to Workspace
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
