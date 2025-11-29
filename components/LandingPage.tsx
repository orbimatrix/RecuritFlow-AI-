import React from 'react';
import { Bot, Zap, BrainCircuit, Globe, ArrowRight, GitGraph, Star, Layout, TrendingUp, MessageSquare } from 'lucide-react';
import { PublicLayout } from './PublicLayout';
import { PublicView } from '../types';

interface LandingPageProps {
  onNavigate: (page: PublicView) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <PublicLayout onNavigate={onNavigate} currentView="landing">
      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-16 pb-20 lg:pt-24 lg:pb-24">
        <div className="text-center max-w-4xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-blue-700 text-sm font-medium mb-4 animate-fade-in-up">
            <Star size={14} className="fill-blue-700" />
            <span>Powered by Gemini 3 Pro & RPA</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1] animate-fade-in-up">
            Automate your hiring <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              with Intelligent RPA
            </span>
          </h1>
          
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Eliminate manual screening and interview scheduling. Combine drag-and-drop automation with advanced AI reasoning to find the perfect candidate 10x faster.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <button 
              onClick={() => onNavigate('signup')}
              className="w-full sm:w-auto px-8 py-4 text-lg font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2"
            >
              Start Free Trial <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => onNavigate('features')}
              className="w-full sm:w-auto px-8 py-4 text-lg font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              Learn More
            </button>
          </div>
        </div>
      </main>

      {/* Trusted By Logos */}
      <section className="border-y border-slate-200 bg-white py-10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8">Trusted by innovative recruiting teams at</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 font-bold text-slate-600 text-xl"><Globe className="text-blue-600" size={24} /> GlobalCorp</div>
            <div className="flex items-center gap-2 font-bold text-slate-600 text-xl"><Zap className="text-amber-500" size={24} /> FastTech</div>
            <div className="flex items-center gap-2 font-bold text-slate-600 text-xl"><Bot className="text-indigo-600" size={24} /> AI Systems</div>
            <div className="flex items-center gap-2 font-bold text-slate-600 text-xl"><Layout className="text-purple-600" size={24} /> Designify</div>
            <div className="flex items-center gap-2 font-bold text-slate-600 text-xl"><TrendingUp className="text-green-600" size={24} /> GrowthInc</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">Why RecruitFlow?</h2>
            <p className="text-lg text-slate-500 mt-4 max-w-2xl mx-auto">
              Built for modern HR teams who demand speed and quality. Replace disjointed tools with one unified automation platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<BrainCircuit className="text-purple-600" size={32} />}
              title="AI Candidate Ranking"
              desc="Uses Gemini 3 Pro reasoning to deeply analyze resumes against job descriptions, providing match scores and strengths."
            />
            <FeatureCard 
              icon={<GitGraph className="text-blue-600" size={32} />}
              title="Drag & Drop RPA"
              desc="Build custom hiring workflows. Trigger actions, set conditions, and automate emails without writing a single line of code."
            />
            <FeatureCard 
              icon={<Globe className="text-green-600" size={32} />}
              title="Market Intelligence"
              desc="Leverage Google Search Grounding to get real-time salary data and talent pool trends directly in your dashboard."
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            <div className="p-4">
              <div className="text-4xl font-extrabold text-blue-400 mb-2">40%</div>
              <div className="text-slate-400">Reduction in Hiring Costs</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-extrabold text-purple-400 mb-2">12 Days</div>
              <div className="text-slate-400">Average Time to Hire</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-extrabold text-green-400 mb-2">10k+</div>
              <div className="text-slate-400">Candidates Screened</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-extrabold text-amber-400 mb-2">24/7</div>
              <div className="text-slate-400">Automated Engagement</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 bg-blue-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="mb-8 flex justify-center text-amber-400 gap-1">
            <Star className="fill-current" />
            <Star className="fill-current" />
            <Star className="fill-current" />
            <Star className="fill-current" />
            <Star className="fill-current" />
          </div>
          <blockquote className="text-2xl md:text-3xl font-medium text-slate-900 leading-snug mb-8">
            "RecruitFlow completely transformed how we hire. We went from spending 20 hours a week on screening to just 2 hours, with better quality candidates."
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 bg-slate-300 rounded-full flex items-center justify-center font-bold text-slate-600">SJ</div>
            <div className="text-left">
              <div className="font-bold text-slate-900">Sarah Jenkins</div>
              <div className="text-slate-500 text-sm">Head of Talent, TechGrowth</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-slate-900 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
             {/* Decorative circles */}
             <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
             <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
             
             <div className="relative z-10 space-y-8">
               <h2 className="text-3xl md:text-5xl font-bold text-white">Ready to automate your hiring?</h2>
               <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                 Join 500+ companies using RecruitFlow to build their dream teams. Start your 14-day free trial today.
               </p>
               <button 
                onClick={() => onNavigate('signup')}
                className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-lg transition-all shadow-xl shadow-blue-900/50"
               >
                 Get Started for Free
               </button>
               <p className="text-sm text-slate-500">No credit card required</p>
             </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="p-8 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5 transition-all group">
    <div className="mb-6 p-4 bg-slate-50 rounded-xl inline-block shadow-sm group-hover:scale-110 transition-transform">{icon}</div>
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{desc}</p>
  </div>
);
