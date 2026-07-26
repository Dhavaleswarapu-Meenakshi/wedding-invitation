import React from 'react';
import { motion } from 'framer-motion';
import { StarLotusEmblem } from '../UI/Ornaments';
import GoldDivider from '../UI/GoldDivider';
import './WeddingDetails.css';

// Thin Gold Outline SVG Icons (1.1px stroke, gold outline)
const GoldCalendarIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C89B47" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <circle cx="8" cy="14" r="1" fill="#C89B47" />
    <circle cx="12" cy="14" r="1" fill="#C89B47" />
    <circle cx="16" cy="14" r="1" fill="#C89B47" />
    <circle cx="8" cy="18" r="1" fill="#C89B47" />
    <circle cx="12" cy="18" r="1" fill="#C89B47" />
    <circle cx="16" cy="18" r="1" fill="#C89B47" />
  </svg>
);

const GoldClockIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C89B47" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <polyline points="12 6 12 12 15.5 15.5" />
    <circle cx="12" cy="12" r="1.5" fill="#C89B47" />
  </svg>
);

const GoldRingsIcon = () => (
  <svg width="52" height="48" viewBox="0 0 32 24" fill="none" stroke="#C89B47" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="13" r="7.5" />
    <circle cx="21" cy="13" r="7.5" />
    <path d="M11 5.5L12.5 3.5L11 2L9.5 3.5L11 5.5Z" fill="#C89B47" />
    <path d="M21 5.5L22.5 3.5L21 2L19.5 3.5L21 5.5Z" fill="#C89B47" />
  </svg>
);

const ColumnFlourish = () => (
  <svg width="80" height="10" viewBox="0 0 80 10" fill="none" className="column-flourish">
    <circle cx="40" cy="5" r="2" fill="#C89B47" />
    <circle cx="32" cy="5" r="1.5" fill="#C89B47" opacity="0.7" />
    <circle cx="48" cy="5" r="1.5" fill="#C89B47" opacity="0.7" />
    <line x1="10" y1="5" x2="26" y2="5" stroke="#C89B47" strokeWidth="0.8" />
    <line x1="54" y1="5" x2="70" y2="5" stroke="#C89B47" strokeWidth="0.8" />
  </svg>
);

export const WeddingDetails = () => {
  return (
    <section className="wedding-section" id="wedding">
      <div className="wedding-section-inner">
        {/* 1. Parents & Families Section (Inside Invitation Page Header) */}
        <motion.div
          className="parents-section-inside"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="parents-inside-heading">PARENTS & FAMILIES</span>

          <div className="parents-grid">
            {/* Bride Parents */}
            <div className="parents-card">
              <span className="parents-role-title">BRIDE</span>
              <span className="parents-relation">Daughter of</span>
              <div className="parents-names">
                Sri Dhavaleswarapu Brahmaji
                <br />
                Smt. Dhavaleswarapu Annapurna
              </div>
            </div>

            {/* Center Star Emblem */}
            <div className="parents-divider-star">✦</div>

            {/* Groom Parents */}
            <div className="parents-card">
              <span className="parents-role-title">GROOM</span>
              <span className="parents-relation">Son of</span>
              <div className="parents-names">
                Late Sri Mulagapati M.N.V.N Varma (Gopi)
                <br />
                Smt. Mulagapati Vanaja
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2. Wedding Event Header */}
        <motion.div
          className="wedding-header"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <svg width="40" height="2" viewBox="0 0 40 2" fill="none">
            <line x1="0" y1="1" x2="40" y2="1" stroke="#C89B47" strokeWidth="1" />
          </svg>
          <h2 className="wedding-title">WEDDING</h2>
          <svg width="40" height="2" viewBox="0 0 40 2" fill="none">
            <line x1="0" y1="1" x2="40" y2="1" stroke="#C89B47" strokeWidth="1" />
          </svg>
        </motion.div>

        {/* 3. Three Luxury Columns */}
        <div className="wedding-columns-grid">
          {/* Column 1: Date */}
          <motion.div
            className="wedding-column"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="wedding-icon-wrapper">
              <GoldCalendarIcon />
            </div>
            <span className="wedding-col-subtitle">THURSDAY</span>
            <span className="wedding-col-main">20 August 2026</span>
            <ColumnFlourish />
          </motion.div>

          {/* Column 2: Time / Muhurtham */}
          <motion.div
            className="wedding-column"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="wedding-icon-wrapper">
              <GoldClockIcon />
            </div>
            <span className="wedding-col-main">10:40 PM</span>
            <span className="wedding-col-caption">MUHURTHAM</span>
            <ColumnFlourish />
          </motion.div>

          {/* Column 3: Blessing */}
          <motion.div
            className="wedding-column"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="wedding-icon-wrapper">
              <GoldRingsIcon />
            </div>
            <span className="wedding-col-caption">A NEW BEGINNING</span>
            <span className="wedding-col-subcaption">A LIFETIME OF LOVE</span>
            <ColumnFlourish />
          </motion.div>
        </div>

        {/* Horizontal Line Separator */}
        <div className="reception-divider-line" />

        {/* 4. Reception Block */}
        <motion.div
          className="reception-block"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="reception-icon">
            <StarLotusEmblem />
          </div>
          <h3 className="reception-title">RECEPTION</h3>
          <p className="reception-date">THURSDAY, 20TH AUGUST 2026</p>
          <p className="reception-time">FROM 12:00 NOON ONWARDS AT MARRIAGE VENUE</p>
          <div style={{ marginTop: '0.8rem' }}>
            <ColumnFlourish />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WeddingDetails;
