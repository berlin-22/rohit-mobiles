import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Brands', href: '#brands' },
  { label: 'Why Us', href: '#why-us' },
];

const SCROLL_THRESHOLD = 40;

/* ── Framer Motion variants ── */
const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const panelVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  },
  exit: {
    x: '100%',
    transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
  },
};

const linkVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.08 * i, duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  /* ── Scroll listener ── */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
    };

    handleScroll(); // set initial state
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ── Lock body scroll when mobile menu is open ── */
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  /* ── Smooth-scroll to section ── */
  const handleNavClick = useCallback(
    (e, href) => {
      e.preventDefault();
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setMobileOpen(false);
    },
    []
  );

  return (
    <nav
      className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ''}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className={styles.navInner}>
        {/* ── Brand ── */}
        <a href="#" className={styles.brand} aria-label="Rohith Mobiles — Home">
          <span className={styles.logoMark} aria-hidden="true">
            R
          </span>
          <span className={styles.brandText}>
            Rohith{' '}
            <span className={styles.brandGold}>Mobiles</span>
          </span>
        </a>

        {/* ── Desktop links ── */}
        <div className={styles.desktopNav}>
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className={styles.navLink}
              onClick={(e) => handleNavClick(e, href)}
            >
              {label}
            </a>
          ))}

          <a
            href="#contact"
            className={styles.ctaButton}
            onClick={(e) => handleNavClick(e, '#contact')}
            aria-label="Contact us"
          >
            Contact Us
          </a>
        </div>

        {/* ── Hamburger (mobile) ── */}
        <button
          className={`${styles.hamburger} ${mobileOpen ? styles.hamburgerOpen : ''}`}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
        >
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
        </button>
      </div>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className={styles.mobileOverlay}
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Slide-in panel */}
            <motion.div
              id="mobile-nav-panel"
              className={styles.mobilePanel}
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              role="dialog"
              aria-label="Mobile navigation menu"
            >
              {NAV_LINKS.map(({ label, href }, i) => (
                <motion.a
                  key={href}
                  href={href}
                  className={styles.mobileNavLink}
                  onClick={(e) => handleNavClick(e, href)}
                  variants={linkVariants}
                  initial="hidden"
                  animate="visible"
                  custom={i}
                >
                  {label}
                </motion.a>
              ))}

              <motion.a
                href="#contact"
                className={styles.mobileCta}
                onClick={(e) => handleNavClick(e, '#contact')}
                variants={linkVariants}
                initial="hidden"
                animate="visible"
                custom={NAV_LINKS.length}
                aria-label="Contact us"
              >
                Contact Us
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
