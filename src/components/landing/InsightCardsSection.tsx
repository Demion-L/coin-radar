import InsightCard from "./InsightCard";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const
    }
  },
};

export default function InsightCardsSection() {
  return (
    <motion.section 
      className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 pb-14"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <motion.div variants={itemVariants}>
          <InsightCard icon="🐋" title="Whale Wallets" value="3 Active"   sub="↑ Accumulating" color="#00ffb4" />
        </motion.div>
        <motion.div variants={itemVariants}>
          <InsightCard icon="⚠️" title="Risk Score"   value="67 / 100"   sub="Medium-High"     color="#f0c040" />
        </motion.div>
        <motion.div variants={itemVariants}>
          <InsightCard icon="💧" title="Liquidity"    value="$840K"       sub="↓ Dropping"      color="#ff4d6d" />
        </motion.div>
        <motion.div variants={itemVariants}>
          <InsightCard icon="📊" title="Concentration" value="18% / 6h"  sub="Supply absorbed" color="#00c8ff" />
        </motion.div>
      </div>
    </motion.section>
  );
}
