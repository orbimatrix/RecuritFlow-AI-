import React, { useState } from 'react';
import { rankCandidate } from '../services/geminiService';
import { Loader2, AlertCircle, CheckCircle2, XCircle, BrainCircuit, ChevronDown, Wand2 } from 'lucide-react';

const MOCK_RESUME = `
Jane Doe
Senior Frontend Engineer
Experience: 
- 5 years at TechCorp building React apps.
- Expert in TypeScript, Tailwind, and Node.js.
- Led a team of 3 juniors.
Education: BS Computer Science.
Projects: Rebuilt the main dashboard reducing load time by 40%.
`;

const DEFAULT_JOB = `
We are looking for a Senior Frontend Developer to lead our UI team. 
Must have 4+ years of React experience, strong TypeScript skills, and experience with performance optimization.
Leadership experience is a plus.
`;

type CandidateStatus = 'New' | 'Screening' | 'Interview' | 'Offer' | 'Rejected';

export const CandidateRanker: React.FC = () => {
  const [jobDesc, setJobDesc] = useState(DEFAULT_JOB);
  const [resume, setResume] = useState(MOCK_RESUME);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [status, setStatus] = useState<CandidateStatus>('New');

  const handleAnalyze = async () => {
    setLoading(true);
    setResult(null);
    setStatus('New');
    try {
      const data = await rankCandidate(jobDesc, resume);
      setResult(data);
    } catch (e) {
      alert("Failed to analyze candidate. Check API Key.");
    } finally {
      setLoading(false);
    }
  };

  const handleLoadSample = () => {
    setJobDesc(DEFAULT_JOB);
    setResume(MOCK_RESUME);
  };

  const statusOptions: CandidateStatus[] = ['New', 'Screening', 'Interview', 'Offer', 'Rejected'];

  const getStatusColor = (s: CandidateStatus) => {
    switch (s) {
      case 'New': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Screening': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Interview': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Offer': return 'bg-green-100 text-green-700 border-green-200';
      case 'Rejected': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-purple-100 rounded-lg">
          <BrainCircuit className="text-purple-600" size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">AI Candidate Ranking</h1>
          <p className="text-slate-500">Uses Gemini 3 Pro (Thinking) to deeply analyze fit.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Input Data</h2>
            <button
              onClick={handleLoadSample}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <Wand2 size={16} />
              Load Sample Data
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <label className="block text-sm font-medium text-slate-700 mb-2">Job Description</label>
            <textarea
              className="w-full h-40 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              placeholder="Paste job description here..."
            />
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <label className="block text-sm font-medium text-slate-700 mb-2">Candidate Resume (Text)</label>
            <textarea
              className="w-full h-40 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              placeholder="Paste resume text here..."
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="w-full py-3 bg-purple-600 text-white rounded-xl font-medium hover:bg-purple-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-200"
          >
            {loading ? <Loader2 className="animate-spin" /> : <BrainCircuit />}
            {loading ? 'Analyzing with Deep Thinking...' : 'Analyze Candidate Fit'}
          </button>
          {loading && (
             <p className="text-center text-xs text-slate-500 animate-pulse">This may take a moment as the model thinks through the criteria...</p>
          )}
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {result ? (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
              <div className="bg-slate-50 p-6 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <h3 className="font-bold text-lg text-slate-800">Analysis Report</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500 uppercase font-bold">Status:</span>
                    <div className="relative group">
                      <select 
                        value={status}
                        onChange={(e) => setStatus(e.target.value as CandidateStatus)}
                        className={`appearance-none pl-3 pr-8 py-1 rounded-full text-xs font-bold border cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all ${getStatusColor(status)}`}
                      >
                        {statusOptions.map(opt => (
                          <option key={opt} value={opt} className="bg-white text-slate-900">{opt}</option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-2 top-1.5 pointer-events-none opacity-50 group-hover:opacity-100" />
                    </div>
                  </div>
                </div>

                <div className={`px-4 py-2 rounded-lg text-sm font-bold border ${
                  result.matchScore >= 80 ? 'bg-green-50 text-green-700 border-green-200' :
                  result.matchScore >= 50 ? 'bg-amber-50 text-amber-700 border-amber-200' :
                  'bg-red-50 text-red-700 border-red-200'
                }`}>
                  Match Score: {result.matchScore}%
                </div>
              </div>
              
              <div className="p-6 space-y-6 flex-1 overflow-y-auto">
                <div>
                  <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Reasoning</h4>
                  <p className="text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-100">
                    {result.reasoning}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-green-700 mb-3">
                      <CheckCircle2 size={16} /> Key Strengths
                    </h4>
                    <ul className="space-y-2">
                      {result.strengths.map((s: string, i: number) => (
                        <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                          <span className="mt-1.5 w-1 h-1 bg-green-500 rounded-full flex-shrink-0" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-red-700 mb-3">
                      <AlertCircle size={16} /> Potential Weaknesses
                    </h4>
                    <ul className="space-y-2">
                      {result.weaknesses.map((w: string, i: number) => (
                        <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                          <span className="mt-1.5 w-1 h-1 bg-red-500 rounded-full flex-shrink-0" />
                          {w}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
                <button 
                  onClick={() => setStatus('Rejected')}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors border border-transparent ${
                    status === 'Rejected' 
                    ? 'bg-red-100 text-red-800 border-red-200' 
                    : 'text-slate-600 hover:text-red-600 hover:bg-red-50'
                  }`}
                >
                  Reject
                </button>
                <button 
                  onClick={() => setStatus('Interview')}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors shadow-sm ${
                    status === 'Interview'
                    ? 'bg-blue-100 text-blue-900 border border-blue-200'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  Move to Interview
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
              <BrainCircuit size={48} className="mb-4 opacity-50" />
              <p className="font-medium">No analysis generated yet</p>
              <p className="text-sm">Input data and click Analyze to start.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};