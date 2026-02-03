import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Shield, 
  Briefcase, 
  Clock, 
  MapPin, 
  Wrench, 
  Zap,
  DollarSign,
  Calendar,
  Users,
  Award,
  Plus,
  X,
  Mic,
  Paperclip,
  Send
} from 'lucide-react';

interface SpecialCircumstancesProps {
  onComplete: () => void;
  onBack: () => void;
}

export function SpecialCircumstances({ onComplete, onBack }: SpecialCircumstancesProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [customInput, setCustomInput] = useState('');
  const [showCustom, setShowCustom] = useState(false);

  const circumstances = [
    {
      id: 'after-hours',
      icon: Clock,
      label: 'After-Hours Bonus',
      description: 'On-call or overtime compensation',
      color: '#39FF14'
    },
    {
      id: 'tools',
      icon: Wrench,
      label: 'Equipment & Tools',
      description: 'Company-provided tools or stipend',
      color: '#14B8A6'
    },
    {
      id: 'remote',
      icon: MapPin,
      label: 'Remote/Hybrid Setup',
      description: 'WFH equipment and flexibility',
      color: '#BFFF00'
    },
    {
      id: 'travel',
      icon: Briefcase,
      label: 'Travel Compensation',
      description: 'Mileage, per diem, or allowances',
      color: '#FB923C'
    },
    {
      id: 'certification',
      icon: Award,
      label: 'Certifications & Training',
      description: 'Professional development budget',
      color: '#A78BFA'
    },
    {
      id: 'team-lead',
      icon: Users,
      label: 'Team Lead Premium',
      description: 'Leadership or mentorship bonus',
      color: '#F472B6'
    },
    {
      id: 'shift',
      icon: Calendar,
      label: 'Shift Differentials',
      description: 'Night/weekend premium pay',
      color: '#60A5FA'
    },
    {
      id: 'performance',
      icon: Zap,
      label: 'Performance Bonus',
      description: 'Commission or results-based pay',
      color: '#FCD34D'
    },
  ];

  const toggleItem = (id: string) => {
    setSelectedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const addCustom = () => {
    if (customInput.trim()) {
      setSelectedItems(prev => [...prev, `custom:${customInput}`]);
      setCustomInput('');
      setShowCustom(false);
    }
  };

  const removeCustom = (item: string) => {
    setSelectedItems(prev => prev.filter(i => i !== item));
  };

  const customItems = selectedItems.filter(item => item.startsWith('custom:'));

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(57, 255, 20, 0.1)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Gradient glows */}
      <div className="fixed top-1/4 left-1/3 w-[500px] h-[500px] bg-[#39FF14] opacity-[0.04] blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/3 w-[500px] h-[500px] bg-[#14B8A6] opacity-[0.04] blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 border-b border-white/5 backdrop-blur-xl bg-black/20">
        <div className="max-w-[1400px] mx-auto px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#39FF14] to-[#2dd10f] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(57,255,20,0.3)]">
              <span className="text-black text-xl">N</span>
            </div>
            <span className="text-white text-xl tracking-tight">Negotiator.AI</span>
          </div>

          {/* Security Badge */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#39FF14]/10 border border-[#39FF14]/30">
            <Shield className="text-[#39FF14]" size={18} />
            <span className="text-[#39FF14] text-sm">Secure Session</span>
            <div className="w-2 h-2 bg-[#39FF14] rounded-full animate-pulse" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-[1200px] mx-auto px-8 py-16">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-white text-4xl mb-3 tracking-tight">
            Anything Special About Your Role?
          </h1>
          <p className="text-gray-400 text-lg">
            Select any job-specific benefits or compensation you should negotiate for
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Optional — Skip if none apply
          </p>
        </motion.div>

        {/* Grid of Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-4 gap-4 mb-8"
        >
          {circumstances.map((item, index) => {
            const isSelected = selectedItems.includes(item.id);
            const Icon = item.icon;
            
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
                onClick={() => toggleItem(item.id)}
                className={`
                  relative backdrop-blur-2xl rounded-2xl p-6
                  border transition-all duration-300
                  ${isSelected 
                    ? 'bg-white/[0.08] border-[#39FF14]/50 shadow-[0_0_30px_rgba(57,255,20,0.15)]' 
                    : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.05] hover:border-white/20'
                  }
                `}
              >
                {/* Icon with color */}
                <div className={`
                  w-12 h-12 rounded-xl flex items-center justify-center mb-4 mx-auto
                  ${isSelected ? 'bg-white/10' : 'bg-white/5'}
                `}
                  style={{
                    boxShadow: isSelected ? `0 0 20px ${item.color}40` : 'none'
                  }}
                >
                  <Icon 
                    size={24} 
                    style={{ color: isSelected ? item.color : '#9ca3af' }}
                  />
                </div>

                {/* Label */}
                <h3 className={`text-sm mb-2 ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                  {item.label}
                </h3>
                
                {/* Description */}
                <p className="text-gray-500 text-xs leading-relaxed">
                  {item.description}
                </p>

                {/* Selection indicator */}
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[#39FF14] flex items-center justify-center"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Custom Circumstances */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          {/* Add Custom Button */}
          {!showCustom && customItems.length === 0 && (
            <button
              onClick={() => setShowCustom(true)}
              className="w-full py-4 rounded-2xl border-2 border-dashed border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all text-gray-400 hover:text-white flex items-center justify-center gap-2"
            >
              <Plus size={20} />
              <span>Add Custom Circumstance</span>
            </button>
          )}

          {/* Custom Input */}
          {showCustom && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl p-6 border border-white/10"
            >
              <label className="text-gray-400 text-sm mb-2 block">
                Describe your specific need:
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addCustom()}
                  placeholder="e.g., Company vehicle, Hazard pay, Relocation assistance..."
                  className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#39FF14]/50 focus:bg-white/[0.08] transition-all"
                  autoFocus
                />
                <button
                  onClick={addCustom}
                  className="px-6 py-3 bg-[#39FF14] text-black rounded-xl hover:bg-[#2dd10f] transition-all shadow-[0_0_20px_rgba(57,255,20,0.3)]"
                >
                  Add
                </button>
                <button
                  onClick={() => {
                    setShowCustom(false);
                    setCustomInput('');
                  }}
                  className="px-4 py-3 bg-white/5 text-gray-400 rounded-xl hover:bg-white/10 border border-white/10 transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}

          {/* Custom Items List */}
          {customItems.length > 0 && (
            <div className="space-y-2 mt-4">
              {customItems.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="backdrop-blur-2xl bg-white/[0.05] rounded-xl p-4 border border-[#39FF14]/30 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#39FF14]/20 flex items-center justify-center">
                      <DollarSign size={16} className="text-[#39FF14]" />
                    </div>
                    <span className="text-white">{item.replace('custom:', '')}</span>
                  </div>
                  <button
                    onClick={() => removeCustom(item)}
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all"
                  >
                    <X size={16} />
                  </button>
                </motion.div>
              ))}
              {!showCustom && (
                <button
                  onClick={() => setShowCustom(true)}
                  className="w-full py-3 rounded-xl border border-dashed border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all text-gray-400 hover:text-white text-sm flex items-center justify-center gap-2"
                >
                  <Plus size={16} />
                  <span>Add Another</span>
                </button>
              )}
            </div>
          )}
        </motion.div>

        {/* Selection Summary */}
        {selectedItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="backdrop-blur-2xl bg-gradient-to-r from-[#39FF14]/10 to-[#14B8A6]/10 rounded-2xl p-6 border border-[#39FF14]/30 mb-8"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#39FF14]/20 flex items-center justify-center">
                  <Zap className="text-[#39FF14]" size={20} />
                </div>
                <div>
                  <div className="text-white text-sm">
                    {selectedItems.length} {selectedItems.length === 1 ? 'item' : 'items'} selected
                  </div>
                  <div className="text-gray-400 text-xs">
                    We'll factor these into your negotiation strategy
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onBack}
            className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10 hover:text-white transition-all"
          >
            Back
          </button>
          
          <button
            onClick={onComplete}
            className="flex-1 py-4 rounded-2xl bg-[#39FF14] text-black hover:bg-[#2dd10f] transition-all shadow-[0_0_30px_rgba(57,255,20,0.3)] flex items-center justify-center gap-2"
          >
            <span>
              {selectedItems.length > 0 ? 'Continue with Selections' : 'Skip — Continue to Snapshot'}
            </span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </main>
    </div>
  );
}