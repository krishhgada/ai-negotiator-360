import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Eye,
  EyeOff,
  Check,
  AlertCircle,
  Loader2,
  Shield,
  Zap,
  Target
} from 'lucide-react';
import { useAuth } from '../../lib/auth';

interface SignupPageProps {
  onSignupSuccess: (email: string) => void;
  onSwitchToLogin: () => void;
  onSocialLogin: (provider: 'Google' | 'LinkedIn') => void;
}

export function SignupPage({
  onSignupSuccess,
  onSwitchToLogin,
  onSocialLogin
}: SignupPageProps) {
  const { signUp, signInWithGoogle, signInWithLinkedIn } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Password strength calculation
  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    };

    Object.values(checks).forEach(check => {
      if (check) strength++;
    });

    return { strength, checks };
  };

  const { strength, checks } = calculatePasswordStrength(formData.password);
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][Math.min(strength, 4)];
  const strengthColor = ['', '#ef4444', '#fb923c', '#BFFF00', '#39FF14'][Math.min(strength, 4)];

  // Validation
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
  const passwordsMatch = formData.password === formData.confirmPassword && formData.confirmPassword.length > 0;
  const nameValid = formData.fullName.trim().length >= 2;

  const canSubmit = 
    nameValid && 
    emailValid && 
    strength >= 4 && 
    passwordsMatch && 
    formData.agreeToTerms;

  const handleBlur = (field: string) => {
    setTouchedFields(prev => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setError(null);
    setIsLoading(true);

    const { error: signUpError } = await signUp(formData.email, formData.password, { fullName: formData.fullName });
    setIsLoading(false);

    if (signUpError) {
      if (signUpError.message.includes('already registered')) {
        setError('This email is already registered. Please sign in instead.');
      } else {
        setError(signUpError.message);
      }
      return;
    }

    onSignupSuccess(formData.email);
  };

  const handleSocialLogin = async (provider: 'Google' | 'LinkedIn') => {
    setError(null);

    if (provider === 'Google') {
      const { error: googleError } = await signInWithGoogle();
      if (googleError) {
        setError(`Google sign-in failed: ${googleError.message}`);
      }
    } else {
      const { error: linkedInError } = await signInWithLinkedIn();
      if (linkedInError) {
        setError(`LinkedIn sign-in failed: ${linkedInError.message}`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex">
      {/* Left Panel - Branding */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
      >
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#000000]" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#39FF14] opacity-[0.05] blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#14B8A6] opacity-[0.04] blur-[120px] rounded-full" />

        <div className="relative z-10 flex flex-col justify-center px-16 w-full">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-xl flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.4)]">
              <span className="text-black text-2xl">N</span>
            </div>
            <span className="text-white text-2xl tracking-tight">Negotiator.AI</span>
          </div>

          {/* Headline */}
          <h1 className="text-white text-5xl mb-6 leading-tight tracking-tight">
            Negotiate like a pro.<br />Get paid what you deserve.
          </h1>

          {/* Value Props */}
          <div className="space-y-4 mb-12">
            {[
              { icon: Target, text: 'Data-driven salary benchmarking from 100K+ offers' },
              { icon: Zap, text: 'AI-powered negotiation strategies tailored to you' },
              { icon: Shield, text: 'Confidential and secure - your data stays private' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-[#39FF14]/20 flex items-center justify-center flex-shrink-0">
                  <item.icon className="text-[#39FF14]" size={20} />
                </div>
                <span className="text-gray-300">{item.text}</span>
              </motion.div>
            ))}
          </div>

          {/* Social Proof */}
          <div className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl p-6 border border-white/10">
            <p className="text-gray-400 text-sm mb-3 italic">
              "This tool helped me negotiate a $22K increase. The AI insights gave me the confidence I needed."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#39FF14] to-[#2dd10f] flex items-center justify-center">
                <span className="text-black text-sm">SK</span>
              </div>
              <div>
                <div className="text-white text-sm">Sarah K.</div>
                <div className="text-gray-500 text-xs">Senior Product Manager</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right Panel - Signup Form */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full lg:w-1/2 flex items-center justify-center p-8 relative overflow-y-auto"
      >
        {/* Background for mobile */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#000000] lg:bg-none" />
        
        <div className="relative z-10 w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(57,255,20,0.3)]">
              <span className="text-black text-xl">N</span>
            </div>
            <span className="text-white text-xl tracking-tight">Negotiator.AI</span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h2 className="text-white text-3xl mb-2">Create your account</h2>
            <p className="text-gray-400">Start negotiating like a pro in minutes</p>
          </div>

          {/* Social Login */}
          <div className="space-y-3 mb-6">
            <button
              onClick={() => handleSocialLogin('Google')}
              className="w-full py-3 px-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-3 text-white"
            >
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span>Continue with Google</span>
            </button>

            <button
              onClick={() => handleSocialLogin('LinkedIn')}
              className="w-full py-3 px-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-3 text-white"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#0A66C2">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <span>Continue with LinkedIn</span>
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-gray-500 text-sm">OR</span>
            <div className="flex-1 h-px bg-white/10" />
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
            {/* Full Name */}
            <div>
              <label className="text-gray-300 text-sm mb-2 block">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                  onBlur={() => handleBlur('fullName')}
                  placeholder="John Smith"
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-500 focus:outline-none transition-all ${
                    touchedFields.fullName && !nameValid
                      ? 'border-red-500/50 focus:border-red-500'
                      : touchedFields.fullName && nameValid
                      ? 'border-[#39FF14]/50 focus:border-[#39FF14]'
                      : 'border-white/10 focus:border-[#39FF14]/50'
                  }`}
                />
                {touchedFields.fullName && nameValid && (
                  <Check className="absolute right-3 top-1/2 -translate-y-1/2 text-[#39FF14]" size={20} />
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-gray-300 text-sm mb-2 block">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  onBlur={() => handleBlur('email')}
                  placeholder="you@company.com"
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-500 focus:outline-none transition-all ${
                    touchedFields.email && !emailValid
                      ? 'border-red-500/50 focus:border-red-500'
                      : touchedFields.email && emailValid
                      ? 'border-[#39FF14]/50 focus:border-[#39FF14]'
                      : 'border-white/10 focus:border-[#39FF14]/50'
                  }`}
                />
                {touchedFields.email && !emailValid && (
                  <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500" size={20} />
                )}
                {touchedFields.email && emailValid && (
                  <Check className="absolute right-3 top-1/2 -translate-y-1/2 text-[#39FF14]" size={20} />
                )}
              </div>
              {touchedFields.email && !emailValid && (
                <p className="text-red-500 text-xs mt-1">Please enter a valid email address</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="text-gray-300 text-sm mb-2 block">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  onBlur={() => handleBlur('password')}
                  placeholder="Create a strong password"
                  className="w-full px-4 py-3 pr-12 rounded-xl bg-white/5 border border-white/10 focus:border-[#39FF14]/50 text-white placeholder-gray-500 focus:outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {/* Password Strength Indicator */}
              {formData.password && (
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-400">Password strength</span>
                    <span className="text-xs" style={{ color: strengthColor }}>{strengthLabel}</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(strength / 5) * 100}%` }}
                      transition={{ duration: 0.3 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: strengthColor }}
                    />
                  </div>

                  {/* Requirements */}
                  <div className="mt-3 space-y-1.5">
                    {[
                      { label: 'At least 8 characters', met: checks.length },
                      { label: 'One uppercase letter', met: checks.uppercase },
                      { label: 'One lowercase letter', met: checks.lowercase },
                      { label: 'One number', met: checks.number },
                      { label: 'One special character', met: checks.special },
                    ].map((req, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          req.met ? 'border-[#39FF14] bg-[#39FF14]/20' : 'border-white/20'
                        }`}>
                          {req.met && <Check size={12} className="text-[#39FF14]" />}
                        </div>
                        <span className={`text-xs ${req.met ? 'text-gray-300' : 'text-gray-500'}`}>
                          {req.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-gray-300 text-sm mb-2 block">Confirm Password</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                  onBlur={() => handleBlur('confirmPassword')}
                  placeholder="Re-enter your password"
                  className={`w-full px-4 py-3 pr-12 rounded-xl bg-white/5 border text-white placeholder-gray-500 focus:outline-none transition-all ${
                    touchedFields.confirmPassword && !passwordsMatch
                      ? 'border-red-500/50 focus:border-red-500'
                      : touchedFields.confirmPassword && passwordsMatch
                      ? 'border-[#39FF14]/50 focus:border-[#39FF14]'
                      : 'border-white/10 focus:border-[#39FF14]/50'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {touchedFields.confirmPassword && !passwordsMatch && formData.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">Passwords do not match</p>
              )}
              {passwordsMatch && (
                <div className="absolute right-3 top-10">
                  <Check className="text-[#39FF14]" size={20} />
                </div>
              )}
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-start gap-3 pt-2">
              <input
                type="checkbox"
                id="terms"
                checked={formData.agreeToTerms}
                onChange={(e) => setFormData(prev => ({ ...prev, agreeToTerms: e.target.checked }))}
                className="mt-1 w-4 h-4 rounded border-white/20 bg-white/5 checked:bg-[#39FF14] checked:border-[#39FF14] focus:ring-[#39FF14] focus:ring-offset-0"
              />
              <label htmlFor="terms" className="text-gray-400 text-xs leading-relaxed">
                I agree to the{' '}
                <a href="#" className="text-[#39FF14] hover:underline">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-[#39FF14] hover:underline">Privacy Policy</a>
                , and acknowledge this platform provides coaching only,{' '}
                <span className="text-white font-medium">not legal advice</span>.
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!canSubmit || isLoading}
              className={`w-full py-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                canSubmit && !isLoading
                  ? 'bg-[#39FF14] text-black hover:bg-[#2dd10f] shadow-[0_0_30px_rgba(57,255,20,0.3)]'
                  : 'bg-white/10 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  <span>Creating account...</span>
                </>
              ) : (
                <span>Create Account</span>
              )}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-gray-400 text-sm mt-6">
            Already have an account?{' '}
            <button onClick={onSwitchToLogin} className="text-[#39FF14] hover:underline">
              Sign in
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}