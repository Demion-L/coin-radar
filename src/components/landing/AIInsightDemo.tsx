import { useState, useEffect } from "react";
import { AI_LINES } from "@/data/landingData";
import { motion } from "framer-motion";

export default function AIInsightDemo() {
  const [visible, setVisible] = useState<number[]>([]);
  const [currentCommand, setCurrentCommand] = useState("");
  const fullCommand = "analyze --token POPCAT";
  
  useEffect(() => {
    // Typewriter effect for command
    let commandIndex = 0;
    const commandInterval = setInterval(() => {
      if (commandIndex <= fullCommand.length) {
        setCurrentCommand(fullCommand.slice(0, commandIndex));
        commandIndex++;
      } else {
        clearInterval(commandInterval);
        // Start showing AI lines after command is typed
        AI_LINES.forEach((line, i) => {
          setTimeout(() => setVisible((v) => [...v, i]), (line.delay + 0.5) * 1000);
        });
      }
    }, 100);

    return () => clearInterval(commandInterval);
  }, []);

  return (
    <motion.div 
      className="relative overflow-hidden rounded-2xl p-6 bg-[#0a0a0a] border border-[rgba(0,255,180,0.2)] font-mono-custom"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" as const }}
    >
      <div className="top-line-terminal absolute top-0 left-0 right-0 h-px" />
      {/* Window dots */}
      <div className="flex items-center gap-1.5 mb-4">
        <div className="w-2.5 h-2.5 rounded-full bg-rose-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#00ffb4]" />
        <span className="text-neutral-400 text-sm ml-2">ai-whale — analysis</span>
      </div>
      {/* Prompt */}
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <span className="text-[#00ffb4]">$</span>
        <span className="text-white text-xs">{currentCommand}</span>
        <motion.span 
          className="text-[#00ffb4]"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.5 }}
        >
          ▋
        </motion.span>
      </div>
      {/* Output lines */}
      {AI_LINES.map((line, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10, x: -10 }}
          animate={{ 
            opacity: visible.includes(i) ? 1 : 0, 
            y: visible.includes(i) ? 0 : 10,
            x: visible.includes(i) ? 0 : -10
          }}
          transition={{ 
            duration: 0.4, 
            ease: "easeOut" as const
          }}
          style={{ 
            filter: visible.includes(i) ? "blur(0px)" : "blur(2px)"
          }}
          className="flex gap-2.5 mb-1.5"
        >
          <motion.span 
            className="text-neutral-500"
            animate={{ 
              color: visible.includes(i) ? "#6b7280" : "#00ffb4"
            }}
            transition={{ duration: 0.3 }}
          >
            ›
          </motion.span>
          <span className={`text-xs leading-relaxed ${line.color}`}>{line.text}</span>
        </motion.div>
      ))}
    </motion.div>
  );
}
