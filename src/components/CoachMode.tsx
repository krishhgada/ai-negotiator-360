import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Send, Mic, Download, Lightbulb, Target } from 'lucide-react';

interface CoachModeProps {
  onBack: () => void;
}

interface Message {
  id: string;
  role: 'ai' | 'user';
  content: string;
  timestamp: Date;
}

export function CoachMode({ onBack }: CoachModeProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'ai',
      content: "Let's start by understanding your current situation. You've been offered $95,000 for a Senior Software Engineer role in San Francisco.\n\nHere's what the market data tells us:\n• Similar roles pay $105K-$120K\n• Your offer is 12% below median\n• You have strong leverage points\n\nBefore we build your strategy, I need to know: Have you already responded to this offer?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [phase, setPhase] = useState(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickAnswers = [
    "Yes, I said I'd think about it",
    "No, I just received it",
    "Yes, I already tried negotiating"
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: "Perfect timing! Since you just received it, you're in a great position. Here's what we'll do:\n\n1. First, I'll help you understand your leverage points\n2. Then we'll craft your negotiation approach\n3. Finally, we'll practice what to say\n\nLet's start with your strongest leverage point: your AWS certification and 5 years of Python experience. Companies pay 15-20% more for this expertise in your area.\n\nHow comfortable are you bringing this up in the negotiation?",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    }, 1500);
  };

  const handleQuickAnswer = (answer: string) => {
    handleSend(answer);
  };

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden flex flex-col">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#000000]" />

      {/* Header */}
      <div className="relative z-10 border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-8 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            <span>Back to Strategy</span>
          </button>
          <div className="text-center">
            <h1 className="text-white text-lg">Coach Mode</h1>
            <p className="text-gray-500 text-xs">Phase 1 of 4: Understanding Your Position</p>
          </div>
          <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all flex items-center gap-2 border border-white/10 text-sm">
            <Download size={16} />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Phase Progress */}
      <div className="relative z-10 border-b border-white/10 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-8 py-4">
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map((p) => (
              <div key={p} className="flex items-center flex-1">
                <div className={`
                  h-1.5 flex-1 rounded-full transition-all
                  ${p === phase ? 'bg-[#39FF14]' : p < phase ? 'bg-[#39FF14]' : 'bg-white/10'}
                `} />
              </div>
            ))}
          </div>
          <p className="text-gray-400 text-xs mt-2">Understanding Your Position</p>
        </div>
      </div>

      <div className="relative z-10 flex-1 flex overflow-hidden">
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-8 space-y-6">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.role === 'ai' ? (
                    <div className="flex gap-3 max-w-2xl">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#39FF14] to-[#2dd10f] flex items-center justify-center flex-shrink-0">
                        <span className="text-black text-sm">AI</span>
                      </div>
                      <div className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl rounded-tl-none p-5 border border-white/10">
                        <div className="text-gray-300 leading-relaxed whitespace-pre-line text-sm">
                          {message.content}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="backdrop-blur-2xl bg-[#39FF14]/10 rounded-2xl rounded-tr-none p-5 border border-[#39FF14]/30 max-w-lg">
                      <div className="text-white leading-relaxed text-sm">
                        {message.content}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Quick Answers */}
            {messages.length === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap gap-3 justify-center"
              >
                {quickAnswers.map((answer) => (
                  <button
                    key={answer}
                    onClick={() => handleQuickAnswer(answer)}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-[#39FF14]/30 transition-all text-sm"
                  >
                    {answer}
                  </button>
                ))}
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-white/10 bg-black/20 backdrop-blur-xl p-6">
            <div className="max-w-3xl mx-auto">
              {/* Suggestions */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb size={14} className="text-[#39FF14]" />
                  <span className="text-gray-500 text-xs">Need help getting started? Try asking:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "What should I say if they ask why I deserve more?",
                    "How do I bring up the salary topic?",
                    "What if they say the budget is fixed?"
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setInput(suggestion)}
                      className="text-xs px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10 transition-all"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Box */}
              <div className="flex gap-3">
                <div className="flex-1 backdrop-blur-2xl bg-white/[0.03] rounded-2xl border border-white/10 focus-within:border-[#39FF14]/50 transition-all">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                      }
                    }}
                    placeholder="Type your answer or ask a question..."
                    className="w-full bg-transparent text-white p-4 resize-none outline-none placeholder-gray-600 text-sm"
                    rows={3}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => setIsRecording(!isRecording)}
                    className={`
                      w-12 h-12 rounded-xl flex items-center justify-center transition-all
                      ${isRecording 
                        ? 'bg-red-500 hover:bg-red-600' 
                        : 'bg-white/5 hover:bg-white/10 border border-white/10'
                      }
                    `}
                  >
                    <Mic size={20} className={isRecording ? 'text-white' : 'text-gray-400'} />
                  </button>
                  <button
                    onClick={() => handleSend()}
                    disabled={!input.trim()}
                    className="w-12 h-12 rounded-xl bg-[#39FF14] hover:bg-[#2dd10f] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-all"
                  >
                    <Send size={20} className="text-black" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-80 border-l border-white/10 bg-white/[0.02] backdrop-blur-2xl p-6 overflow-y-auto">
          <h3 className="text-white mb-4 flex items-center gap-2">
            <Target size={18} className="text-[#39FF14]" />
            <span>Key Takeaways</span>
          </h3>
          <div className="space-y-3">
            {[
              'Your offer is 12% below market median',
              'Target ask: $115,000',
              'AWS certification is strong leverage'
            ].map((takeaway, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-3 rounded-xl bg-white/5 border border-white/10 text-sm text-gray-300"
              >
                • {takeaway}
              </motion.div>
            ))}
          </div>

          <h3 className="text-white mb-4 mt-8 flex items-center gap-2">
            <Lightbulb size={18} className="text-[#39FF14]" />
            <span>Your Leverage</span>
          </h3>
          <div className="space-y-2">
            {[
              'AWS Certification',
              '5 years experience',
              'Remote flexibility'
            ].map((leverage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="p-2 rounded-lg bg-[#39FF14]/10 border border-[#39FF14]/30 text-xs text-[#39FF14]"
              >
                {leverage}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
