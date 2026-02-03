import { useState } from 'react';
import { ArrowLeft, Target, Zap, Shuffle, Clock, ChevronDown, ChevronRight, HelpCircle, DollarSign, FileText, TrendingUp, Users, UserCheck, Gift, Play } from 'lucide-react';

interface ObjectionSimulatorProps {
    onBack: () => void;
}

interface Objection {
    id: string;
    title: string;
    description: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
}

interface ObjectionCategory {
    id: string;
    name: string;
    icon: string;
    objections: Objection[];
    expanded: boolean;
}

export function ObjectionSimulator({ onBack }: ObjectionSimulatorProps) {
    const [selectedMode, setSelectedMode] = useState('quick-practice');
    const [selectedObjections, setSelectedObjections] = useState<string[]>([]);
    const [categories, setCategories] = useState<ObjectionCategory[]>([
        {
            id: 'budget',
            name: 'Budget Constraints',
            icon: 'DollarSign',
            expanded: true,
            objections: [
                {
                    id: 'budget-1',
                    title: 'Budget is Fixed',
                    description: 'Recruiter claims the budget is completely locked',
                    difficulty: 'Medium'
                },
                {
                    id: 'budget-2',
                    title: 'Exceeds Budget',
                    description: 'Your ask is significantly above their range',
                    difficulty: 'Hard'
                },
                {
                    id: 'budget-3',
                    title: 'Budget Approval Needed',
                    description: 'Suggests they need higher approval for more money',
                    difficulty: 'Easy'
                }
            ]
        },
        {
            id: 'policy',
            name: 'Company Policy',
            icon: 'FileText',
            expanded: false,
            objections: [
                {
                    id: 'policy-1',
                    title: 'Standard Offer Policy',
                    description: 'Claims everyone gets the same offer',
                    difficulty: 'Medium'
                },
                {
                    id: 'policy-2',
                    title: 'Equity Program Locked',
                    description: 'Equity grants are non-negotiable',
                    difficulty: 'Hard'
                }
            ]
        },
        {
            id: 'market',
            name: 'Market Rate',
            icon: 'TrendingUp',
            expanded: false,
            objections: [
                {
                    id: 'market-1',
                    title: 'Above Market Rate',
                    description: 'Claims your ask exceeds market rates',
                    difficulty: 'Hard'
                },
                {
                    id: 'market-2',
                    title: 'Competitive Benchmarking',
                    description: 'References their salary data',
                    difficulty: 'Medium'
                }
            ]
        },
        {
            id: 'timing',
            name: 'Timing',
            icon: 'Clock',
            expanded: false,
            objections: [
                {
                    id: 'timing-1',
                    title: 'Review in 6 Months',
                    description: 'Suggests waiting for performance review',
                    difficulty: 'Easy'
                },
                {
                    id: 'timing-2',
                    title: 'Offer Expires Soon',
                    description: 'Pressures you with deadline',
                    difficulty: 'Hard'
                }
            ]
        },
        {
            id: 'authority',
            name: 'Authority Limitations',
            icon: 'Users',
            expanded: false,
            objections: [
                {
                    id: 'authority-1',
                    title: 'Not My Decision',
                    description: 'Deflects to hiring manager',
                    difficulty: 'Easy'
                },
                {
                    id: 'authority-2',
                    title: 'Already Pushed Hard',
                    description: 'Claims they already advocated for you',
                    difficulty: 'Medium'
                }
            ]
        },
        {
            id: 'comparison',
            name: 'Candidate Comparison',
            icon: 'UserCheck',
            expanded: false,
            objections: [
                {
                    id: 'comparison-1',
                    title: 'Other Candidates Accepted',
                    description: 'Suggests others took similar offers',
                    difficulty: 'Hard'
                },
                {
                    id: 'comparison-2',
                    title: 'Experience Gap',
                    description: 'Questions your qualifications',
                    difficulty: 'Hard'
                }
            ]
        },
        {
            id: 'alternative',
            name: 'Alternative Compensation',
            icon: 'Gift',
            expanded: false,
            objections: [
                {
                    id: 'alternative-1',
                    title: 'Rich Benefits Package',
                    description: 'Highlights non-salary benefits',
                    difficulty: 'Easy'
                },
                {
                    id: 'alternative-2',
                    title: 'Signing Bonus Only',
                    description: 'Offers one-time bonus instead of salary increase',
                    difficulty: 'Medium'
                }
            ]
        }
    ]);

    const techniques = [
        {
            id: 'anchoring',
            name: 'Anchoring',
            description: 'Set a high initial number to frame the negotiation',
            example: 'At the start, or when discussing salary ranges'
        },
        {
            id: 'bracketing',
            name: 'Bracketing',
            description: 'Ask for more than you expect to get what you want',
            example: 'When making your counter-offer'
        },
        {
            id: 'data-driven',
            name: 'Data-Driven Reasoning',
            description: 'Use market data and benchmarks to justify your ask',
            example: 'When facing "above market" objections'
        },
        {
            id: 'non-salary',
            name: 'Non-Salary Value',
            description: 'Emphasize your unique skills and future value',
            example: 'When budget is "fixed"'
        },
        {
            id: 'strategic-silence',
            name: 'Strategic Silence',
            description: 'Pause after their objection to create pressure',
            example: 'After any objection'
        }
    ];

    const toggleCategory = (categoryId: string) => {
        setCategories(categories.map(cat =>
            cat.id === categoryId ? { ...cat, expanded: !cat.expanded } : cat
        ));
    };

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case 'Easy': return 'bg-transparent text-green-400 border-green-500';
            case 'Medium': return 'bg-transparent text-yellow-400 border-yellow-500';
            case 'Hard': return 'bg-transparent text-orange-400 border-orange-500';
            case 'Ruthless': return 'bg-transparent text-red-400 border-red-500';
            default: return 'bg-transparent text-gray-400 border-gray-500';
        }
    };

    const getIconComponent = (iconName: string) => {
        const icons: Record<string, any> = {
            'DollarSign': DollarSign,
            'FileText': FileText,
            'TrendingUp': TrendingUp,
            'Clock': Clock,
            'Users': Users,
            'UserCheck': UserCheck,
            'Gift': Gift
        };
        return icons[iconName] || DollarSign;
    };

    return (
        <div className="min-h-screen bg-[#0A0F1E] text-white">
            {/* Header */}
            <div className="border-b border-white/10 bg-black/40">
                <div className="max-w-[1920px] mx-auto px-8 py-4 flex items-center justify-between">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                    >
                        <ArrowLeft size={18} />
                        <span className="text-sm">Back to Strategy</span>
                    </button>

                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#39FF14] flex items-center justify-center">
                            <Target className="text-black" size={22} />
                        </div>
                        <div>
                            <h1 className="text-xl font-semibold">Objection Simulator</h1>
                            <p className="text-xs text-gray-500">Master tough negotiations with AI-powered practice</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <select className="px-4 py-2 bg-black/40 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-[#39FF14] transition-colors">
                            <option>Quick Practice</option>
                            <option>Full Gauntlet</option>
                            <option>Custom Session</option>
                        </select>
                        <div className="px-3 py-1.5 bg-[#39FF14]/20 border border-[#39FF14]/40 rounded-lg text-[#39FF14] text-sm font-medium flex items-center gap-2">
                            <Zap size={14} />
                            Professional
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="h-[calc(100vh-73px)] flex">
                {/* Left Panel - Objection Library */}
                <div className="w-[280px] border-r border-white/10 bg-black/20 p-6 overflow-y-auto flex-shrink-0">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-2 h-2 rounded-full bg-[#39FF14]"></div>
                        <h2 className="text-base font-semibold">Objection Library</h2>
                    </div>

                    <div className="space-y-3">{categories.map((category) => {
                        const IconComponent = getIconComponent(category.icon);
                        return (
                            <div key={category.id} className="bg-black/30 border border-white/10 rounded-lg overflow-hidden">
                                <button
                                    onClick={() => toggleCategory(category.id)}
                                    className="w-full px-4 py-3 flex items-center justify-between hover:bg-white/5 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <IconComponent size={18} className="text-[#39FF14]" />
                                        <span className="text-sm font-medium">{category.name}</span>
                                        <span className="text-xs text-gray-500">({category.objections.length})</span>
                                    </div>
                                    {category.expanded ? <ChevronDown size={16} className="text-gray-400" /> : <ChevronRight size={16} className="text-gray-400" />}
                                </button>

                                {category.expanded && category.objections.length > 0 && (
                                    <div className="px-3 pb-3 space-y-2">
                                        {category.objections.map((objection: Objection) => {
                                            const isSelected = selectedObjections.includes(objection.id);
                                            return (
                                                <div
                                                    key={objection.id}
                                                    onClick={() => {
                                                        setSelectedObjections(prev =>
                                                            prev.includes(objection.id)
                                                                ? prev.filter(id => id !== objection.id)
                                                                : [...prev, objection.id]
                                                        );
                                                    }}
                                                    className={`p-3 rounded-lg transition-all cursor-pointer group ${isSelected
                                                            ? 'bg-[#39FF14]/10 border-[#39FF14] border-2'
                                                            : 'bg-black/50 border border-white/5 hover:bg-black/70'
                                                        }`}
                                                >
                                                    <div className="flex items-start justify-between mb-2">
                                                        <h4 className={`text-sm font-medium transition-colors ${isSelected ? 'text-[#39FF14]' : 'group-hover:text-[#39FF14]'
                                                            }`}>
                                                            {objection.title}
                                                        </h4>
                                                        <span className={`px-2 py-0.5 rounded text-xs border ${getDifficultyColor(objection.difficulty)}`}>
                                                            {objection.difficulty}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-gray-500">{objection.description}</p>
                                                </div>
                                            )
                                        })}
                                    </div>
                                )}
                            </div>
                        )
                    })}</div>

                    {/* Start Simulation Button */}
                    <button className="w-full mt-6 py-3 bg-[#39FF14] hover:bg-[#2ecc11] text-black font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                        <Play size={18} fill="currentColor" />
                        Start Simulation
                    </button>
                </div>

                {/* Center Panel - Practice Mode Selection */}
                <div className="flex-1 flex flex-col items-center justify-center p-12 overflow-y-auto">
                    <div className="w-20 h-20 rounded-2xl bg-[#39FF14] flex items-center justify-center mb-6">
                        <Target size={40} className="text-black" />
                    </div>

                    <h2 className="text-2xl font-semibold mb-2">Ready to Master Negotiation?</h2>
                    <p className="text-sm text-gray-400 text-center max-w-2xl mb-10 leading-relaxed">
                        Select objections from the library on the left, choose your difficulty level, and practice
                        responding like a pro. Our AI will play tough recruiter scenarios and give you real-time feedback.
                    </p>

                    <div className="grid grid-cols-2 gap-4 w-full max-w-3xl">
                        {/* Quick Practice */}
                        <div className="p-5 rounded-xl border-2 border-[#39FF14] bg-[#39FF14]/5 shadow-lg shadow-[#39FF14]/10">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-lg bg-[#39FF14] flex items-center justify-center flex-shrink-0">
                                    <Target size={24} className="text-black" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold mb-1 text-[#39FF14]">Quick Practice</h3>
                                    <p className="text-xs text-gray-400 mb-2">Pick 1-3 specific objections to drill</p>
                                    <div className="text-xs text-[#39FF14] font-medium">✓ Selected</div>
                                </div>
                            </div>
                        </div>

                        {/* Full Gauntlet */}
                        <div className="p-5 rounded-xl border-2 border-white/10 bg-black/20 hover:border-white/20 hover:bg-black/30 transition-all cursor-pointer">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                                    <Zap size={24} className="text-gray-400" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold mb-1">Full Gauntlet</h3>
                                    <p className="text-xs text-gray-400">Face 5-7 objections in sequence</p>
                                </div>
                            </div>
                        </div>

                        {/* Surprise Me */}
                        <div className="p-5 rounded-xl border-2 border-white/10 bg-black/20 hover:border-white/20 hover:bg-black/30 transition-all cursor-pointer">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                                    <Shuffle size={24} className="text-gray-400" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold mb-1">Surprise Me</h3>
                                    <p className="text-xs text-gray-400">Random objections for variety</p>
                                </div>
                            </div>
                        </div>

                        {/* Timed Challenge */}
                        <div className="p-5 rounded-xl border-2 border-white/10 bg-black/20 hover:border-white/20 hover:bg-black/30 transition-all cursor-pointer">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                                    <Clock size={24} className="text-gray-400" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold mb-1">Timed Challenge</h3>
                                    <p className="text-xs text-gray-400">60-second responses under pressure</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Panel - Technique Cards */}
                <div className="w-[320px] border-l border-white/10 bg-black/20 p-6 overflow-y-auto flex-shrink-0">
                    <div className="flex items-center gap-2 mb-4">
                        <Zap size={18} className="text-[#39FF14]" />
                        <h2 className="text-base font-semibold">Technique Cards</h2>
                    </div>

                    <div className="space-y-3">{techniques.map((technique) => (
                        <div
                            key={technique.id}
                            className="p-4 bg-black/30 border border-white/10 rounded-lg hover:border-[#39FF14]/30 transition-colors"
                        >
                            <h3 className="font-semibold text-sm mb-2">{technique.name}</h3>
                            <p className="text-xs text-gray-400 mb-3 leading-relaxed">{technique.description}</p>
                            <div className="flex items-start gap-2 text-xs text-gray-500">
                                <div className="w-1 h-1 rounded-full bg-[#39FF14] mt-1.5 flex-shrink-0"></div>
                                <span>{technique.example}</span>
                            </div>
                        </div>
                    ))}</div>

                    <button className="w-full mt-3 p-3 bg-black/30 border border-white/10 rounded-lg hover:bg-black/40 transition-colors flex items-center justify-center gap-2 text-sm text-gray-400">
                        <HelpCircle size={16} />
                        View All Techniques
                    </button>
                </div>
            </div>
        </div>
    );
}
