import React, { useState } from 'react';
import { performMarketResearch } from '../services/geminiService';
import { Search, Globe, ArrowRight, Loader2, ExternalLink } from 'lucide-react';

export const MarketResearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ text: string; sources: any[] } | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      const data = await performMarketResearch(query);
      setResult(data);
    } catch (e) {
      alert("Search failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">Market Intelligence</h1>
        <p className="text-slate-500">
          Use Google Search Grounding (Gemini 2.5 Flash) to find salary benchmarks, competitor trends, and talent pools.
        </p>
      </div>

      <form onSubmit={handleSearch} className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-11 pr-4 py-4 bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm text-lg"
          placeholder="Ex: Average salary for Senior React Developer in Berlin 2024"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading}
          className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          {loading ? <Loader2 className="animate-spin" /> : 'Research'}
        </button>
      </form>

      {result && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in">
          <div className="p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Globe className="text-blue-500" size={20} />
              Insight Summary
            </h3>
            <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
              <div dangerouslySetInnerHTML={{ __html: result.text.replace(/\n/g, '<br/>') }} />
            </div>
          </div>

          {result.sources.length > 0 && (
            <div className="bg-slate-50 p-6 border-t border-slate-200">
              <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Sources</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {result.sources.map((chunk: any, i: number) => {
                  if (chunk.web?.uri) {
                     return (
                      <a 
                        key={i} 
                        href={chunk.web.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-start gap-3 p-3 bg-white rounded-lg border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all group"
                      >
                        <div className="p-2 bg-blue-50 rounded-md group-hover:bg-blue-100 transition-colors">
                          <ExternalLink size={16} className="text-blue-600" />
                        </div>
                        <div className="flex-1 overflow-hidden">
                          <p className="text-sm font-medium text-slate-900 truncate">{chunk.web.title}</p>
                          <p className="text-xs text-slate-500 truncate">{chunk.web.uri}</p>
                        </div>
                      </a>
                    );
                  }
                  return null;
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {!result && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button onClick={() => setQuery("Senior DevOps Engineer salary range USA")} className="p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-400 hover:shadow-md text-left transition-all">
            <span className="block text-sm font-medium text-slate-900">Salary Benchmarks</span>
            <span className="text-xs text-slate-500 mt-1">DevOps Engineers in USA</span>
          </button>
          <button onClick={() => setQuery("Recruitment trends for AI startups 2025")} className="p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-400 hover:shadow-md text-left transition-all">
            <span className="block text-sm font-medium text-slate-900">Hiring Trends</span>
            <span className="text-xs text-slate-500 mt-1">AI Startups 2025</span>
          </button>
          <button onClick={() => setQuery("Top job boards for remote designers")} className="p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-400 hover:shadow-md text-left transition-all">
            <span className="block text-sm font-medium text-slate-900">Sourcing Channels</span>
            <span className="text-xs text-slate-500 mt-1">Remote Designers</span>
          </button>
        </div>
      )}
    </div>
  );
};