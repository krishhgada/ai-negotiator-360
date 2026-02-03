import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Check, Loader2, ArrowLeft } from 'lucide-react';

interface EmailVerificationPageProps {
  email: string;
  onContinue: () => void;
  onChangeEmail: () => void;
  onBackToLogin: () => void;
}

export function EmailVerificationPage({ 
  email, 
  onContinue, 
  onChangeEmail, 
  onBackToLogin 
}: EmailVerificationPageProps) {
  const [isResending, setIsResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const handleResend = () => {
    setIsResending(true);
    setResendSuccess(false);
    
    // Simulate API call
    setTimeout(() => {
      setIsResending(false);
      setResendSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setResendSuccess(false);
      }, 3000);
    }, 1500);
  };

  // Simulate email verification (in real app, this would be triggered by email link click)
  const simulateVerification = () => {
    setIsVerified(true);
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
          {!isVerified ? (
            <>
              {/* Progress Indicator */}
              <div className="mb-6">
                <div className="inline-block px-3 py-1 rounded-full bg-[#39FF14]/10 border border-[#39FF14]/30">
                  <span className="text-[#39FF14] text-xs">Step 2 of 2: Email Verification</span>
                </div>
              </div>

              {/* Header */}
              <div className="mb-8 text-center">
                {/* Email Icon */}
                <div className="w-20 h-20 rounded-full bg-[#39FF14]/10 flex items-center justify-center mx-auto mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#39FF14]/20 flex items-center justify-center">
                    <Mail className="text-[#39FF14]" size={32} />
                  </div>
                </div>

                <h2 className="text-white text-3xl mb-3">Verify your email</h2>
                <p className="text-gray-400 mb-2">
                  We sent a verification link to
                </p>
                <p className="text-white mb-4">{email}</p>
                <p className="text-gray-400 text-sm">
                  Click the link in the email to verify your account
                </p>
              </div>

              {/* Helper Text */}
              <div className="backdrop-blur-xl bg-white/[0.03] rounded-xl p-4 border border-white/10 mb-6">
                <p className="text-gray-400 text-sm text-center">
                  Didn't receive the email? Check your spam folder
                </p>
              </div>

              {/* Resend Success Message */}
              {resendSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 rounded-xl bg-[#39FF14]/10 border border-[#39FF14]/30 flex items-center gap-2 justify-center"
                >
                  <Check className="text-[#39FF14]" size={20} />
                  <span className="text-[#39FF14] text-sm">Verification email sent!</span>
                </motion.div>
              )}

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleResend}
                  disabled={isResending}
                  className={`w-full py-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                    !isResending
                      ? 'bg-[#39FF14] text-black hover:bg-[#2dd10f] shadow-[0_0_30px_rgba(57,255,20,0.3)]'
                      : 'bg-white/10 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {isResending ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Resend verification email</span>
                  )}
                </button>

                <button
                  onClick={onChangeEmail}
                  className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 transition-all"
                >
                  Change email address
                </button>

                <button
                  onClick={onBackToLogin}
                  className="w-full flex items-center justify-center gap-2 text-gray-400 hover:text-white transition-colors py-2"
                >
                  <ArrowLeft size={16} />
                  <span>Back to sign in</span>
                </button>
              </div>

              {/* Demo Button - Remove in production */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <button
                  onClick={simulateVerification}
                  className="w-full py-2 text-gray-500 hover:text-gray-400 text-xs transition-colors"
                >
                  [Demo: Simulate Email Verification]
                </button>
              </div>
            </>
          ) : (
            // Verified State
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

              <h3 className="text-white text-3xl mb-3">Email verified!</h3>
              <p className="text-gray-400 mb-8">
                Your account is ready. Let's start negotiating.
              </p>

              <button
                onClick={onContinue}
                className="w-full py-4 rounded-xl bg-[#39FF14] text-black hover:bg-[#2dd10f] transition-all shadow-[0_0_30px_rgba(57,255,20,0.3)]"
              >
                Continue to dashboard
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
