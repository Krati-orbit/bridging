import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Zap, Award, Star, PlayCircle, BookOpen } from 'lucide-react';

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
        background: 'var(--bg-card)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid var(--border-main)',
        borderRadius: '20px',
        boxShadow: 'var(--shadow-md)',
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
        color: 'var(--text-main)',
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
      text: "Verified Institutes",
      icon: <BadgeCheck size={18} />,
      color: "#10b981",
      initialPos: { top: '15%', left: '10%' },
      delay: 0
    },
    {
      text: "Fee Transparency",
      icon: <Zap size={18} />,
      color: "#f59e0b",
      initialPos: { top: '25%', right: '12%' },
      delay: 1
    },
    {
      text: "Student Success",
      icon: <Award size={18} />,
      color: "#4f46e5",
      initialPos: { bottom: '30%', left: '15%' },
      delay: 0.5
    },
    {
      text: "Top Faculty",
      icon: <Star size={18} />,
      color: "#ec4899",
      initialPos: { bottom: '25%', right: '18%' },
      delay: 1.5
    },
    {
      text: "Free Demo Classes",
      icon: <PlayCircle size={18} />,
      color: "#06b6d4",
      initialPos: { top: '50%', left: '5%' },
      delay: 0.8
    },
    {
      text: "Scholarships",
      icon: <BookOpen size={18} />,
      color: "#8b5cf6",
      initialPos: { top: '65%', right: '8%' },
      delay: 1.2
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
