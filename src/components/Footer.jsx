import React from 'react';
import styles from './Footer.module.css';

const navLinks = [
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Brands', href: '#brands' },
  { label: 'Contact', href: '#contact' },
];

function Footer() {
  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Upper Section */}
        <div className={styles.upper}>
          <div className={styles.brand}>
            <div className={styles.brandIcon}>R</div>
            <span className={styles.brandName}>
              Rohith <span className={styles.brandGold}>Mobiles</span>
            </span>
          </div>

          <nav className={styles.nav}>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={styles.navLink}
                onClick={(e) => handleSmoothScroll(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Bottom Section */}
        <div className={styles.bottom}>
          <div className={styles.address}>
            <svg
              className={styles.pinIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>
              Rohith Mobiles, Aladi, Tamil Nadu — 606115 | +91 95970 96421
            </span>
          </div>

          <p className={styles.copyright}>
            &copy; 2026 Rohith Mobiles. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
