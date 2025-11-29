import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { WorkflowBuilder } from './components/WorkflowBuilder';
import { CandidateRanker } from './components/CandidateRanker';
import { MarketResearch } from './components/MarketResearch';
import { ChatSimulator } from './components/ChatSimulator';
import { LandingPage } from './components/LandingPage';
import { FeaturesPage } from './components/FeaturesPage';
import { PricingPage } from './components/PricingPage';
import { BlogPage } from './components/BlogPage';
import { ContactPage } from './components/ContactPage';
import { Auth } from './components/Auth';
import { Page, PublicView } from './types';

interface User {
  name: string;
  email: string;
}

export default function App() {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('recruitflow_user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [publicView, setPublicView] = useState<PublicView>('landing');
  
  const [currentPage, setCurrentPage] = useState<Page>(Page.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Handle successful authentication
  const handleAuth = (u: User) => {
    setUser(u);
    localStorage.setItem('recruitflow_user', JSON.stringify(u));
  };

  // Auth Logic
  if (!user) {
    switch (publicView) {
      case 'features':
        return <FeaturesPage onNavigate={setPublicView} />;
      case 'pricing':
        return <PricingPage onNavigate={setPublicView} />;
      case 'blog':
        return <BlogPage onNavigate={setPublicView} />;
      case 'contact':
        return <ContactPage onNavigate={setPublicView} />;
      case 'login':
      case 'signup':
        return <Auth mode={publicView} onAuth={handleAuth} onNavigate={setPublicView} />;
      case 'landing':
      default:
        return <LandingPage onNavigate={setPublicView} />;
    }
  }

  // App Logic
  const renderPage = () => {
    switch (currentPage) {
      case Page.DASHBOARD:
        return <Dashboard />;
      case Page.WORKFLOW:
        return <WorkflowBuilder />;
      case Page.CANDIDATES:
        return <CandidateRanker />;
      case Page.MARKET_RESEARCH:
        return <MarketResearch />;
      case Page.ASSISTANT:
        return <ChatSimulator />;
      default:
        return <Dashboard />;
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('recruitflow_user');
    setPublicView('landing');
    setCurrentPage(Page.DASHBOARD);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        currentPage={currentPage} 
        setPage={setCurrentPage} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden w-full">
        <Navbar 
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
          onLogout={handleLogout}
          user={user}
        />
        
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto h-full">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}
