import { motion } from 'motion/react';

export function LogoFinal() {
  return (
    <div className="min-h-screen bg-[#0A0F1E] flex items-center justify-center p-8">
      <div className="max-w-7xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-white text-4xl mb-2">NegotiAIte Final Logo</h1>
          <p className="text-gray-400">Breathing AI Star + Typography</p>
        </motion.div>

        {/* PRIMARY LOGO - Hero Size */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="backdrop-blur-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-12 mb-8"
        >
          <p className="text-gray-400 text-sm text-center mb-8">Primary Logo - Horizontal Layout</p>
          
          {/* Main Logo - Horizontal */}
          <div className="flex items-center justify-center gap-4 mb-12">
            {/* Breathing AI Star Icon */}
            <motion.div
              className="relative flex-shrink-0"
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
                className="absolute inset-0 bg-[#39FF14] blur-3xl -z-10"
              />
              
              <svg width="80" height="80" viewBox="0 0 100 100">
                {/* Outer star rays - breathing animation */}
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
                      initial={{ opacity: 0 }}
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

            {/* Typography */}
            <div className="flex flex-col justify-center">
              <h1 className="text-6xl tracking-tight leading-none">
                <span className="text-white">Negoti</span>
                <span className="text-[#39FF14] font-semibold">AI</span>
                <span className="text-white">te</span>
              </h1>
              <p className="text-gray-400 text-sm mt-1 tracking-wide">Your AI Negotiation Partner</p>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 my-8" />

          {/* Size Variations */}
          <div className="space-y-6">
            {/* Medium Size */}
            <div className="flex items-center justify-center gap-3">
              <div className="relative flex-shrink-0">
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
                  className="absolute inset-0 bg-[#39FF14] blur-xl -z-10"
                />
                <svg width="50" height="50" viewBox="0 0 100 100">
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
                        initial={{ opacity: 0 }}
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
                  <circle cx="50" cy="50" r="18" fill="#39FF14" />
                  <text
                    x="50"
                    y="50"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#0A0F1E"
                    fontSize="22"
                    fontWeight="bold"
                  >
                    AI
                  </text>
                </svg>
              </div>
              <h2 className="text-4xl tracking-tight">
                <span className="text-white">Negoti</span>
                <span className="text-[#39FF14] font-semibold">AI</span>
                <span className="text-white">te</span>
              </h2>
            </div>

            {/* Small Size */}
            <div className="flex items-center justify-center gap-2">
              <div className="relative flex-shrink-0">
                <svg width="32" height="32" viewBox="0 0 100 100">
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
                  <circle cx="50" cy="50" r="20" fill="#39FF14" />
                  <text
                    x="50"
                    y="50"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#0A0F1E"
                    fontSize="22"
                    fontWeight="bold"
                  >
                    AI
                  </text>
                </svg>
              </div>
              <h3 className="text-2xl tracking-tight">
                <span className="text-white">Negoti</span>
                <span className="text-[#39FF14] font-semibold">AI</span>
                <span className="text-white">te</span>
              </h3>
            </div>
          </div>
        </motion.div>

        {/* VERTICAL LOGO */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="backdrop-blur-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-12 mb-8"
        >
          <p className="text-gray-400 text-sm text-center mb-8">Vertical/Stacked Layout</p>
          
          <div className="flex flex-col items-center gap-4">
            {/* Breathing AI Star Icon */}
            <motion.div className="relative">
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
              
              <svg width="100" height="100" viewBox="0 0 100 100">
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
                      initial={{ opacity: 0 }}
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
                <circle cx="50" cy="50" r="22" fill="#39FF14" opacity="0.15" />
                <circle cx="50" cy="50" r="18" fill="#39FF14" />
                <text
                  x="50"
                  y="50"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#0A0F1E"
                  fontSize="22"
                  fontWeight="bold"
                >
                  AI
                </text>
              </svg>
            </motion.div>

            {/* Typography */}
            <h1 className="text-5xl tracking-tight">
              <span className="text-white">Negoti</span>
              <span className="text-[#39FF14] font-semibold">AI</span>
              <span className="text-white">te</span>
            </h1>
            <p className="text-gray-400 text-sm tracking-wide">Your AI Negotiation Partner</p>
          </div>
        </motion.div>

        {/* REAL-WORLD USAGE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* On Dark Background */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="backdrop-blur-2xl bg-black/80 border border-white/10 rounded-3xl p-8"
          >
            <p className="text-gray-400 text-sm mb-6">Dark Background (App Header)</p>
            
            {/* Simulated app header */}
            <div className="bg-[#0A0F1E] rounded-2xl p-6 border border-white/5">
              <div className="flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3">
                  <div className="relative flex-shrink-0">
                    <svg width="40" height="40" viewBox="0 0 100 100">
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
                      <circle cx="50" cy="50" r="20" fill="#39FF14" />
                      <text
                        x="50"
                        y="50"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#0A0F1E"
                        fontSize="22"
                        fontWeight="bold"
                      >
                        AI
                      </text>
                    </svg>
                  </div>
                  <h3 className="text-2xl tracking-tight">
                    <span className="text-white">Negoti</span>
                    <span className="text-[#39FF14] font-semibold">AI</span>
                    <span className="text-white">te</span>
                  </h3>
                </div>

                {/* Mock nav */}
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10" />
                  <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10" />
                </div>
              </div>
            </div>

            {/* Smaller in-app usage */}
            <div className="mt-6 bg-[#0A0F1E] rounded-2xl p-4 border border-white/5">
              <div className="flex items-center gap-2">
                <svg width="24" height="24" viewBox="0 0 100 100">
                  {[0, 90, 180, 270].map((angle, i) => (
                    <line
                      key={i}
                      x1="50"
                      y1="50"
                      x2={50 + Math.cos((angle * Math.PI) / 180) * 42}
                      y2={50 + Math.sin((angle * Math.PI) / 180) * 42}
                      stroke="#39FF14"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  ))}
                  <circle cx="50" cy="50" r="22" fill="#39FF14" />
                  <text
                    x="50"
                    y="50"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#0A0F1E"
                    fontSize="24"
                    fontWeight="bold"
                  >
                    AI
                  </text>
                </svg>
                <span className="text-white text-sm">
                  Negoti<span className="text-[#39FF14] font-semibold">AI</span>te
                </span>
              </div>
            </div>
          </motion.div>

          {/* On Light Background */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="backdrop-blur-2xl bg-white border border-gray-200 rounded-3xl p-8"
          >
            <p className="text-gray-600 text-sm mb-6">Light Background (Marketing)</p>
            
            {/* Simulated marketing header */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3">
                  <div className="relative flex-shrink-0">
                    <svg width="40" height="40" viewBox="0 0 100 100">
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
                      <circle cx="50" cy="50" r="20" fill="#39FF14" />
                      <text
                        x="50"
                        y="50"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="white"
                        fontSize="22"
                        fontWeight="bold"
                      >
                        AI
                      </text>
                    </svg>
                  </div>
                  <h3 className="text-2xl tracking-tight">
                    <span className="text-black">Negoti</span>
                    <span className="text-[#39FF14] font-semibold">AI</span>
                    <span className="text-black">te</span>
                  </h3>
                </div>

                {/* Mock nav */}
                <div className="flex items-center gap-4">
                  <div className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 text-sm">Login</div>
                  <div className="px-4 py-2 rounded-lg bg-[#39FF14] text-black text-sm">Sign Up</div>
                </div>
              </div>
            </div>

            {/* Card usage */}
            <div className="mt-6 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <svg width="20" height="20" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="25" fill="#39FF14" />
                  <text
                    x="50"
                    y="50"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="white"
                    fontSize="26"
                    fontWeight="bold"
                  >
                    AI
                  </text>
                </svg>
                <span className="text-gray-900 text-xs font-medium">
                  Powered by Negoti<span className="text-[#39FF14]">AI</span>te
                </span>
              </div>
              <p className="text-gray-500 text-xs">AI-powered negotiation insights</p>
            </div>
          </motion.div>
        </div>

        {/* FAVICON & APP ICON */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="backdrop-blur-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-8"
        >
          <p className="text-gray-400 text-sm text-center mb-8">Favicon & App Icon Versions</p>
          
          <div className="flex items-center justify-center gap-8">
            {/* 64x64 Favicon */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 bg-[#39FF14] rounded-xl flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.4)]">
                <svg width="64" height="64" viewBox="0 0 100 100">
                  {[0, 90, 180, 270].map((angle, i) => (
                    <line
                      key={i}
                      x1="50"
                      y1="50"
                      x2={50 + Math.cos((angle * Math.PI) / 180) * 42}
                      y2={50 + Math.sin((angle * Math.PI) / 180) * 42}
                      stroke="#0A0F1E"
                      strokeWidth="4"
                      strokeLinecap="round"
                      opacity="0.3"
                    />
                  ))}
                  <text
                    x="50"
                    y="50"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#0A0F1E"
                    fontSize="42"
                    fontWeight="bold"
                  >
                    AI
                  </text>
                </svg>
              </div>
              <p className="text-gray-400 text-xs">64x64 Favicon</p>
            </div>

            {/* 32x32 Small Favicon */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 bg-[#39FF14] rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(57,255,20,0.4)]">
                <svg width="32" height="32" viewBox="0 0 100 100">
                  <text
                    x="50"
                    y="50"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#0A0F1E"
                    fontSize="50"
                    fontWeight="bold"
                  >
                    AI
                  </text>
                </svg>
              </div>
              <p className="text-gray-400 text-xs">32x32 Small</p>
            </div>

            {/* App Icon with rays */}
            <div className="flex flex-col items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-[#39FF14] blur-xl opacity-30 -z-10" />
                <div className="w-20 h-20 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-2xl flex items-center justify-center shadow-xl">
                  <svg width="80" height="80" viewBox="0 0 100 100">
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                      <line
                        key={i}
                        x1="50"
                        y1="50"
                        x2={50 + Math.cos((angle * Math.PI) / 180) * 42}
                        y2={50 + Math.sin((angle * Math.PI) / 180) * 42}
                        stroke="#0A0F1E"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        opacity="0.3"
                      />
                    ))}
                    <text
                      x="50"
                      y="50"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#0A0F1E"
                      fontSize="38"
                      fontWeight="bold"
                    >
                      AI
                    </text>
                  </svg>
                </div>
              </div>
              <p className="text-gray-400 text-xs">iOS/Android Icon</p>
            </div>

            {/* Browser Tab Preview */}
            <div className="flex flex-col items-center gap-3">
              <div className="bg-gray-800 rounded-t-lg p-2 pt-3 border border-gray-700">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-[#39FF14] rounded flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 100 100">
                      <text
                        x="50"
                        y="50"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#0A0F1E"
                        fontSize="60"
                        fontWeight="bold"
                      >
                        AI
                      </text>
                    </svg>
                  </div>
                  <span className="text-white text-xs">NegotiAIte</span>
                </div>
              </div>
              <p className="text-gray-400 text-xs">Browser Tab</p>
            </div>
          </div>
        </motion.div>

        {/* COLOR VARIATIONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="backdrop-blur-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-8"
        >
          <p className="text-gray-400 text-sm text-center mb-8">Future Color Variations</p>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Green - Primary */}
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-3">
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
                  <svg width="50" height="50" viewBox="0 0 100 100">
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
                    <circle cx="50" cy="50" r="20" fill="#39FF14" />
                    <text
                      x="50"
                      y="50"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#0A0F1E"
                      fontSize="22"
                      fontWeight="bold"
                    >
                      AI
                    </text>
                  </svg>
                </div>
                <div className="text-xl">
                  <span className="text-white">Negoti</span>
                  <span className="text-[#39FF14] font-semibold">AI</span>
                  <span className="text-white">te</span>
                </div>
              </div>
              <p className="text-[#39FF14] text-sm font-semibold">Primary</p>
            </div>

            {/* Blue - Trust */}
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-3">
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
                  <svg width="50" height="50" viewBox="0 0 100 100">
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
                    <circle cx="50" cy="50" r="20" fill="#00D4FF" />
                    <text
                      x="50"
                      y="50"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#0A0F1E"
                      fontSize="22"
                      fontWeight="bold"
                    >
                      AI
                    </text>
                  </svg>
                </div>
                <div className="text-xl">
                  <span className="text-white">Negoti</span>
                  <span className="text-[#00D4FF] font-semibold">AI</span>
                  <span className="text-white">te</span>
                </div>
              </div>
              <p className="text-[#00D4FF] text-sm">Trust Mode</p>
            </div>

            {/* Purple - Premium */}
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-3">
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
                  <svg width="50" height="50" viewBox="0 0 100 100">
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
                    <circle cx="50" cy="50" r="20" fill="#A78BFA" />
                    <text
                      x="50"
                      y="50"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#0A0F1E"
                      fontSize="22"
                      fontWeight="bold"
                    >
                      AI
                    </text>
                  </svg>
                </div>
                <div className="text-xl">
                  <span className="text-white">Negoti</span>
                  <span className="text-[#A78BFA] font-semibold">AI</span>
                  <span className="text-white">te</span>
                </div>
              </div>
              <p className="text-[#A78BFA] text-sm">Premium</p>
            </div>

            {/* Orange - Energy */}
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-3">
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
                  <svg width="50" height="50" viewBox="0 0 100 100">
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
                    <circle cx="50" cy="50" r="20" fill="#FB923C" />
                    <text
                      x="50"
                      y="50"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#0A0F1E"
                      fontSize="22"
                      fontWeight="bold"
                    >
                      AI
                    </text>
                  </svg>
                </div>
                <div className="text-xl">
                  <span className="text-white">Negoti</span>
                  <span className="text-[#FB923C] font-semibold">AI</span>
                  <span className="text-white">te</span>
                </div>
              </div>
              <p className="text-[#FB923C] text-sm">Action Mode</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
