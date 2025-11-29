import React, { useState } from 'react';
import { Plus, GripVertical, Trash2, Zap, MessageSquare, FileText, UserCheck, Calendar } from 'lucide-react';
import { WorkflowStep } from '../types';

export const WorkflowBuilder: React.FC = () => {
  const [steps, setSteps] = useState<WorkflowStep[]>([
    { id: '1', type: 'trigger', title: 'New Application Received', description: 'Triggered when a candidate applies via LinkedIn or Portal', icon: 'zap' },
    { id: '2', type: 'ai', title: 'CV Parsing & Ranking', description: 'Extract data and rank using Gemini 1.5 Pro', icon: 'file-text' },
    { id: '3', type: 'condition', title: 'Score > 80%', description: 'Filter candidates below threshold', icon: 'filter' },
    { id: '4', type: 'action', title: 'Send Pre-screening Quiz', description: 'Email automated technical quiz link', icon: 'mail' },
  ]);

  const addStep = () => {
    const newStep: WorkflowStep = {
      id: Date.now().toString(),
      type: 'action',
      title: 'New Automation Step',
      description: 'Configure this step',
      icon: 'circle'
    };
    setSteps([...steps, newStep]);
  };

  const removeStep = (id: string) => {
    setSteps(steps.filter(s => s.id !== id));
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'zap': return <Zap className="text-amber-500" />;
      case 'file-text': return <FileText className="text-blue-500" />;
      case 'filter': return <UserCheck className="text-purple-500" />;
      case 'mail': return <MessageSquare className="text-green-500" />;
      default: return <Calendar className="text-slate-400" />;
    }
  };

  return (
    <div className="h-[calc(100vh-2rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Workflow Automation Builder</h1>
        <p className="text-slate-500">Design your hiring pipeline with drag-and-drop RPA blocks.</p>
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Canvas Area */}
        <div className="flex-1 bg-slate-100 rounded-xl border border-slate-200 p-8 overflow-y-auto relative">
          <div className="max-w-2xl mx-auto space-y-4">
            
            {/* Start Node */}
            <div className="flex justify-center">
               <div className="bg-slate-900 text-white px-6 py-2 rounded-full text-sm font-bold shadow-md">
                 START FLOW
               </div>
            </div>
            <div className="h-8 w-0.5 bg-slate-300 mx-auto"></div>

            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div className="group relative bg-white p-4 rounded-xl border-2 border-slate-200 hover:border-blue-400 transition-all shadow-sm hover:shadow-md flex items-center gap-4">
                  <div className="cursor-move text-slate-400 hover:text-slate-600">
                    <GripVertical size={20} />
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    {getIcon(step.icon)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800">{step.title}</h4>
                    <p className="text-sm text-slate-500">{step.description}</p>
                  </div>
                  <button onClick={() => removeStep(step.id)} className="text-slate-300 hover:text-red-500 p-2">
                    <Trash2 size={18} />
                  </button>

                  {/* Type Badge */}
                  <span className={`absolute -top-3 right-4 px-2 py-0.5 text-[10px] uppercase font-bold tracking-wide rounded border ${
                    step.type === 'trigger' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                    step.type === 'ai' ? 'bg-blue-50 border-blue-200 text-blue-700' :
                    step.type === 'condition' ? 'bg-purple-50 border-purple-200 text-purple-700' :
                    'bg-green-50 border-green-200 text-green-700'
                  }`}>
                    {step.type}
                  </span>
                </div>
                
                {/* Connector Line */}
                {index < steps.length && (
                  <div className="h-8 w-0.5 bg-slate-300 mx-auto"></div>
                )}
              </React.Fragment>
            ))}

            {/* Add Button */}
            <button 
              onClick={addStep}
              className="w-full py-3 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center text-slate-500 hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50 transition-all gap-2"
            >
              <Plus size={20} />
              <span className="font-medium">Add Workflow Step</span>
            </button>

          </div>
        </div>

        {/* Tools Panel */}
        <div className="w-80 bg-white rounded-xl border border-slate-200 p-6 flex flex-col hidden xl:flex">
          <h3 className="font-bold text-slate-900 mb-4">Tools Library</h3>
          <div className="space-y-3">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center gap-3 cursor-grab active:cursor-grabbing hover:bg-slate-100">
              <Zap size={18} className="text-amber-500" />
              <div className="text-sm font-medium">Trigger Event</div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center gap-3 cursor-grab active:cursor-grabbing hover:bg-slate-100">
              <FileText size={18} className="text-blue-500" />
              <div className="text-sm font-medium">Gemini CV Parser</div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center gap-3 cursor-grab active:cursor-grabbing hover:bg-slate-100">
              <UserCheck size={18} className="text-purple-500" />
              <div className="text-sm font-medium">Logic Condition</div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center gap-3 cursor-grab active:cursor-grabbing hover:bg-slate-100">
              <MessageSquare size={18} className="text-green-500" />
              <div className="text-sm font-medium">Chatbot Outreach</div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center gap-3 cursor-grab active:cursor-grabbing hover:bg-slate-100">
              <Calendar size={18} className="text-slate-500" />
              <div className="text-sm font-medium">Schedule Interview</div>
            </div>
          </div>

          <div className="mt-auto bg-blue-50 p-4 rounded-lg border border-blue-100">
            <p className="text-xs text-blue-800 font-medium mb-1">AI Recommendation</p>
            <p className="text-xs text-blue-600">Add a "Pre-screening Quiz" step after CV Parsing to improve candidate quality by 35%.</p>
          </div>
        </div>
      </div>
    </div>
  );
};