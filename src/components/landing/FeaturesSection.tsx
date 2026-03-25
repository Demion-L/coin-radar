import { FEATURES } from "@/data/landingData";
import FeatureBlock from "./FeatureBlock";
import { motion } from "framer-motion";

export default function FeaturesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  const featureVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <motion.section 
      className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 pb-14 md:pb-[60px]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <motion.div className="text-center mb-11" variants={headerVariants}>
        <div className="font-mono-custom text-[10px] text-[#00ffb4] tracking-[3px] mb-3.5">CORE FEATURES</div>
        <h2 className="text-[26px] sm:text-[32px] lg:text-[42px] font-black tracking-[-0.5px]">
          Everything you need<br />to trade with clarity
        </h2>
      </motion.div>
      <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-5" variants={containerVariants}>
        {FEATURES.map((f, index) => (
          <motion.div key={f.number} variants={featureVariants} custom={index}>
            <FeatureBlock {...f} />
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
