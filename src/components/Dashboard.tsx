import { motion } from 'motion/react';
import { Plus, FolderOpen, BookOpen, Settings, HelpCircle, LayoutDashboard, Shield, FileText, Eye, Trash2, MoreVertical } from 'lucide-react';
import { Logo } from './Logo';
import { useState, useEffect } from 'react';
import { UserProfile } from '../lib/profileService';

interface DashboardProps {
  onStartNegotiation: () => void;
  onSettingsClick: () => void;
  onResumeNegotiation: (negotiationId: string, lastScreen: string) => void;
  onViewCompletedNegotiation: (negotiationId: string) => void;
  negotiations?: any[];
  onDeleteNegotiation?: (negotiationId: string) => void;
  userProfile: UserProfile | null;
  userInitials: string;
  userFirstName: string;
}

export function Dashboard({ onStartNegotiation, onSettingsClick, onResumeNegotiation, onViewCompletedNegotiation, negotiations, onDeleteNegotiation, userProfile, userInitials, userFirstName }: DashboardProps) {
  const [currentNegotiations, setCurrentNegotiations] = useState(negotiations || []);

  useEffect(() => {
    if (negotiations !== undefined) {
      setCurrentNegotiations(negotiations);
    }
  }, [negotiations]);

  const handleDeleteNegotiation = (negotiationId: string) => {
    if (onDeleteNegotiation) {
      onDeleteNegotiation(negotiationId);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#000000]" />

      <div className="relative z-10 flex min-h-screen">
        {/* Sidebar */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-64 border-r border-white/10 bg-white/[0.02] backdrop-blur-2xl flex flex-col"
        >
          {/* Logo */}
          <div className="p-6 border-b border-white/10">
            <Logo />
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <div className="space-y-2">
              {[
                { icon: LayoutDashboard, label: 'Dashboard', active: true, onClick: () => {} },
                { icon: FolderOpen, label: 'My Negotiations', active: false, onClick: () => {} },
                { icon: BookOpen, label: 'Resources', active: false, onClick: () => {} },
                { icon: Settings, label: 'Settings', active: false, onClick: onSettingsClick },
                { icon: HelpCircle, label: 'Help', active: false, onClick: () => {} },
              ].map((item, index) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={item.onClick}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                    ${item.active 
                      ? 'bg-[#39FF14]/20 text-[#39FF14] border border-[#39FF14]/50' 
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                    }
                  `}
                >
                  <item.icon size={20} />
                  <span className="text-sm">{item.label}</span>
                </motion.button>
              ))}
            </div>
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#39FF14] to-[#2dd10f] flex items-center justify-center">
                <span className="text-black text-sm font-semibold">{userInitials}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white text-sm truncate">{userProfile?.full_name || 'User'}</div>
                <div className="text-gray-500 text-xs truncate">{userProfile?.email || ''}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Top Bar */}
          <div className="border-b border-white/10 bg-black/20 backdrop-blur-xl p-6">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              <div>
                <h1 className="text-white text-3xl mb-1">
                  Welcome back, {userFirstName}
                </h1>
                <p className="text-gray-400">
                  Let's work on your next big win
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="text-[#39FF14]" size={20} />
                <span className="text-[#39FF14] text-sm">Secure</span>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="p-8">
            <div className="max-w-6xl mx-auto">
              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-12"
              >
                <h2 className="text-white text-xl mb-6">Quick Actions</h2>
                <div className="grid grid-cols-3 gap-6">
                  {/* Start New Negotiation - Primary */}
                  <motion.button
                    onClick={onStartNegotiation}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="col-span-2 backdrop-blur-2xl bg-gradient-to-br from-[#39FF14]/10 to-[#14B8A6]/10 rounded-3xl p-8 border border-[#39FF14]/30 hover:border-[#39FF14]/50 transition-all text-left group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-14 h-14 rounded-2xl bg-[#39FF14] flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Plus size={28} className="text-black" />
                      </div>
                      <div className="text-[#39FF14] text-sm">Get Started →</div>
                    </div>
                    <h3 className="text-white text-2xl mb-2">Start New Negotiation</h3>
                    <p className="text-gray-400">Begin a new salary negotiation with AI-powered insights</p>
                  </motion.button>

                  {/* Resources */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="backdrop-blur-2xl bg-white/[0.03] rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
                      <BookOpen size={24} className="text-white/70" />
                    </div>
                    <h3 className="text-white text-lg mb-2">View Resources</h3>
                    <p className="text-gray-400 text-sm">Learn negotiation tactics and strategies</p>
                  </motion.div>
                </div>
              </motion.div>

              {/* Your Negotiations */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-white text-xl">Your Negotiations</h2>
                  <button className="text-gray-400 hover:text-white text-sm transition-colors">
                    View All →
                  </button>
                </div>

                {currentNegotiations.length > 0 ? (
                  <div className="space-y-4">
                    {currentNegotiations.map((neg, index) => {
                      const formattedDate = new Date(neg.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: '2-digit'
                      });

                      return (
                        <motion.div
                          key={neg.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="w-full backdrop-blur-2xl bg-white/[0.03] rounded-2xl p-6 border border-white/10 hover:border-[#39FF14]/30 transition-all group cursor-pointer"
                        >
                          <div className="flex items-center justify-between">
                            <div
                              className="flex items-center gap-4 flex-1 cursor-pointer"
                              onClick={() => {
                                if (neg.status === 'In Progress' || neg.status === 'draft') {
                                  onResumeNegotiation(neg.id, neg.last_screen || 'job-offer');
                                } else {
                                  onViewCompletedNegotiation(neg.id);
                                }
                              }}
                            >
                              <div className={`
                                w-12 h-12 rounded-xl flex items-center justify-center transition-all
                                ${neg.status === 'In Progress' || neg.status === 'draft'
                                  ? 'bg-[#39FF14]/10 group-hover:bg-[#39FF14]/20'
                                  : 'bg-white/5 group-hover:bg-white/10'
                                }
                              `}>
                                <FileText
                                  className={`
                                    transition-all
                                    ${neg.status === 'In Progress' || neg.status === 'draft'
                                      ? 'text-[#39FF14]'
                                      : 'text-white/70 group-hover:text-white'
                                    }
                                  `}
                                  size={20}
                                />
                              </div>
                              <div className="text-left">
                                <h3 className="text-white mb-1">{neg.title}</h3>
                                <p className="text-gray-400 text-sm">{neg.company}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-6">
                              <div className="text-right">
                                <div className={`
                                  inline-block px-3 py-1 rounded-full text-xs mb-1
                                  ${neg.status === 'In Progress'
                                    ? 'bg-[#39FF14]/20 text-[#39FF14] border border-[#39FF14]/40'
                                    : neg.status === 'draft'
                                    ? 'bg-gray-500/20 text-gray-400 border border-gray-500/40'
                                    : 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                                  }
                                `}>
                                  {neg.status === 'draft' ? 'Draft' : neg.status}
                                </div>
                                <div className="text-gray-500 text-xs">{formattedDate}</div>
                                <div className={`
                                  text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity
                                  ${neg.status === 'In Progress' || neg.status === 'draft' ? 'text-[#39FF14]' : 'text-blue-400'}
                                `}>
                                  {neg.status === 'In Progress' || neg.status === 'draft' ? 'Resume →' : 'View Details →'}
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (neg.status === 'In Progress' || neg.status === 'draft') {
                                      onResumeNegotiation(neg.id, neg.last_screen || 'job-offer');
                                    } else {
                                      onViewCompletedNegotiation(neg.id);
                                    }
                                  }}
                                  className="p-2 rounded-lg hover:bg-white/10 transition-all"
                                  title="View"
                                >
                                  <Eye size={16} className="text-gray-400 hover:text-white" />
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteNegotiation(neg.id);
                                  }}
                                  className="p-2 rounded-lg hover:bg-white/10 transition-all"
                                  title="Delete"
                                >
                                  <Trash2 size={16} className="text-gray-400 hover:text-red-500" />
                                </button>
                                <button
                                  onClick={(e) => e.stopPropagation()}
                                  className="p-2 rounded-lg hover:bg-white/10 transition-all"
                                  title="More options"
                                >
                                  <MoreVertical size={16} className="text-gray-400 hover:text-white" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="backdrop-blur-2xl bg-white/[0.03] rounded-3xl p-12 border border-white/10 text-center">
                    <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
                      <FolderOpen size={32} className="text-white/50" />
                    </div>
                    <h3 className="text-white text-xl mb-2">No negotiations yet</h3>
                    <p className="text-gray-400 mb-6">Start your first negotiation to see results here</p>
                    <button
                      onClick={onStartNegotiation}
                      className="px-6 py-3 bg-[#39FF14] text-black rounded-xl hover:bg-[#2dd10f] transition-all"
                    >
                      Start Your First Negotiation
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}