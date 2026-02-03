import { useState, useEffect } from 'react';
import { Mic, Pause, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface VoiceWizardProps {
  onComplete: () => void;
  onBack: () => void;
}

export function VoiceWizard({ onComplete, onBack }: VoiceWizardProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const [previousInputs, setPreviousInputs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  const fullText = "Okay, base is $165k. 4 year vesting on RSUs...";

  useEffect(() => {
    // Simulate typing effect
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length && !isPaused) {
        setCurrentText(fullText.slice(0, index));
        index++;
        setProgress((index / fullText.length) * 100);
      } else if (index > fullText.length) {
        clearInterval(interval);
        setPreviousInputs(prev => [...prev, fullText]);
        // Auto-complete after a delay
        setTimeout(() => {
          onComplete();
        }, 2000);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div className="min-h-screen flex flex-col justify-between py-12">
      {/* Back button */}
      <button 
        onClick={onBack}
        className="self-start mb-8 text-gray-400 hover:text-white transition-colors flex items-center gap-2"
      >
        <ArrowLeft size={20} />
        Back
      </button>

      <div className="flex-1 flex flex-col justify-center">
        {/* Previous inputs (faded) */}
        <div className="mb-8 min-h-[40px]">
          {previousInputs.length === 0 && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              className="text-gray-500 text-center text-sm"
            >
              Role: Senior PM (Confirmed)
            </motion.p>
          )}
        </div>

        {/* Central Voice Orb */}
        <div className="flex justify-center mb-12">
          <div className="relative">
            {/* Outer glow rings */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.1, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 w-64 h-64 bg-[#39FF14] rounded-full blur-3xl -z-10"
            />
            
            {/* Middle ring */}
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.5, 0.2, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.2
              }}
              className="absolute inset-0 w-64 h-64 bg-[#39FF14] rounded-full blur-2xl -z-10"
            />

            {/* Core orb */}
            <motion.div
              animate={{
                scale: isPaused ? 1 : [1, 1.05, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-64 h-64 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(57,255,20,0.5)]"
            >
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="w-48 h-48 rounded-full border-4 border-white/20"
              />
            </motion.div>
          </div>
        </div>

        {/* Transcribed text */}
        <div className="text-center px-8 min-h-[120px] flex items-center justify-center">
          <motion.p 
            key={currentText}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-xl leading-relaxed"
          >
            {currentText}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            >
              |
            </motion.span>
          </motion.p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-6 mt-12">
        {/* Progress indicator */}
        <div className="w-full max-w-xs h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-[#39FF14]"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Mic button */}
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all"
        >
          {isPaused ? (
            <Mic size={28} className="text-[#39FF14]" />
          ) : (
            <Pause size={28} className="text-[#39FF14]" />
          )}
        </button>

        <p className="text-gray-400 text-sm">
          {isPaused ? 'Paused' : 'Listening...'}
        </p>
      </div>
    </div>
  );
}
