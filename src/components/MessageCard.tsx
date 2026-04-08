'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useRef } from 'react';

interface MessageCardProps {
  message: string;
  isDragging?: boolean;
  draggable?: boolean;
  onDragEnd?: (x: number, y: number) => void;
  isCorrect?: boolean | null;
}

export default function MessageCard({ 
  message, 
  isDragging = false,
  draggable = true,
  onDragEnd,
  isCorrect = null
}: MessageCardProps) {
  const constraintsRef = useRef(null);

  const getBorderColor = () => {
    if (isCorrect === true) return '#4ade80';
    if (isCorrect === false) return '#f87171';
    return '#2a2a4a';
  };

  return (
    <motion.div
      drag={draggable}
      dragConstraints={constraintsRef}
      dragElastic={0.2}
      whileDrag={{ scale: 1.05, rotate: 3 }}
      whileHover={{ scale: 1.02 }}
      onDragEnd={(e, info) => {
        if (onDragEnd) {
          onDragEnd(info.offset.x, info.offset.y);
        }
      }}
      className="
        relative w-full p-6 
        bg-[#0f3460] rounded-card
        border-2 border-[#2a2a4a]
        cursor-grab active:cursor-grabbing
        select-none
      "
      style={{
        borderColor: getBorderColor(),
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <div ref={constraintsRef} />
      
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-[#16213e] rounded-full">
          <MessageCircle size={20} className="text-[#4ade80]" />
        </div>
        
        <div className="flex-1">
          <p className="text-lg font-medium text-[#e8e8e8] leading-relaxed">
            {message}
          </p>
        </div>
      </div>

      <motion.div
        animate={isCorrect === true ? { scale: [1, 1.1, 1] } : isCorrect === false ? { x: [0, -10, 10, -10, 10, 0] } : {}}
        transition={{ duration: isCorrect === false ? 0.5 : 0.3 }}
        className="absolute inset-0 rounded-card pointer-events-none"
      />
    </motion.div>
  );
}