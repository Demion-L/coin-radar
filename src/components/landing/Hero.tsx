import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export const Hero: React.FC = () => {
  return (
    <section className="relative flex flex-col items-center text-center px-6 py-40">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-6xl md:text-8xl font-extrabold mb-6 bg-linear-to-r from-purple-400 via-pink-500 to-blue-400 text-transparent bg-clip-text"
      >
        AI Memecoin Radar 🚀
      </motion.h1>

      <p className="text-gray-400 max-w-2xl mb-10">
        Track whales. Decode signals. Enter memecoins before the crowd.
      </p>

      <Button className="px-10 py-6 rounded-2xl">Start Exploring</Button>
    </section>
  );
};
