'use client';

import { motion } from 'framer-motion';
import Game from '@/components/Game';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d0d1a] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative w-full max-w-[390px] h-[844px] bg-[#1a1a2e] rounded-[32px] border-2 border-[#2a2a4a] overflow-hidden"
        style={{
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        }}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#0d0d1a] rounded-b-2xl z-10" />
        
        {/* Phone content */}
        <div className="h-full flex flex-col pt-8">
          <Game />
        </div>
      </motion.div>
    </main>
  );
}