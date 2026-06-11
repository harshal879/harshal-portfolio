import { motion } from "motion/react";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-white/60 mb-4"
          >
            © {new Date().getFullYear()} All rights reserved.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-white/40 flex items-center justify-center gap-2"
          >
            Crafted with <Heart size={16} className="text-red-500 fill-red-500" /> using React, Tailwind & Framer Motion
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
