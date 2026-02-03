import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Shield,
  Briefcase,
  Clock,
  MapPin,
  Wrench,
  Zap,
  Calendar,
  Users,
  Award,
  Mic,
  Paperclip,
  Send,
  FileUp,
  Info
} from 'lucide-react';

interface SpecialCircumstancesV2Props {
  onComplete: (data?: { selectedItems: string[]; additionalInfo: string; uploadedFile: string | null }) => void;
  onBack: (circumstancesData?: { selectedItems: string[]; additionalInfo: string; uploadedFile: string | null }) => void;
  onSaveProgress?: (data: { selectedItems: string[]; additionalInfo: string; uploadedFile: string | null }) => void;
}

export function SpecialCircumstancesV2({ onComplete, onBack, onSaveProgress }: SpecialCircumstancesV2Props) {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const circumstances = [
    {
      id: 'after-hours',
      icon: Clock,
      label: 'After-Hours',
      color: '#39FF14',
      description: 'Compensation for work outside regular business hours, including evenings and weekends'
    },
    {
      id: 'tools',
      icon: Wrench,
      label: 'Equipment',
      color: '#14B8A6',
      description: 'Professional equipment, tools, or software needed to perform your job effectively'
    },
    {
      id: 'travel',
      icon: Briefcase,
      label: 'Travel Pay',
      color: '#FB923C',
      description: 'Reimbursement for business travel expenses including mileage, meals, and accommodations'
    },
    {
      id: 'certification',
      icon: Award,
      label: 'Training',
      color: '#A78BFA',
      description: 'Budget for professional development, certifications, courses, and conference attendance'
    },
    {
      id: 'team-lead',
      icon: Users,
      label: 'Leadership',
      color: '#F472B6',
      description: 'Additional compensation for managing teams or taking on leadership responsibilities'
    },
    {
      id: 'shift',
      icon: Calendar,
      label: 'Shift Premium',
      color: '#60A5FA',
      description: 'Extra pay for working non-standard shifts like nights, weekends, or rotating schedules'
    },
    {
      id: 'performance',
      icon: Zap,
      label: 'Bonuses',
      color: '#FCD34D',
      description: 'Performance-based incentives, quarterly bonuses, or commission structures'
    },
  ];

  const toggleItem = (id: string) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleVoiceToggle = () => {
    setIsRecording(!isRecording);
    // Voice recording logic would go here
  };

  const handleFileUpload = () => {
    // File upload logic would go here
    setUploadedFile('offer_letter.pdf');
  };

  const handleSaveAndClose = () => {
    const dataToSave = { selectedItems, additionalInfo, uploadedFile };

    // Save to database first
    if (onSaveProgress) {
      onSaveProgress(dataToSave);
    }

    // Then navigate back
    onBack(dataToSave);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop Blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleSaveAndClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-xl"
      />

      {/* Modal Content */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#000000] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Multi-layer Radiating Silver Border Effect */}
        <div className="absolute inset-0 rounded-3xl p-[3px] bg-gradient-to-br from-zinc-400/70 via-zinc-300/50 to-zinc-500/70 pointer-events-none">
          <div className="w-full h-full bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#000000] rounded-3xl" />
        </div>

        {/* Animated Glow - Outer Layer */}
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          animate={{
            boxShadow: [
              '0 0 30px rgba(161, 161, 170, 0.3)',
              '0 0 50px rgba(161, 161, 170, 0.5)',
              '0 0 30px rgba(161, 161, 170, 0.3)',
            ],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Content wrapper */}
        <div className="relative z-10 flex flex-col max-h-[90vh] pt-3">
          {/* Close Button - Top Right of Modal */}
          <button
            onClick={handleSaveAndClose}
            className="absolute top-6 right-6 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-zinc-800/50 text-gray-400 hover:bg-white/10 hover:text-white hover:border-zinc-700 transition-all"
            title="Save & Exit to Dashboard"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          {/* Progress Header - Sticky */}
          <div className="sticky top-0 z-40 border-b border-zinc-800/60 backdrop-blur-xl bg-black/40 px-8 py-6 pr-16 shrink-0">
            {/* Step Title */}
            <h2 className="text-white text-xl text-center mb-6">
              Any Special Circumstances?
            </h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-white text-sm">Step 6 of 6</span>
                <span className="text-[#39FF14] text-sm">Almost done!</span>
              </div>

              {/* Progress Bar */}
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-[#39FF14] to-[#2dd10f]"
                />
              </div>
            </div>
          </div>

          {/* Content Area - Scrollable */}
          <div className="px-8 py-8 overflow-y-auto overflow-x-visible flex-1 min-h-0">
            {/* Grid of Cards - Compact (7 cards - adjusted layout) */}
            <div className="grid grid-cols-4 gap-3 mb-6 relative"
              style={{ overflow: 'visible' }}>
              {circumstances.map((item, index) => {
                const isSelected = selectedItems.includes(item.id);
                const isHovered = hoveredItem === item.id;
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <button
                      onClick={() => toggleItem(item.id)}
                      className={`
                      w-full relative backdrop-blur-2xl rounded-xl p-4
                      border transition-all duration-300
                      ${isSelected
                          ? 'bg-white/[0.08] border-[#39FF14]/50 shadow-[0_0_20px_rgba(57,255,20,0.1)]'
                          : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.05] hover:border-white/20'
                        }
                    `}
                    >
                      {/* Info Icon - Top Left */}
                      <div className="absolute top-2 left-2 z-10">
                        <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center">
                          <Info size={12} className="text-gray-400" />
                        </div>
                      </div>

                      {/* Icon */}
                      <div className={`
                      w-10 h-10 rounded-lg flex items-center justify-center mb-2 mx-auto
                      ${isSelected ? 'bg-white/10' : 'bg-white/5'}
                    `}>
                        <Icon
                          size={20}
                          style={{ color: item.color }}
                        />
                      </div>

                      {/* Label */}
                      <h3 className={`text-xs ${isSelected ? 'text-white' : 'text-gray-400'}`}>
                        {item.label}
                      </h3>

                      {/* Selection indicator */}
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#39FF14] flex items-center justify-center"
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </motion.div>
                      )}
                    </button>

                    {/* Tooltip */}
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-[100] w-64 pointer-events-none"
                        style={{ zIndex: 100 }}
                      >
                        <div className="bg-zinc-900/98 border-2 border-[#39FF14]/40 rounded-xl p-3 shadow-2xl backdrop-blur-xl">
                          <div className="flex items-start gap-2 mb-2">
                            <Icon size={16} style={{ color: item.color }} className="mt-0.5 flex-shrink-0" />
                            <h4 className="text-white font-semibold text-sm">{item.label}</h4>
                          </div>
                          <p className="text-gray-300 text-xs leading-relaxed">
                            {item.description}
                          </p>
                          {/* Arrow */}
                          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-2.5 h-2.5 bg-zinc-900 border-r-2 border-b-2 border-[#39FF14]/40" />
                        </div>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ChatGPT-Style Additional Info Section */}
            <div className="mb-6">
              <label className="text-gray-400 text-sm mb-3 block">
                Anything else we should know? (Optional)
              </label>
              <div className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl border border-white/10 overflow-hidden">
                {/* Text Input Area */}
                <textarea
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                  placeholder="Add any additional details about your position, negotiation constraints, or special requests..."
                  rows={3}
                  className="w-full px-6 py-4 bg-transparent text-white placeholder-gray-500 focus:outline-none resize-none"
                />

                {/* Action Bar */}
                <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {/* Voice Button */}
                    <button
                      onClick={handleVoiceToggle}
                      className={`
                      flex items-center gap-2 px-4 py-2 rounded-xl transition-all
                      ${isRecording
                          ? 'bg-red-500/20 text-red-400 border border-red-500/50'
                          : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                        }
                    `}
                    >
                      <Mic size={16} />
                      <span className="text-sm">{isRecording ? 'Recording...' : 'Voice'}</span>
                    </button>

                    {/* File Upload Button */}
                    <button
                      onClick={handleFileUpload}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10 transition-all"
                    >
                      <Paperclip size={16} />
                      <span className="text-sm">Attach</span>
                    </button>

                    {/* Show uploaded file */}
                    {uploadedFile && (
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#39FF14]/10 border border-[#39FF14]/30">
                        <FileUp size={14} className="text-[#39FF14]" />
                        <span className="text-[#39FF14] text-xs">{uploadedFile}</span>
                      </div>
                    )}
                  </div>

                  {/* Send/Submit Button for additional info */}
                  {additionalInfo.trim() && (
                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#39FF14]/10 text-[#39FF14] hover:bg-[#39FF14]/20 border border-[#39FF14]/30 transition-all">
                      <span className="text-sm">Add</span>
                      <Send size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleSaveAndClose}
                className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10 hover:text-white transition-all"
              >
                Back
              </button>

              <button
                onClick={() => onComplete({ selectedItems, additionalInfo, uploadedFile })}
                className="flex-1 py-4 rounded-2xl bg-[#39FF14] text-black hover:bg-[#2dd10f] transition-all shadow-[0_0_30px_rgba(57,255,20,0.3)] flex items-center justify-center gap-2"
              >
                <span>
                  {selectedItems.length > 0 || additionalInfo.trim() ? 'Continue to Snapshot' : 'Skip to Snapshot'}
                </span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}