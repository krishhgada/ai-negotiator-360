import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import {
    ArrowLeft,
    Send,
    Mic,
    Zap,
    Shield,
    TrendingUp,
    Clock,
    Users,
    DollarSign,
    Target,
    Award,
    RefreshCw,
    Play,
    Pause,
    SkipForward,
    Lightbulb,
    ChevronDown,
    ChevronRight,
    Flame,
    Timer,
    Swords,
    CheckCircle2,
    Circle,
    Gift,
    Scale,
    Loader2,
    BookOpen,
    AlertCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { fetchObjectionLibrary, saveConversationMessage, createPracticeSession, updateObjectionStatus, updatePracticeSessionStatus } from '../services/objectionService';
import { fetchNegotiationTechniques, fetchUserStrengths, generateTacticalTips, type UserStrength } from '../services/coachingService';
import { getIconByName } from '../utils/iconMapping';

interface ObjectionSimulatorProps {
    onBack: () => void;
    negotiationId?: string;
}

interface Message {
    id: string;
    role: 'user' | 'ai' | 'system';
    content: string;
    timestamp: Date;
    objectionType?: string;
    isSeparator?: boolean;
    metadata?: {
        completedObjection?: string;
        nextObjection?: string;
        turnCount?: number;
        objectionNumber?: number;
        totalObjections?: number;
    };
}

interface Objection {
    id: string;
    category: string;
    title: string;
    difficulty: 'Easy' | 'Medium' | 'Hard' | 'Ruthless';
    description: string;
    aiScript: string;
    color: string;
    icon: any;
}

interface Technique {
    id: string;
    name: string;
    description: string;
    whenToUse: string;
    color: string;
}

interface ResumeStrength {
    id: string;
    title: string;
    description: string;
}

type DifficultyLevel = 'collaborative' | 'professional' | 'hardball' | 'expert';

export function ObjectionSimulatorCoach({ onBack, negotiationId }: ObjectionSimulatorProps) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [isSimulationActive, setIsSimulationActive] = useState(false);
    const [selectedObjections, setSelectedObjections] = useState<string[]>([]);
    const [expandedCategories, setExpandedCategories] = useState<string[]>(['Budget Constraints']);
    const [difficulty, setDifficulty] = useState<DifficultyLevel>('collaborative');
    const [currentObjectionIndex, setCurrentObjectionIndex] = useState(0);
    const [turnCount, setTurnCount] = useState(0);
    const [completedObjections, setCompletedObjections] = useState<string[]>([]);
    const [isAIThinking, setIsAIThinking] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);
    const [fullHistory, setFullHistory] = useState<Message[]>([]);
    const [practiceSessionId, setPracticeSessionId] = useState<string | null>(null);
    const [isLoadingObjections, setIsLoadingObjections] = useState(true);
    const [objectionLibrary, setObjectionLibrary] = useState<Objection[]>([]);

    // Coaching Panel State - Using Document 1's simpler approach
    const [tacticalTips, setTacticalTips] = useState<string[]>([]);
    const [isLoadingTips, setIsLoadingTips] = useState(false);
    const [userStrengths, setUserStrengths] = useState<UserStrength[]>([]);
    const [techniques, setTechniques] = useState<Technique[]>([]);
    const [expandedStrengths, setExpandedStrengths] = useState(false);
    const [expandedTechniques, setExpandedTechniques] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Load objections from database on mount
    useEffect(() => {
        async function loadObjections() {
            try {
                setIsLoadingObjections(true);
                const categories = await fetchObjectionLibrary();

                // Transform database format to match existing Objection interface
                const transformed: Objection[] = categories.flatMap(cat =>
                    cat.objections.map(obj => ({
                        id: obj.id,
                        category: cat.title,
                        title: obj.title,
                        difficulty: obj.difficulty_level as 'Easy' | 'Medium' | 'Hard' | 'Ruthless',
                        description: obj.short_description,
                        aiScript: obj.ai_opening_script,
                        color: cat.color_hex,
                        icon: getIconByName(cat.icon_name)
                    }))
                );

                setObjectionLibrary(transformed);
                setApiError(null);
            } catch (error) {
                console.error('Failed to load objections:', error);
                setApiError('Failed to load objection library');
            } finally {
                setIsLoadingObjections(false);
            }
        }

        loadObjections();
    }, []);

    // Load coaching data (techniques and strengths) on mount
    useEffect(() => {
        async function loadCoachingData() {
            try {
                // Load techniques from database
                const techniquesData = await fetchNegotiationTechniques();
                setTechniques(techniquesData.map(t => ({
                    id: t.id,
                    name: t.name,
                    description: t.description,
                    whenToUse: t.whenToUse,
                    color: '#10B981' // Green color for all techniques
                })));

                // Load user strengths if negotiationId exists
                if (negotiationId) {
                    const strengthsData = await fetchUserStrengths(negotiationId);
                    setUserStrengths(strengthsData);
                }
            } catch (error) {
                console.error('Failed to load coaching data:', error);
            }
        }

        loadCoachingData();
    }, [negotiationId]);

    const categories: string[] = Array.from(new Set(objectionLibrary.map((o: Objection) => o.category)));

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const toggleCategory = (category: string) => {
        setExpandedCategories((prev: string[]) =>
            prev.includes(category)
                ? [] // Close if already open
                : [category] // Open only this one, close all others
        );
    };

    const toggleObjection = (objectionId: string) => {
        setSelectedObjections((prev: string[]) =>
            prev.includes(objectionId)
                ? prev.filter((id: string) => id !== objectionId)
                : [...prev, objectionId]
        );
    };

    const startSimulation = async () => {
        if (selectedObjections.length === 0) {
            return;
        }

        if (!negotiationId) {
            setApiError('No negotiation context found');
            return;
        }

        try {
            // Get current user
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                setApiError('Not authenticated');
                return;
            }

            // Create practice session in database
            const sessionId = await createPracticeSession(
                negotiationId,
                user.id,
                difficulty,
                selectedObjections
            );

            setPracticeSessionId(sessionId);
            setIsSimulationActive(true);
            setMessages([]);
            setFullHistory([]);
            setCurrentObjectionIndex(0);
            setTurnCount(0);
            setCompletedObjections([]);
            setTacticalTips([]); // Reset tips

            // Mark first objection as in_progress
            await updateObjectionStatus(sessionId, selectedObjections[0], 'in_progress', 0);

            setTimeout(() => {
                addAIMessage(
                    `Hi! I'll be playing the role of ${getDifficultyPersona(difficulty)}. This is a safe space to practice - take your time, try different approaches, and learn what works for you.\n\nWhen you're ready to move to the next objection, just click "Next Objection" below.\n\nLet's start!`,
                    undefined
                );

                setTimeout(() => {
                    deliverCurrentObjection();
                }, 2000);
            }, 500);
        } catch (error) {
            console.error('Failed to start practice session:', error);
            setApiError('Failed to start practice session');
        }
    };

    const getDifficultyPersona = (diff: DifficultyLevel): string => {
        const personas = {
            collaborative: 'a friendly, collaborative recruiter',
            professional: 'a professional, experienced recruiter',
            hardball: 'a tough, no-nonsense hiring manager',
            expert: 'a ruthless executive who plays hardball'
        };
        return personas[diff];
    };

    const deliverCurrentObjection = (indexOverride?: number) => {
        const index = indexOverride ?? currentObjectionIndex;
        const objection = objectionLibrary.find((o: Objection) => o.id === selectedObjections[index]);
        if (!objection) return;

        addAIMessage(objection.aiScript, objection.title);
        setTurnCount(0);
    };

    const addAIMessage = async (content: string, objectionType?: string) => {
        const aiMessage: Message = {
            id: Date.now().toString(),
            role: 'ai',
            content,
            timestamp: new Date(),
            objectionType
        };
        setMessages((prev: Message[]) => [...prev, aiMessage]);
        setFullHistory((prev: Message[]) => [...prev, aiMessage]);

        // Generate tactical tips after AI response
        if (isSimulationActive && objectionType) {
            try {
                setIsLoadingTips(true);
                const tips = await generateTacticalTips(content, userStrengths, objectionType);
                setTacticalTips(tips);
            } catch (error) {
                console.error('Failed to generate tactical tips:', error);
                setTacticalTips(['Stay confident and focus on your value proposition']);
            } finally {
                setIsLoadingTips(false);
            }
        }
    };

    const handleSend = async () => {
        if (!input.trim() || isAIThinking) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: new Date()
        };

        const currentInput = input;
        setMessages((prev: Message[]) => [...prev, userMessage]);
        setFullHistory((prev: Message[]) => [...prev, userMessage]);
        setInput('');
        setTurnCount((t: number) => t + 1);
        setApiError(null);

        // Call real LLM API
        await callNegotiationChatAPI(currentInput);
    };

    const callNegotiationChatAPI = async (userMessage: string) => {
        setIsAIThinking(true);

        try {
            // Get current objection details
            const currentObjection = objectionLibrary.find(
                (o: Objection) => o.id === selectedObjections[currentObjectionIndex]
            );

            if (!currentObjection) {
                throw new Error('Current objection not found');
            }

            // Build conversation history (last 10 messages for context)
            const conversationHistory = messages
                .slice(-10)
                .map((msg: Message) => ({
                    role: msg.role === 'user' ? ('user' as const) : ('assistant' as const),
                    content: msg.content
                }));

            // Call Supabase Edge Function
            const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL;
            const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY;

            const response = await fetch(`${supabaseUrl}/functions/v1/negotiation-chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${supabaseAnonKey}`,
                },
                body: JSON.stringify({
                    userId: 'demo-user', // Replace with actual user ID when auth is implemented
                    objectionType: currentObjection.title,
                    objectionScript: currentObjection.aiScript,
                    difficulty: difficulty,
                    conversationHistory: conversationHistory,
                    userMessage: userMessage,
                    isCoachMode: true
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'API request failed');
            }

            const data = await response.json();

            if (!data.success || !data.aiResponse) {
                throw new Error(data.error || 'No response from AI');
            }

            // Add AI response to messages and trigger tactical tips
            await addAIMessage(data.aiResponse, currentObjection.title);

        } catch (error: any) {
            console.error('API Error:', error);
            setApiError(error.message || 'Failed to get AI response');

            // Add error message to chat
            const errorMessage: Message = {
                id: Date.now().toString(),
                role: 'ai',
                content: "I apologize, but I'm having trouble responding right now. Please try again.",
                timestamp: new Date()
            };
            setMessages((prev: Message[]) => [...prev, errorMessage]);
        } finally {
            setIsAIThinking(false);
        }
    };

    const handleNextObjection = async () => {
        // Calculate next index upfront to avoid stale state issues
        const nextIndex = currentObjectionIndex + 1;

        // Get current and next objection details for separator
        const currentObjection = objectionLibrary.find((o: Objection) => o.id === selectedObjections[currentObjectionIndex]);
        const nextObjection = objectionLibrary.find((o: Objection) => o.id === selectedObjections[nextIndex]);

        // Mark current as completed
        setCompletedObjections((prev: string[]) => [...prev, selectedObjections[currentObjectionIndex]]);

        // Move to next or finish
        if (currentObjectionIndex < selectedObjections.length - 1) {
            // Add detailed separator to full history (for future analytics)
            const separator: Message = {
                id: Date.now().toString(),
                role: 'system',
                content: `--- Completed: ${currentObjection?.title || 'Unknown'} (${turnCount} exchanges) | Moving to: ${nextObjection?.title || 'Unknown'} (Objection ${nextIndex + 1} of ${selectedObjections.length}) ---`,
                timestamp: new Date(),
                isSeparator: true,
                metadata: {
                    completedObjection: currentObjection?.title,
                    nextObjection: nextObjection?.title,
                    turnCount: turnCount,
                    objectionNumber: nextIndex + 1,
                    totalObjections: selectedObjections.length
                }
            };
            setFullHistory((prev: Message[]) => [...prev, separator]);

            // Move to next objection
            setCurrentObjectionIndex(nextIndex);
            setTurnCount(0);

            // CLEAR VISIBLE MESSAGES for clean transition
            setMessages([]);
            setTacticalTips([]); // Reset tips for new objection

            setTimeout(() => {
                addAIMessage("Great practice on that one! 🎯 Let's move on to the next objection...", undefined);
                setTimeout(() => {
                    deliverCurrentObjection(nextIndex);  // Pass explicit index to avoid stale state
                }, 1500);
            }, 500);
        } else {
            // Simulation complete - keep chat visible, just end simulation
            addAIMessage(
                `Excellent work! 🎉 You've practiced all ${selectedObjections.length} objections.\n\nRemember, the goal is to build confidence through repetition. Feel free to reset and try different approaches!`,
                undefined
            );
        }
    };

    const resetSimulation = () => {
        setIsSimulationActive(false);
        setMessages([]);
        setFullHistory([]);
        setCurrentObjectionIndex(0);
        setTurnCount(0);
        setCompletedObjections([]);
        setPracticeSessionId(null);
        setTacticalTips([]);
    };

    const handleFinish = async () => {
        if (!practiceSessionId) {
            toast.error('No active session to save');
            return;
        }

        try {
            toast.loading('Saving your practice session...');

            // Save all messages in batch
            for (const message of fullHistory) {
                const objectionId = message.objectionType
                    ? selectedObjections.find((id: string) => {
                        const obj = objectionLibrary.find((o: Objection) => o.id === id);
                        return obj?.title === message.objectionType;
                    })
                    : null;

                await saveConversationMessage(
                    practiceSessionId,
                    objectionId || null,
                    message.role,
                    message.content,
                    message.objectionType,
                    message.isSeparator || false,
                    message.metadata
                );
            }

            // Update all objection statuses
            for (let i = 0; i < selectedObjections.length; i++) {
                const status = completedObjections.includes(selectedObjections[i]) ? 'completed' : 'in_progress';
                const exchangeCount = fullHistory.filter((m: Message) => {
                    const obj = objectionLibrary.find((o: Objection) => o.id === selectedObjections[i]);
                    return m.objectionType === obj?.title && m.role !== 'system';
                }).length;

                await updateObjectionStatus(
                    practiceSessionId,
                    selectedObjections[i],
                    status,
                    exchangeCount
                );
            }

            // Update session status
            await updatePracticeSessionStatus(
                practiceSessionId,
                'completed',
                completedObjections.length,
                fullHistory.length
            );

            toast.dismiss();
            toast.success('Practice session saved successfully!');

            // Reset for new session
            resetSimulation();
        } catch (error) {
            toast.dismiss();
            toast.error('Failed to save practice session');
            console.error('Error saving session:', error);
        }
    };

    const getDifficultyColor = (diff: string) => {
        const colors = {
            'Easy': '#39FF14',
            'Medium': '#FCD34D',
            'Hard': '#FB923C',
            'Ruthless': '#EF4444'
        };
        return colors[diff as keyof typeof colors] || '#666';
    };

    const getCurrentObjection = () => {
        return objectionLibrary.find((o: Objection) => o.id === selectedObjections[currentObjectionIndex]);
    };

    // Helper function to get current tactical tip (cycles through tips based on message count)
    const getTacticalTip = () => {
        if (!isSimulationActive || tacticalTips.length === 0) {
            return 'Practice tips will appear here during the simulation';
        }
        const tipIndex = messages.length % tacticalTips.length;
        return tacticalTips[tipIndex] || tacticalTips[0];
    };

    // Transform userStrengths to match Document 1's ResumeStrength format
    const resumeStrengths: ResumeStrength[] = userStrengths.map((strength, index) => ({
        id: strength.id || `strength-${index}`,
        title: strength.type === 'soft' ? 'Soft Skill' : 'Technical Skill',
        description: strength.skill
    }));

    return (
        <>
            {isLoadingObjections ? (
                <div className="flex items-center justify-center min-h-screen bg-[#050505]">
                    <div className="text-center">
                        <Loader2 className="w-12 h-12 animate-spin text-green-500 mx-auto mb-4" />
                        <p className="text-white/60">Loading objection library...</p>
                    </div>
                </div>
            ) : (
                <div className="h-screen bg-[#050505] flex flex-col overflow-hidden">
                    {/* Background */}
                    <div className="fixed inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#000000]" />

                    {/* Header - Fixed */}
                    <div className="relative z-10 border-b border-white/10 bg-black/20 backdrop-blur-xl flex-shrink-0">
                        <div className="max-w-[1800px] mx-auto px-8 py-4">
                            <div className="flex items-center justify-between">
                                <button
                                    onClick={onBack}
                                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                                >
                                    <ArrowLeft size={20} />
                                    <span>Back to Strategy</span>
                                </button>

                                <div className="text-center">
                                    <div className="flex items-center gap-3 justify-center">
                                        <Swords className="text-[#39FF14]" size={24} />
                                        <h1 className="text-white text-xl">Coach Mode</h1>
                                    </div>
                                    <p className="text-gray-500 text-xs mt-1">Practice in a safe environment • Build confidence</p>
                                </div>

                                <div className="flex items-center gap-4">
                                    <select
                                        value={difficulty}
                                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setDifficulty(e.target.value as DifficultyLevel)}
                                        disabled={isSimulationActive}
                                        className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none disabled:opacity-50 cursor-pointer hover:bg-white/10 transition-all"
                                        style={{ colorScheme: 'dark' }}
                                    >
                                        <option value="collaborative" style={{ background: '#1a1a1a', color: '#fff' }}>Collaborative</option>
                                        <option value="professional" style={{ background: '#1a1a1a', color: '#fff' }}>Professional</option>
                                        <option value="hardball" style={{ background: '#1a1a1a', color: '#fff' }}>Hardball</option>
                                        <option value="expert" style={{ background: '#1a1a1a', color: '#fff' }}>Expert</option>
                                    </select>
                                </div>
                            </div>

                            {/* Progress Chips */}
                            {isSimulationActive && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-4 flex items-center gap-3 overflow-x-auto pb-2"
                                >
                                    {selectedObjections.map((objId: string, index: number) => {
                                        const obj = objectionLibrary.find((o: Objection) => o.id === objId);
                                        const isActive = index === currentObjectionIndex;
                                        const isCompleted = completedObjections.includes(objId);

                                        return (
                                            <div
                                                key={objId}
                                                className={`
                                                    flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs whitespace-nowrap transition-all
                                                    ${isActive ? 'bg-[#39FF14]/20 border-[#39FF14]/50 text-[#39FF14]' : ''}
                                                    ${isCompleted ? 'bg-white/5 border-white/20 text-gray-500' : ''}
                                                    ${!isActive && !isCompleted ? 'bg-white/5 border-white/10 text-gray-400' : ''}
                                                `}
                                            >
                                                {isCompleted ? (
                                                    <CheckCircle2 size={14} className="text-[#39FF14]" />
                                                ) : isActive ? (
                                                    <Circle size={14} className="text-[#39FF14] fill-[#39FF14]" />
                                                ) : (
                                                    <Circle size={14} />
                                                )}
                                                <span>{obj?.title || 'Unknown'}</span>
                                            </div>
                                        );
                                    })}
                                </motion.div>
                            )}
                        </div>
                    </div>

                    {/* Main Content - Three columns */}
                    <div className="relative z-10 flex flex-1 overflow-hidden">
                        {/* Left Sidebar - Objection Library */}
                        <div className="w-80 border-r border-white/10 bg-white/[0.02] backdrop-blur-2xl flex flex-col">
                            <div
                                className="flex-1 overflow-y-auto p-6 pb-0"
                                style={{
                                    scrollbarWidth: 'thin',
                                    scrollbarColor: 'rgba(57, 255, 20, 0.3) transparent'
                                }}
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-white flex items-center gap-2">
                                        <Shield size={18} className="text-[#39FF14]" />
                                        <span>Objection Library</span>
                                    </h3>
                                    {selectedObjections.length > 0 && (
                                        <span className="text-xs px-2 py-1 rounded-lg bg-[#39FF14]/20 text-[#39FF14] border border-[#39FF14]/30">
                                            {selectedObjections.length} selected
                                        </span>
                                    )}
                                </div>

                                <div className="space-y-2 pb-6">
                                    {categories.map((category) => {
                                        const categoryObjections = objectionLibrary.filter((o: Objection) => o.category === category);
                                        const isExpanded = expandedCategories.includes(category);
                                        const Icon = categoryObjections[0]?.icon;

                                        return (
                                            <div key={category}>
                                                <button
                                                    onClick={() => toggleCategory(category)}
                                                    className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-left"
                                                >
                                                    <div className="flex items-center gap-2">
                                                        {Icon && <Icon size={16} className="text-[#39FF14]" />}
                                                        <span className="text-white text-sm">{category}</span>
                                                        <span className="text-xs text-gray-500">({categoryObjections.length})</span>
                                                    </div>
                                                    {isExpanded ? <ChevronDown size={16} className="text-gray-400" /> : <ChevronRight size={16} className="text-gray-400" />}
                                                </button>

                                                <AnimatePresence>
                                                    {isExpanded && (
                                                        <motion.div
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: 'auto', opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            transition={{ duration: 0.2 }}
                                                            className="overflow-hidden"
                                                        >
                                                            <div className="mt-2 ml-4 space-y-2">
                                                                {categoryObjections.map((objection: Objection) => {
                                                                    const isSelected = selectedObjections.includes(objection.id);
                                                                    return (
                                                                        <motion.button
                                                                            key={objection.id}
                                                                            onClick={() => toggleObjection(objection.id)}
                                                                            disabled={isSimulationActive}
                                                                            className={`
                                                                                w-full p-3 rounded-lg border transition-all text-left disabled:opacity-50
                                                                                ${isSelected
                                                                                    ? 'bg-[#39FF14]/10 border-[#39FF14]/30'
                                                                                    : 'bg-white/5 border-white/10 hover:border-white/20'
                                                                                }
                                                                            `}
                                                                            whileHover={{ scale: isSimulationActive ? 1 : 1.02 }}
                                                                            whileTap={{ scale: isSimulationActive ? 1 : 0.98 }}
                                                                        >
                                                                            <div className="flex items-start justify-between mb-1">
                                                                                <span className="text-white text-xs flex-1">{objection.title}</span>
                                                                                <span
                                                                                    className="text-[10px] px-2 py-0.5 rounded ml-2"
                                                                                    style={{
                                                                                        backgroundColor: `${getDifficultyColor(objection.difficulty)}20`,
                                                                                        color: getDifficultyColor(objection.difficulty),
                                                                                        border: `1px solid ${getDifficultyColor(objection.difficulty)}30`
                                                                                    }}
                                                                                >
                                                                                    {objection.difficulty}
                                                                                </span>
                                                                            </div>
                                                                            <p className="text-gray-500 text-[11px]">{objection.description}</p>
                                                                        </motion.button>
                                                                    );
                                                                })}
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Sticky Bottom Button */}
                            <div className="border-t border-white/10 bg-black/40 backdrop-blur-xl p-6 flex-shrink-0">
                                <motion.button
                                    onClick={startSimulation}
                                    disabled={selectedObjections.length === 0 || isSimulationActive}
                                    className="w-full px-6 py-3 rounded-xl bg-[#39FF14] hover:bg-[#2dd10f] text-black font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    whileHover={{ scale: isSimulationActive ? 1 : 1.02 }}
                                    whileTap={{ scale: isSimulationActive ? 1 : 0.98 }}
                                >
                                    <Play size={18} />
                                    <span>Start Practice</span>
                                </motion.button>
                            </div>
                        </div>

                        {/* Center - Chat Area */}
                        <div className="flex-1 flex flex-col">
                            {!isSimulationActive && messages.length === 0 ? (
                                <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
                                    <div className="text-center max-w-xl">
                                        <motion.div
                                            initial={{ scale: 0.8, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#39FF14] to-[#2dd10f] flex items-center justify-center"
                                        >
                                            <Swords size={36} className="text-black" />
                                        </motion.div>
                                        <h2 className="text-white text-2xl mb-3">Practice in a Safe Environment</h2>
                                        <p className="text-gray-400 leading-relaxed">
                                            Select objections from the library to practice specific scenarios. You control the pace - skip or replay any objection anytime.
                                        </p>
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.2 }}
                                            className="mt-8 p-6 rounded-2xl bg-white/[0.02] border border-white/10"
                                        >
                                            <div className="flex items-center gap-3 mb-3">
                                                <div className="w-8 h-8 rounded-lg bg-[#39FF14]/20 flex items-center justify-center">
                                                    <Target size={16} className="text-[#39FF14]" />
                                                </div>
                                                <h3 className="text-white">How it works</h3>
                                            </div>
                                            <ol className="text-left text-gray-400 text-sm space-y-2">
                                                <li className="flex items-start gap-2">
                                                    <span className="text-[#39FF14] mt-0.5">1.</span>
                                                    <span>Browse and select objections from the left panel</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <span className="text-[#39FF14] mt-0.5">2.</span>
                                                    <span>Click "Start Practice" to begin</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <span className="text-[#39FF14] mt-0.5">3.</span>
                                                    <span>Practice your responses in real-time conversation</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <span className="text-[#39FF14] mt-0.5">4.</span>
                                                    <span>Move to the next objection whenever you're ready</span>
                                                </li>
                                            </ol>
                                        </motion.div>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    {/* Chat Messages - Scrollable */}
                                    <div
                                        className="flex-1 overflow-y-auto"
                                        style={{
                                            scrollbarWidth: 'thin',
                                            scrollbarColor: 'rgba(57, 255, 20, 0.3) rgba(255, 255, 255, 0.05)'
                                        }}
                                    >
                                        <div className="max-w-3xl mx-auto px-6 py-6 space-y-6">
                                            <AnimatePresence>
                                                {messages.map((message: Message, index: number) => {
                                                    const isNewObjection = message.objectionType && (
                                                        index === 0 ||
                                                        messages[index - 1].objectionType !== message.objectionType
                                                    );

                                                    return (
                                                        <div key={message.id}>
                                                            {isNewObjection && (
                                                                <motion.div
                                                                    initial={{ opacity: 0, scale: 0.9 }}
                                                                    animate={{ opacity: 1, scale: 1 }}
                                                                    className="flex items-center justify-center mb-6"
                                                                >
                                                                    <div className="px-4 py-2 rounded-full bg-[#39FF14]/10 border border-[#39FF14]/30 flex items-center gap-2">
                                                                        <Shield size={14} className="text-[#39FF14]" />
                                                                        <span className="text-[#39FF14] text-xs font-medium">
                                                                            {message.objectionType}
                                                                        </span>
                                                                        <div className="w-1 h-1 rounded-full bg-[#39FF14]/50" />
                                                                        <span className="text-gray-500 text-xs">
                                                                            Objection {selectedObjections.findIndex((id: string) => {
                                                                                const obj = objectionLibrary.find(o => o.id === id);
                                                                                return obj?.title === message.objectionType;
                                                                            }) + 1} of {selectedObjections.length}
                                                                        </span>
                                                                    </div>
                                                                </motion.div>
                                                            )}

                                                            <motion.div
                                                                initial={{ opacity: 0, y: 20 }}
                                                                animate={{ opacity: 1, y: 0 }}
                                                                exit={{ opacity: 0 }}
                                                                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                                            >
                                                                {message.role === 'ai' ? (
                                                                    <div className="flex gap-3 max-w-2xl">
                                                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center flex-shrink-0">
                                                                            <Users size={20} className="text-white" />
                                                                        </div>
                                                                        <div>
                                                                            <div className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl rounded-tl-none p-4 border border-white/10">
                                                                                <div className="text-gray-300 leading-relaxed whitespace-pre-line text-sm">
                                                                                    {message.content}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                ) : (
                                                                    <div>
                                                                        <div className="backdrop-blur-2xl bg-[#39FF14]/10 rounded-2xl rounded-tr-none p-4 border border-[#39FF14]/30 max-w-lg">
                                                                            <div className="text-white leading-relaxed text-sm">
                                                                                {message.content}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </motion.div>
                                                        </div>
                                                    );
                                                })}
                                            </AnimatePresence>

                                            {/* Typing Indicator */}
                                            {isAIThinking && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    className="flex gap-3 max-w-2xl"
                                                >
                                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center flex-shrink-0">
                                                        <Users size={20} className="text-white" />
                                                    </div>
                                                    <div className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl rounded-tl-none p-4 border border-white/10">
                                                        <div className="flex items-center gap-1">
                                                            <span className="text-gray-400 text-sm">Recruiter is typing</span>
                                                            <div className="flex gap-1 ml-2">
                                                                <motion.div
                                                                    className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                                                                    animate={{ y: [0, -4, 0] }}
                                                                    transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                                                                />
                                                                <motion.div
                                                                    className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                                                                    animate={{ y: [0, -4, 0] }}
                                                                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                                                                />
                                                                <motion.div
                                                                    className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                                                                    animate={{ y: [0, -4, 0] }}
                                                                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}

                                            <div ref={messagesEndRef} />
                                        </div>
                                    </div>

                                    {/* Fixed Input at Bottom */}
                                    {isSimulationActive && (
                                        <div className="border-t border-white/10 bg-black/40 backdrop-blur-xl flex-shrink-0">
                                            <div className="max-w-3xl mx-auto px-6 py-4">
                                                <div className="flex gap-3 items-end">
                                                    <div className="flex-1 backdrop-blur-2xl bg-white/[0.03] rounded-2xl border border-white/10 focus-within:border-[#39FF14]/50 transition-all">
                                                        <textarea
                                                            value={input}
                                                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setInput(e.target.value)}
                                                            onKeyDown={(e: React.KeyboardEvent<HTMLTextAreaElement>) => {
                                                                if (e.key === 'Enter' && !e.shiftKey) {
                                                                    e.preventDefault();
                                                                    handleSend();
                                                                }
                                                            }}
                                                            placeholder="Type your response..."
                                                            className="w-full bg-transparent text-white p-3 resize-none outline-none placeholder-gray-600 text-sm"
                                                            rows={2}
                                                        />
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => setIsRecording(!isRecording)}
                                                            className={`
                                                                w-10 h-10 rounded-xl flex items-center justify-center transition-all
                                                                ${isRecording
                                                                    ? 'bg-red-500 hover:bg-red-600'
                                                                    : 'bg-white/5 hover:bg-white/10 border border-white/10'
                                                                }
                                                            `}
                                                        >
                                                            <Mic size={18} className={isRecording ? 'text-white' : 'text-gray-400'} />
                                                        </button>
                                                        <button
                                                            onClick={handleSend}
                                                            disabled={!input.trim()}
                                                            className="w-10 h-10 rounded-xl bg-[#39FF14] hover:bg-[#2dd10f] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-all"
                                                        >
                                                            <Send size={18} className="text-black" />
                                                        </button>
                                                        <button
                                                            onClick={currentObjectionIndex < selectedObjections.length - 1 ? handleNextObjection : handleFinish}
                                                            className={`
                                                                px-3 h-10 rounded-xl border transition-all flex items-center gap-1.5
                                                                ${turnCount >= 3
                                                                    ? 'bg-white/10 hover:bg-white/15 border-white/20 text-white'
                                                                    : 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-400 hover:text-white'
                                                                }
                                                            `}
                                                        >
                                                            <span className="text-xs">
                                                                {currentObjectionIndex < selectedObjections.length - 1
                                                                    ? 'Next'
                                                                    : 'Finish'
                                                                }
                                                            </span>
                                                            <SkipForward size={14} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>

                        {/* Right Sidebar */}
                        <div className="w-80 border-l border-white/10 bg-white/[0.02] backdrop-blur-2xl flex flex-col">
                            <div
                                className="flex-1 overflow-y-auto p-6 space-y-6"
                                style={{
                                    scrollbarWidth: 'thin',
                                    scrollbarColor: 'rgba(57, 255, 20, 0.3) transparent'
                                }}
                            >
                                {/* Section 1: Tactical Tip (Always Open, Updates After Every AI Message) */}
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F59E0B]/10 border border-[#F59E0B]/30">
                                        <AlertCircle size={16} className="text-[#F59E0B]" />
                                        <h3 className="text-[#F59E0B] text-sm font-medium">Tactical Tip</h3>
                                    </div>
                                    <motion.div
                                        key={getTacticalTip()}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-4 rounded-xl bg-[#F59E0B]/5 border border-[#F59E0B]/20"
                                    >
                                        {isLoadingTips ? (
                                            <div className="flex items-center gap-2 text-gray-400">
                                                <Loader2 size={14} className="animate-spin" />
                                                <span className="text-xs">Analyzing...</span>
                                            </div>
                                        ) : (
                                            <p className="text-gray-300 text-xs leading-relaxed">
                                                {getTacticalTip()}
                                            </p>
                                        )}
                                    </motion.div>
                                </div>

                                {/* Section 2: Your Strengths (Collapsible) */}
                                <div className="space-y-2">
                                    <button
                                        onClick={() => setExpandedStrengths(!expandedStrengths)}
                                        className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#3B82F6]/10 border border-[#3B82F6]/30 hover:bg-[#3B82F6]/15 transition-all"
                                    >
                                        <div className="flex items-center gap-2">
                                            <Zap size={16} className="text-[#3B82F6]" />
                                            <h3 className="text-[#3B82F6] text-sm font-medium">Your Strengths</h3>
                                        </div>
                                        {expandedStrengths ? <ChevronDown size={16} className="text-[#3B82F6]" /> : <ChevronRight size={16} className="text-[#3B82F6]" />}
                                    </button>

                                    <AnimatePresence>
                                        {expandedStrengths && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="overflow-hidden space-y-2 ml-2"
                                            >
                                                {resumeStrengths.length > 0 ? (
                                                    resumeStrengths.map((strength, index) => (
                                                        <motion.div
                                                            key={strength.id}
                                                            initial={{ opacity: 0, x: -10 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            transition={{ delay: index * 0.05 }}
                                                            className="p-3 rounded-lg bg-[#3B82F6]/5 border border-[#3B82F6]/20"
                                                        >
                                                            <h4 className="text-[#3B82F6] text-xs font-medium mb-1">{strength.title}</h4>
                                                            <p className="text-gray-400 text-[11px]">{strength.description}</p>
                                                        </motion.div>
                                                    ))
                                                ) : (
                                                    <div className="p-3 rounded-lg bg-[#3B82F6]/5 border border-[#3B82F6]/20">
                                                        <p className="text-gray-400 text-[11px]">No strengths data available</p>
                                                    </div>
                                                )}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Section 3: Techniques (Collapsible) */}
                                <div className="space-y-2">
                                    <button
                                        onClick={() => setExpandedTechniques(!expandedTechniques)}
                                        className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#10B981]/10 border border-[#10B981]/30 hover:bg-[#10B981]/15 transition-all"
                                    >
                                        <div className="flex items-center gap-2">
                                            <Lightbulb size={16} className="text-[#10B981]" />
                                            <h3 className="text-[#10B981] text-sm font-medium">Technique Reference</h3>
                                        </div>
                                        {expandedTechniques ? <ChevronDown size={16} className="text-[#10B981]" /> : <ChevronRight size={16} className="text-[#10B981]" />}
                                    </button>

                                    <AnimatePresence>
                                        {expandedTechniques && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="overflow-hidden space-y-2 ml-2"
                                            >
                                                {techniques.map((technique, index) => (
                                                    <motion.div
                                                        key={technique.id}
                                                        initial={{ opacity: 0, x: -10 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: index * 0.05 }}
                                                        className="p-3 rounded-lg bg-[#10B981]/5 border border-[#10B981]/20"
                                                    >
                                                        <h4 className="text-[#10B981] text-xs font-medium mb-1">{technique.name}</h4>
                                                        <p className="text-gray-400 text-[11px] mb-2">{technique.description}</p>
                                                        <div className="flex items-start gap-1.5">
                                                            <Lightbulb size={10} className="text-[#10B981]/60 mt-0.5 flex-shrink-0" />
                                                            <p className="text-gray-500 text-[10px]">{technique.whenToUse}</p>
                                                        </div>
                                                    </motion.div>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}