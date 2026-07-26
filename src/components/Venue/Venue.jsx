import React from 'react';
import { motion } from 'framer-motion';
import { StarLotusEmblem } from '../UI/Ornaments';
import GoldDivider from '../UI/GoldDivider';
import './Venue.css';

const GoldMapPinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const Venue = () => {
  const mapUrl = 'https://maps.google.com/?q=J+Convention+ASR+Nagar+Vizianagaram';

  return (
    <section className="venue-section" id="venue">
      <div className="venue-container">
        <motion.div
          className="venue-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="venue-card-border-inner" />
          
          <StarLotusEmblem className="venue-emblem" />
          
          <h3 className="venue-subtitle">THE VENUE</h3>
          
          <h2 className="venue-name">J Convention</h2>
          
          <GoldDivider maxWidth="160px" margin="0.8rem auto 1.5rem auto" />
          
          <p className="venue-address">
            HP Petrol Bunk Back Side,
            <br />
            Phool Baugh Road to Nellimarla Main Rd,
            <br />
            ASR Nagar, Vizianagaram,
            <br />
            Andhra Pradesh
          </p>

          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="venue-map-btn"
          >
            <GoldMapPinIcon />
            View on Google Maps
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Venue;
