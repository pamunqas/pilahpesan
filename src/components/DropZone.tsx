'use client';

import { motion } from 'framer-motion';
import { MessageCircle, XCircle, Flag } from 'lucide-react';

interface DropZoneProps {
  type: 'balas' | 'abaikan' | 'lapor';
  label: string;
  icon: 'message' | 'x' | 'flag';
  isHovered: boolean;
  onHover: (hovering: boolean) => void;
}

const configs = {
  balas: {
    color: '#4ade80',
    glow: 'rgba(74, 222, 128, 0.4)',
    bgGradient: 'from-[#22c55e]/20 to-[#16a34a]/10',
    hoverGradient: 'from-[#22c55e]/30 to-[#16a34a]/20',
  },
  abaikan: {
    color: '#94a3b8',
    glow: 'rgba(148, 163, 184, 0.3)',
    bgGradient: 'from-[#64748b]/20 to-[#475569]/10',
    hoverGradient: 'from-[#64748b]/30 to-[#475569]/20',
  },
  lapor: {
    color: '#f87171',
    glow: 'rgba(248, 113, 113, 0.4)',
    bgGradient: 'from-[#ef4444]/20 to-[#dc2626]/10',
    hoverGradient: 'from-[#ef4444]/30 to-[#dc2626]/20',
  },
};

export default function DropZone({ 
  type, 
  label, 
  icon, 
  isHovered, 
  onHover 
}: DropZoneProps) {
  const config = configs[type];
  
  const getIcon = () => {
    switch (icon) {
      case 'message':
        return <MessageCircle size={24} style={{ color: config.color }} />;
      case 'x':
        return <XCircle size={24} style={{ color: config.color }} />;
      case 'flag':
        return <Flag size={24} style={{ color: config.color }} />;
    }
  };

  return (
    <motion.div
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      animate={{
        scale: isHovered ? 1.05 : 1,
        boxShadow: isHovered 
          ? `0 0 20px ${config.glow}, 0 2px 12px rgba(0, 0, 0, 0.2)` 
          : '0 2px 12px rgba(0, 0, 0, 0.2)',
      }}
      className={`
        flex-1 flex flex-col items-center justify-center gap-2 
        py-4 px-2 rounded-bin cursor-pointer
        bg-gradient-to-b ${isHovered ? config.hoverGradient : config.bgGradient}
        border-2 transition-colors duration-200
      `}
      style={{
        borderColor: isHovered ? config.color : 'transparent',
      }}
    >
      {getIcon()}
      <span 
        className="text-sm font-semibold uppercase tracking-wide"
        style={{ color: config.color }}
      >
        {label}
      </span>
    </motion.div>
  );
}