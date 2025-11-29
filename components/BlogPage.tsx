import React from 'react';
import { PublicLayout } from './PublicLayout';
import { PublicView } from '../types';
import { Calendar, User, ArrowRight } from 'lucide-react';

interface BlogPageProps {
  onNavigate: (page: PublicView) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onNavigate }) => {
  const posts = [
    {
      title: "How RPA is revolutionizing small business recruitment",
      excerpt: "Learn how automating repetitive tasks can save your HR team 20+ hours a week.",
      author: "Sarah Jenkins",
      date: "Oct 12, 2024",
      category: "Automation",
      image: "bg-blue-100"
    },
    {
      title: "The rise of AI-driven Candidate Ranking",
      excerpt: "Why manual resume screening is dead, and how Gemini 3 Pro is changing the game.",
      author: "Mike Ross",
      date: "Oct 08, 2024",
      category: "Artificial Intelligence",
      image: "bg-purple-100"
    },
    {
      title: "5 Hiring Trends to watch in 2025",
      excerpt: "From remote-first policies to skills-based hiring, here is what you need to know.",
      author: "Jessica Lee",
      date: "Sep 28, 2024",
      category: "Trends",
      image: "bg-amber-100"
    }
  ];

  return (
    <PublicLayout onNavigate={onNavigate} currentView="blog">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Latest Insights</h1>
          <p className="text-xl text-slate-600">
            Expert advice on recruitment automation, AI technology, and HR best practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div key={index} className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-900/5 transition-all cursor-pointer">
              <div className={`h-48 ${post.image} w-full`} />
              <div className="p-6">
                <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">{post.category}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">{post.title}</h3>
                <p className="text-slate-500 mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                   <div className="flex items-center gap-2 text-xs text-slate-500">
                      <User size={14} />
                      <span>{post.author}</span>
                   </div>
                   <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
};
