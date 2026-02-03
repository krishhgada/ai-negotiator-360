import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Check, Briefcase, Building2, DollarSign, Loader2, AlertCircle, LogOut } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/auth';

interface ProfileCompletionProps {
  userInfo?: {
    name: string;
    email: string;
    avatar: string;
    headline?: string;
  };
  provider?: 'Google' | 'LinkedIn' | 'Email';
  onComplete: (profileData: any) => void;
}

export function ProfileCompletion({ userInfo, provider, onComplete }: ProfileCompletionProps) {
  const { user, signOut } = useAuth();

  const displayName = userInfo?.name || user?.user_metadata?.full_name || user?.user_metadata?.name || 'User';
  const displayEmail = userInfo?.email || user?.email || '';
  const displayAvatar = userInfo?.avatar || '';

  const [authProvider, setAuthProvider] = useState<string>('email');
  const [formData, setFormData] = useState({
    jobTitle: userInfo?.headline?.split(' at ')[0] || '',
    company: userInfo?.headline?.split(' at ')[1] || '',
    industry: '',
    experience: '',
    salary: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const industries = [
    'Technology',
    'Finance',
    'Healthcare',
    'Manufacturing',
    'Retail',
    'Education',
    'Consulting',
    'Legal',
    'Marketing',
    'Other'
  ];

  const experienceLevels = [
    '0-2 years',
    '3-5 years',
    '6-10 years',
    '11-15 years',
    '15+ years'
  ];

  const isComplete = formData.jobTitle && formData.company && formData.industry && formData.experience;

  useEffect(() => {
    const fetchAuthProvider = async () => {
      if (!user?.id) return;

      const { data, error } = await supabase
        .from('profiles')
        .select('auth_provider')
        .eq('id', user.id)
        .maybeSingle();

      if (data && !error) {
        setAuthProvider(data.auth_provider || 'email');
      }
    };

    fetchAuthProvider();
  }, [user?.id]);

  const getProviderDisplay = () => {
    if (authProvider === 'google') return 'Connected via Google';
    if (authProvider === 'linkedin_oidc') return 'Connected via LinkedIn';
    return 'Email/Password';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isComplete) return;

    setError(null);
    setIsLoading(true);

    if (!user) {
      setError('User not authenticated');
      setIsLoading(false);
      return;
    }

    const { error: upsertError } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        email: displayEmail,
        full_name: displayName,
        avatar_url: displayAvatar || null,
        job_title: formData.jobTitle,
        company: formData.company,
        industry: formData.industry,
        experience: formData.experience,
        current_salary: formData.salary || null,
        auth_provider: authProvider,
      }, {
        onConflict: 'id'
      });

    setIsLoading(false);

    if (upsertError) {
      setError(upsertError.message);
      return;
    }

    onComplete({
      name: displayName,
      email: displayEmail,
      ...formData,
      provider: authProvider
    });
  };

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = async () => {
    setShowLogoutConfirm(false);
    setIsLoading(true);
    await signOut();
    setIsLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#050505] flex items-center justify-center p-4"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#39FF14] opacity-5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 opacity-5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Progress Indicator */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Step 2 of 2</span>
            <span className="text-[#39FF14] text-sm">Almost done!</span>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '50%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-[#39FF14] to-[#2dd10f] rounded-full"
            />
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          {/* User Info Header */}
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
            {displayAvatar ? (
              <img
                src={displayAvatar}
                alt={displayName}
                className="w-16 h-16 rounded-full bg-white/10"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                <span className="text-white text-xl font-medium">
                  {displayName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                </span>
              </div>
            )}
            <div className="flex-1">
              <div className="text-white font-medium mb-1">{displayName}</div>
              <div className="text-gray-400 text-sm">{displayEmail}</div>
              <div className="flex items-center gap-2 mt-2">
                <div className="px-2 py-0.5 rounded-full bg-[#39FF14]/10 border border-[#39FF14]/30">
                  <span className="text-[#39FF14] text-xs">
                    {getProviderDisplay()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Header */}
          <div className="mb-6">
            <h2 className="text-white text-2xl mb-2">Complete your profile</h2>
            <p className="text-gray-400 text-sm">Help us personalize your negotiation strategy</p>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-2"
            >
              <AlertCircle className="text-red-500" size={20} />
              <span className="text-red-500 text-sm">{error}</span>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Job Title */}
            <div>
              <label className="text-gray-300 text-sm mb-2 block flex items-center gap-2">
                <Briefcase size={16} />
                Job Title
              </label>
              <input
                type="text"
                value={formData.jobTitle}
                onChange={(e) => setFormData(prev => ({ ...prev, jobTitle: e.target.value }))}
                placeholder="e.g., Senior Product Manager"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-[#39FF14]/50 text-white placeholder-gray-500 focus:outline-none transition-all"
              />
            </div>

            {/* Company */}
            <div>
              <label className="text-gray-300 text-sm mb-2 block flex items-center gap-2">
                <Building2 size={16} />
                Company
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                placeholder="e.g., TechCorp Inc."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-[#39FF14]/50 text-white placeholder-gray-500 focus:outline-none transition-all"
              />
            </div>

            {/* Industry */}
            <div>
              <label className="text-gray-300 text-sm mb-2 block">Industry</label>
              <select
                value={formData.industry}
                onChange={(e) => setFormData(prev => ({ ...prev, industry: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-[#39FF14]/50 text-white focus:outline-none transition-all"
              >
                <option value="" className="bg-[#0a0a0a]">Select industry...</option>
                {industries.map((industry) => (
                  <option key={industry} value={industry} className="bg-[#0a0a0a]">
                    {industry}
                  </option>
                ))}
              </select>
            </div>

            {/* Years of Experience */}
            <div>
              <label className="text-gray-300 text-sm mb-2 block">Years of Experience</label>
              <select
                value={formData.experience}
                onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-[#39FF14]/50 text-white focus:outline-none transition-all"
              >
                <option value="" className="bg-[#0a0a0a]">Select experience level...</option>
                {experienceLevels.map((level) => (
                  <option key={level} value={level} className="bg-[#0a0a0a]">
                    {level}
                  </option>
                ))}
              </select>
            </div>

            {/* Current Salary (Optional) */}
            <div>
              <label className="text-gray-300 text-sm mb-2 block flex items-center gap-2">
                <DollarSign size={16} />
                Current Salary <span className="text-gray-500">(Optional)</span>
              </label>
              <input
                type="text"
                value={formData.salary}
                onChange={(e) => setFormData(prev => ({ ...prev, salary: e.target.value }))}
                placeholder="e.g., $120,000"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-[#39FF14]/50 text-white placeholder-gray-500 focus:outline-none transition-all"
              />
              <p className="text-gray-500 text-xs mt-1">Helps us provide better benchmarking data</p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!isComplete || isLoading}
              className={`w-full py-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                isComplete && !isLoading
                  ? 'bg-[#39FF14] text-black hover:bg-[#2dd10f] shadow-[0_0_30px_rgba(57,255,20,0.3)]'
                  : 'bg-white/10 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  <span>Setting up your account...</span>
                </>
              ) : (
                <>
                  <Check size={20} />
                  <span>Complete Setup</span>
                </>
              )}
            </button>

            {/* Log out Button */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoading}
                className="w-full py-4 rounded-xl transition-all flex items-center justify-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <LogOut size={20} />
                <span>Log out</span>
              </button>
              <p className="text-gray-500 text-xs text-center">
                You'll need to complete your profile to access the dashboard
              </p>
            </div>
          </form>

          {/* Privacy Notice */}
          <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-xl">
            <p className="text-gray-400 text-xs leading-relaxed">
              <span className="text-white font-medium">🔒 Your data is secure:</span> We use industry-standard encryption and never share your personal information with third parties.
            </p>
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

            <h3 className="text-xl text-white text-center mb-2">Log out</h3>
            <p className="text-gray-400 text-center mb-6">
              Are you sure you want to log out? You'll need to sign in again and complete your profile to access the dashboard.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                disabled={isLoading}
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                onClick={confirmLogout}
                disabled={isLoading}
                className="flex-1 px-4 py-3 rounded-xl bg-red-500 text-white hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    <span>Logging out...</span>
                  </>
                ) : (
                  'Log out'
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
