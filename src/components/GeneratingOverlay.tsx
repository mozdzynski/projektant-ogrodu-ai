import { motion } from 'motion/react';
import { Leaf } from 'lucide-react';

export default function GeneratingOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-emerald-900/40 backdrop-blur-sm rounded-2xl"
    >
      <div className="relative">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: 0, opacity: 0 }}
            animate={{
              y: [-20, 20],
              opacity: [0, 1, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
            className="absolute"
          >
            <Leaf className="text-emerald-300" size={24} />
          </motion.div>
        ))}
      </div>
      <p className="text-white font-medium mt-16">AI projektuje Twój ogród...</p>
    </motion.div>
  );
}
