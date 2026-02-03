import { motion } from 'motion/react';
import { ArrowRight, Shield, Zap, Target, TrendingUp, CheckCircle2, DollarSign, Clock } from 'lucide-react';
import { Logo } from './Logo';

interface LandingPageProps {
  onGetStarted: () => void;
  onHackToDashboard?: () => void;
}

export function LandingPage({ onGetStarted, onHackToDashboard }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#000000]" />
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-[#39FF14] opacity-[0.03] blur-[150px] rounded-full" />
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-[#14B8A6] opacity-[0.02] blur-[150px] rounded-full" />

      {/* Navigation */}
      <nav className="relative z-10 border-b border-white/5 backdrop-blur-xl bg-black/20">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          <Logo variant="horizontal" size="sm" animated={true} />
          <div className="flex items-center gap-3">
            {onHackToDashboard && (
              <button
                onClick={onHackToDashboard}
                className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-all border border-purple-500/40 text-sm"
              >
                Hack
              </button>
            )}
            <button
              onClick={onGetStarted}
              className="px-6 py-2.5 bg-[#39FF14] text-black rounded-xl hover:bg-[#2dd10f] transition-all shadow-[0_0_20px_rgba(57,255,20,0.3)] text-sm"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-8 py-24">
          <div className="grid grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-[#39FF14]/10 border border-[#39FF14]/30 mb-6">
                <span className="text-[#39FF14] text-sm">AI-Powered Negotiation Coach</span>
              </div>
              <h1 className="text-white text-6xl mb-6 leading-tight tracking-tight">
                Get Paid What You're Worth
              </h1>
              <p className="text-gray-400 text-xl mb-8 leading-relaxed">
                Data-driven salary negotiation strategies backed by real market insights. 
                Stop guessing, start winning.
              </p>
              <div className="flex items-center gap-4">
                <button
                  onClick={onGetStarted}
                  className="px-8 py-4 bg-[#39FF14] text-black rounded-2xl hover:bg-[#2dd10f] transition-all shadow-[0_0_30px_rgba(57,255,20,0.3)] flex items-center gap-3"
                >
                  <span>Start Your Negotiation</span>
                  <ArrowRight size={20} />
                </button>
                <button className="px-8 py-4 bg-white/5 text-white rounded-2xl hover:bg-white/10 transition-all border border-white/10">
                  See How It Works
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="backdrop-blur-2xl bg-white/[0.03] rounded-3xl p-8 border border-white/10">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#39FF14]/10 border border-[#39FF14]/30">
                    <DollarSign className="text-[#39FF14]" size={32} />
                    <div>
                      <div className="text-white text-2xl">$18,500</div>
                      <div className="text-gray-400 text-sm">Average salary increase</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#14B8A6]/10 border border-[#14B8A6]/30">
                    <Clock className="text-[#14B8A6]" size={32} />
                    <div>
                      <div className="text-white text-2xl">5 minutes</div>
                      <div className="text-gray-400 text-sm">Setup time</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#BFFF00]/10 border border-[#BFFF00]/30">
                    <TrendingUp className="text-[#BFFF00]" size={32} />
                    <div>
                      <div className="text-white text-2xl">92%</div>
                      <div className="text-gray-400 text-sm">Success rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="max-w-7xl mx-auto px-8 py-12 border-y border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center"
          >
            <p className="text-gray-500 text-sm mb-8">Trusted by professionals at</p>
            <div className="flex items-center justify-center gap-12 opacity-30">
              {['Google', 'Meta', 'Amazon', 'Microsoft', 'Apple', 'Netflix'].map((company) => (
                <div key={company} className="text-white/50 text-xl">{company}</div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Problem/Solution */}
        <section className="max-w-7xl mx-auto px-8 py-24">
          <div className="grid grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-white text-3xl mb-8">The Problem</h2>
              <div className="space-y-4">
                {[
                  'Most people leave $10K-50K on the table',
                  'Companies expect you to negotiate',
                  'You don\'t know what\'s actually fair',
                  'Negotiating feels uncomfortable and risky'
                ].map((problem, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 rounded-2xl bg-white/5">
                    <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-red-500 text-xs">✕</span>
                    </div>
                    <span className="text-gray-300">{problem}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-white text-3xl mb-8">The Solution</h2>
              <div className="space-y-4">
                {[
                  'Get data-backed target numbers in minutes',
                  'Know exactly what to say and when',
                  'See real market rates for your role',
                  'Practice with AI until you feel confident'
                ].map((solution, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 rounded-2xl bg-[#39FF14]/10 border border-[#39FF14]/30">
                    <CheckCircle2 className="text-[#39FF14] flex-shrink-0 mt-0.5" size={20} />
                    <span className="text-gray-300">{solution}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section className="max-w-7xl mx-auto px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-white text-4xl mb-4">How It Works</h2>
            <p className="text-gray-400 text-xl">Three simple steps to your best offer</p>
          </motion.div>

          <div className="grid grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Data-Driven Benchmarking',
                description: 'We analyze 100,000+ salary data points to show you exactly what people in your role are making.',
                benefits: ['Real market rates', 'Industry-specific data', 'Location-adjusted']
              },
              {
                icon: Zap,
                title: 'AI Strategy Coach',
                description: 'Get personalized negotiation tactics and responses tailored to your specific situation.',
                benefits: ['Step-by-step guidance', 'Objection handling', 'Timing strategies']
              },
              {
                icon: Shield,
                title: 'Risk-Free Practice',
                description: 'Practice your negotiation with AI role-play before the real conversation.',
                benefits: ['Voice simulation', 'Instant feedback', 'Build confidence']
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="backdrop-blur-2xl bg-white/[0.03] rounded-3xl p-8 border border-white/10 hover:border-[#39FF14]/30 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#39FF14]/20 flex items-center justify-center mb-6">
                  <feature.icon className="text-[#39FF14]" size={28} />
                </div>
                <h3 className="text-white text-xl mb-3">{feature.title}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">{feature.description}</p>
                <div className="space-y-2">
                  {feature.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-500">
                      <CheckCircle2 size={14} className="text-[#39FF14]" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-4xl mx-auto px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="backdrop-blur-2xl bg-gradient-to-br from-[#39FF14]/10 to-[#14B8A6]/10 rounded-3xl p-12 border border-[#39FF14]/30 text-center"
          >
            <h2 className="text-white text-4xl mb-4">Ready to negotiate with confidence?</h2>
            <p className="text-gray-400 text-xl mb-8">Join thousands of professionals who've secured better offers</p>
            <button
              onClick={onGetStarted}
              className="px-10 py-5 bg-[#39FF14] text-black rounded-2xl hover:bg-[#2dd10f] transition-all shadow-[0_0_40px_rgba(57,255,20,0.4)] text-lg inline-flex items-center gap-3"
            >
              <span>Get Started Free</span>
              <ArrowRight size={24} />
            </button>
            <p className="text-gray-500 text-sm mt-6">No credit card required • 5-minute setup</p>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/5 mt-24">
          <div className="max-w-7xl mx-auto px-8 py-12">
            <div className="grid grid-cols-4 gap-8 mb-12">
              <div>
                <h4 className="text-white mb-4">Product</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li>Features</li>
                  <li>Pricing</li>
                  <li>FAQ</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white mb-4">Company</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li>About</li>
                  <li>Blog</li>
                  <li>Careers</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white mb-4">Resources</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li>Guide</li>
                  <li>Support</li>
                  <li>Contact</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white mb-4">Legal</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li>Privacy</li>
                  <li>Terms</li>
                  <li>Security</li>
                </ul>
              </div>
            </div>
            <div className="pt-8 border-t border-white/5 flex items-center justify-between">
              <p className="text-gray-600 text-sm">© 2024 Negotiator.AI. All rights reserved.</p>
              <p className="text-gray-600 text-sm">Not legal advice. For coaching purposes only.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}