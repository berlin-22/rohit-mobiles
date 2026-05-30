import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import styles from './Contact.module.css';

const PhoneIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const MapPinIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const contactDetails = [
  {
    icon: <PhoneIcon />,
    label: 'Phone',
    value: '+91 95970 96421',
    href: 'tel:+919597096421',
  },
  {
    icon: <MapPinIcon />,
    label: 'Address',
    value: 'Aladi, Tamil Nadu — 606115',
  },
  {
    icon: <ClockIcon />,
    label: 'Working Hours',
    value: 'Mon–Sat: 9AM–9PM | Sun: 10AM–6PM',
  },
];

const whatsappSVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

function ContactDetailRow({ icon, label, value, href, index }) {
  const content = (
    <>
      <div className={styles.detailIcon}>
        <span>{icon}</span>
      </div>
      <div className={styles.detailText}>
        <span className={styles.detailLabel}>{label}</span>
        <span className={styles.detailValue}>{value}</span>
      </div>
    </>
  );

  return (
    <motion.div
      className={styles.detailRow}
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, delay: 0.2 + index * 0.12, ease: 'easeOut' }}
    >
      {href ? (
        <a href={href} className={styles.detailLink}>
          {content}
        </a>
      ) : (
        content
      )}
    </motion.div>
  );
}

function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section id="contact" className={styles.section} ref={sectionRef}>
      <div className={styles.container}>
        {/* Left Column — Contact Details */}
        <motion.div
          className={styles.leftColumn}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h2 className={styles.heading}>Get In Touch</h2>
          <p className={styles.subtitle}>
            Walk into our store or reach out — we're always happy to help you
            find the perfect device at the best price.
          </p>

          <div className={styles.detailsList}>
            {contactDetails.map((detail, index) => (
              <ContactDetailRow key={detail.label} {...detail} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Right Column — WhatsApp CTA */}
        <motion.div
          className={styles.rightColumn}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
        >
          <div className={styles.whatsappCard}>
            <h3 className={styles.whatsappHeading}>Prefer WhatsApp?</h3>
            <p className={styles.whatsappSubtitle}>
              Drop us a message and get quick responses on availability, prices
              & the latest offers.
            </p>

            <a
              href="https://wa.me/919597096421?text=Hi%20Rohith%20Mobiles%2C%20I%20would%20like%20to%20enquire%20about%20your%20products."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappButton}
            >
              {whatsappSVG}
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
