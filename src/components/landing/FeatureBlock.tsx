import { useState } from "react";
import type { FeatureBlockProps } from "@/types/landing";
import { motion } from "framer-motion";

export default function FeatureBlock({ number, title, desc, tags }: FeatureBlockProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" as const }}
      whileHover={{ 
        y: -8,
        transition: { type: "spring", stiffness: 300, damping: 20 }
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={`relative overflow-hidden rounded-2xl p-6 border transition-all duration-300 cursor-pointer
        ${hovered ? "border-[rgba(0,255,180,0.3)] bg-[rgba(0,255,180,0.04)]" : "border-white/[0.06] bg-transparent"}
      `}
    >
      <motion.span 
        className="feature-ghost-num"
        animate={{
          opacity: hovered ? 0.3 : 0.1,
        }}
        transition={{ duration: 0.1 }}
      >
        {number}
      </motion.span>
      <motion.div 
        className="font-mono-custom text-[11px] text-[#00ffb4] tracking-[2px] mb-2.5"
        animate={{
          x: hovered ? 2 : 0,
          color: hovered ? "#00ffb4" : "#00ffb4"
        }}
        transition={{ duration: 0.2 }}
      >
        0{number}
      </motion.div>
      <motion.div 
        className="font-display text-xl font-bold text-white mb-2.5"
        animate={{
          x: hovered ? 2 : 0
        }}
        transition={{ duration: 0.2, delay: 0.05 }}
      >
        {title}
      </motion.div>
      <div className="font-mono-custom text-sm text-neutral-300 leading-relaxed mb-4">{desc}</div>
      <motion.div 
        className="flex flex-wrap gap-1.5"
        animate={{
          y: hovered ? -2 : 0
        }}
        transition={{ duration: 0.2, delay: 0.1 }}
      >
        {tags.map((tag, index) => (
          <motion.span
            key={tag}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: 1, 
              scale: hovered ? 1.05 : 1,
              backgroundColor: hovered ? "rgba(0,255,180,0.12)" : "rgba(0,255,180,0.08)"
            }}
            transition={{ 
              duration: 0.2, 
              delay: hovered ? index * 0.05 : 0 
            }}
            className="font-mono-custom text-[10px] text-[#00ffb4] bg-[rgba(0,255,180,0.08)] border border-[rgba(0,255,180,0.2)] rounded-full px-2.5 py-1"
          >
            {tag}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}
