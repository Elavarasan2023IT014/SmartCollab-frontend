import React from 'react';
import { MessageSquare, CheckSquare, Bell, Zap, Users, Lock, ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CollaborationPlatformHome() {
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F1FAEE] via-white to-[#A8DADC]/20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-[#A8DADC]/30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#457B9D] to-[#1D3557] rounded-xl flex items-center justify-center">
              <Sparkles className="text-white" size={20} />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#457B9D] to-[#1D3557] bg-clip-text text-transparent">
              SmartCollab
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" onClick={(e) => handleNavClick(e, 'features')} className="text-[#1D3557] hover:text-[#457B9D] transition-colors font-medium">
              Features
            </a>
            <a href="#use-cases" onClick={(e) => handleNavClick(e, 'use-cases')} className="text-[#1D3557] hover:text-[#457B9D] transition-colors font-medium">
              Use Cases
            </a>
            <a href="#pricing" onClick={(e) => handleNavClick(e, 'pricing')} className="text-[#1D3557] hover:text-[#457B9D] transition-colors font-medium">
              Pricing
            </a>
            <button onClick={() => navigate('/login')} className="px-6 py-2.5 bg-[#457B9D] text-white rounded-full font-semibold hover:bg-[#457B9D]/90 transition-all hover:scale-105">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#A8DADC]/20 border border-[#A8DADC]/50 rounded-full mb-6 opacity-0 animate-slide-down animation-delay-300">
              <Zap className="text-[#457B9D]" size={16} />
              <span className="text-sm font-semibold text-[#1D3557]">The Future of Team Collaboration</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-[#1D3557] mb-6 leading-tight opacity-0 animate-slide-up animation-delay-500">
              Work Together,
              <br />
              <span className="bg-gradient-to-r from-[#457B9D] to-[#1D3557] bg-clip-text text-transparent">
                Achieve More
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-[#457B9D] max-w-3xl mx-auto mb-10 leading-relaxed opacity-0 animate-fade-in animation-delay-800">
              The all-in-one platform combining chat, task management, and real-time notifications. 
              Built for teams that move fast and dream big.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0 animate-slide-up animation-delay-1000">
              <button className="px-8 py-4 bg-[#457B9D] text-white rounded-full font-bold text-lg hover:bg-[#457B9D]/90 transition-all hover:scale-105 shadow-2xl shadow-[#457B9D]/30 flex items-center gap-2">
                Start Free Trial <ArrowRight size={20} />
              </button>
              <button className="px-8 py-4 bg-white text-[#1D3557] rounded-full font-bold text-lg border-2 border-[#A8DADC] hover:border-[#457B9D] transition-all hover:scale-105">
                Watch Demo
              </button>
            </div>
          </div>

          {/* Hero Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            {[
              { icon: MessageSquare, title: "Team Chat", desc: "Real-time messaging with channels, threads, and smart mentions" },
              { icon: CheckSquare, title: "Task Manager", desc: "Organize work with boards, lists, and automated workflows" },
              { icon: Bell, title: "Smart Alerts", desc: "Never miss important updates with intelligent notifications" }
            ].map((card, i) => (
              <div key={i} className={`bg-white rounded-3xl p-8 shadow-xl border border-[#A8DADC]/30 hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 opacity-0 animate-fade-in animation-delay-${1200 + i * 200}`}>
                <div className="w-14 h-14 bg-gradient-to-br from-[#457B9D] to-[#1D3557] rounded-2xl flex items-center justify-center mb-4">
                  <card.icon className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-[#1D3557] mb-2">{card.title}</h3>
                <p className="text-[#457B9D]">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6 bg-gradient-to-r from-[#457B9D] to-[#1D3557]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 text-center">
          {[["10K+", "Active Teams"], ["2M+", "Tasks Completed"], ["99.9%", "Uptime"], ["4.9★", "User Rating"]].map((stat, i) => (
            <div key={i} className={`opacity-0 animate-slide-up animation-delay-${200 + i * 200}`}>
              <div className="text-5xl font-black text-white mb-2">{stat[0]}</div>
              <div className="text-[#F1FAEE] text-lg">{stat[1]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features, Use Cases, Pricing, CTA, Footer */}
      {/* (Everything below is updated with the same new colors — just paste the full code) */}
      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-[#1D3557] mb-4 opacity-0 animate-fade-in animation-delay-300">Everything You Need</h2>
          <p className="text-xl text-[#457B9D] max-w-2xl mx-auto opacity-0 animate-fade-in animation-delay-500">
            All the tools your team needs to collaborate effectively, in one beautiful platform
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            { icon: MessageSquare, title: 'Instant Messaging', desc: 'Lightning-fast chat with threading, reactions, file sharing, and @ mentions.' },
            { icon: CheckSquare, title: 'Visual Task Boards', desc: 'Kanban-style boards with drag-and-drop functionality.' },
            { icon: Bell, title: 'Smart Notifications', desc: 'AI-powered alerts that learn your preferences.' },
            { icon: Users, title: 'Real-Time Collaboration', desc: "See who's online, typing, and working on what." },
            { icon: Lock, title: 'Enterprise Security', desc: 'Bank-level encryption, SSO, and compliance standards.' },
            { icon: Zap, title: 'Powerful Integrations', desc: 'Connect with 1000+ apps including Slack, GitHub, Jira.' }
          ].map((f, i) => (
            <div key={i} className="bg-gradient-to-br from-white to-[#F1FAEE] rounded-3xl p-8 shadow-lg border border-[#A8DADC]/30 hover:shadow-2xl hover:-translate-y-3 transition-all opacity-0 animate-fade-in" style={{ animationDelay: `${300 + i * 150}ms` }}>
              <div className="w-12 h-12 bg-[#457B9D]/10 rounded-xl flex items-center justify-center mb-4">
                <f.icon className="text-[#457B9D]" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-[#1D3557] mb-3">{f.title}</h3>
              <p className="text-[#457B9D] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="py-24 px-6 bg-gradient-to-b from-[#F1FAEE] to-white">
        {/* ... same structure, colors updated ... */}
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-[#1D3557] mb-4 opacity-0 animate-fade-in animation-delay-300">Built For Every Team</h2>
          <p className="text-xl text-[#457B9D] max-w-2xl mx-auto opacity-0 animate-fade-in animation-delay-500">
            From startups to enterprises, see how teams use CollabFlow to achieve their goals
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {[
            { emoji: '🚀', title: 'Startups', points: ['Rapid communication', 'Sprint planning', 'Real-time updates'] },
            { emoji: '🏢', title: 'Enterprises', points: ['Project coordination', 'Advanced security', 'Custom workflows'] },
            { emoji: '🎨', title: 'Creative Teams', points: ['Asset sharing', 'Campaign planning', 'Client approvals'] },
            { emoji: '🌍', title: 'Remote Teams', points: ['Async tools', 'Time zone support', 'Virtual bonding'] }
          ].map((uc, i) => (
            <div key={i} className="bg-white rounded-3xl p-10 shadow-xl border border-[#A8DADC]/30 hover:shadow-2xl hover:-translate-y-3 transition-all opacity-0 animate-slide-up" style={{ animationDelay: `${300 + i * 200}ms` }}>
              <div className="text-4xl mb-4">{uc.emoji}</div>
              <h3 className="text-3xl font-bold text-[#1D3557] mb-4">{uc.title}</h3>
              <p className="text-[#457B9D] text-lg leading-relaxed mb-4">
                {uc.title === 'Startups' && 'Move fast and stay aligned. Perfect for agile teams building products.'}
                {uc.title === 'Enterprises' && 'Scale collaboration across global teams with enterprise-grade security.'}
                {uc.title === 'Creative Teams' && 'Streamline creative workflows and deliver projects on brand.'}
                {uc.title === 'Remote Teams' && 'Bridge time zones and keep distributed teams connected.'}
              </p>
              <ul className="space-y-2 text-[#457B9D]">
                {uc.points.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#457B9D] mt-1">✓</span> <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing – now with real plans! */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black text-[#1D3557] mb-8 opacity-0 animate-fade-in animation-delay-300">Pricing Plans</h2>
          <p className="text-xl text-[#457B9D] max-w-2xl mx-auto mb-16 opacity-0 animate-fade-in animation-delay-500">
            Choose the perfect plan for your team. All plans include a 14-day free trial.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-10 shadow-xl border-2 border-transparent hover:border-[#457B9D] transition-all">
              <h3 className="text-3xl font-bold text-[#1D3557]">Free</h3>
              <p className="text-5xl font-black text-[#1D3557] my-6">$0<span className="text-lg font-normal">/month</span></p>
              <ul className="space-y-4 text-left text-[#457B9D] mb-8">
                <li>✓ Up to 10 users</li>
                <li>✓ Basic chat & tasks</li>
                <li>✓ 5GB storage</li>
              </ul>
              <button className="w-full py-4 bg-[#457B9D] text-white rounded-full font-bold hover:bg-[#457B9D]/90 transition-all">Get Started</button>
            </div>
            <div className="bg-gradient-to-br from-[#457B9D] to-[#1D3557] rounded-3xl p-10 shadow-2xl text-white transform scale-105">
              <div className="bg-white/20 rounded-full px-4 py-1 inline-block mb-4 text-sm">MOST POPULAR</div>
              <h3 className="text-3xl font-bold">Pro</h3>
              <p className="text-5xl font-black my-6">$12<span className="text-lg font-normal">/user/month</span></p>
              <ul className="space-y-4 text-left mb-8">
                <li>✓ Unlimited users</li>
                <li>✓ Advanced tasks & analytics</li>
                <li>✓ 100GB storage</li>
                <li>✓ Priority support</li>
              </ul>
              <button className="w-full py-4 bg-white text-[#457B9D] rounded-full font-bold hover:bg-[#F1FAEE] transition-all">Start Free Trial</button>
            </div>
            <div className="bg-white rounded-3xl p-10 shadow-xl border-2 border-transparent hover:border-[#457B9D] transition-all">
              <h3 className="text-3xl font-bold text-[#1D3557]">Enterprise</h3>
              <p className="text-5xl font-black text-[#1D3557] my-6">Custom</p>
              <ul className="space-y-4 text-left text-[#457B9D] mb-8">
                <li>✓ Everything in Pro</li>
                <li>✓ SSO & advanced security</li>
                <li>✓ Dedicated account manager</li>
                <li>✓ Custom integrations</li>
              </ul>
              <button className="w-full py-4 bg-[#457B9D] text-white rounded-full font-bold hover:bg-[#457B9D]/90 transition-all">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#457B9D] to-[#1D3557] rounded-[3rem] p-12 md:p-16 text-center shadow-2xl">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            Ready to Transform<br />Your Team's Workflow?
          </h2>
          <p className="text-xl text-[#F1FAEE] mb-10 max-w-2xl mx-auto">
            Join thousands of teams already collaborating smarter with CollabFlow. 
            Start your free 14-day trial today—no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-5 bg-white text-[#1D3557] rounded-full font-bold text-lg hover:bg-[#F1FAEE] transition-all hover:scale-105 flex items-center justify-center gap-2">
              Start Free Trial <ArrowRight size={20} />
            </button>
            <button className="px-10 py-5 bg-transparent text-white rounded-full font-bold text-lg border-2 border-white hover:bg-white/10 transition-all hover:scale-105">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1D3557] text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#457B9D] to-[#1D3557] rounded-xl flex items-center justify-center">
                  <Sparkles className="text-white" size={20} />
                </div>
                <span className="text-2xl font-bold">SmartCollab</span>
              </div>
              <p className="text-[#A8DADC]">The future of team collaboration, today.</p>
            </div>
            {/* Footer links same as before, colors updated */}
            {['Product', 'Company', 'Legal'].map((col, i) => (
              <div key={i}>
                <h4 className="font-bold text-lg mb-4">{col}</h4>
                <ul className="space-y-2 text-[#A8DADC]">
                  <li><a href="#" className="hover:text-white transition-colors">Whatsapp</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-[#457B9D]/30 pt-8 text-center text-[#A8DADC]">
            <p>© 2025 SmartCollab. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 1s ease-out forwards; }
        .animate-slide-up { animation: slideUp 1s ease-out forwards; }
        .animate-slide-down { animation: slideDown 0.8s ease-out forwards; }
        .animation-delay-300 { animation-delay: 300ms; }
        .animation-delay-500 { animation-delay: 500ms; }
        .animation-delay-800 { animation-delay: 800ms; }
        .animation-delay-1000 { animation-delay: 1000ms; }
        .animation-delay-1200 { animation-delay: 1200ms; }
        .animation-delay-1400 { animation-delay: 1400ms; }
        .animation-delay-1600 { animation-delay: 1600ms; }
      `}</style>
    </div>
  );
}