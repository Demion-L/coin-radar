import AIInsightDemo from "./AIInsightDemo";
import { motion } from "framer-motion";

export default function AIDemoSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const leftVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  const featureVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <motion.section 
      className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-14 md:py-[60px]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-[60px] items-center">
        <motion.div variants={leftVariants}>
          <div className="font-mono-custom text-[10px] text-[#00ffb4] tracking-[3px] mb-3.5">AI INTELLIGENCE LAYER</div>
          <h2 className="text-[28px] sm:text-[34px] lg:text-[42px] font-black leading-tight tracking-[-0.5px] mb-4">
            Data that<br /><span className="text-[#00ffb4]">explains itself</span>
          </h2>
          <p className="font-mono-custom text-md text-neutral-200 leading-loose mb-6">
            Instead of drowning in charts, our AI translates raw on-chain activity into plain-language intelligence.
            Understand <span className="text-neutral-400">why</span> the market is moving, not just that it is.
          </p>
          <motion.div className="flex flex-col gap-3">
            {[
              ["🧠", "AI-generated explanations in plain language"],
              ["🔮", "Scenario-based outcomes, not hollow predictions"],
              ["🤖", "Self-learning feedback loop improves over time"],
            ].map(([icon, text], index) => (
              <motion.div 
                key={text} 
                className="flex gap-2.5 items-start"
                variants={featureVariants}
                custom={index}
              >
                <motion.span 
                  className="text-base"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {icon}
                </motion.span>
                <span className="font-mono-custom text-sm text-neutral-400 leading-relaxed">{text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
        <motion.div variants={rightVariants}>
          <AIInsightDemo />
        </motion.div>
      </div>
    </motion.section>
  );
}
