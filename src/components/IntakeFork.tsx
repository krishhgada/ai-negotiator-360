import { FileText, Mic } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { useState } from 'react';

interface IntakeForkProps {
  onSelectMode: (mode: 'upload' | 'voice') => void;
}

export function IntakeFork({ onSelectMode }: IntakeForkProps) {
  const [selected, setSelected] = useState<'upload' | 'voice'>('voice');

  const handleSelect = (mode: 'upload' | 'voice') => {
    setSelected(mode);
    setTimeout(() => {
      onSelectMode(mode);
    }, 300);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center -mt-16">
      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-white mb-3">Secure Briefing</h1>
        <p className="text-gray-400">How should we analyze your offer?</p>
      </div>

      {/* Two Cards */}
      <div className="grid grid-cols-2 gap-4">
        {/* Upload Card */}
        <GlassCard 
          onClick={() => handleSelect('upload')}
          selected={selected === 'upload'}
          className="flex flex-col items-center justify-center min-h-[280px] text-center"
        >
          <div className="mb-6 relative">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
              <FileText size={40} className="text-white/70" />
            </div>
          </div>
          <h3 className="text-white mb-2">Open Book Upload</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            PDF Offer + JD Link.
            <br />
            Fastest.
          </p>
        </GlassCard>

        {/* Voice Card */}
        <GlassCard 
          onClick={() => handleSelect('voice')}
          selected={selected === 'voice'}
          glow={selected === 'voice'}
          className="flex flex-col items-center justify-center min-h-[280px] text-center"
        >
          <div className="mb-6 relative">
            <div className="w-20 h-20 rounded-full bg-[#39FF14]/10 flex items-center justify-center">
              <Mic size={40} className="text-[#39FF14]" />
              {selected === 'voice' && (
                <>
                  <div className="absolute inset-0 rounded-full bg-[#39FF14]/20 animate-ping" />
                  <div className="absolute inset-0 rounded-full bg-[#39FF14]/10 blur-xl" />
                </>
              )}
            </div>
          </div>
          <h3 className="text-white mb-2">Stealth Mode Interview</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            No uploads.
            <br />
            Just talk.
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
