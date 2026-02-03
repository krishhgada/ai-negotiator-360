import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Mail, 
  Bell, 
  Lock, 
  Eye, 
  Shield, 
  Palette, 
  Database,
  LogOut,
  ChevronRight,
  Check,
  X,
  ArrowLeft,
  AlertCircle,
  TrendingUp
} from 'lucide-react';

interface SettingsProps {
  onBack: () => void;
  onLogout: () => void;
}

export function Settings({ onBack, onLogout }: SettingsProps) {
  const [activeSection, setActiveSection] = useState<string>('account');
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  
  // Settings state
  const [settings, setSettings] = useState({
    // Account
    fullName: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    
    // Notifications
    emailNotifications: true,
    negotiationUpdates: true,
    weeklyDigest: false,
    marketInsights: true,
    
    // Display
    darkMode: true,
    compactView: false,
    animationsEnabled: true,
    
    // Privacy
    dataSharing: false,
    anonymousAnalytics: true,
  });

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    setShowLogoutConfirm(false);
    onLogout();
  };

  const sections = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'display', label: 'Display', icon: Palette },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'privacy', label: 'Privacy & Data', icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Header */}
      <div className="border-b border-white/10 backdrop-blur-xl bg-black/40 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-2xl">Settings</h1>
                <p className="text-gray-400 text-sm">Manage your account and preferences</p>
              </div>
            </div>
            
            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl p-4 border border-white/10 sticky top-24">
              <nav className="space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      activeSection === section.id
                        ? 'bg-[#39FF14]/20 text-[#39FF14] border border-[#39FF14]/50'
                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <section.icon size={20} />
                    <span>{section.label}</span>
                    {activeSection === section.id && (
                      <ChevronRight size={16} className="ml-auto" />
                    )}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Account Settings */}
              {activeSection === 'account' && (
                <>
                  <div className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl p-6 border border-white/10">
                    <h2 className="text-xl mb-6 flex items-center gap-2">
                      <User size={24} className="text-[#39FF14]" />
                      Account Information
                    </h2>
                    
                    <div className="space-y-4">
                      {/* Profile Picture */}
                      <div className="flex items-center gap-4 pb-6 border-b border-white/10">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#39FF14] to-[#2dd10f] flex items-center justify-center">
                          <span className="text-black text-2xl">SJ</span>
                        </div>
                        <div>
                          <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm">
                            Change Photo
                          </button>
                          <p className="text-gray-500 text-xs mt-1">JPG, PNG or GIF. Max 2MB</p>
                        </div>
                      </div>

                      {/* Full Name */}
                      <div>
                        <label className="text-gray-300 text-sm mb-2 block">Full Name</label>
                        <input
                          type="text"
                          value={settings.fullName}
                          onChange={(e) => setSettings(prev => ({ ...prev, fullName: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-[#39FF14]/50 text-white placeholder-gray-500 focus:outline-none transition-all"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className="text-gray-300 text-sm mb-2 block">Email Address</label>
                        <div className="relative">
                          <input
                            type="email"
                            value={settings.email}
                            onChange={(e) => setSettings(prev => ({ ...prev, email: e.target.value }))}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-[#39FF14]/50 text-white placeholder-gray-500 focus:outline-none transition-all"
                          />
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-[#39FF14] text-xs">
                            <Check size={14} />
                            <span>Verified</span>
                          </div>
                        </div>
                      </div>

                      {/* Save Button */}
                      <div className="pt-4">
                        <button className="px-6 py-3 rounded-xl bg-[#39FF14] text-black hover:bg-[#2dd10f] transition-all shadow-[0_0_30px_rgba(57,255,20,0.3)]">
                          Save Changes
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Delete Account */}
                  <div className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl p-6 border border-red-500/30">
                    <h3 className="text-lg mb-2 text-red-400">Danger Zone</h3>
                    <p className="text-gray-400 text-sm mb-4">
                      Once you delete your account, there is no going back. Please be certain.
                    </p>
                    <button className="px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all text-sm">
                      Delete Account
                    </button>
                  </div>
                </>
              )}

              {/* Notifications */}
              {activeSection === 'notifications' && (
                <div className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl p-6 border border-white/10">
                  <h2 className="text-xl mb-6 flex items-center gap-2">
                    <Bell size={24} className="text-[#39FF14]" />
                    Notification Preferences
                  </h2>
                  
                  <div className="space-y-6">
                    {[
                      { 
                        key: 'emailNotifications', 
                        label: 'Email Notifications', 
                        description: 'Receive email updates about your negotiations'
                      },
                      { 
                        key: 'negotiationUpdates', 
                        label: 'Negotiation Updates', 
                        description: 'Get notified when your negotiation status changes'
                      },
                      { 
                        key: 'weeklyDigest', 
                        label: 'Weekly Digest', 
                        description: 'Receive a summary of your negotiation activity'
                      },
                      { 
                        key: 'marketInsights', 
                        label: 'Market Insights', 
                        description: 'Get updates on salary trends and market data'
                      },
                    ].map((item) => (
                      <div key={item.key} className="flex items-start justify-between pb-6 border-b border-white/10 last:border-0 last:pb-0">
                        <div className="flex-1">
                          <div className="text-white mb-1">{item.label}</div>
                          <div className="text-gray-400 text-sm">{item.description}</div>
                        </div>
                        <button
                          onClick={() => setSettings(prev => ({ ...prev, [item.key]: !prev[item.key as keyof typeof prev] }))}
                          className={`relative w-12 h-6 rounded-full transition-all ${
                            settings[item.key as keyof typeof settings]
                              ? 'bg-[#39FF14]'
                              : 'bg-white/20'
                          }`}
                        >
                          <motion.div
                            animate={{ x: settings[item.key as keyof typeof settings] ? 24 : 2 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                            className={`absolute top-1 w-4 h-4 rounded-full ${
                              settings[item.key as keyof typeof settings]
                                ? 'bg-black'
                                : 'bg-white'
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Display Settings */}
              {activeSection === 'display' && (
                <div className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl p-6 border border-white/10">
                  <h2 className="text-xl mb-6 flex items-center gap-2">
                    <Palette size={24} className="text-[#39FF14]" />
                    Display Preferences
                  </h2>
                  
                  <div className="space-y-6">
                    {[
                      { 
                        key: 'darkMode', 
                        label: 'Dark Mode', 
                        description: 'Use dark theme (currently locked)',
                        locked: true
                      },
                      { 
                        key: 'compactView', 
                        label: 'Compact View', 
                        description: 'Show more information in less space'
                      },
                      { 
                        key: 'animationsEnabled', 
                        label: 'Animations', 
                        description: 'Enable smooth transitions and animations'
                      },
                    ].map((item) => (
                      <div key={item.key} className="flex items-start justify-between pb-6 border-b border-white/10 last:border-0 last:pb-0">
                        <div className="flex-1">
                          <div className="text-white mb-1">{item.label}</div>
                          <div className="text-gray-400 text-sm">{item.description}</div>
                        </div>
                        <button
                          onClick={() => !item.locked && setSettings(prev => ({ ...prev, [item.key]: !prev[item.key as keyof typeof prev] }))}
                          disabled={item.locked}
                          className={`relative w-12 h-6 rounded-full transition-all ${
                            item.locked 
                              ? 'bg-white/10 cursor-not-allowed'
                              : settings[item.key as keyof typeof settings]
                                ? 'bg-[#39FF14]'
                                : 'bg-white/20'
                          }`}
                        >
                          <motion.div
                            animate={{ x: settings[item.key as keyof typeof settings] ? 24 : 2 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                            className={`absolute top-1 w-4 h-4 rounded-full ${
                              settings[item.key as keyof typeof settings]
                                ? 'bg-black'
                                : 'bg-white'
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Security */}
              {activeSection === 'security' && (
                <div className="space-y-6">
                  <div className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl p-6 border border-white/10">
                    <h2 className="text-xl mb-6 flex items-center gap-2">
                      <Lock size={24} className="text-[#39FF14]" />
                      Security Settings
                    </h2>
                    
                    <div className="space-y-4">
                      {/* Change Password */}
                      <div className="pb-6 border-b border-white/10">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <div className="text-white mb-1">Password</div>
                            <div className="text-gray-400 text-sm">Last changed 30 days ago</div>
                          </div>
                          <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm">
                            Change Password
                          </button>
                        </div>
                      </div>

                      {/* Two-Factor Auth */}
                      <div className="pb-6 border-b border-white/10">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <div className="text-white mb-1">Two-Factor Authentication</div>
                            <div className="text-gray-400 text-sm">Add an extra layer of security</div>
                          </div>
                          <button className="px-4 py-2 rounded-lg bg-[#39FF14]/20 border border-[#39FF14]/50 text-[#39FF14] hover:bg-[#39FF14]/30 transition-all text-sm">
                            Enable
                          </button>
                        </div>
                      </div>

                      {/* Active Sessions */}
                      <div>
                        <div className="text-white mb-3">Active Sessions</div>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-[#39FF14]/20 flex items-center justify-center">
                                <Eye size={20} className="text-[#39FF14]" />
                              </div>
                              <div>
                                <div className="text-white text-sm">Current Device</div>
                                <div className="text-gray-400 text-xs">San Francisco, CA • Chrome on MacOS</div>
                              </div>
                            </div>
                            <div className="text-[#39FF14] text-xs">Active now</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Privacy & Data */}
              {activeSection === 'privacy' && (
                <div className="space-y-6">
                  <div className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl p-6 border border-white/10">
                    <h2 className="text-xl mb-6 flex items-center gap-2">
                      <Shield size={24} className="text-[#39FF14]" />
                      Privacy & Data
                    </h2>
                    
                    <div className="space-y-6">
                      {[
                        { 
                          key: 'dataSharing', 
                          label: 'Data Sharing', 
                          description: 'Share anonymized negotiation data to improve benchmarks',
                          icon: Database
                        },
                        { 
                          key: 'anonymousAnalytics', 
                          label: 'Anonymous Analytics', 
                          description: 'Help us improve the product with usage analytics',
                          icon: TrendingUp
                        },
                      ].map((item) => (
                        <div key={item.key} className="flex items-start justify-between pb-6 border-b border-white/10 last:border-0 last:pb-0">
                          <div className="flex gap-3 flex-1">
                            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                              <item.icon size={20} className="text-gray-400" />
                            </div>
                            <div>
                              <div className="text-white mb-1">{item.label}</div>
                              <div className="text-gray-400 text-sm">{item.description}</div>
                            </div>
                          </div>
                          <button
                            onClick={() => setSettings(prev => ({ ...prev, [item.key]: !prev[item.key as keyof typeof prev] }))}
                            className={`relative w-12 h-6 rounded-full transition-all flex-shrink-0 ml-4 ${
                              settings[item.key as keyof typeof settings]
                                ? 'bg-[#39FF14]'
                                : 'bg-white/20'
                            }`}
                          >
                            <motion.div
                              animate={{ x: settings[item.key as keyof typeof settings] ? 24 : 2 }}
                              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                              className={`absolute top-1 w-4 h-4 rounded-full ${
                                settings[item.key as keyof typeof settings]
                                  ? 'bg-black'
                                  : 'bg-white'
                              }`}
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Data Export */}
                  <div className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl p-6 border border-white/10">
                    <h3 className="text-lg mb-4">Your Data</h3>
                    <div className="space-y-3">
                      <button className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-left flex items-center justify-between">
                        <span className="text-white">Download Your Data</span>
                        <ChevronRight size={20} className="text-gray-400" />
                      </button>
                      <button className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-left flex items-center justify-between">
                        <span className="text-white">Request Data Deletion</span>
                        <ChevronRight size={20} className="text-gray-400" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="backdrop-blur-2xl bg-white/[0.05] rounded-2xl p-6 border border-white/10 max-w-md w-full"
          >
            <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="text-red-400" size={24} />
            </div>
            
            <h3 className="text-xl text-white text-center mb-2">Logout</h3>
            <p className="text-gray-400 text-center mb-6">
              Are you sure you want to logout? You'll need to sign in again to access your negotiations.
            </p>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={confirmLogout}
                className="flex-1 px-4 py-3 rounded-xl bg-red-500 text-white hover:bg-red-600 transition-all"
              >
                Logout
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}