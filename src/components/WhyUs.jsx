import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './WhyUs.module.css';

const values = [
  {
    number: '01',
    title: '100% Genuine Products',
    description:
      'Every device we sell comes with full manufacturer warranty and authenticity guarantee. No refurbished, no duplicates — only brand-new, sealed products you can trust.',
  },
  {
    number: '02',
    title: 'Best Local Pricing',
    description:
      'We offer the most competitive pricing in town with exclusive festive deals, seasonal offers, and generous exchange programs that put more value back in your hands.',
  },
  {
    number: '03',
    title: 'Dedicated Support',
    description:
      'Our relationship doesn\'t end at the sale. Enjoy reliable post-purchase support — just give us a call or visit our store anytime for assistance, setup help, or guidance.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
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

function ValueCard({ number, title, description }) {
  return (
    <motion.div className={styles.card} variants={cardVariants}>
      <span className={styles.accentLine} aria-hidden="true" />
      <span className={styles.bgNumber} aria-hidden="true">
        {number}
      </span>
      <div className={styles.cardContent}>
        <span className={styles.number}>{number}</span>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDescription}>{description}</p>
      </div>
    </motion.div>
  );
}

export default function WhyUs() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="why-us" className={styles.section} ref={sectionRef}>
      <div className={styles.container}>
        {/* Header */}
        <motion.div
          className={styles.header}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          <motion.span className={styles.label} variants={headerVariants}>
            WHY ROHITH MOBILES
          </motion.span>
          <motion.h2 className={styles.title} variants={headerVariants}>
            Why Customers Trust Us
          </motion.h2>
          <motion.p className={styles.subtitle} variants={headerVariants}>
            For years, we&apos;ve built our reputation on honesty, quality, and
            genuine care for every customer who walks through our doors.
          </motion.p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className={styles.grid}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
        >
          {values.map((item) => (
            <ValueCard key={item.number} {...item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
