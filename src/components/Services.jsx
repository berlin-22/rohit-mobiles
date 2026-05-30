import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Services.module.css';

import imgBajaj from '../assets/images/bajaj.jpeg';

const RepairIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

const StoreIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const HandshakeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const services = [
  {
    icon: <RepairIcon />,
    title: 'Mobile Repairs',
    description: 'Display change, battery change & comprehensive mobile services',
  },
  {
    icon: <StoreIcon />,
    title: 'Multi-Brand Store',
    description: 'All top brands under one roof',
  },
  {
    icon: <img src={imgBajaj} alt="Bajaj Finserv EMI" className={styles.imageIcon} />,
    title: 'Bajaj Finserv EMI',
    description: 'Easy EMI options available on all major smartphones and appliances.',
  },
  {
    icon: <ShieldIcon />,
    title: 'After-Sales Support',
    description: 'Reliable post-purchase assistance',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

function ServiceCard({ icon, title, description }) {
  return (
    <motion.div className={styles.card} variants={itemVariants} whileHover={{ y: -8 }}>
      <div className={styles.iconBox}>
        <span className={styles.icon} role="img" aria-label={title}>
          {icon}
        </span>
      </div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{description}</p>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="services" className={styles.section} ref={ref}>

      <motion.div
        className={styles.grid}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {services.map((svc) => (
          <ServiceCard key={svc.title} {...svc} />
        ))}
      </motion.div>
    </section>
  );
}
