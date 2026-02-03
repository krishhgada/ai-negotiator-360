import { useState } from 'react';
import { Shield, FileText, Mic, Upload } from 'lucide-react';
import { motion } from 'motion/react';

interface DesktopIntakePortalProps {
  onSelectMode: (mode: 'upload' | 'voice') => void;
}

export function DesktopIntakePortal({ onSelectMode }: DesktopIntakePortalProps) {
  const [selectedCard, setSelectedCard] = useState<'upload' | 'voice'>('voice');
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    onSelectMode('upload');
  };

  const handleSelect = (mode: 'upload' | 'voice') => {
    setSelectedCard(mode);
    setTimeout(() => {
      onSelectMode(mode);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      {/* Abstract data mesh background */}
      <div className="fixed inset-0 opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(57, 255, 20, 0.1)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Gradient glow effects */}
      <div className="fixed top-1/4 left-1/4 w-[600px] h-[600px] bg-[#39FF14] opacity-[0.03] blur-[150px] rounded-full pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#39FF14] opacity-[0.03] blur-[150px] rounded-full pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 border-b border-white/5 backdrop-blur-xl bg-black/20">
        <div className="max-w-[1400px] mx-auto px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(57,255,20,0.3)]">
              <span className="text-black text-xl">N</span>
            </div>
            <span className="text-white text-xl tracking-tight">Negotiator.AI</span>
          </div>

          {/* Security Badge */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#39FF14]/10 border border-[#39FF14]/30">
            <Shield className="text-[#39FF14]" size={18} />
            <span className="text-[#39FF14] text-sm">Secure Connection: Active</span>
            <div className="w-2 h-2 bg-[#39FF14] rounded-full animate-pulse" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex items-center justify-center min-h-[calc(100vh-73px)]">
        <div className="max-w-[1200px] w-full px-8 py-16">
          {/* Headline */}
          <div className="text-center mb-12">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white text-4xl mb-3 tracking-tight"
            >
              Information Collection
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-lg"
            >
              Choose how to share your offer details and background
            </motion.p>
          </div>

          {/* Two Cards Side by Side */}
          <div className="grid grid-cols-2 gap-8">
            {/* Left Card - Upload Documents */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              onClick={() => handleSelect('upload')}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`
                relative backdrop-blur-2xl bg-white/[0.03] rounded-[24px] p-8
                border transition-all duration-500 cursor-pointer
                hover:bg-white/[0.06] group
                ${selectedCard === 'upload' 
                  ? 'border-[#39FF14]/50 bg-white/[0.08] shadow-[0_0_60px_rgba(57,255,20,0.15)]' 
                  : 'border-white/10 hover:border-white/20'
                }
                ${isDragging ? 'border-[#39FF14] bg-white/10 scale-[1.02]' : ''}
              `}
            >
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="relative">
                  {/* 3D PDF Glow */}
                  <motion.div
                    animate={selectedCard === 'upload' ? {
                      boxShadow: [
                        '0 0 40px rgba(255, 255, 255, 0.2)',
                        '0 0 60px rgba(255, 255, 255, 0.3)',
                        '0 0 40px rgba(255, 255, 255, 0.2)',
                      ]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-24 h-24 bg-gradient-to-br from-white/20 to-white/5 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/20"
                  >
                    <FileText size={40} className="text-white/90" strokeWidth={1.5} />
                  </motion.div>
                  
                  {/* Upload indicator overlay when dragging */}
                  {isDragging && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0 bg-[#39FF14]/20 rounded-2xl flex items-center justify-center backdrop-blur-sm"
                    >
                      <Upload size={48} className="text-[#39FF14]" />
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Title */}
              <h2 className="text-white text-2xl text-center mb-3">
                Upload Documents
              </h2>

              {/* Description */}
              <p className="text-gray-400 text-center mb-6 text-sm leading-relaxed">
                PDF offer letter and job description link.
                <br />
                Fastest analysis path.
              </p>

              {/* Button */}
              <button className={`
                w-full py-4 rounded-2xl transition-all duration-300
                border-2 border-dashed text-sm
                ${selectedCard === 'upload' || isDragging
                  ? 'border-[#39FF14] bg-[#39FF14]/10 text-[#39FF14]'
                  : 'border-white/20 bg-white/5 text-white/70 group-hover:border-white/40 group-hover:text-white'
                }
              `}>
                {isDragging ? 'Drop Files Here' : 'Drag Offer & JD Here'}
              </button>

              {/* File types hint */}
              <p className="text-gray-600 text-center mt-3 text-xs">
                Supports PDF, DOC, DOCX • Max 10MB
              </p>
            </motion.div>

            {/* Right Card - Stealth Briefing */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              onClick={() => handleSelect('voice')}
              className={`
                relative backdrop-blur-2xl bg-white/[0.03] rounded-[24px] p-8
                border transition-all duration-500 cursor-pointer
                hover:bg-white/[0.06] group
                ${selectedCard === 'voice' 
                  ? 'border-[#39FF14]/50 bg-white/[0.08] shadow-[0_0_60px_rgba(57,255,20,0.2)]' 
                  : 'border-white/10 hover:border-white/20'
                }
              `}
            >
              {/* Highlight glow effect */}
              {selectedCard === 'voice' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-br from-[#39FF14]/5 to-transparent rounded-[24px] pointer-events-none"
                />
              )}

              {/* Icon - Pulsating Mic Orb */}
              <div className="flex justify-center mb-6 relative">
                <div className="relative">
                  {/* Outer pulse rings */}
                  {selectedCard === 'voice' && (
                    <>
                      <motion.div
                        animate={{
                          scale: [1, 1.4, 1],
                          opacity: [0.4, 0, 0.4],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="absolute inset-0 w-24 h-24 bg-[#39FF14] rounded-full blur-2xl"
                      />
                      <motion.div
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.3, 0, 0.3],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.5
                        }}
                        className="absolute inset-0 w-24 h-24 bg-[#39FF14] rounded-full blur-xl"
                      />
                    </>
                  )}

                  {/* Core orb */}
                  <motion.div
                    animate={selectedCard === 'voice' ? {
                      boxShadow: [
                        '0 0 40px rgba(57, 255, 20, 0.4)',
                        '0 0 60px rgba(57, 255, 20, 0.6)',
                        '0 0 40px rgba(57, 255, 20, 0.4)',
                      ],
                      scale: [1, 1.05, 1],
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="relative w-24 h-24 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-full flex items-center justify-center"
                  >
                    <Mic size={40} className="text-black" strokeWidth={1.5} />
                    
                    {/* Inner glow */}
                    <div className="absolute inset-4 bg-white/20 rounded-full blur-xl" />
                  </motion.div>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-white text-2xl text-center mb-3">
                Stealth Briefing
              </h2>

              {/* Description */}
              <p className="text-gray-400 text-center mb-6 text-sm leading-relaxed">
                No uploads. No paper trail.
                <br />
                Just talk to the AI.
              </p>

              {/* Button */}
              <button className={`
                w-full py-4 rounded-2xl transition-all duration-300 text-sm
                ${selectedCard === 'voice'
                  ? 'bg-[#39FF14] text-black shadow-[0_0_30px_rgba(57,255,20,0.3)] hover:bg-[#2dd10f]'
                  : 'bg-white/5 text-white/70 border border-white/20 group-hover:bg-white/10 group-hover:text-white'
                }
              `}>
                Start Voice Interview
              </button>

              {/* Privacy hint */}
              <div className="flex items-center justify-center gap-2 mt-3">
                <Shield size={14} className="text-[#39FF14]" />
                <p className="text-[#39FF14] text-xs">
                  End-to-end encrypted
                </p>
              </div>
            </motion.div>
          </div>

          {/* Bottom hint */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center mt-12"
          >
            <p className="text-gray-600 text-sm">
              All data is processed locally and encrypted. We never store your offer details.
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
}