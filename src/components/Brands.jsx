import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Brands.module.css';

import brand1 from '../assets/brand-logo/brand1.jpeg';
import brand2 from '../assets/brand-logo/brand2.jpeg';
import brand3 from '../assets/brand-logo/brand3.jpeg';
import brand4 from '../assets/brand-logo/brand4.jpeg';
import brand5 from '../assets/brand-logo/brand5.jpeg';

const brands = [
  {
    name: 'Samsung',
    logo: brand1,
  },
  {
    name: 'Oppo',
    logo: brand2,
  },
  {
    name: 'Vivo',
    logo: brand3,
  },
  {
    name: 'Xiaomi',
    logo: brand4,
  },
  {
    name: 'Realme',
    logo: brand5,
  },
];

const sectionVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

const headerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

function BrandTile({ brand, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className={styles.tile}
      variants={cardVariants}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{
        y: -10,
        rotateX: 5,
        scale: 1.04,
        transition: { duration: 0.3, ease: 'easeOut' },
      }}
      style={{ perspective: 800 }}
    >
      <div className={`${styles.tileInner} ${isHovered ? styles.tileHovered : ''}`}>
        <div className={styles.logoWrap}>
          <img
            src={brand.logo}
            alt={`${brand.name} logo`}
            className={`${styles.logo} ${isHovered ? styles.logoBright : ''}`}
            loading="lazy"
          />
        </div>
        <p className={styles.brandName}>{brand.name}</p>
      </div>

      {/* Hover glow overlay */}
      <div className={`${styles.glowBorder} ${isHovered ? styles.glowActive : ''}`} />
    </motion.div>
  );
}

export default function Brands() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="brands" className={styles.section} ref={sectionRef}>
      <div className={styles.container}>
        {/* Section Header */}
        <motion.div
          className={styles.header}
          variants={headerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <span className={styles.label}>TRUSTED BRANDS</span>
          <h2 className={styles.title}>Brands We Carry</h2>
          <p className={styles.subtitle}>
            Authorized dealers of India's most loved smartphone brands — genuine
            products, official warranty, and unbeatable prices.
          </p>
        </motion.div>

        {/* Brand Grid */}
        <motion.div
          className={styles.grid}
          variants={sectionVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {brands.map((brand, i) => (
            <BrandTile key={brand.name} brand={brand} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
