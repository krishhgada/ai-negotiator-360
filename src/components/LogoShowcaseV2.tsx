import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export function LogoShowcaseV2() {
  return (
    <div className="min-h-screen bg-[#0A0F1E] flex items-center justify-center p-8">
      <div className="max-w-7xl w-full">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white text-4xl text-center mb-4"
        >
          NegotiAIte Logo Variations (Refined)
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-center mb-16"
        >
          Easy recall • Scalable design • Multi-color ready • SEO optimized
        </motion.p>

        {/* Main Variations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Variation 1A: Text-Based + Favicon */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="backdrop-blur-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-8"
          >
            <div className="text-center mb-6">
              <p className="text-gray-400 text-sm mb-6">Variation 1A: Classic with Favicon</p>
              
              {/* Main Logo */}
              <div className="flex items-center justify-center mb-8">
                <div className="relative">
                  <h2 className="text-5xl tracking-tight">
                    <span className="text-white">Negoti</span>
                    <span className="text-[#39FF14] relative font-semibold">
                      AI
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        className="absolute bottom-0 left-0 h-1 bg-[#39FF14] rounded-full"
                      />
                    </span>
                    <span className="text-white">te</span>
                  </h2>
                </div>
              </div>

              {/* Favicon Options */}
              <div className="mb-6">
                <p className="text-gray-400 text-xs mb-3">Favicon Options</p>
                <div className="flex items-center justify-center gap-4">
                  {/* Option 1: AI in square */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-xl flex items-center justify-center relative overflow-hidden shadow-[0_0_30px_rgba(57,255,20,0.3)]">
                      <div className="text-black text-2xl font-bold">AI</div>
                    </div>
                    <p className="text-gray-500 text-xs">Simple</p>
                  </div>

                  {/* Option 2: N.AI */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-xl flex items-center justify-center relative overflow-hidden shadow-[0_0_30px_rgba(57,255,20,0.3)]">
                      <div className="text-black text-lg font-bold flex items-baseline gap-0.5">
                        <span className="text-2xl">N</span>
                        <span className="text-xs">.AI</span>
                      </div>
                    </div>
                    <p className="text-gray-500 text-xs">N.AI</p>
                  </div>

                  {/* Option 3: Initials with dot */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 bg-[#0A0F1E] border-2 border-[#39FF14] rounded-xl flex items-center justify-center relative overflow-hidden shadow-[0_0_30px_rgba(57,255,20,0.3)]">
                      <div className="text-[#39FF14] text-xl font-bold flex items-baseline gap-0.5">
                        <span className="text-2xl">N</span>
                        <span className="text-xs">AI</span>
                      </div>
                      <div className="absolute top-2 right-2 w-2 h-2 bg-[#39FF14] rounded-full animate-pulse" />
                    </div>
                    <p className="text-gray-500 text-xs">Outlined</p>
                  </div>

                  {/* Option 4: Minimal dot pattern */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-xl flex items-center justify-center relative overflow-hidden shadow-[0_0_30px_rgba(57,255,20,0.3)]">
                      <div className="relative">
                        <div className="text-black text-2xl font-bold">N</div>
                        <div className="absolute -top-1 -right-2 flex gap-0.5">
                          <div className="w-1 h-1 bg-black rounded-full" />
                          <div className="w-1 h-1 bg-black rounded-full" />
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-500 text-xs">Dotted</p>
                  </div>
                </div>
              </div>

              {/* Horizontal Layouts */}
              <div className="space-y-3">
                <div className="bg-black/50 rounded-2xl p-4">
                  <p className="text-white text-2xl tracking-tight">
                    Negoti<span className="text-[#39FF14] font-semibold">AI</span>te
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-4">
                  <p className="text-black text-2xl tracking-tight">
                    Negoti<span className="text-[#39FF14] font-semibold">AI</span>te
                  </p>
                </div>
              </div>
            </div>

            <div className="text-gray-400 text-sm space-y-2">
              <p>✓ Simple, memorable wordmark</p>
              <p>✓ 4 favicon options to choose from</p>
              <p>✓ AI emphasis is clear</p>
              <p>✓ Great SEO (text-based, readable)</p>
            </div>
          </motion.div>

          {/* Variation 1B: Text with Gradient */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="backdrop-blur-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-8"
          >
            <div className="text-center mb-6">
              <p className="text-gray-400 text-sm mb-6">Variation 1B: Gradient AI</p>
              
              {/* Main Logo with Gradient */}
              <div className="flex items-center justify-center mb-8">
                <div className="relative">
                  <h2 className="text-5xl tracking-tight">
                    <span className="text-white">Negoti</span>
                    <span className="relative font-bold bg-gradient-to-r from-[#39FF14] via-[#2dd10f] to-[#39FF14] bg-clip-text text-transparent">
                      AI
                    </span>
                    <span className="text-white">te</span>
                  </h2>
                  
                  {/* Glow effect under AI */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-[#39FF14] blur-3xl opacity-20 pointer-events-none" />
                </div>
              </div>

              {/* Icon version */}
              <div className="mb-6">
                <div className="flex items-center justify-center gap-4">
                  {/* Glowing badge favicon */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="relative w-16 h-16">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-xl blur-md opacity-50" />
                      <div className="relative w-16 h-16 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-xl flex items-center justify-center">
                        <div className="text-black text-2xl font-bold">AI</div>
                      </div>
                    </div>
                    <p className="text-gray-500 text-xs">Glow</p>
                  </div>

                  {/* Striped */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 bg-[#0A0F1E] rounded-xl flex items-center justify-center relative overflow-hidden border border-[#39FF14]/30">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#39FF14]/20 to-transparent" />
                      <div className="absolute inset-0" style={{
                        backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(57,255,20,0.1) 4px, rgba(57,255,20,0.1) 8px)'
                      }} />
                      <div className="text-[#39FF14] text-2xl font-bold relative z-10">AI</div>
                    </div>
                    <p className="text-gray-500 text-xs">Tech</p>
                  </div>
                </div>
              </div>

              {/* Variations */}
              <div className="space-y-3">
                <div className="bg-black/50 rounded-2xl p-4">
                  <p className="text-2xl tracking-tight">
                    <span className="text-white">Negoti</span>
                    <span className="font-bold bg-gradient-to-r from-[#39FF14] to-[#2dd10f] bg-clip-text text-transparent">AI</span>
                    <span className="text-white">te</span>
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-4">
                  <p className="text-2xl tracking-tight">
                    <span className="text-black">Negoti</span>
                    <span className="font-bold bg-gradient-to-r from-[#39FF14] to-[#2dd10f] bg-clip-text text-transparent">AI</span>
                    <span className="text-black">te</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="text-gray-400 text-sm space-y-2">
              <p>✓ Gradient adds premium feel</p>
              <p>✓ Glow effect = AI magic</p>
              <p>✓ Easy to add more colors</p>
              <p>✓ Modern & eye-catching</p>
            </div>
          </motion.div>

          {/* Variation 3A: Breathing AI Star */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="backdrop-blur-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-8"
          >
            <div className="text-center mb-6">
              <p className="text-gray-400 text-sm mb-6">Variation 3A: Breathing AI Star</p>
              
              {/* Main Logo with Breathing Star */}
              <div className="flex flex-col items-center justify-center mb-8">
                {/* Breathing AI Star Icon */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.7, type: 'spring' }}
                  className="relative mb-4"
                >
                  {/* Outer breathing glow */}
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
                    className="absolute inset-0 bg-[#39FF14] blur-2xl -z-10"
                  />
                  
                  <svg width="100" height="100" viewBox="0 0 100 100">
                    {/* Outer star rays - breathing animation */}
                    <motion.g
                      animate={{ 
                        scale: [1, 1.1, 1],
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
                          x2={50 + Math.cos((angle * Math.PI) / 180) * 35}
                          y2={50 + Math.sin((angle * Math.PI) / 180) * 35}
                          stroke="#39FF14"
                          strokeWidth="2"
                          strokeLinecap="round"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.1,
                            ease: "easeInOut"
                          }}
                        />
                      ))}
                    </motion.g>
                    
                    {/* Center core */}
                    <circle cx="50" cy="50" r="20" fill="#39FF14" opacity="0.2" />
                    <circle cx="50" cy="50" r="15" fill="#39FF14" />
                    
                    {/* AI text in center */}
                    <text
                      x="50"
                      y="50"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#0A0F1E"
                      fontSize="20"
                      fontWeight="bold"
                    >
                      AI
                    </text>
                    
                    {/* Inner sparkle points */}
                    <motion.circle
                      cx="50"
                      cy="30"
                      r="2"
                      fill="#0A0F1E"
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <motion.circle
                      cx="65"
                      cy="45"
                      r="2"
                      fill="#0A0F1E"
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                    />
                    <motion.circle
                      cx="35"
                      cy="45"
                      r="2"
                      fill="#0A0F1E"
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
                    />
                  </svg>
                </motion.div>

                {/* Text */}
                <h2 className="text-3xl tracking-[0.15em] uppercase">
                  <span className="text-white/90">NEGOTI</span>
                  <span className="text-[#39FF14]">AI</span>
                  <span className="text-white/90">TE</span>
                </h2>
              </div>

              {/* Compact versions */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                {/* Horizontal dark */}
                <div className="bg-black/50 rounded-2xl p-4 flex items-center justify-center gap-3">
                  <div className="relative w-10 h-10">
                    <svg width="40" height="40" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="20" fill="#39FF14" />
                      <text
                        x="50"
                        y="50"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#0A0F1E"
                        fontSize="18"
                        fontWeight="bold"
                      >
                        AI
                      </text>
                      {[0, 90, 180, 270].map((angle, i) => (
                        <line
                          key={i}
                          x1="50"
                          y1="50"
                          x2={50 + Math.cos((angle * Math.PI) / 180) * 35}
                          y2={50 + Math.sin((angle * Math.PI) / 180) * 35}
                          stroke="#39FF14"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      ))}
                    </svg>
                  </div>
                  <p className="text-white text-xs tracking-wider">
                    NEGOTI<span className="text-[#39FF14]">AI</span>TE
                  </p>
                </div>

                {/* Horizontal light */}
                <div className="bg-white rounded-2xl p-4 flex items-center justify-center gap-3">
                  <div className="relative w-10 h-10">
                    <svg width="40" height="40" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="20" fill="#39FF14" />
                      <text
                        x="50"
                        y="50"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="white"
                        fontSize="18"
                        fontWeight="bold"
                      >
                        AI
                      </text>
                      {[0, 90, 180, 270].map((angle, i) => (
                        <line
                          key={i}
                          x1="50"
                          y1="50"
                          x2={50 + Math.cos((angle * Math.PI) / 180) * 35}
                          y2={50 + Math.sin((angle * Math.PI) / 180) * 35}
                          stroke="#39FF14"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      ))}
                    </svg>
                  </div>
                  <p className="text-black text-xs tracking-wider">
                    NEGOTI<span className="text-[#39FF14]">AI</span>TE
                  </p>
                </div>
              </div>

              {/* Icon only variations */}
              <div className="bg-black/50 rounded-2xl p-4">
                <div className="flex items-center justify-center gap-6">
                  {/* Minimal 4-ray */}
                  <div className="flex flex-col items-center gap-2">
                    <svg width="48" height="48" viewBox="0 0 100 100" className="drop-shadow-[0_0_20px_rgba(57,255,20,0.3)]">
                      <circle cx="50" cy="50" r="22" fill="#39FF14" />
                      <text
                        x="50"
                        y="50"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#0A0F1E"
                        fontSize="20"
                        fontWeight="bold"
                      >
                        AI
                      </text>
                      {[0, 90, 180, 270].map((angle, i) => (
                        <line
                          key={i}
                          x1="50"
                          y1="50"
                          x2={50 + Math.cos((angle * Math.PI) / 180) * 38}
                          y2={50 + Math.sin((angle * Math.PI) / 180) * 38}
                          stroke="#39FF14"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      ))}
                    </svg>
                    <p className="text-gray-500 text-xs">4-Ray</p>
                  </div>

                  {/* Full 8-ray */}
                  <div className="flex flex-col items-center gap-2">
                    <svg width="48" height="48" viewBox="0 0 100 100" className="drop-shadow-[0_0_20px_rgba(57,255,20,0.3)]">
                      <circle cx="50" cy="50" r="22" fill="#39FF14" />
                      <text
                        x="50"
                        y="50"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#0A0F1E"
                        fontSize="20"
                        fontWeight="bold"
                      >
                        AI
                      </text>
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                        <line
                          key={i}
                          x1="50"
                          y1="50"
                          x2={50 + Math.cos((angle * Math.PI) / 180) * 38}
                          y2={50 + Math.sin((angle * Math.PI) / 180) * 38}
                          stroke="#39FF14"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      ))}
                    </svg>
                    <p className="text-gray-500 text-xs">8-Ray</p>
                  </div>

                  {/* Solid */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-[#39FF14] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.4)]">
                      <div className="text-black text-lg font-bold">AI</div>
                    </div>
                    <p className="text-gray-500 text-xs">Solid</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-gray-400 text-sm space-y-2">
              <p>✓ Unique breathing animation</p>
              <p>✓ AI star = intelligent, active</p>
              <p>✓ Multiple ray options (4 or 8)</p>
              <p>✓ Highly memorable symbol</p>
            </div>
          </motion.div>

          {/* Variation 3B: Star with Color Options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="backdrop-blur-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-8"
          >
            <div className="text-center mb-6">
              <p className="text-gray-400 text-sm mb-6">Variation 3B: Multi-Color Ready</p>
              
              {/* Show how star can use different colors */}
              <div className="mb-8">
                <p className="text-gray-400 text-xs mb-4">Future Color Palette Options</p>
                <div className="grid grid-cols-4 gap-3">
                  {/* Green */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="relative">
                      <motion.div
                        animate={{ 
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.1, 0.3]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                        }}
                        className="absolute inset-0 bg-[#39FF14] blur-xl -z-10"
                      />
                      <svg width="60" height="60" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="25" fill="#39FF14" />
                        <text
                          x="50"
                          y="50"
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="#0A0F1E"
                          fontSize="18"
                          fontWeight="bold"
                        >
                          AI
                        </text>
                        {[0, 90, 180, 270].map((angle, i) => (
                          <line
                            key={i}
                            x1="50"
                            y1="50"
                            x2={50 + Math.cos((angle * Math.PI) / 180) * 42}
                            y2={50 + Math.sin((angle * Math.PI) / 180) * 42}
                            stroke="#39FF14"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        ))}
                      </svg>
                    </div>
                    <p className="text-[#39FF14] text-xs font-semibold">Primary</p>
                  </div>

                  {/* Blue */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="relative">
                      <motion.div
                        animate={{ 
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.1, 0.3]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                        }}
                        className="absolute inset-0 bg-[#00D4FF] blur-xl -z-10"
                      />
                      <svg width="60" height="60" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="25" fill="#00D4FF" />
                        <text
                          x="50"
                          y="50"
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="#0A0F1E"
                          fontSize="18"
                          fontWeight="bold"
                        >
                          AI
                        </text>
                        {[0, 90, 180, 270].map((angle, i) => (
                          <line
                            key={i}
                            x1="50"
                            y1="50"
                            x2={50 + Math.cos((angle * Math.PI) / 180) * 42}
                            y2={50 + Math.sin((angle * Math.PI) / 180) * 42}
                            stroke="#00D4FF"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        ))}
                      </svg>
                    </div>
                    <p className="text-[#00D4FF] text-xs">Trust</p>
                  </div>

                  {/* Purple */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="relative">
                      <motion.div
                        animate={{ 
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.1, 0.3]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                        }}
                        className="absolute inset-0 bg-[#A78BFA] blur-xl -z-10"
                      />
                      <svg width="60" height="60" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="25" fill="#A78BFA" />
                        <text
                          x="50"
                          y="50"
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="#0A0F1E"
                          fontSize="18"
                          fontWeight="bold"
                        >
                          AI
                        </text>
                        {[0, 90, 180, 270].map((angle, i) => (
                          <line
                            key={i}
                            x1="50"
                            y1="50"
                            x2={50 + Math.cos((angle * Math.PI) / 180) * 42}
                            y2={50 + Math.sin((angle * Math.PI) / 180) * 42}
                            stroke="#A78BFA"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        ))}
                      </svg>
                    </div>
                    <p className="text-[#A78BFA] text-xs">Premium</p>
                  </div>

                  {/* Orange */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="relative">
                      <motion.div
                        animate={{ 
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.1, 0.3]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                        }}
                        className="absolute inset-0 bg-[#FB923C] blur-xl -z-10"
                      />
                      <svg width="60" height="60" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="25" fill="#FB923C" />
                        <text
                          x="50"
                          y="50"
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="#0A0F1E"
                          fontSize="18"
                          fontWeight="bold"
                        >
                          AI
                        </text>
                        {[0, 90, 180, 270].map((angle, i) => (
                          <line
                            key={i}
                            x1="50"
                            y1="50"
                            x2={50 + Math.cos((angle * Math.PI) / 180) * 42}
                            y2={50 + Math.sin((angle * Math.PI) / 180) * 42}
                            stroke="#FB923C"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        ))}
                      </svg>
                    </div>
                    <p className="text-[#FB923C] text-xs">Energy</p>
                  </div>
                </div>
              </div>

              {/* Gradient version */}
              <div className="mb-6">
                <p className="text-gray-400 text-xs mb-3">Gradient Star</p>
                <div className="flex justify-center">
                  <div className="relative">
                    <motion.div
                      animate={{ 
                        scale: [1, 1.3, 1],
                        opacity: [0.4, 0.1, 0.4]
                      }}
                      transition={{ 
                        duration: 2.5,
                        repeat: Infinity,
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-[#39FF14] via-[#00D4FF] to-[#A78BFA] blur-2xl -z-10"
                    />
                    <svg width="80" height="80" viewBox="0 0 100 100">
                      <defs>
                        <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#39FF14" />
                          <stop offset="50%" stopColor="#00D4FF" />
                          <stop offset="100%" stopColor="#A78BFA" />
                        </linearGradient>
                      </defs>
                      <circle cx="50" cy="50" r="22" fill="url(#starGradient)" />
                      <text
                        x="50"
                        y="50"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#0A0F1E"
                        fontSize="20"
                        fontWeight="bold"
                      >
                        AI
                      </text>
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                        <line
                          key={i}
                          x1="50"
                          y1="50"
                          x2={50 + Math.cos((angle * Math.PI) / 180) * 38}
                          y2={50 + Math.sin((angle * Math.PI) / 180) * 38}
                          stroke="url(#starGradient)"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      ))}
                    </svg>
                  </div>
                </div>
              </div>

              {/* Text combinations */}
              <div className="space-y-3">
                <div className="bg-black/50 rounded-2xl p-4">
                  <p className="text-xl tracking-wider">
                    <span className="text-white/90">NEGOTI</span>
                    <span className="text-[#39FF14]">AI</span>
                    <span className="text-white/90">TE</span>
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-4">
                  <p className="text-xl tracking-wider">
                    <span className="text-black/90">NEGOTI</span>
                    <span className="text-[#39FF14]">AI</span>
                    <span className="text-black/90">TE</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="text-gray-400 text-sm space-y-2">
              <p>✓ Flexible color system</p>
              <p>✓ Each color = different mood</p>
              <p>✓ Gradient option available</p>
              <p>✓ Brand can evolve</p>
            </div>
          </motion.div>
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="backdrop-blur-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-8"
        >
          <h3 className="text-white text-2xl mb-6 text-center">Quick Comparison</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-gray-400 pb-4 pr-6">Feature</th>
                  <th className="text-center text-[#39FF14] pb-4 px-4">1A: Classic</th>
                  <th className="text-center text-[#39FF14] pb-4 px-4">1B: Gradient</th>
                  <th className="text-center text-[#39FF14] pb-4 px-4">3A: Star</th>
                  <th className="text-center text-[#39FF14] pb-4 px-4">3B: Multi-Color</th>
                </tr>
              </thead>
              <tbody className="text-gray-400">
                <tr className="border-b border-white/10">
                  <td className="py-3 pr-6">Easy Recall</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-3 pr-6">Design Flexibility</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-3 pr-6">Color Expandable</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-3 pr-6">SEO Friendly</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-3 pr-6">Favicon Options</td>
                  <td className="text-center py-3 px-4">4 options</td>
                  <td className="text-center py-3 px-4">2 options</td>
                  <td className="text-center py-3 px-4">3 options</td>
                  <td className="text-center py-3 px-4">Unlimited</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-3 pr-6">Uniqueness</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                  <td className="text-center py-3 px-4">⭐⭐⭐⭐⭐</td>
                </tr>
                <tr>
                  <td className="py-3 pr-6">Best For</td>
                  <td className="text-center py-3 px-4 text-white">Simple & Clean</td>
                  <td className="text-center py-3 px-4 text-white">Modern Premium</td>
                  <td className="text-center py-3 px-4 text-white">Tech Brand</td>
                  <td className="text-center py-3 px-4 text-white">Long-term Growth</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Recommendation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8 backdrop-blur-2xl bg-gradient-to-r from-[#39FF14]/10 to-transparent border border-[#39FF14]/30 rounded-3xl p-8"
        >
          <h3 className="text-[#39FF14] text-xl mb-4">💡 My Recommendation</h3>
          <div className="text-gray-300 space-y-3">
            <p className="text-lg">
              <span className="text-white font-semibold">Option 3B: Multi-Color Breathing Star</span> offers the best of all worlds:
            </p>
            <ul className="space-y-2 ml-4">
              <li>✓ <span className="text-white">Unique & memorable</span> - The breathing AI star is distinctive</li>
              <li>✓ <span className="text-white">Future-proof</span> - Easy to add colors for different campaigns/features</li>
              <li>✓ <span className="text-white">Flexible</span> - Works as icon-only or with text</li>
              <li>✓ <span className="text-white">Animated</span> - The breathing effect creates engagement</li>
              <li>✓ <span className="text-white">SEO-ready</span> - Simple enough to be recognizable at any size</li>
            </ul>
            <p className="text-sm text-gray-400 mt-4">
              Fallback: If you need something simpler initially, go with <span className="text-white">1A (Classic with Favicon)</span> and use the star icon as your app icon. You can always evolve to the star later.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
