import React, { useState } from 'react';
import { GitGraph, Menu, X } from 'lucide-react';
import { PublicView } from '../types';

interface PublicLayoutProps {
  children: React.ReactNode;
  onNavigate: (page: PublicView) => void;
  currentView: PublicView;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({ children, onNavigate, currentView }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks: { label: string; view: PublicView }[] = [
    { label: 'Features', view: 'features' },
    { label: 'Pricing', view: 'pricing' },
    { label: 'Blog', view: 'blog' },
    { label: 'Contact', view: 'contact' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 bg-slate-50/80 backdrop-blur-md z-50 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => onNavigate('landing')} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
              <GitGraph className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">RecruitFlow AI</span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link.view}
                onClick={() => onNavigate(link.view)}
                className={`text-sm font-medium transition-colors ${
                  currentView === link.view 
                    ? 'text-blue-600' 
                    : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => onNavigate('login')}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Log in
            </button>
            <button 
              onClick={() => onNavigate('signup')}
              className="px-5 py-2.5 text-sm font-bold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 p-4 space-y-4 shadow-lg absolute w-full left-0 animate-fade-in">
            {navLinks.map(link => (
              <button
                key={link.view}
                onClick={() => { onNavigate(link.view); setIsMobileMenuOpen(false); }}
                className={`block w-full text-left py-2 font-medium ${
                  currentView === link.view ? 'text-blue-600' : 'text-slate-600'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
              <button onClick={() => onNavigate('login')} className="w-full py-3 border border-slate-200 rounded-lg font-medium">Log in</button>
              <button onClick={() => onNavigate('signup')} className="w-full py-3 bg-slate-900 text-white rounded-lg font-bold">Get Started</button>
            </div>
          </div>
        )}
      </nav>

      <main className="flex-1">
        {children}
      </main>

      {/* Shared Footer */}
      <footer className="bg-white text-slate-500 py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <GitGraph className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-900">RecruitFlow AI</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-sm font-medium">
            {navLinks.map(link => (
              <button 
                key={link.view} 
                onClick={() => onNavigate(link.view)}
                className="hover:text-slate-900 transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
          <p className="text-sm">© 2024 RecruitFlow Inc.</p>
        </div>
      </footer>
    </div>
  );
};
