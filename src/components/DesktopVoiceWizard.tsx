import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, Pause, Check, Loader2, FileText } from 'lucide-react';

interface DataField {
  label: string;
  value: string;
  status: 'waiting' | 'filling' | 'filled';
}

interface DesktopVoiceWizardProps {
  onComplete: () => void;
  onBack: () => void;
}

export function DesktopVoiceWizard({ onComplete, onBack }: DesktopVoiceWizardProps) {
  const [currentText, setCurrentText] = useState('');
  const [isPaused, setIsPaused] = useState(false);
  const [fields, setFields] = useState<DataField[]>([
    { label: 'Base Salary', value: '$160,000', status: 'filled' },
    { label: 'Sign-On', value: 'Waiting...', status: 'waiting' },
    { label: 'Equity', value: 'Detected: RSUs', status: 'filled' },
    { label: 'Bonus Target', value: 'Waiting...', status: 'waiting' },
    { label: 'Vesting Schedule', value: 'Analyzing...', status: 'filling' },
    { label: 'Benefits Package', value: 'Waiting...', status: 'waiting' },
  ]);

  const fullText = "Okay, the base is $160k, but the vesting schedule is back-loaded...";

  useEffect(() => {
    // Simulate typing effect
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length && !isPaused) {
        setCurrentText(fullText.slice(0, index));
        index++;

        // Simulate field updates based on text progress
        if (index === 25) {
          // Update sign-on field
          setFields(prev => prev.map((field, i) => 
            i === 1 ? { ...field, status: 'filling' } : field
          ));
        }
        if (index === 40) {
          setFields(prev => prev.map((field, i) => 
            i === 1 ? { ...field, value: '$25,000', status: 'filled' } : field
          ));
        }
      } else if (index > fullText.length) {
        clearInterval(interval);
        // After typing completes, wait 2 seconds before auto-advancing
        setTimeout(() => {
          onComplete();
        }, 2000);
      }
    }, 60);

    return () => clearInterval(interval);
  }, [isPaused, onComplete]);

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      {/* Radial gradient background */}
      <div className="fixed inset-0 bg-gradient-radial from-[#0a0a0a] via-[#050505] to-[#000000]" />
      
      {/* Volumetric lighting effects */}
      <motion.div
        animate={{
          opacity: [0.03, 0.06, 0.03],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#39FF14] blur-[200px] rounded-full pointer-events-none"
      />
      
      <motion.div
        animate={{
          opacity: [0.02, 0.04, 0.02],
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#14B8A6] blur-[180px] rounded-full pointer-events-none"
      />

      {/* Floating context pill at top */}
      <div className="fixed top-20 left-1/2 -translate-x-1/2 z-20">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 backdrop-blur-xl border border-white/10"
        >
          <FileText size={18} className="text-[#39FF14]" />
          <span className="text-gray-300 text-sm">
            Analyzing against Job Description:
          </span>
          <span className="text-white">Sr Product Manager</span>
        </motion.div>
      </div>

      {/* Main content area */}
      <div className="relative z-10 flex min-h-screen">
        {/* Back button - top left */}
        <button 
          onClick={onBack}
          className="fixed top-24 left-8 z-30 text-gray-400 hover:text-white transition-colors flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back
        </button>

        {/* Center stage */}
        <div className="flex-1 flex flex-col items-center justify-center px-16 pb-20">
          {/* Large Siri-style orb */}
          <div className="relative mb-12">
            {/* Outer glow layers with motion blur effect */}
            <motion.div
              animate={{
                scale: isPaused ? 1 : [1, 1.3, 1],
                opacity: isPaused ? 0.1 : [0.2, 0.05, 0.2],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 w-[280px] h-[280px] -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2"
              style={{
                background: 'radial-gradient(circle, rgba(57, 255, 20, 0.4) 0%, transparent 70%)',
                filter: 'blur(60px)',
              }}
            />

            <motion.div
              animate={{
                scale: isPaused ? 1 : [1, 1.2, 1],
                opacity: isPaused ? 0.15 : [0.3, 0.1, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.3
              }}
              className="absolute inset-0 w-[280px] h-[280px] -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2"
              style={{
                background: 'radial-gradient(circle, rgba(20, 184, 166, 0.4) 0%, transparent 70%)',
                filter: 'blur(50px)',
              }}
            />

            {/* Core orb with fluid animation */}
            <motion.div
              animate={isPaused ? {
                scale: 1,
              } : {
                scale: [1, 1.08, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative w-[280px] h-[280px] rounded-full"
              style={{
                background: 'radial-gradient(circle at 30% 30%, #39FF14 0%, #14B8A6 50%, #2dd10f 100%)',
                boxShadow: `
                  0 0 60px rgba(57, 255, 20, 0.4),
                  0 0 120px rgba(57, 255, 20, 0.2),
                  inset 0 0 60px rgba(255, 255, 255, 0.1)
                `,
              }}
            >
              {/* Liquid/organic shapes inside orb */}
              <motion.div
                animate={{
                  rotate: 360,
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }}
                className="absolute inset-0 rounded-full opacity-30"
                style={{
                  background: 'radial-gradient(circle at 60% 40%, rgba(255, 255, 255, 0.3) 0%, transparent 50%)',
                }}
              />

              <motion.div
                animate={{
                  rotate: -360,
                  x: [0, 20, 0],
                  y: [0, -20, 0],
                }}
                transition={{
                  rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                  x: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                  y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
                }}
                className="absolute inset-0 rounded-full opacity-40"
                style={{
                  background: 'radial-gradient(circle at 40% 60%, rgba(20, 184, 166, 0.4) 0%, transparent 40%)',
                }}
              />

              {/* Waveform visualization rings */}
              {!isPaused && [...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    scale: [0.6, 1.2],
                    opacity: [0.4, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.4,
                    ease: "easeOut"
                  }}
                  className="absolute inset-0 rounded-full border-2 border-white"
                />
              ))}

              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{
                    scale: isPaused ? 1 : [1, 0.95, 1],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                  }}
                >
                  {isPaused ? (
                    <Mic size={60} className="text-black/50" strokeWidth={1.5} />
                  ) : (
                    <Mic size={60} className="text-black/30" strokeWidth={1.5} />
                  )}
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Transcription text */}
          <div className="max-w-3xl mx-auto min-h-[80px] flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <p className="text-white text-2xl leading-relaxed tracking-tight">
                {currentText}
                {!isPaused && currentText.length < fullText.length && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="text-[#39FF14] ml-1"
                  >
                    |
                  </motion.span>
                )}
              </p>
            </motion.div>
          </div>

          {/* Control button */}
          <div className="mt-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsPaused(!isPaused)}
              className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center hover:bg-white/15 transition-all"
            >
              {isPaused ? (
                <Mic size={28} className="text-[#39FF14]" />
              ) : (
                <Pause size={28} className="text-[#39FF14]" />
              )}
            </motion.button>
            <p className="text-gray-400 text-sm text-center mt-3">
              {isPaused ? 'Click to resume' : 'Listening...'}
            </p>
          </div>
        </div>

        {/* Smart Extraction Sidebar */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-[400px] border-l border-white/10 bg-white/[0.02] backdrop-blur-2xl p-8 overflow-y-auto"
        >
          <div className="mb-8">
            <h3 className="text-white text-xl mb-2">Smart Extraction</h3>
            <p className="text-gray-500 text-sm">Auto-filling as you speak</p>
          </div>

          <div className="space-y-4">
            {fields.map((field, index) => (
              <motion.div
                key={field.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`
                  p-4 rounded-2xl backdrop-blur-xl transition-all duration-500
                  ${field.status === 'filled' 
                    ? 'bg-[#39FF14]/10 border border-[#39FF14]/30' 
                    : field.status === 'filling'
                    ? 'bg-[#14B8A6]/10 border border-[#14B8A6]/30'
                    : 'bg-white/5 border border-white/10'
                  }
                `}
              >
                <div className="flex items-center justify-between mb-2">
                  <label className="text-gray-400 text-sm">{field.label}</label>
                  
                  {field.status === 'filled' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-5 h-5 rounded-full bg-[#39FF14] flex items-center justify-center"
                    >
                      <Check size={12} className="text-black" />
                    </motion.div>
                  )}
                  
                  {field.status === 'filling' && (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Loader2 size={16} className="text-[#14B8A6]" />
                    </motion.div>
                  )}
                  
                  {field.status === 'waiting' && (
                    <motion.div
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-2 h-2 rounded-full bg-gray-600"
                    />
                  )}
                </div>

                <div className={`
                  text-sm
                  ${field.status === 'filled' 
                    ? 'text-white' 
                    : field.status === 'filling'
                    ? 'text-[#14B8A6]'
                    : 'text-gray-600'
                  }
                `}>
                  {field.status === 'waiting' && (
                    <motion.span
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      {field.value}
                    </motion.span>
                  )}
                  {field.status === 'filling' && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      {field.value}
                    </motion.span>
                  )}
                  {field.status === 'filled' && field.value}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Progress indicator */}
          <div className="mt-6 p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-xs">Extraction Progress</span>
              <span className="text-[#39FF14] text-xs">50%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '50%' }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-[#39FF14] to-[#14B8A6]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}