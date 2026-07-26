import React from "react";
import { motion } from "framer-motion";
import "./Hero.css";

import monogramImg from "../../assets/monogram.png";
import { TopEmblem } from "../UI/Ornaments";

const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const Hero = () => {
  return (
    <section className="hero-section" id="hero">
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="hero-monogram-wrapper"
          variants={itemVariants}
        >
          <img
            src={monogramImg}
            alt="Wedding Monogram"
            className="hero-monogram"
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <TopEmblem className="hero-top-ornament" />
        </motion.div>

        <motion.p
          className="hero-blessings-top"
          variants={itemVariants}
        >
          WITH THE BLESSINGS OF THE ALMIGHTY
        </motion.p>

        <motion.h3
          className="hero-families-lead"
          variants={itemVariants}
        >
          The Dhavaleswarapu &amp; Mulagapati Families
        </motion.h3>

        <motion.p
          className="hero-invite-line"
          variants={itemVariants}
        >
          CORDIALLY INVITE YOU TO CELEBRATE THE WEDDING OF
        </motion.p>

        <motion.div
          className="hero-names-wrapper"
          variants={itemVariants}
        >
          <div className="hero-person">
            <h1 className="hero-fullname">
              Dhavaleswarapu Usha Rani
            </h1>
          </div>

          <div className="hero-divider">
            <span className="divider-line"></span>

            <span className="hero-and">&</span>

            <span className="divider-line"></span>
          </div>

          <div className="hero-person">
            <h1 className="hero-fullname">
              Mulagapati Karthik Varma
            </h1>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;