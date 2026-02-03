import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Mic, 
  Copy, 
  Download,
  CheckCircle2,
  Lightbulb,
  Target,
  TrendingUp,
  Clock,
  ArrowLeft,
  Play
} from 'lucide-react';

interface ExecutionStrategyProps {
  onBack: () => void;
  onStartCoach: () => void;
}

export function ExecutionStrategy({ onBack, onStartCoach }: ExecutionStrategyProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tacticalReasons = [
    {
      icon: Target,
      title: 'Anchors to your JD scope',
      description: 'References Director-level responsibilities identified in the audit',
      impact: 'High'
    },
    {
      icon: TrendingUp,
      title: 'Addresses sign-on first',
      description: 'Easiest win with lowest long-term cost to employer',
      impact: 'High'
    },
    {
      icon: Lightbulb,
      title: 'Uses certification leverage',
      description: 'Ties immediate value to tangible credentials',
      impact: 'Medium'
    },
    {
      icon: Clock,
      title: 'Timing advantage',
      description: 'Sent before final acceptance creates urgency',
      impact: 'Medium'
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#000000]" />
      
      {/* Subtle background pattern */}
      <div className="fixed inset-0 opacity-[0.02]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Top Navigation */}
        <div className="border-b border-white/10 bg-black/20 backdrop-blur-xl">
          <div className="max-w-[1600px] mx-auto px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button 
                  onClick={onBack}
                  className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                >
                  <ArrowLeft size={20} />
                  <span>Back to Dashboard</span>
                </button>
              </div>
              
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all flex items-center gap-2 border border-white/10">
                  <Download size={16} />
                  <span>Export PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Header Section */}
        <div className="max-w-[1600px] mx-auto px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-[#39FF14]/10 border border-[#39FF14]/30 mb-4">
              <span className="text-[#39FF14] text-xs uppercase tracking-wider">Recommended Strategy</span>
            </div>
            <h1 className="text-white text-4xl mb-3 tracking-tight">
              The "Value-First" Pivot
            </h1>
            <p className="text-gray-400 text-lg">
              A data-backed approach to close the $30k compensation gap
            </p>
          </motion.div>
        </div>

        {/* Main Split View */}
        <div className="max-w-[1600px] mx-auto px-8 pb-32">
          <div className="grid grid-cols-12 gap-6">
            {/* Left Side - The Script */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="col-span-8"
            >
              <div className="backdrop-blur-2xl bg-white/[0.03] rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
                {/* Email Editor Header */}
                <div className="border-b border-white/10 p-5 bg-white/[0.02]">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-white text-lg">Negotiation Email</h2>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleCopy}
                        className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all flex items-center gap-2 border border-white/10"
                      >
                        {copied ? (
                          <>
                            <CheckCircle2 size={16} className="text-[#39FF14]" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={16} />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Email Fields */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500 text-xs w-14">To:</span>
                      <input
                        type="text"
                        placeholder="recruiter@techcorp.com"
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#39FF14]/50 transition-all"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500 text-xs w-14">Subject:</span>
                      <input
                        type="text"
                        value="Re: Senior Product Manager Offer"
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#39FF14]/50 transition-all"
                        readOnly
                      />
                    </div>
                  </div>
                </div>

                {/* Email Body */}
                <div className="p-6">
                  <div className="prose prose-invert max-w-none">
                    <div className="text-gray-300 leading-relaxed space-y-3 text-sm">
                      <p>Dear [Recruiter Name],</p>

                      <p>
                        I'm incredibly excited about the vision for the Senior Product Manager role and 
                        the opportunity to contribute to [Company]'s growth trajectory. After carefully 
                        reviewing the offer and the detailed job description, I wanted to discuss a few 
                        points that would help me feel confident about accepting.
                      </p>

                      <p>
                        <span className="bg-[#39FF14]/20 text-[#39FF14] px-1.5 py-0.5 rounded border border-[#39FF14]/40">
                          Given my recent AI Product Management certification
                        </span>{' '}
                        and the scope of work outlined in the JD—which includes managing a team of 12, 
                        owning a $2M+ budget, and driving cross-functional strategic initiatives—I believe 
                        the responsibilities align more closely with a Director-level role in terms of impact 
                        and complexity.
                      </p>

                      <p>
                        With that context, I'd like to propose{' '}
                        <span className="bg-[#39FF14]/20 text-[#39FF14] px-1.5 py-0.5 rounded border border-[#39FF14]/40">
                          a $30,000 sign-on bonus
                        </span>{' '}
                        to bridge the gap between the current offer and market rate for this scope. 
                        This would acknowledge the immediate value I'm bringing and the certification 
                        investment I've made to hit the ground running.
                      </p>

                      <p>
                        Alternatively, if a sign-on bonus isn't feasible, I'd be open to discussing:
                      </p>

                      <ul className="space-y-2 ml-6">
                        <li className="text-gray-300 text-sm">
                          <span className="bg-[#39FF14]/20 text-[#39FF14] px-1.5 py-0.5 rounded border border-[#39FF14]/40">
                            Title adjustment to "Director, Product Management"
                          </span>{' '}
                          to reflect the JD scope
                        </li>
                        <li className="text-gray-300 text-sm">
                          Accelerated equity vesting (25% first year instead of standard cliff)
                        </li>
                        <li className="text-gray-300 text-sm">
                          Higher bonus target percentage
                        </li>
                      </ul>

                      <p>
                        I'm confident we can find an arrangement that works for both sides. I'm genuinely 
                        enthusiastic about this opportunity and look forward to your thoughts.
                      </p>

                      <p>
                        Best regards,<br />
                        [Your Name]
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Stats */}
                <div className="border-t border-white/10 p-3 bg-white/[0.02]">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-4">
                      <span className="text-gray-500">Word count: 247</span>
                      <span className="text-gray-500">Reading time: ~1 min</span>
                      <span className="text-[#39FF14]">6 key phrases highlighted</span>
                    </div>
                    <div className="text-gray-500">
                      Auto-saved
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Side - The Coach */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="col-span-4"
            >
              <div className="backdrop-blur-2xl bg-white/[0.03] rounded-3xl p-6 border border-white/10 shadow-2xl sticky top-8">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xl bg-[#39FF14]/20 flex items-center justify-center">
                    <Lightbulb className="text-[#39FF14]" size={18} />
                  </div>
                  <h2 className="text-white text-lg">Why This Works</h2>
                </div>

                <p className="text-gray-400 text-xs mb-5 leading-relaxed">
                  This strategy is optimized based on your specific leverage points and market dynamics.
                </p>

                {/* Tactical Reasons */}
                <div className="space-y-3">
                  {tacticalReasons.map((reason, index) => (
                    <motion.div
                      key={reason.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-all group"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#39FF14]/20 transition-all">
                          <reason.icon className="text-gray-400 group-hover:text-[#39FF14] transition-all" size={14} />
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1.5">
                            <h3 className="text-white text-xs">{reason.title}</h3>
                            <span className={`
                              text-xs px-2 py-0.5 rounded-full
                              ${reason.impact === 'High' 
                                ? 'bg-[#39FF14]/20 text-[#39FF14] border border-[#39FF14]/40' 
                                : 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/40'
                              }
                            `}>
                              {reason.impact}
                            </span>
                          </div>
                          <p className="text-gray-400 text-xs leading-relaxed">
                            {reason.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Success Rate */}
                <div className="mt-5 p-3 rounded-xl bg-gradient-to-br from-[#39FF14]/10 to-[#14B8A6]/10 border border-[#39FF14]/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-xs">Historical Success Rate</span>
                    <span className="text-[#39FF14] text-lg">76%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '76%' }}
                      transition={{ duration: 1.5, delay: 1 }}
                      className="h-full bg-gradient-to-r from-[#39FF14] to-[#14B8A6]"
                    />
                  </div>
                  <p className="text-gray-500 text-xs mt-2">
                    Based on 2,400+ similar negotiations
                  </p>
                </div>

                {/* Tips */}
                <div className="mt-5 p-3 rounded-xl bg-white/5 border border-white/10">
                  <h4 className="text-white text-xs mb-2">Pro Tips</h4>
                  <ul className="space-y-1.5">
                    <li className="flex items-start gap-2 text-xs text-gray-400">
                      <CheckCircle2 size={12} className="text-[#39FF14] flex-shrink-0 mt-0.5" />
                      <span>Send during business hours (10am-2pm optimal)</span>
                    </li>
                    <li className="flex items-start gap-2 text-xs text-gray-400">
                      <CheckCircle2 size={12} className="text-[#39FF14] flex-shrink-0 mt-0.5" />
                      <span>Wait 24-48 hours before following up</span>
                    </li>
                    <li className="flex items-start gap-2 text-xs text-gray-400">
                      <CheckCircle2 size={12} className="text-[#39FF14] flex-shrink-0 mt-0.5" />
                      <span>Keep tone collaborative, not confrontational</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating Action Bar */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
        >
          <div className="backdrop-blur-2xl bg-black/40 rounded-full p-2 border border-white/20 shadow-2xl">
            <div className="flex items-center gap-3 px-4">
              <button 
                onClick={onStartCoach}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-[#39FF14] hover:bg-[#2dd10f] text-black transition-all shadow-[0_0_30px_rgba(57,255,20,0.3)] group text-sm"
              >
                <div className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mic size={16} className="text-black" />
                </div>
                <span className="pr-1">Practice this script with AI</span>
              </button>

              <div className="h-6 w-px bg-white/20" />

              <button className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all border border-white/10 text-sm">
                <Play size={16} />
                <span>Watch Example</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}