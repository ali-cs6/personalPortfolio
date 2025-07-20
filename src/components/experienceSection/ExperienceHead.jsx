import React from "react";
import { motion } from "framer-motion";
import { fadesIn } from "../../framerMotion/variants.js";

function ExperienceHead() {
  return (
    <div>
      <motion.h2
        variants={fadesIn("down", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }} // Animate on every view, trigger at start
        className="text-5xl md:text-6xl text-center text-cyan mt-30 mb-10"
      >
        Experience
      </motion.h2>
    </div>
  );
}

export default ExperienceHead;
