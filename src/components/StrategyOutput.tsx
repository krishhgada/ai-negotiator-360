import { GlassCard } from './GlassCard';
import { ArrowLeft, Target, Award, Mic, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface StrategyOutputProps {
  onBack: () => void;
}

export function StrategyOutput({ onBack }: StrategyOutputProps) {
  return (
    <div className="min-h-screen py-12">
      {/* Back button */}
      <button 
        onClick={onBack}
        className="mb-8 text-gray-400 hover:text-white transition-colors flex items-center gap-2"
      >
        <ArrowLeft size={20} />
        Back
      </button>

      {/* Title */}
      <div className="mb-8">
        <h1 className="text-white">Negotiation Plan</h1>
      </div>

      {/* Strategy Cards Stack */}
      <div className="space-y-4 mb-6">
        {/* Primary Target - Glowing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard glow className="border-[#39FF14]/50">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#39FF14]/20 flex items-center justify-center flex-shrink-0">
                <Target className="text-[#39FF14]" size={24} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs text-[#39FF14] uppercase tracking-wider">Primary Target</span>
                  <div className="h-1 w-1 rounded-full bg-[#39FF14]" />
                  <span className="text-xs text-gray-400">Highest Impact</span>
                </div>
                
                <h3 className="text-white mb-2">Sign-On Bonus</h3>
                
                <div className="mb-3">
                  <div className="text-[#39FF14] text-4xl mb-1">$30k</div>
                  <p className="text-gray-400 text-sm">Recommended ask</p>
                </div>
                
                <div className="bg-white/5 rounded-xl p-3 border-l-2 border-[#39FF14]/50">
                  <p className="text-gray-300 text-sm italic leading-relaxed">
                    "Use the 'immediate certification value' leverage point."
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Secondary Target */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <GlassCard>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                <Award className="text-white/70" size={24} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs text-gray-400 uppercase tracking-wider">Secondary Target</span>
                </div>
                
                <h3 className="text-white mb-2">Title Bump</h3>
                
                <p className="text-gray-400 text-sm leading-relaxed">
                  Request "Director" title to match the scope identified in the JD audit gap.
                </p>
              </div>
              
              <ChevronRight className="text-gray-600" size={20} />
            </div>
          </GlassCard>
        </motion.div>

        {/* Equity Acceleration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <GlassCard>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="text-white/70" size={24} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs text-gray-400 uppercase tracking-wider">Fallback Option</span>
                </div>
                
                <h3 className="text-white mb-2">Equity Acceleration</h3>
                
                <p className="text-gray-400 text-sm leading-relaxed">
                  If sign-on is rejected, negotiate for 25% first-year vest.
                </p>
              </div>
              
              <ChevronRight className="text-gray-600" size={20} />
            </div>
          </GlassCard>
        </motion.div>

        {/* Practice Mode */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <GlassCard className="bg-gradient-to-br from-white/10 to-white/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#39FF14]/20 flex items-center justify-center flex-shrink-0">
                <Mic className="text-[#39FF14]" size={24} />
              </div>
              
              <div className="flex-1">
                <h3 className="text-white mb-1">Practice Mode</h3>
                <p className="text-gray-400 text-sm">
                  Simulate the call before you negotiate
                </p>
              </div>
              
              <div className="w-8 h-8 rounded-full bg-[#39FF14] flex items-center justify-center">
                <ChevronRight className="text-black" size={18} />
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Action Button */}
      <button
        className="w-full py-4 bg-[#39FF14] text-black rounded-[20px] hover:bg-[#2dd10f] transition-all shadow-[0_0_30px_rgba(57,255,20,0.3)] flex items-center justify-center gap-3"
      >
        <Mic size={20} />
        <span>Start Practice Session</span>
      </button>

      {/* Additional info */}
      <p className="text-center text-gray-500 text-sm mt-6">
        AI will simulate realistic recruiter responses
      </p>
    </div>
  );
}

function TrendingUp({ className, size }: { className?: string; size?: number }) {
  return (
    <svg
      width={size || 24}
      height={size || 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}
