import React from 'react';
import { motion } from 'framer-motion';
import { TopEmblem, HeartLotusDivider } from '../UI/Ornaments';
import GoldDivider from '../UI/GoldDivider';
import './ClosingCard.css';

export const ClosingCard = () => {
  return (
    <section className="closing-section" id="closing">
      <div className="closing-container">
        <motion.div
          className="closing-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <TopEmblem style={{ marginBottom: '0.8rem' }} />

          {/* Invitation Closing Quote */}
          <p className="closing-quote">
            "We eagerly await your gracious presence and blessings."
          </p>

          <GoldDivider maxWidth="200px" margin="0.6rem auto 1rem auto" />

          {/* Warm Regards */}
          <span className="closing-regards-title">WITH WARM REGARDS</span>

          <div className="closing-families">
            <span>Dhavaleswarapu Family</span>
            <span className="closing-star">✦</span>
            <span>Mulagapati Family</span>
          </div>

          <div className="closing-flourish-bottom">
            <HeartLotusDivider />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ClosingCard;
