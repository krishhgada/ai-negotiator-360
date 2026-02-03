import { motion } from 'motion/react';
import { Check, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface GoogleAccount {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

interface GoogleAccountSelectionProps {
  onAccountSelect: (account: GoogleAccount) => void;
  onBack: () => void;
}

export function GoogleAccountSelection({ onAccountSelect, onBack }: GoogleAccountSelectionProps) {
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Simulated Google accounts
  const accounts: GoogleAccount[] = [
    {
      id: '1',
      name: 'John Anderson',
      email: 'john.anderson@gmail.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
    },
    {
      id: '2',
      name: 'John Anderson',
      email: 'j.anderson@company.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=JohnWork'
    }
  ];

  const handleContinue = () => {
    if (!selectedAccount) return;
    
    setIsLoading(true);
    const account = accounts.find(a => a.id === selectedAccount);
    
    // Simulate authentication delay
    setTimeout(() => {
      if (account) {
        onAccountSelect(account);
      }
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
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#39FF14] opacity-5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 opacity-5 blur-[120px] rounded-full" />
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
          {/* Google Logo */}
          <div className="flex justify-center mb-6">
            <svg width="48" height="48" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-white text-2xl mb-2">Choose an account</h2>
            <p className="text-gray-400 text-sm">to continue to Negotiator.AI</p>
          </div>

          {/* Account List */}
          <div className="space-y-3 mb-6">
            {accounts.map((account) => (
              <button
                key={account.id}
                onClick={() => setSelectedAccount(account.id)}
                className={`w-full p-4 rounded-xl border transition-all flex items-center gap-4 ${
                  selectedAccount === account.id
                    ? 'bg-[#39FF14]/10 border-[#39FF14]/50'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                <img
                  src={account.avatar}
                  alt={account.name}
                  className="w-12 h-12 rounded-full bg-white/10"
                />
                <div className="flex-1 text-left">
                  <div className="text-white font-medium">{account.name}</div>
                  <div className="text-gray-400 text-sm">{account.email}</div>
                </div>
                {selectedAccount === account.id && (
                  <Check className="text-[#39FF14]" size={20} />
                )}
              </button>
            ))}
          </div>

          {/* Use Another Account */}
          <button className="w-full py-3 px-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-white text-sm mb-6">
            Use another account
          </button>

          {/* Continue Button */}
          <button
            onClick={handleContinue}
            disabled={!selectedAccount || isLoading}
            className={`w-full py-4 rounded-xl transition-all ${
              selectedAccount && !isLoading
                ? 'bg-[#39FF14] text-black hover:bg-[#2dd10f] shadow-[0_0_30px_rgba(57,255,20,0.3)]'
                : 'bg-white/10 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isLoading ? 'Authenticating...' : 'Continue'}
          </button>

          {/* Footer */}
          <p className="text-center text-gray-500 text-xs mt-6">
            To continue, Google will share your name, email address, and profile picture with Negotiator.AI
          </p>
        </div>
      </div>
    </motion.div>
  );
}
