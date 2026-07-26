import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { calculateTimeLeft } from '../../utilities/countdownUtils';
import GoldDivider from '../UI/GoldDivider';
import './Countdown.css';

export const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDigit = (num) => String(num).padStart(2, '0');

  return (
    <section className="countdown-section" id="countdown">
      <div className="countdown-inner">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="countdown-subtitle">COUNTDOWN TO THE CELEBRATION</span>
          <h3 className="countdown-title">Awaiting The Auspicious Moment</h3>
          <GoldDivider maxWidth="150px" margin="0.4rem auto 1.2rem auto" />
        </motion.div>

        <motion.div
          className="countdown-grid"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {/* Days */}
          <div className="countdown-unit">
            <span className="countdown-digit">{formatDigit(timeLeft.days)}</span>
            <span className="countdown-label">Days</span>
          </div>

          <span className="countdown-divider">|</span>

          {/* Hours */}
          <div className="countdown-unit">
            <span className="countdown-digit">{formatDigit(timeLeft.hours)}</span>
            <span className="countdown-label">Hours</span>
          </div>

          <span className="countdown-divider">|</span>

          {/* Minutes */}
          <div className="countdown-unit">
            <span className="countdown-digit">{formatDigit(timeLeft.minutes)}</span>
            <span className="countdown-label">Minutes</span>
          </div>

          <span className="countdown-divider">|</span>

          {/* Seconds */}
          <div className="countdown-unit">
            <span className="countdown-digit">{formatDigit(timeLeft.seconds)}</span>
            <span className="countdown-label">Seconds</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Countdown;
