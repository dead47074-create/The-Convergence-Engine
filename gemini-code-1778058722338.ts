import React, { useState } from 'react';
import CodexPanel from './components/CodexPanel';
import SynthesizerPanel from './components/SynthesizerPanel';
import TimelineEditor from './components/TimelineEditor';

const ConvergenceWorkspace: React.FC = () => {
  const [activeProject, setActiveProject] = useState<string | null>("Project_01");

  return (
    <div className="flex h-screen w-full bg-gray-950 text-gray-200 font-sans overflow-hidden">
      
      {/* LEFT SCREEN: Engine Modules (Codex & Synthesizer) */}
      <div className="w-1/2 flex flex-col border-r border-gray-800">
        
        {/* Module A: Character Codex */}
        <div className="h-2/5 p-4 border-b border-gray-800 overflow-y-auto">
          <h2 className="text-xl font-bold mb-4 text-blue-400">The Character Codex</h2>
          <CodexPanel projectId={activeProject} />
        </div>

        {/* Module C: Frame Synthesizer */}
        <div className="h-3/5 p-4 overflow-y-auto">
          <h2 className="text-xl font-bold mb-4 text-purple-400">Frame-by-Frame Synthesizer</h2>
          <SynthesizerPanel projectId={activeProject} />
        </div>
      </div>

      {/* RIGHT SCREEN: The Compositor (Video & NLE) */}
      <div className="w-1/2 flex flex-col">
        
        {/* Video Playback / Canvas Viewer */}
        <div className="h-1/2 bg-black flex items-center justify-center border-b border-gray-800 relative">
           <span className="text-gray-600">Video Playback / Current Frame Viewer</span>
           {/* Version Control Node Tree Overlay Button would go here */}
           <button className="absolute top-4 right-4 bg-gray-800 px-3 py-1 rounded text-xs">
             History Tree
           </button>
        </div>

        {/* Module D: Timeline NLE */}
        <div className="h-1/2 p-4 bg-gray-900">
          <h2 className="text-xl font-bold mb-4 text-green-400">Compositor Timeline</h2>
          <TimelineEditor />
        </div>

      </div>
    </div>
  );
};

export default ConvergenceWorkspace;