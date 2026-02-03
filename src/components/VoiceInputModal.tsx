import { motion, AnimatePresence } from 'motion/react';
import { Mic, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface VoiceInputModalProps {
  isListening: boolean;
  transcript: string;
  targetField?: string;
  onClose: () => void;
}

export function VoiceInputModal({ isListening, transcript, targetField, onClose }: VoiceInputModalProps) {
  const [audioLevels, setAudioLevels] = useState<number[]>([]);

  // Simulate audio waveform animation
  useEffect(() => {
    if (isListening) {
      const interval = setInterval(() => {
        setAudioLevels(Array.from({ length: 30 }, () => Math.random()));
      }, 100);
      return () => clearInterval(interval);
    } else {
      setAudioLevels([]);
    }
  }, [isListening]);

  return (
    <AnimatePresence>
      {isListening && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg"
          >
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#000000] border border-[#39FF14]/30 shadow-[0_0_60px_rgba(57,255,20,0.3)]">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10 hover:text-white hover:border-white/30 transition-all"
              >
                <X size={16} />
              </button>

              <div className="p-8 space-y-6">
                {/* Animated Microphone Icon */}
                <div className="flex justify-center">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      boxShadow: [
                        '0 0 20px rgba(57, 255, 20, 0.3)',
                        '0 0 40px rgba(57, 255, 20, 0.6)',
                        '0 0 20px rgba(57, 255, 20, 0.3)',
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-24 h-24 rounded-full bg-[#39FF14] flex items-center justify-center"
                  >
                    <Mic size={40} className="text-black" />
                  </motion.div>
                </div>

                {/* Status Text */}
                <div className="text-center space-y-2">
                  <motion.h3
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-white text-2xl"
                  >
                    Listening...
                  </motion.h3>
                  {targetField && (
                    <p className="text-[#39FF14] text-sm">
                      Speaking to: <span className="font-medium">{targetField}</span>
                    </p>
                  )}
                  <p className="text-gray-400 text-sm">
                    Speak clearly into your microphone
                  </p>
                </div>

                {/* Audio Waveform Visualization */}
                <div className="flex items-center justify-center gap-1 h-20">
                  {audioLevels.map((level, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        height: `${20 + level * 60}%`,
                      }}
                      transition={{ duration: 0.1 }}
                      className="w-1 bg-gradient-to-t from-[#39FF14] to-[#7FFF7F] rounded-full"
                      style={{ minHeight: '20%' }}
                    />
                  ))}
                </div>

                {/* Transcript Display */}
                {transcript && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/5 border border-white/10 rounded-2xl p-4 min-h-[80px]"
                  >
                    <p className="text-white text-center">{transcript}</p>
                  </motion.div>
                )}

                {/* Hint Text */}
                <div className="text-center">
                  <p className="text-gray-500 text-xs">
                    Click anywhere or press the button to stop recording
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
