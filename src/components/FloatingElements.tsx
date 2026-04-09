import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Star, Zap, Users, Award } from 'lucide-react';

interface BadgeProps {
  text: string;
  icon: React.ReactNode;
  color: string;
  initialPos: { top?: string; bottom?: string; left?: string; right?: string };
  delay?: number;
}

const Badge = ({ text, icon, color, initialPos, delay = 0 }: BadgeProps) => {
  return (
    <motion.div
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.6}
      whileHover={{ scale: 1.1, zIndex: 20 }}
      whileTap={{ cursor: 'grabbing', scale: 0.9 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: [0, -12, 0],
        transition: {
          y: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: delay
          },
          opacity: { duration: 0.8 },
          scale: { duration: 0.5 }
        }
      }}
      style={{
        position: 'absolute',
        ...initialPos,
        pointerEvents: 'auto',
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px 16px',
        background: 'rgba(255, 255, 255, 0.7)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        borderRadius: '20px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
        cursor: 'grab',
        userSelect: 'none'
      }}
    >
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        width: '32px', 
        height: '32px', 
        borderRadius: '10px', 
        background: `${color}15`,
        color: color 
      }}>
        {icon}
      </div>
      <span style={{ 
        fontSize: '14px', 
        fontWeight: 600, 
        color: '#1e293b',
        whiteSpace: 'nowrap'
      }}>
        {text}
      </span>
    </motion.div>
  );
};

export const FloatingElements = () => {
  const stickers = [
    {
      text: "Verified Faculty",
      icon: <BadgeCheck size={18} />,
      color: "#4f46e5",
      initialPos: { top: '15%', left: '8%' },
      delay: 0
    },
    {
      text: "Top Results",
      icon: <Award size={18} />,
      color: "#f59e0b",
      initialPos: { top: '22%', right: '12%' },
      delay: 1
    },
    {
      text: "Zero Fee Demo",
      icon: <Zap size={18} />,
      color: "#10b981",
      initialPos: { bottom: '25%', left: '12%' },
      delay: 2
    },
    {
      text: "Agra's Best",
      icon: <Star size={18} />,
      color: "#ec4899",
      initialPos: { bottom: '30%', right: '15%' },
      delay: 0.5
    },
    {
      text: "10k+ Students",
      icon: <Users size={18} />,
      color: "#06b6d4",
      initialPos: { top: '45%', right: '5%' },
      delay: 1.5
    }
  ];

  return (
    <div style={{ 
      position: 'absolute', 
      top: 0, 
      left: 0, 
      width: '100%', 
      height: '100%', 
      pointerEvents: 'none', 
      zIndex: 1,
      overflow: 'hidden'
    }}>
      {stickers.map((sticker, index) => (
        <Badge 
          key={index} 
          {...sticker} 
        />
      ))}
    </div>
  );
};
