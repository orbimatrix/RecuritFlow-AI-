import React from 'react';
import { PublicLayout } from './PublicLayout';
import { PublicView } from '../types';
import { Check } from 'lucide-react';

interface PricingPageProps {
  onNavigate: (page: PublicView) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onNavigate }) => {
  return (
    <PublicLayout onNavigate={onNavigate} currentView="pricing">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Simple, transparent pricing</h1>
          <p className="text-xl text-slate-600">
            Start free, then scale as you grow. No hidden fees or long-term contracts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Starter Plan */}
          <PricingCard 
            title="Starter" 
            price="$0" 
            desc="For small teams just getting started."
            features={[
              "1 Active Job Post",
              "50 AI Candidate Rankings / mo",
              "Basic Workflow Automation",
              "Email Support"
            ]}
            onNavigate={onNavigate}
          />
          
          {/* Pro Plan */}
          <PricingCard 
            title="Growth" 
            price="$49" 
            period="/mo"
            desc="For growing companies hiring regularly."
            highlighted
            features={[
              "5 Active Job Posts",
              "500 AI Candidate Rankings / mo",
              "Advanced RPA Workflows",
              "Market Intelligence Access",
              "24/7 Candidate Chatbot",
              "Priority Support"
            ]}
            onNavigate={onNavigate}
          />

          {/* Enterprise Plan */}
          <PricingCard 
            title="Enterprise" 
            price="Custom" 
            desc="For large organizations with complex needs."
            features={[
              "Unlimited Job Posts",
              "Unlimited AI Usage",
              "Custom Integrations (HRIS)",
              "Dedicated Account Manager",
              "SLA & SSO",
              "On-premise deployment option"
            ]}
            onNavigate={onNavigate}
            buttonText="Contact Sales"
            targetView="contact"
          />
        </div>
      </div>
    </PublicLayout>
  );
};

const PricingCard = ({ 
  title, price, period, desc, features, highlighted, onNavigate, buttonText = "Get Started", targetView = "signup"
}: any) => (
  <div className={`p-8 rounded-3xl border flex flex-col ${highlighted ? 'border-blue-600 shadow-2xl shadow-blue-900/10 relative bg-white' : 'border-slate-200 bg-white'}`}>
    {highlighted && (
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
        Most Popular
      </div>
    )}
    <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
    <div className="flex items-baseline gap-1 mb-4">
      <span className="text-4xl font-extrabold text-slate-900">{price}</span>
      {period && <span className="text-slate-500 font-medium">{period}</span>}
    </div>
    <p className="text-slate-500 mb-8 h-12">{desc}</p>
    
    <div className="space-y-4 mb-8 flex-1">
      {features.map((feat: string, i: number) => (
        <div key={i} className="flex items-start gap-3">
          <div className="mt-1 w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
             <Check size={12} className="text-blue-600" />
          </div>
          <span className="text-sm text-slate-700">{feat}</span>
        </div>
      ))}
    </div>

    <button 
      onClick={() => onNavigate(targetView)}
      className={`w-full py-3 rounded-xl font-bold transition-all ${
        highlighted 
        ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/30' 
        : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
      }`}
    >
      {buttonText}
    </button>
  </div>
);
