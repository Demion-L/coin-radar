import { motion } from "framer-motion";

export default function CTASection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <motion.section 
      className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 pb-20 md:pb-[90px]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <motion.div 
        className="relative overflow-hidden rounded-2xl border border-[rgba(0,255,180,0.15)] bg-[rgba(0,255,180,0.04)] px-5 py-12 sm:px-8 sm:py-14 lg:px-[60px] lg:py-[72px] text-center"
        variants={itemVariants}
      >
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-cta-glow pointer-events-none"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut" as const
          }}
        />
        <motion.div 
          className="text-4xl mb-4"
          variants={itemVariants}
          animate={{ 
            y: [0, -10, 0],
            rotate: [0, 5, 0, -5, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut" as const
          }}
        >
          🐋
        </motion.div>
        <motion.h2 
          className="text-[26px] sm:text-[32px] lg:text-[48px] font-black tracking-[-1px] mb-4"
          variants={itemVariants}
        >
          Stop guessing.<br />Start <span className="text-[#00ffb4]">knowing</span>.
        </motion.h2>
        <motion.p 
          className="font-mono-custom text-sm text-neutral-300 max-w-[440px] mx-auto leading-loose mb-8"
          variants={itemVariants}
        >
          Join thousands of Solana traders using AI Whale Intelligence to make faster, sharper decisions backed by on-chain data.
        </motion.p>
        <motion.div 
          className="cta-row flex flex-col sm:flex-row gap-4 justify-center items-center"
          variants={containerVariants}
        >
          <motion.button 
            className="bg-linear-to-br from-[#00ffb4] to-[#00c8a0] text-black font-mono-custom text-xs font-bold tracking-wide px-7 py-4 rounded-xl cursor-pointer transition-all"
            variants={buttonVariants}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(0, 255, 180, 0.3)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            GET EARLY ACCESS
          </motion.button>
          <motion.button 
            className="bg-transparent text-white border border-white/15 font-mono-custom text-xs tracking-wide px-7 py-4 rounded-xl cursor-pointer transition-all"
            variants={buttonVariants}
            whileHover={{ 
              scale: 1.05,
              borderColor: "rgba(255, 255, 255, 0.4)",
              backgroundColor: "rgba(255, 255, 255, 0.05)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            READ THE DOCS
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
