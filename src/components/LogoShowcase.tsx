import { motion } from 'motion/react';
import { Sparkles, Zap, MessageSquare } from 'lucide-react';

export function LogoShowcase() {
  return (
    <div className="min-h-screen bg-[#0A0F1E] flex items-center justify-center p-8">
      <div className="max-w-7xl w-full">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white text-4xl text-center mb-4"
        >
          NegotiAIte Logo Concepts
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-center mb-16"
        >
          Three variations for your AI negotiation assistant
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Variation 1: Text-Based with AI Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="backdrop-blur-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-8"
          >
            <div className="text-center mb-6">
              <p className="text-gray-400 text-sm mb-6">Variation 1: Text-Based</p>
              
              {/* Logo 1 */}
              <div className="flex items-center justify-center mb-8">
                <div className="relative">
                  <h2 className="text-5xl tracking-tight">
                    <span className="text-white">Negoti</span>
                    <span className="text-[#39FF14] relative">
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
                  
                  {/* Sparkle effect */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.2 }}
                    className="absolute -top-2 -right-2"
                  >
                    <Sparkles size={20} className="text-[#39FF14]" />
                  </motion.div>
                </div>
              </div>

              {/* Dark Background Version */}
              <div className="bg-black/50 rounded-2xl p-6 mb-4">
                <h2 className="text-3xl tracking-tight">
                  <span className="text-white">Negoti</span>
                  <span className="text-[#39FF14] relative">
                    AI
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#39FF14] rounded-full" />
                  </span>
                  <span className="text-white">te</span>
                </h2>
              </div>

              {/* Light Background Version */}
              <div className="bg-white rounded-2xl p-6">
                <h2 className="text-3xl tracking-tight">
                  <span className="text-black">Negoti</span>
                  <span className="text-[#39FF14] relative">
                    AI
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#39FF14] rounded-full" />
                  </span>
                  <span className="text-black">te</span>
                </h2>
              </div>
            </div>

            <div className="text-gray-400 text-sm space-y-2">
              <p>✓ Clean and modern</p>
              <p>✓ AI prominently highlighted</p>
              <p>✓ Underline adds emphasis</p>
              <p>✓ Works on any background</p>
            </div>
          </motion.div>

          {/* Variation 2: Icon + Text with Handshake */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="backdrop-blur-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-8"
          >
            <div className="text-center mb-6">
              <p className="text-gray-400 text-sm mb-6">Variation 2: Icon + Text</p>
              
              {/* Logo 2 */}
              <div className="flex flex-col items-center justify-center mb-8">
                {/* Icon */}
                <motion.div
                  initial={{ rotate: -10, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="relative mb-4"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-2xl flex items-center justify-center relative overflow-hidden">
                    {/* Hexagon pattern */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="grid grid-cols-3 grid-rows-3 h-full w-full">
                        {[...Array(9)].map((_, i) => (
                          <div key={i} className="border border-black/20" />
                        ))}
                      </div>
                    </div>
                    
                    {/* N + AI Symbol */}
                    <div className="relative z-10">
                      <div className="text-black text-3xl flex items-center gap-0.5">
                        <span className="font-bold">N</span>
                        <Zap size={20} fill="black" className="text-black" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-[#39FF14] blur-xl opacity-30 -z-10" />
                </motion.div>

                {/* Text */}
                <h2 className="text-4xl tracking-tight">
                  <span className="text-white">Negoti</span>
                  <span className="text-[#39FF14]">AI</span>
                  <span className="text-white">te</span>
                </h2>
              </div>

              {/* Compact Versions */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                {/* Dark */}
                <div className="bg-black/50 rounded-2xl p-4 flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-xl flex items-center justify-center">
                    <div className="text-black text-xl flex items-center gap-0.5">
                      <span className="font-bold">N</span>
                      <Zap size={12} fill="black" className="text-black" />
                    </div>
                  </div>
                  <p className="text-white text-sm">
                    Negoti<span className="text-[#39FF14]">AI</span>te
                  </p>
                </div>

                {/* Light */}
                <div className="bg-white rounded-2xl p-4 flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-xl flex items-center justify-center">
                    <div className="text-black text-xl flex items-center gap-0.5">
                      <span className="font-bold">N</span>
                      <Zap size={12} fill="black" className="text-black" />
                    </div>
                  </div>
                  <p className="text-black text-sm">
                    Negoti<span className="text-[#39FF14]">AI</span>te
                  </p>
                </div>
              </div>

              {/* Icon only */}
              <div className="bg-black/50 rounded-2xl p-4">
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-lg flex items-center justify-center">
                    <div className="text-black text-lg flex items-center gap-0.5">
                      <span className="font-bold">N</span>
                      <Zap size={10} fill="black" className="text-black" />
                    </div>
                  </div>
                  <p className="text-white text-xs">Favicon / App Icon</p>
                </div>
              </div>
            </div>

            <div className="text-gray-400 text-sm space-y-2">
              <p>✓ Memorable icon mark</p>
              <p>✓ Lightning bolt = AI power</p>
              <p>✓ Works as standalone icon</p>
              <p>✓ Great for app/favicon</p>
            </div>
          </motion.div>

          {/* Variation 3: Minimalist Geometric */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="backdrop-blur-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-8"
          >
            <div className="text-center mb-6">
              <p className="text-gray-400 text-sm mb-6">Variation 3: Minimalist</p>
              
              {/* Logo 3 */}
              <div className="flex flex-col items-center justify-center mb-8">
                {/* Geometric Icon */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.7, type: 'spring' }}
                  className="relative mb-4"
                >
                  {/* Hexagon */}
                  <svg width="80" height="80" viewBox="0 0 100 100" className="drop-shadow-[0_0_20px_rgba(57,255,20,0.3)]">
                    {/* Outer hexagon */}
                    <polygon
                      points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                      fill="none"
                      stroke="#39FF14"
                      strokeWidth="2"
                    />
                    
                    {/* Inner N shape */}
                    <path
                      d="M 30 35 L 30 65 M 30 35 L 70 65 M 70 35 L 70 65"
                      stroke="#39FF14"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    
                    {/* AI dot indicator */}
                    <circle cx="78" cy="28" r="6" fill="#39FF14" />
                    <circle cx="78" cy="28" r="3" fill="#0A0F1E" />
                  </svg>
                </motion.div>

                {/* Text - Uppercase and spaced */}
                <h2 className="text-3xl tracking-[0.2em] uppercase">
                  <span className="text-white/90">NEGOTI</span>
                  <span className="text-[#39FF14]">AI</span>
                  <span className="text-white/90">TE</span>
                </h2>
              </div>

              {/* Compact Versions */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                {/* Dark with horizontal layout */}
                <div className="bg-black/50 rounded-2xl p-4 flex items-center justify-center gap-2">
                  <svg width="32" height="32" viewBox="0 0 100 100">
                    <polygon
                      points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                      fill="none"
                      stroke="#39FF14"
                      strokeWidth="3"
                    />
                    <path
                      d="M 30 35 L 30 65 M 30 35 L 70 65 M 70 35 L 70 65"
                      stroke="#39FF14"
                      strokeWidth="8"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <circle cx="78" cy="28" r="8" fill="#39FF14" />
                    <circle cx="78" cy="28" r="4" fill="#0A0F1E" />
                  </svg>
                  <p className="text-white text-xs tracking-wider">
                    NEGOTI<span className="text-[#39FF14]">AI</span>TE
                  </p>
                </div>

                {/* Light */}
                <div className="bg-white rounded-2xl p-4 flex items-center justify-center gap-2">
                  <svg width="32" height="32" viewBox="0 0 100 100">
                    <polygon
                      points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                      fill="none"
                      stroke="#39FF14"
                      strokeWidth="3"
                    />
                    <path
                      d="M 30 35 L 30 65 M 30 35 L 70 65 M 70 35 L 70 65"
                      stroke="#39FF14"
                      strokeWidth="8"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <circle cx="78" cy="28" r="8" fill="#39FF14" />
                    <circle cx="78" cy="28" r="4" fill="white" />
                  </svg>
                  <p className="text-black text-xs tracking-wider">
                    NEGOTI<span className="text-[#39FF14]">AI</span>TE
                  </p>
                </div>
              </div>

              {/* Icon only - stacked variations */}
              <div className="bg-black/50 rounded-2xl p-4">
                <div className="flex items-center justify-center gap-4">
                  <svg width="40" height="40" viewBox="0 0 100 100">
                    <polygon
                      points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                      fill="none"
                      stroke="#39FF14"
                      strokeWidth="3"
                    />
                    <path
                      d="M 30 35 L 30 65 M 30 35 L 70 65 M 70 35 L 70 65"
                      stroke="#39FF14"
                      strokeWidth="8"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <circle cx="78" cy="28" r="8" fill="#39FF14" />
                    <circle cx="78" cy="28" r="4" fill="#0A0F1E" />
                  </svg>
                  
                  <svg width="40" height="40" viewBox="0 0 100 100">
                    <polygon
                      points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                      fill="#39FF14"
                      stroke="none"
                    />
                    <path
                      d="M 30 35 L 30 65 M 30 35 L 70 65 M 70 35 L 70 65"
                      stroke="#0A0F1E"
                      strokeWidth="8"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </div>
                <p className="text-gray-400 text-xs mt-2">Icon Variations</p>
              </div>
            </div>

            <div className="text-gray-400 text-sm space-y-2">
              <p>✓ Tech/cyberpunk aesthetic</p>
              <p>✓ Hexagon = Structure</p>
              <p>✓ Dot indicator = AI active</p>
              <p>✓ Professional & futuristic</p>
            </div>
          </motion.div>
        </div>

        {/* Usage Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 backdrop-blur-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-8"
        >
          <h3 className="text-white text-2xl mb-6 text-center">Usage Recommendations</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <div className="text-[#39FF14] mb-2">Variation 1</div>
              <div className="text-gray-400 space-y-1">
                <p>→ Primary wordmark</p>
                <p>→ Website header</p>
                <p>→ Marketing materials</p>
                <p>→ Email signatures</p>
              </div>
            </div>
            <div>
              <div className="text-[#39FF14] mb-2">Variation 2</div>
              <div className="text-gray-400 space-y-1">
                <p>→ App icon / Favicon</p>
                <p>→ Social media profile</p>
                <p>→ Mobile app branding</p>
                <p>→ Most versatile</p>
              </div>
            </div>
            <div>
              <div className="text-[#39FF14] mb-2">Variation 3</div>
              <div className="text-gray-400 space-y-1">
                <p>→ Premium/enterprise feel</p>
                <p>→ Tech presentations</p>
                <p>→ Investor materials</p>
                <p>→ Print collateral</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
