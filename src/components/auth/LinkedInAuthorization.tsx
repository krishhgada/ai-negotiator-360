import { motion } from 'motion/react';
import { ArrowLeft, Shield, Check } from 'lucide-react';
import { useState } from 'react';

interface LinkedInAuthorizationProps {
  onAuthorize: (userData: { name: string; email: string; avatar: string; headline: string }) => void;
  onBack: () => void;
}

export function LinkedInAuthorization({ onAuthorize, onBack }: LinkedInAuthorizationProps) {
  const [isLoading, setIsLoading] = useState(false);

  // Simulated LinkedIn user data
  const linkedInUser = {
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@company.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    headline: 'Senior Product Manager at TechCorp'
  };

  const handleAuthorize = () => {
    setIsLoading(true);
    
    // Simulate authorization delay
    setTimeout(() => {
      onAuthorize(linkedInUser);
    }, 1500);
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
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0A66C2] opacity-5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#39FF14] opacity-5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft size={20} />
          <span className="text-sm">Back</span>
        </button>

        {/* Main Card */}
        <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          {/* LinkedIn Logo */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-[#0A66C2] rounded-lg flex items-center justify-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-white text-2xl mb-2">Sign in with LinkedIn</h2>
            <p className="text-gray-400 text-sm">Negotiator.AI wants to access your LinkedIn account</p>
          </div>

          {/* User Profile Preview */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-4">
              <img
                src={linkedInUser.avatar}
                alt={linkedInUser.name}
                className="w-16 h-16 rounded-full bg-white/10"
              />
              <div className="flex-1">
                <div className="text-white font-medium mb-1">{linkedInUser.name}</div>
                <div className="text-gray-400 text-sm mb-2">{linkedInUser.headline}</div>
                <div className="text-gray-500 text-xs">{linkedInUser.email}</div>
              </div>
            </div>
          </div>

          {/* Permissions */}
          <div className="mb-8">
            <div className="text-white text-sm mb-4 flex items-center gap-2">
              <Shield size={16} className="text-[#39FF14]" />
              <span>Negotiator.AI will be able to:</span>
            </div>
            <div className="space-y-3">
              {[
                'Access your basic profile information',
                'Read your email address',
                'View your connections',
                'Access your work experience and education'
              ].map((permission, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check size={16} className="text-[#39FF14] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">{permission}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleAuthorize}
              disabled={isLoading}
              className={`w-full py-4 rounded-xl transition-all ${
                !isLoading
                  ? 'bg-[#0A66C2] text-white hover:bg-[#004182] shadow-[0_0_30px_rgba(10,102,194,0.3)]'
                  : 'bg-white/10 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isLoading ? 'Authorizing...' : 'Allow Access'}
            </button>

            <button
              onClick={onBack}
              disabled={isLoading}
              className="w-full py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-white"
            >
              Cancel
            </button>
          </div>

          {/* Privacy Notice */}
          <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-xl">
            <p className="text-gray-400 text-xs leading-relaxed">
              <span className="text-white font-medium">Privacy Notice:</span> Your LinkedIn data will be used solely to personalize your negotiation coaching experience. We never share your information with third parties.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
