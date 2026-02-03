import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  glow?: boolean;
  selected?: boolean;
}

export function GlassCard({ children, className = '', onClick, glow = false, selected = false }: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        relative backdrop-blur-xl bg-white/5 rounded-[24px] p-6
        border border-white/10
        ${glow ? 'shadow-[0_0_30px_rgba(57,255,20,0.2)]' : 'shadow-xl'}
        ${selected ? 'border-[#39FF14]/50 bg-white/8' : ''}
        ${onClick ? 'cursor-pointer hover:bg-white/8 transition-all duration-300' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
