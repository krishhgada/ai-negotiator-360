import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, ArrowRight, Settings, Download, Share2, MessageSquare, Briefcase, 
  DollarSign, TrendingUp, Calendar, MapPin, Award, Target, BookOpen,
  ChevronRight, CheckCircle2, Clock, AlertCircle, Zap, Shield, Users
} from 'lucide-react';
import { Logo } from './Logo';

interface NegotiationCommandCenterProps {
  onBack: () => void;
  onViewStrategy: () => void;
  onSettingsClick: () => void;
}

export function NegotiationCommandCenter({ onBack, onViewStrategy, onSettingsClick }: NegotiationCommandCenterProps) {
  const [activeNav, setActiveNav] = useState('dashboard');

  const handleNavClick = (itemId: string) => {
    setActiveNav(itemId);
    if (itemId === 'settings') {
      onSettingsClick();
    }
  };

  const navItems = [
    { id: 'dashboard', icon: ArrowLeft, label: 'Dashboard' },
    { id: 'strategy', icon: Target, label: 'Strategy' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  const rareSkills = [
    { skill: 'AI/ML Leadership', match: '98%' },
    { skill: 'B2B SaaS Scale', match: '95%' },
    { skill: 'Team Building (10+)', match: '92%' },
    { skill: 'Revenue Growth', match: '88%' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#000000]" />
      <div className="fixed inset-0 opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(57, 255, 20, 0.05)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 flex min-h-screen">
        {/* Vertical Navigation Sidebar */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-20 border-r border-white/10 bg-white/[0.02] backdrop-blur-2xl flex flex-col items-center py-8 gap-6"
        >
          {/* Logo */}
          <div className="w-12 h-12 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(57,255,20,0.3)] mb-4">
            <span className="text-black text-xl">N</span>
          </div>

          {/* Nav items */}
          <div className="flex flex-col gap-4">
            {navItems.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleNavClick(item.id)}
                className={`
                  w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300
                  ${activeNav === item.id
                    ? 'bg-[#39FF14]/20 text-[#39FF14] border border-[#39FF14]/50'
                    : 'bg-white/5 text-gray-500 hover:bg-white/10 hover:text-white border border-transparent'
                  }
                `}
                title={item.label}
              >
                <item.icon size={20} />
              </motion.button>
            ))}
          </div>

          {/* Status indicator at bottom */}
          <div className="mt-auto">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
              <div className="flex flex-col items-center gap-1">
                <Shield size={16} className="text-[#39FF14]" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#39FF14] animate-pulse" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Content Area */}
        <div className="flex-1 p-8 overflow-y-auto">
          {/* Header */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-4">
                <button
                  onClick={onBack}
                  className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M12 19l-7-7 7-7"/>
                  </svg>
                  Back
                </button>
                <h1 className="text-white text-3xl tracking-tight">Your Negotiation Snapshot</h1>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10">
                <div className="w-2 h-2 rounded-full bg-[#39FF14] animate-pulse" />
                <span className="text-gray-400 text-sm">Live Analysis</span>
              </div>
            </div>
            <p className="text-gray-400">Current position and future projection based on your profile</p>
          </motion.div>

          {/* Workflow Progress Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl p-6 border border-white/10 mb-8"
          >
            <div className="flex items-center justify-between">
              {/* Step 1 */}
              <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 rounded-xl bg-[#39FF14]/20 border border-[#39FF14]/50 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#39FF14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="text-white text-sm">Information Collected</div>
                  <div className="text-gray-500 text-xs">Complete</div>
                </div>
              </div>

              {/* Connector */}
              <div className="w-16 h-px bg-gradient-to-r from-[#39FF14] to-[#14B8A6] mx-4" />

              {/* Step 2 */}
              <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 rounded-xl bg-[#14B8A6]/20 border border-[#14B8A6]/50 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
                </div>
                <div className="flex-1">
                  <div className="text-white text-sm">Analysis & Snapshot</div>
                  <div className="text-[#14B8A6] text-xs">Current</div>
                </div>
              </div>

              {/* Connector */}
              <div className="w-16 h-px bg-white/10 mx-4" />

              {/* Step 3 */}
              <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Target className="text-gray-500" size={18} />
                </div>
                <div className="flex-1">
                  <div className="text-gray-400 text-sm">Strategy & Coaching</div>
                  <div className="text-gray-600 text-xs">Next</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3-Column Bento Grid */}
          <div className="grid grid-cols-12 gap-6">
            {/* Left Column - Total Compensation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="col-span-4"
            >
              <div className="backdrop-blur-2xl bg-white/[0.03] rounded-3xl p-8 border border-white/10 h-full shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-white text-lg">Total Compensation</h2>
                  <TrendingUp className="text-[#39FF14]" size={18} />
                </div>

                {/* Activity Rings */}
                <div className="relative flex items-center justify-center my-8">
                  <svg width="240" height="240" className="relative">
                    {/* Outer ring - Lime bonus (75% filled) */}
                    <motion.circle
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 0.75 }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
                      cx="120"
                      cy="120"
                      r="110"
                      fill="none"
                      stroke="#BFFF00"
                      strokeWidth="12"
                      strokeLinecap="round"
                      transform="rotate(-90 120 120)"
                      strokeDasharray="691"
                      strokeDashoffset="172.75"
                      style={{
                        filter: 'drop-shadow(0 0 8px rgba(191, 255, 0, 0.5))'
                      }}
                    />
                    
                    {/* Middle ring - Teal equity (85% filled) */}
                    <motion.circle
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 0.85 }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.6 }}
                      cx="120"
                      cy="120"
                      r="85"
                      fill="none"
                      stroke="#14B8A6"
                      strokeWidth="12"
                      strokeLinecap="round"
                      transform="rotate(-90 120 120)"
                      strokeDasharray="534"
                      strokeDashoffset="79.9"
                      style={{
                        filter: 'drop-shadow(0 0 8px rgba(20, 184, 166, 0.5))'
                      }}
                    />
                    
                    {/* Inner ring - Green base (95% filled) */}
                    <motion.circle
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 0.95 }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.8 }}
                      cx="120"
                      cy="120"
                      r="60"
                      fill="none"
                      stroke="#39FF14"
                      strokeWidth="12"
                      strokeLinecap="round"
                      transform="rotate(-90 120 120)"
                      strokeDasharray="377"
                      strokeDashoffset="18.85"
                      style={{
                        filter: 'drop-shadow(0 0 8px rgba(57, 255, 20, 0.6))'
                      }}
                    />
                  </svg>
                  
                  {/* Center value */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 1.2 }}
                    className="absolute inset-0 flex items-center justify-center flex-col"
                  >
                    <div className="text-[#39FF14] text-6xl tracking-tight mb-1">$245k</div>
                    <div className="text-gray-500 text-sm">Annual</div>
                  </motion.div>
                </div>

                {/* Legend */}
                <div className="space-y-3 mt-8">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-[#39FF14]" style={{ boxShadow: '0 0 8px rgba(57, 255, 20, 0.6)' }} />
                      <span className="text-gray-400 text-sm">Base Salary</span>
                    </div>
                    <span className="text-white">$160,000</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-[#14B8A6]" style={{ boxShadow: '0 0 8px rgba(20, 184, 166, 0.5)' }} />
                      <span className="text-gray-400 text-sm">Equity (4yr)</span>
                    </div>
                    <span className="text-white">$65,000</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-[#BFFF00]" style={{ boxShadow: '0 0 8px rgba(191, 255, 0, 0.5)' }} />
                      <span className="text-gray-400 text-sm">Bonus Target</span>
                    </div>
                    <span className="text-white">$20,000</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Center Column - Role vs Reality */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="col-span-5"
            >
              <div className="backdrop-blur-2xl bg-white/[0.03] rounded-3xl p-8 border border-white/10 h-full shadow-2xl">
                <h2 className="text-white text-lg mb-6">Role vs. Reality</h2>

                <div className="space-y-6">
                  {/* Comparison Cards */}
                  <div className="grid grid-cols-2 gap-4">
                    {/* Left - Offer */}
                    <div className="backdrop-blur-xl bg-white/5 rounded-2xl p-5 border border-white/10">
                      <div className="text-gray-400 text-xs uppercase tracking-wider mb-2">Offer Title</div>
                      <div className="text-white text-lg mb-1">Senior Manager</div>
                      <div className="text-gray-500 text-xs">Level: IC4</div>
                    </div>

                    {/* Right - Reality */}
                    <div className="backdrop-blur-xl bg-[#39FF14]/5 rounded-2xl p-5 border border-[#39FF14]/30">
                      <div className="text-gray-400 text-xs uppercase tracking-wider mb-2">JD Responsibility</div>
                      <div className="text-white text-lg mb-1">Director Level</div>
                      <div className="text-[#39FF14] text-xs">Level: IC5</div>
                    </div>
                  </div>

                  {/* Gap Detection Arrow */}
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="relative"
                  >
                    <div className="backdrop-blur-xl bg-gradient-to-r from-[#39FF14]/10 to-[#39FF14]/20 rounded-2xl p-6 border border-[#39FF14]/40 overflow-hidden">
                      {/* Animated background glow */}
                      <motion.div
                        animate={{
                          x: ['-100%', '100%'],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                        className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-[#39FF14]/20 to-transparent"
                      />

                      <div className="relative flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <motion.div
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            <ArrowRight className="text-[#39FF14]" size={28} />
                          </motion.div>
                          <div>
                            <div className="text-[#39FF14] text-xl mb-1">+$30k Gap Detected</div>
                            <div className="text-gray-400 text-xs">Scope exceeds compensation tier</div>
                          </div>
                        </div>
                        <Zap className="text-[#39FF14]" size={20} />
                      </div>
                    </div>
                  </motion.div>

                  {/* Key Responsibilities Comparison */}
                  <div className="space-y-2">
                    <div className="text-gray-400 text-xs mb-2">Scope Analysis</div>
                    
                    {['Team Size: 12 reports', 'Budget Authority: $2M+', 'Strategic Planning: Required', 'Cross-functional Leadership'].map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1 + index * 0.1 }}
                        className="flex items-center gap-2 p-2 rounded-xl bg-white/5"
                      >
                        <CheckCircle2 size={14} className="text-[#39FF14] flex-shrink-0" />
                        <span className="text-gray-300 text-xs">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Leverage Score */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="col-span-3"
            >
              <div className="backdrop-blur-2xl bg-white/[0.03] rounded-3xl p-8 border border-white/10 h-full shadow-2xl">
                <h2 className="text-white text-lg mb-6">Leverage Score</h2>

                {/* Speedometer Gauge */}
                <div className="relative mb-6">
                  <svg width="180" height="120" viewBox="0 0 180 120" className="mx-auto">
                    <defs>
                      <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{ stopColor: '#ef4444', stopOpacity: 1 }} />
                        <stop offset="50%" style={{ stopColor: '#eab308', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#39FF14', stopOpacity: 1 }} />
                      </linearGradient>
                    </defs>

                    {/* Background arc */}
                    <path
                      d="M 25 100 A 65 65 0 0 1 155 100"
                      fill="none"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="14"
                      strokeLinecap="round"
                    />

                    {/* Foreground arc */}
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 0.88 }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                      d="M 25 100 A 65 65 0 0 1 155 100"
                      fill="none"
                      stroke="url(#gaugeGradient)"
                      strokeWidth="14"
                      strokeLinecap="round"
                      strokeDasharray="204"
                      strokeDashoffset="24.48"
                      style={{
                        filter: 'drop-shadow(0 0 8px rgba(57, 255, 20, 0.5))'
                      }}
                    />

                    {/* Needle */}
                    <motion.g
                      initial={{ rotate: -90 }}
                      animate={{ rotate: 68.4 }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                      style={{ transformOrigin: '90px 100px' }}
                    >
                      <line
                        x1="90"
                        y1="100"
                        x2="90"
                        y2="45"
                        stroke="#39FF14"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="90"
                        cy="100"
                        r="5"
                        fill="#39FF14"
                        style={{
                          filter: 'drop-shadow(0 0 6px rgba(57, 255, 20, 0.8))'
                        }}
                      />
                    </motion.g>
                  </svg>

                  {/* Score display */}
                  <div className="text-center -mt-2">
                    <div className="text-[#39FF14] text-3xl mb-1">88</div>
                    <div className="text-gray-500 text-xs">out of 100</div>
                    <div className="inline-block mt-2 px-3 py-0.5 rounded-full bg-[#39FF14]/20 border border-[#39FF14]/40">
                      <span className="text-[#39FF14] text-xs">High</span>
                    </div>
                  </div>
                </div>

                {/* Rare Skills Matched */}
                <div className="space-y-2">
                  <div className="text-gray-400 text-xs mb-3">Rare Skills Matched</div>
                  
                  {rareSkills.map((item, index) => (
                    <motion.div
                      key={item.skill}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + index * 0.15 }}
                      className="p-2.5 rounded-xl bg-white/5 border border-white/10"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-white text-xs">{item.skill}</span>
                        <span className="text-[#39FF14] text-xs">{item.match}</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: item.match }}
                          transition={{ duration: 1, delay: 1.2 + index * 0.15 }}
                          className="h-full bg-gradient-to-r from-[#39FF14] to-[#2dd10f] rounded-full"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* View Strategy Button */}
          <div className="mt-8">
            <motion.button
              onClick={onViewStrategy}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 px-6 bg-[#39FF14] text-black rounded-2xl hover:bg-[#2dd10f] transition-all shadow-[0_0_30px_rgba(57,255,20,0.3)] flex items-center justify-center gap-3 text-sm"
            >
              <Target size={18} />
              <span>View Negotiation Strategy</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}