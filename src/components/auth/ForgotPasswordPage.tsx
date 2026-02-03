import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Mail, Check, Loader2 } from 'lucide-react';

interface ForgotPasswordPageProps {
  onBack: () => void;
}

export function ForgotPasswordPage({ onBack }: ForgotPasswordPageProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1500);
  };

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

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
                <h2 className="text-white text-3xl mb-2">Reset your password</h2>
                <p className="text-gray-400">
                  Enter your email address and we'll send you a link to reset your password
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-gray-300 text-sm mb-2 block">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-[#39FF14]/50 text-white placeholder-gray-500 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!emailValid || isLoading}
                  className={`w-full py-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                    emailValid && !isLoading
                      ? 'bg-[#39FF14] text-black hover:bg-[#2dd10f] shadow-[0_0_30px_rgba(57,255,20,0.3)]'
                      : 'bg-white/10 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Send reset link</span>
                  )}
                </button>

                {/* Back Link */}
                <button
                  type="button"
                  onClick={onBack}
                  className="w-full flex items-center justify-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <ArrowLeft size={16} />
                  <span>Back to sign in</span>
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

              <h3 className="text-white text-2xl mb-3">Check your email</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                If an account exists for <span className="text-white">{email}</span>, you'll receive a password reset link shortly.
              </p>

              <button
                onClick={onBack}
                className="w-full py-4 rounded-xl bg-[#39FF14] text-black hover:bg-[#2dd10f] transition-all shadow-[0_0_30px_rgba(57,255,20,0.3)]"
              >
                Back to sign in
              </button>

              <p className="text-gray-500 text-xs mt-6">
                Didn't receive the email? Check your spam folder or try again.
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
