import { Mic } from 'lucide-react';
import { motion } from 'motion/react';

interface VoiceInputFieldProps {
  onVoiceClick: () => void;
  isListening?: boolean;
  isGlobalVoiceMode?: boolean;
}

export function VoiceInputButton({ onVoiceClick, isListening, isGlobalVoiceMode }: VoiceInputFieldProps) {
  // Don't show per-field mic button if global voice mode is active
  if (isGlobalVoiceMode) return null;

  return (
    <button
      type="button"
      onClick={onVoiceClick}
      className={`
        absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full transition-all
        ${isListening
          ? 'bg-[#39FF14] text-black shadow-[0_0_20px_rgba(57,255,20,0.6)]'
          : 'bg-white/5 border border-white/10 text-gray-400 hover:bg-[#39FF14]/10 hover:border-[#39FF14]/30 hover:text-[#39FF14]'
        }
      `}
      title="Voice input"
    >
      {isListening ? (
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <Mic size={16} />
        </motion.div>
      ) : (
        <Mic size={16} />
      )}
    </button>
  );
}
