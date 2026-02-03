import { Zap } from 'lucide-react';

interface ProcessingAnimationProps {
    isProcessing: boolean;
    message?: string;
}

export function ProcessingAnimation({
    isProcessing,
    message = "Processing your documents..."
}: ProcessingAnimationProps) {
    if (!isProcessing) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-b from-[#E8FF00] to-[#D4FF00] pointer-events-auto">
            <div className="flex flex-col items-center gap-6">
                {/* Lightning container with pulsing glow */}
                <div className="relative w-48 h-48 flex items-center justify-center">
                    {/* Pulsing glow effect */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-32 h-32 rounded-full bg-white/30 animate-pulse-glow" />
                    </div>

                    {/* Lightning bolt icon */}
                    <Zap
                        className="relative z-10 text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]"
                        size={80}
                        strokeWidth={2.5}
                    />
                </div>

                {/* Processing message */}
                <p className="text-xl font-semibold text-gray-900">
                    {message}
                </p>
            </div>
        </div>
    );
}
