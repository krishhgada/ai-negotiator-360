import { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, Check, Loader2 } from 'lucide-react';

interface PasswordResetPageProps {
  onSuccess: () => void;
}

export function PasswordResetPage({ onSuccess }: PasswordResetPageProps) {
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [countdown, setCountdown] = useState(3);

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

  const passwordsMatch = formData.password === formData.confirmPassword && formData.confirmPassword.length > 0;
  const canSubmit = strength >= 4 && passwordsMatch;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      
      // Start countdown
      const interval = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            onSuccess();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-8 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#000000]" />
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-[#39FF14] opacity-[0.04] blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-[#14B8A6] opacity-[0.03] blur-[120px] rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8 justify-center">
          <div className="w-12 h-12 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-xl flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.4)]">
            <span className="text-black text-2xl">N</span>
          </div>
          <span className="text-white text-2xl tracking-tight">Negotiator.AI</span>
        </div>

        <div className="backdrop-blur-2xl bg-white/[0.03] rounded-3xl p-8 border border-white/10">
          {!isSuccess ? (
            <>
              {/* Header */}
              <div className="mb-8">
                <h2 className="text-white text-3xl mb-2">Create new password</h2>
                <p className="text-gray-400">
                  Your new password must be different from previously used passwords
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* New Password */}
                <div>
                  <label className="text-gray-300 text-sm mb-2 block">New Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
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
                  <label className="text-gray-300 text-sm mb-2 block">Confirm New Password</label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                      placeholder="Re-enter your password"
                      className={`w-full px-4 py-3 pr-12 rounded-xl bg-white/5 border text-white placeholder-gray-500 focus:outline-none transition-all ${
                        formData.confirmPassword && !passwordsMatch
                          ? 'border-red-500/50 focus:border-red-500'
                          : formData.confirmPassword && passwordsMatch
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
                  {formData.confirmPassword && !passwordsMatch && (
                    <p className="text-red-500 text-xs mt-1">Passwords do not match</p>
                  )}
                  {passwordsMatch && (
                    <div className="flex items-center gap-2 mt-2">
                      <Check className="text-[#39FF14]" size={16} />
                      <span className="text-[#39FF14] text-xs">Passwords match</span>
                    </div>
                  )}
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
                      <span>Resetting password...</span>
                    </>
                  ) : (
                    <span>Reset Password</span>
                  )}
                </button>
              </form>
            </>
          ) : (
            // Success State
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              {/* Success Icon */}
              <div className="w-20 h-20 rounded-full bg-[#39FF14]/20 flex items-center justify-center mx-auto mb-6">
                <div className="w-16 h-16 rounded-full bg-[#39FF14]/30 flex items-center justify-center">
                  <Check className="text-[#39FF14]" size={32} />
                </div>
              </div>

              <h3 className="text-white text-2xl mb-3">Password reset successful!</h3>
              <p className="text-gray-400 mb-8">
                Redirecting to sign in in {countdown} seconds...
              </p>

              <button
                onClick={onSuccess}
                className="w-full py-4 rounded-xl bg-[#39FF14] text-black hover:bg-[#2dd10f] transition-all shadow-[0_0_30px_rgba(57,255,20,0.3)]"
              >
                Sign in now
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
