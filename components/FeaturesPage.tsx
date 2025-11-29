import React from 'react';
import { PublicLayout } from './PublicLayout';
import { PublicView } from '../types';
import { BrainCircuit, GitGraph, Globe, MessageSquare, Zap, ShieldCheck } from 'lucide-react';

interface FeaturesPageProps {
  onNavigate: (page: PublicView) => void;
}

export const FeaturesPage: React.FC<FeaturesPageProps> = ({ onNavigate }) => {
  return (
    <PublicLayout onNavigate={onNavigate} currentView="features">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Powerful features built for speed</h1>
          <p className="text-xl text-slate-600">
            RecruitFlow combines advanced Generative AI with flexible Robotic Process Automation to completely transform how you hire.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <FeatureBlock 
            icon={<BrainCircuit className="text-purple-600" size={32} />}
            title="Gemini 3 Pro Ranking"
            desc="Our advanced AI model reads resumes like a human would. It understands context, gaps, and transferable skills, providing a detailed match score and reasoning."
          />
          <FeatureBlock 
            icon={<GitGraph className="text-blue-600" size={32} />}
            title="Visual Workflow Builder"
            desc="Design your perfect hiring funnel. Drag and drop triggers, actions, and logic gates to automate email outreach, interview scheduling, and status updates."
          />
          <FeatureBlock 
            icon={<Globe className="text-green-600" size={32} />}
            title="Search Grounding"
            desc="Stop guessing salaries. Our Market Intelligence tool uses Google Search to pull real-time compensation data and competitor hiring trends."
          />
          <FeatureBlock 
            icon={<MessageSquare className="text-indigo-600" size={32} />}
            title="24/7 Candidate Chat"
            desc="Engage candidates instantly with our Flash-Lite powered chatbot. It answers FAQs, collects details, and schedules meetings automatically."
          />
          <FeatureBlock 
            icon={<Zap className="text-amber-500" size={32} />}
            title="Instant CV Parsing"
            desc="Upload bulk resumes and extract key data points in seconds. We support PDF, DOCX, and LinkedIn profiles with 99% accuracy."
          />
          <FeatureBlock 
            icon={<ShieldCheck className="text-red-500" size={32} />}
            title="Bias Elimination"
            desc="Our AI is trained to ignore demographic data, focusing purely on skills and experience to help you build a diverse and qualified team."
          />
        </div>

        <div className="bg-slate-900 rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to see it in action?</h2>
          <button 
            onClick={() => onNavigate('signup')}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-lg transition-all shadow-xl shadow-blue-900/50"
          >
            Start Your Free Trial
          </button>
        </div>
      </div>
    </PublicLayout>
  );
};

const FeatureBlock = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="p-8 bg-white border border-slate-200 rounded-2xl hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5 transition-all">
    <div className="mb-6 p-4 bg-slate-50 rounded-xl inline-block">{icon}</div>
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{desc}</p>
  </div>
);
