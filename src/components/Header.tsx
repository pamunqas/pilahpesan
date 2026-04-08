'use client';

import { Heart, MessageCircle, Flag } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeaderProps {
  score: number;
  hearts: number;
  progress: number;
  total: number;
}

export default function Header({ score, hearts, progress, total }: HeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3 border-b border-[#2a2a4a]">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-[#a0a0a0]">
          {progress}/{total}
        </span>
      </div>
      
      <motion.h1 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl font-semibold text-[#e8e8e8]"
      >
        Pilah
      </motion.h1>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <Heart 
                size={16} 
                className={i < hearts ? 'text-[#f87171] fill-[#f87171]' : 'text-[#4a4a5a]'}
              />
            </motion.span>
          ))}
        </div>
        <span className="text-sm font-semibold text-[#4ade80]">
          {score} pts
        </span>
      </div>
    </div>
  );
}