import { useRef, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Products.module.css';

import imgSmartphone from '../assets/images/smartphone.jpeg';
import imgHeadphones from '../assets/images/headphones.jpeg';
import imgAppliances from '../assets/images/appliances.jpeg';
import imgAccessories from '../assets/images/accessories.jpeg';

/* ── Product data ── */
const products = [
  {
    icon: <img src={imgSmartphone} alt="Smartphones" className={styles.productImg} />,
    title: 'Smartphones',
    desc: 'Explore the latest smartphones from Samsung, Oppo, Vivo, Xiaomi, and Realme — all at the best prices with genuine warranty and after-sales support.',
  },
  {
    icon: <img src={imgHeadphones} alt="Mobile Accessories" className={styles.productImg} />,
    title: 'Head Phones',
    desc: 'Premium cases, fast chargers, USB cables, power banks, and earphones — everything you need to complement your device, all under one roof.',
  },
  {
    icon: <img src={imgAppliances} alt="Home Appliances" className={styles.productImg} />,
    title: 'Home Appliances',
    desc: 'Upgrade your home with LED TVs, Smart TVs, and Refrigerators from trusted brands — delivered, installed, and backed by full manufacturer warranty.',
  },
  {
    icon: <img src={imgAccessories} alt="Premium Accessories" className={styles.productImg} />,
    title: 'Mobile Accessories',
    desc: 'Find the perfect match for your devices with our wide range of premium cases, screen protectors, smartwatches, and audio gear.',
  },
];

/* ── Animation variants ── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.88, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

/* ── 3D Tilt Card ── */
function TiltCard({ icon, title, desc, index }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [lightPos, setLightPos] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = useCallback((e) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    /* Normalise to ‑0.5 … 0.5 */
    const normX = x / rect.width - 0.5;
    const normY = y / rect.height - 0.5;

    /* Max 12° rotation */
    const rotateY = normX * 12;
    const rotateX = -normY * 12;

    setTilt({ rotateX, rotateY });
    setLightPos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setIsHovering(false);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
  }, []);

  return (
    <motion.div className={styles.cardWrapper} variants={cardVariants}>
      <div
        ref={cardRef}
        className={styles.card}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: isHovering
            ? 'transform 0.1s ease-out'
            : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >

        <div className={styles.iconArea}>
          <span className={styles.icon} role="img" aria-label={title}>
            {icon}
          </span>
        </div>

        <div className={styles.cardBody}>
          <h3 className={styles.cardTitle}>{title}</h3>
          <p className={styles.cardDesc}>{desc}</p>
          <a href="#contact" className={styles.visitLink}>
            Visit Store
          </a>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Products Section ── */
function Products() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="products" className={styles.section} ref={sectionRef}>
      <div className={styles.container}>
        {/* Header */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className={styles.label}>OUR PRODUCTS</span>
          <h2 className={styles.title}>What We Offer</h2>
          <p className={styles.subtitle}>
            From the latest smartphones to essential accessories and home
            appliances — discover everything you need at Rohith Mobiles.
          </p>
        </motion.div>

        {/* Card grid */}
        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {products.map((product, index) => (
            <TiltCard key={product.title} {...product} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Products;
