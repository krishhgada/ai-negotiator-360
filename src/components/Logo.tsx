import { motion } from 'motion/react';

interface LogoProps {
  variant?: 'horizontal' | 'icon-only' | 'vertical';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  className?: string;
  showTagline?: boolean;
}

export function Logo({ 
  variant = 'horizontal', 
  size = 'md',
  animated = true,
  className = '',
  showTagline = false
}: LogoProps) {
  
  const sizes = {
    sm: { icon: 32, text: 'text-lg', tagline: 'text-xs' },
    md: { icon: 48, text: 'text-2xl', tagline: 'text-sm' },
    lg: { icon: 64, text: 'text-4xl', tagline: 'text-base' },
    xl: { icon: 80, text: 'text-5xl', tagline: 'text-lg' }
  };

  const currentSize = sizes[size];
  const iconSize = currentSize.icon;
  const svgSize = iconSize * 1.25; // SVG slightly larger for breathing room

  // Breathing AI Star Icon
  const StarIcon = () => (
    <motion.div className="relative flex-shrink-0">
      {/* Outer breathing glow */}
      {animated && (
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.1, 0.3]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 bg-[#39FF14] blur-3xl -z-10"
        />
      )}
      
      <svg width={svgSize} height={svgSize} viewBox="0 0 100 100">
        {/* Outer star rays - breathing animation */}
        {animated ? (
          <motion.g
            animate={{ 
              scale: [1, 1.15, 1],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{ transformOrigin: '50% 50%' }}
          >
            {/* 8-point star */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
              <motion.line
                key={i}
                x1="50"
                y1="50"
                x2={50 + Math.cos((angle * Math.PI) / 180) * 40}
                y2={50 + Math.sin((angle * Math.PI) / 180) * 40}
                stroke="#39FF14"
                strokeWidth="2.5"
                strokeLinecap="round"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.1,
                  ease: "easeInOut"
                }}
              />
            ))}
          </motion.g>
        ) : (
          <g>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
              <line
                key={i}
                x1="50"
                y1="50"
                x2={50 + Math.cos((angle * Math.PI) / 180) * 40}
                y2={50 + Math.sin((angle * Math.PI) / 180) * 40}
                stroke="#39FF14"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.8"
              />
            ))}
          </g>
        )}
        
        {/* Center core */}
        <circle cx="50" cy="50" r="22" fill="#39FF14" opacity="0.15" />
        <circle cx="50" cy="50" r="18" fill="#39FF14" />
        
        {/* AI text in center */}
        <text
          x="50"
          y="50"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#0A0F1E"
          fontSize="22"
          fontWeight="bold"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          AI
        </text>
      </svg>
    </motion.div>
  );

  // Typography
  const Typography = ({ vertical = false }: { vertical?: boolean }) => (
    <div className={`flex ${vertical ? 'flex-col' : 'items-baseline gap-1'} ${vertical ? 'text-center' : ''}`}>
      <div className={`${currentSize.text} tracking-tight ${vertical ? 'mb-1' : ''}`}>
        <span className="text-white">Negoti</span>
        <span className="text-[#39FF14]">AI</span>
        <span className="text-white">te</span>
      </div>
      {showTagline && (
        <p className={`text-gray-400 ${currentSize.tagline} ${vertical ? 'mt-1' : ''}`}>
          Command Your Worth
        </p>
      )}
    </div>
  );

  if (variant === 'icon-only') {
    return (
      <div className={className}>
        <StarIcon />
      </div>
    );
  }

  if (variant === 'vertical') {
    return (
      <div className={`flex flex-col items-center gap-3 ${className}`}>
        <StarIcon />
        <Typography vertical={true} />
      </div>
    );
  }

  // Default: horizontal
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <StarIcon />
      <Typography />
    </div>
  );
}
