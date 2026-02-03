import { useState } from 'react';
import { motion } from 'motion/react';
import {
    ArrowLeft,
    ChevronDown,
    ChevronRight,
    Lightbulb,
    DollarSign,
    Shield,
    TrendingUp,
    Clock,
    Users,
    Target as TargetIcon,
    Award,
    Zap,
    Flame
} from 'lucide-react';

interface ObjectionSimulatorCoachProps {
    onBack: () => void;
}

interface Objection {
    id: string;
    category: string;
    title: string;
    difficulty: 'Easy' | 'Medium' | 'Hard' | 'Ruthless';
    description: string;
    color: string;
}

export function ObjectionSimulatorCoach({ onBack }: ObjectionSimulatorCoachProps) {
    const [selectedMode, setSelectedMode] = useState('quick');
    const [selectedDifficulty, setSelectedDifficulty] = useState('professional');
    const [expandedCategories, setExpandedCategories] = useState<string[]>(['Budget Constraints']);
    const [selectedObjections, setSelectedObjections] = useState<string[]>([]);

    // Objection Library
    const objections: Objection[] = [
        // Budget Constraints
        { id: 'budget-1', category: 'Budget Constraints', title: 'Budget is Fixed', difficulty: 'Medium', description: 'Recruiter claims the budget is completely locked', color: '#FB923C' },
        { id: 'budget-2', category: 'Budget Constraints', title: 'Exceeds Budget', difficulty: 'Hard', description: 'Your ask is significantly above their range', color: '#FB923C' },
        { id: 'budget-3', category: 'Budget Constraints', title: 'Budget Approval Needed', difficulty: 'Easy', description: 'Suggests they need higher approval for more money', color: '#FB923C' },
        // Company Policy
        { id: 'policy-1', category: 'Company Policy', title: 'Standard Offer Policy', difficulty: 'Medium', description: 'Claims everyone gets the same offer', color: '#A78BFA' },
        { id: 'policy-2', category: 'Company Policy', title: 'Equity Program Locked', difficulty: 'Hard', description: 'Equity grants are non-negotiable', color: '#A78BFA' },
        // Market Rate
        { id: 'market-1', category: 'Market Rate', title: 'Above Market Rate', difficulty: 'Hard', description: 'Claims your ask exceeds market rates', color: '#14B8A6' },
        { id: 'market-2', category: 'Market Rate', title: 'Competitive Benchmarking', difficulty: 'Medium', description: 'References their salary data', color: '#14B8A6' },
        // Timing
        { id: 'timing-1', category: 'Timing', title: 'Review in 6 Months', difficulty: 'Easy', description: 'Suggests waiting for performance review', color: '#60A5FA' },
        { id: 'timing-2', category: 'Timing', title: 'Offer Expires Soon', difficulty: 'Hard', description: 'Pressures you with deadline', color: '#60A5FA' },
        // Authority Limitations
        { id: 'authority-1', category: 'Authority Limitations', title: 'Not My Decision', difficulty: 'Easy', description: 'Deflects to hiring manager', color: '#F472B6' },
        { id: 'authority-2', category: 'Authority Limitations', title: 'Already Pushed Hard', difficulty: 'Medium', description: 'Claims they already advocated for you', color: '#F472B6' },
    ];

    const categories = [
        { name: 'Budget Constraints', icon: DollarSign, count: 3 },
        { name: 'Company Policy', icon: Shield, count: 2 },
        { name: 'Market Rate', icon: TrendingUp, count: 2 },
        { name: 'Timing', icon: Clock, count: 2 },
        { name: 'Authority Limitations', icon: Users, count: 2 },
    ];

    const techniques = [
        { name: 'Anchoring', description: 'Set a high initial number to frame the negotiation', whenToUse: 'At the start, or when discussing salary ranges' },
        { name: 'Bracketing', description: 'Ask for more than you expect to get what you want', whenToUse: 'When making your counter-offer' },
        { name: 'Data-Driven Reasoning', description: 'Use market data and benchmarks to justify your ask', whenToUse: 'When facing "above market" objections' },
        { name: 'Non-Salary Value', description: 'Emphasize your unique skills and future value', whenToUse: 'When budget is "fixed"' },
    ];

    const toggleCategory = (categoryName: string) => {
        setExpandedCategories(prev =>
            prev.includes(categoryName)
                ? prev.filter(c => c !== categoryName)
                : [categoryName] // Only one open at a time
        );
    };

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case 'Easy': return 'bg-[#39FF14] text-black';
            case 'Medium': return 'bg-[#FCD34D] text-black';
            case 'Hard': return 'bg-[#FB923C] text-black';
            case 'Ruthless': return 'bg-[#EF4444] text-white';
            default: return 'bg-gray-500 text-white';
        }
    };

    return (
        <div className="min-h-screen bg-[#050505] text-white">
            {/* Header */}
            <div className="border-b border-white/10 bg-black/40 backdrop-blur-xl">
                <div className="max-w-[1920px] mx-auto px-8 py-4 flex items-center justify-between">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                    >
                        <ArrowLeft size={18} />
                        <span>Back to Strategy</span>
                    </button>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                            <Zap className="text-[#39FF14]" size={24} />
                            <div>
                                <h1 className="text-white">Coach Mode</h1>
                                <p className="text-xs text-gray-500">Practice in a safe environment • Build confidence</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <select
                            value={selectedMode}
                            onChange={(e) => setSelectedMode(e.target.value)}
                            className="px-4 py-2 bg-black/40 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-[#39FF14] transition-colors"
                        >
                            <option value="quick">Quick Practice</option>
                            <option value="gauntlet">Full Gauntlet</option>
                            <option value="surprise">Surprise Me</option>
                            <option value="timed">Timed Challenge</option>
                        </select>
                        <select
                            value={selectedDifficulty}
                            onChange={(e) => setSelectedDifficulty(e.target.value)}
                            className="px-4 py-2 bg-black/40 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-[#39FF14] transition-colors flex items-center gap-2"
                        >
                            <option value="collaborative">Collaborative</option>
                            <option value="professional">Professional</option>
                            <option value="hardball">Hardball</option>
                            <option value="expert">Expert</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Main Three-Column Layout */}
            <div className="h-[calc(100vh-73px)] flex">
                {/* Left Sidebar - Objection Library */}
                <div className="w-[240px] border-r border-white/10 bg-black/20 p-6 overflow-y-auto flex-shrink-0">
                    <div className="flex items-center gap-2 mb-4">
                        <Lightbulb size={18} className="text-[#39FF14]" />
                        <h2 className="text-white">Objection Library</h2>
                    </div>

                    <div className="space-y-2">
                        {categories.map((category) => {
                            const IconComponent = category.icon;
                            const isExpanded = expandedCategories.includes(category.name);
                            const categoryObjections = objections.filter(o => o.category === category.name);

                            return (
                                <div key={category.name} className="bg-black/30 border border-white/10 rounded-lg overflow-hidden">
                                    <button
                                        onClick={() => toggleCategory(category.name)}
                                        className="w-full px-3 py-2.5 flex items-center justify-between hover:bg-white/5 transition-colors"
                                    >
                                        <div className="flex items-center gap-2">
                                            <IconComponent size={16} className="text-[#39FF14]" />
                                            <span className="text-sm text-white">{category.name}</span>
                                            <span className="text-xs text-gray-500">({category.count})</span>
                                        </div>
                                        {isExpanded ? (
                                            <ChevronDown size={14} className="text-gray-400" />
                                        ) : (
                                            <ChevronRight size={14} className="text-gray-400" />
                                        )}
                                    </button>

                                    {isExpanded && (
                                        <div className="px-2 pb-2 space-y-1.5">
                                            {categoryObjections.map((objection) => (
                                                <div
                                                    key={objection.id}
                                                    className="p-2.5 rounded-lg bg-black/50 border border-white/5 hover:bg-black/70 transition-all cursor-pointer"
                                                >
                                                    <div className="flex items-start justify-between mb-1.5">
                                                        <h4 className="text-xs text-white">{objection.title}</h4>
                                                        <span className={`px-1.5 py-0.5 rounded text-xs ${getDifficultyColor(objection.difficulty)}`}>
                                                            {objection.difficulty}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-gray-500">{objection.description}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Middle Column - Mode Selection */}
                <div className="flex-1 flex flex-col items-center justify-center p-12 bg-[#0a0a0a]">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center max-w-2xl"
                    >
                        <div className="w-24 h-24 rounded-2xl bg-[#39FF14] flex items-center justify-center mb-6 mx-auto">
                            <Zap size={48} className="text-black" />
                        </div>

                        <h2 className="text-white text-3xl mb-3">Practice in a Safe Environment</h2>
                        <p className="text-gray-400 mb-12 leading-relaxed">
                            Select objections, practice your responses, and gain confidence. Take your time – you
                            control when to move to the next objection.
                        </p>

                        <div className="grid grid-cols-2 gap-4 mb-8">
                            {/* Quick Practice */}
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="p-6 rounded-2xl border-2 border-[#39FF14] bg-[#39FF14]/5 cursor-pointer"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-[#39FF14] flex items-center justify-center flex-shrink-0">
                                        <TargetIcon size={24} className="text-black" />
                                    </div>
                                    <div className="flex-1 text-left">
                                        <h3 className="text-white mb-1">Quick Practice</h3>
                                        <p className="text-xs text-gray-400 mb-2">Practice specific objections deeply</p>
                                        <div className="text-xs text-[#39FF14]">● Selected</div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Full Gauntlet */}
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="p-6 rounded-2xl border-2 border-white/10 bg-black/20 hover:border-white/20 hover:bg-black/30 transition-all cursor-pointer"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <Flame size={24} className="text-gray-400" />
                                    </div>
                                    <div className="flex-1 text-left">
                                        <h3 className="text-white mb-1">Full Gauntlet</h3>
                                        <p className="text-xs text-gray-400">Work through many objections</p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Surprise Me */}
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="p-6 rounded-2xl border-2 border-white/10 bg-black/20 hover:border-white/20 hover:bg-black/30 transition-all cursor-pointer"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <Zap size={24} className="text-gray-400" />
                                    </div>
                                    <div className="flex-1 text-left">
                                        <h3 className="text-white mb-1">Surprise Me</h3>
                                        <p className="text-xs text-gray-400">Random objections for variety</p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Timed Challenge */}
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="p-6 rounded-2xl border-2 border-white/10 bg-black/20 hover:border-white/20 hover:bg-black/30 transition-all cursor-pointer"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <Clock size={24} className="text-gray-400" />
                                    </div>
                                    <div className="flex-1 text-left">
                                        <h3 className="text-white mb-1">Timed Challenge</h3>
                                        <p className="text-xs text-gray-400">60-second responses under pressure</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* Right Sidebar - Technique Reference */}
                <div className="w-[280px] border-l border-white/10 bg-black/20 p-6 overflow-y-auto flex-shrink-0">
                    <div className="flex items-center gap-2 mb-4">
                        <Lightbulb size={18} className="text-[#39FF14]" />
                        <h3 className="text-white">Technique Reference</h3>
                    </div>

                    <div className="space-y-3">
                        {techniques.map((technique) => (
                            <div
                                key={technique.name}
                                className="p-3 bg-black/30 border border-white/10 rounded-lg hover:border-[#39FF14]/30 transition-colors"
                            >
                                <h4 className="text-white text-sm mb-2">{technique.name}</h4>
                                <p className="text-xs text-gray-400 mb-2 leading-relaxed">
                                    {technique.description}
                                </p>
                                <div className="flex items-start gap-1.5 text-xs text-gray-500">
                                    <div className="w-1 h-1 rounded-full bg-[#39FF14] mt-1.5 flex-shrink-0" />
                                    <span>{technique.whenToUse}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
