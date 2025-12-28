import { motion } from "framer-motion";

interface CrownLogoProps {
  className?: string;
  size?: number;
  animated?: boolean;
}

const CrownLogo = ({ className = "", size = 48, animated = true }: CrownLogoProps) => {
  const svgContent = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Crown Base */}
      <path
        d="M12 48H52L54 52H10L12 48Z"
        fill="url(#goldGradient)"
        stroke="hsl(222 47% 15%)"
        strokeWidth="1"
      />
      
      {/* Crown Body */}
      <path
        d="M8 24L16 40H48L56 24L44 32L32 16L20 32L8 24Z"
        fill="url(#goldGradient)"
        stroke="hsl(222 47% 15%)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      
      {/* Crown Band */}
      <rect
        x="14"
        y="40"
        width="36"
        height="8"
        fill="url(#goldGradientDark)"
        stroke="hsl(222 47% 15%)"
        strokeWidth="1"
      />
      
      {/* Jewels */}
      <circle cx="20" cy="44" r="2.5" fill="hsl(222 47% 15%)" />
      <circle cx="32" cy="44" r="2.5" fill="hsl(222 47% 15%)" />
      <circle cx="44" cy="44" r="2.5" fill="hsl(222 47% 15%)" />
      
      {/* Crown Tips */}
      <circle cx="8" cy="22" r="3" fill="url(#goldGradient)" stroke="hsl(222 47% 15%)" strokeWidth="1" />
      <circle cx="32" cy="14" r="4" fill="url(#goldGradient)" stroke="hsl(222 47% 15%)" strokeWidth="1" />
      <circle cx="56" cy="22" r="3" fill="url(#goldGradient)" stroke="hsl(222 47% 15%)" strokeWidth="1" />
      
      {/* Gradients */}
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(38 92% 55%)" />
          <stop offset="50%" stopColor="hsl(38 92% 65%)" />
          <stop offset="100%" stopColor="hsl(38 92% 50%)" />
        </linearGradient>
        <linearGradient id="goldGradientDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(38 92% 45%)" />
          <stop offset="100%" stopColor="hsl(38 92% 40%)" />
        </linearGradient>
      </defs>
    </svg>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        {svgContent}
      </motion.div>
    );
  }

  return svgContent;
};

export default CrownLogo;
