import { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Node, Span, Load, AnalysisResults } from '../types';
import { analyzeBeam } from '../lib/structuralEngine';
import Beam3D from '../components/Beam3D';
import Diagrams from '../components/Diagrams';
import { Plus, Trash2 } from 'lucide-react';

export default function Workspace() {
  const { module } = useParams();

  // State for the structural model
  const [nodes, setNodes] = useState<Node[]>([]);
  const [spans, setSpans] = useState<Span[]>([]);
  const [loads, setLoads] = useState<Load[]>([]);
  const [results, setResults] = useState<AnalysisResults | null>(null);

  // Initialize model based on module
  useEffect(() => {
    if (module === 'propped-cantilever') {
      setNodes([
        { id: 'n1', x: 0, support: 'fixed' },
        { id: 'n2', x: 5, support: 'roller' }
      ]);
      setSpans([
        { id: 's1', nodeI: 'n1', nodeJ: 'n2', length: 5, E: 200, I: 0.0005 }
      ]);
      setLoads([
        { id: 'l1', spanId: 's1', type: 'udl', magnitude: 10 }
      ]);
    } else if (module === 'fixed-beam') {
      setNodes([
        { id: 'n1', x: 0, support: 'fixed' },
        { id: 'n2', x: 6, support: 'fixed' }
      ]);
      setSpans([
        { id: 's1', nodeI: 'n1', nodeJ: 'n2', length: 6, E: 200, I: 0.0005 }
      ]);
      setLoads([
        { id: 'l1', spanId: 's1', type: 'point', magnitude: 50, position: 3 }
      ]);
    } else if (module === 'continuous-beams') {
      setNodes([
        { id: 'n1', x: 0, support: 'pinned' },
        { id: 'n2', x: 4, support: 'roller' },
        { id: 'n3', x: 9, support: 'roller' },
        { id: 'n4', x: 13, support: 'roller' }
      ]);
      setSpans([
        { id: 's1', nodeI: 'n1', nodeJ: 'n2', length: 4, E: 200, I: 0.0005 },
        { id: 's2', nodeI: 'n2', nodeJ: 'n3', length: 5, E: 200, I: 0.0005 },
        { id: 's3', nodeI: 'n3', nodeJ: 'n4', length: 4, E: 200, I: 0.0005 }
      ]);
      setLoads([
        { id: 'l1', spanId: 's1', type: 'udl', magnitude: 20 },
        { id: 'l2', spanId: 's2', type: 'point', magnitude: 100, position: 2.5 }
      ]);
    }
  }, [module]);

  // Run analysis when model changes
  useEffect(() => {
    if (nodes.length > 0 && spans.length > 0) {
      try {
        const res = analyzeBeam(nodes, spans, loads);
        setResults(res);
      } catch (e) {
        console.error("Analysis failed", e);
      }
    }
  }, [nodes, spans, loads]);

  return (
    <div className="flex h-full w-full bg-slate-50 overflow-hidden">
      {/* Input Panel */}
      <div className="w-80 border-r border-slate-200 bg-white flex flex-col h-full overflow-y-auto z-10 shadow-sm">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
          <h2 className="font-semibold text-slate-800 capitalize">
            {module?.replace('-', ' ')}
          </h2>
          <p className="text-xs text-slate-500 mt-1">Interactive Laboratory</p>
        </div>

        <div className="p-4 space-y-6">
          {/* Nodes Section */}
          <section>
            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center justify-between">
              Supports
            </h3>
            <div className="space-y-2">
              {nodes.map(node => (
                <div key={node.id} className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-sm">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Node {node.id.replace('n', '')} (x = {node.x}m)</span>
                  </div>
                  <select
                    value={node.support}
                    onChange={(e) => {
                      const newNodes = [...nodes];
                      const n = newNodes.find(n => n.id === node.id);
                      if (n) n.support = e.target.value as any;
                      setNodes(newNodes);
                    }}
                    className="w-full text-sm border border-slate-300 rounded-md shadow-sm py-1.5 px-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-white"
                  >
                    <option value="fixed">Fixed</option>
                    <option value="pinned">Pinned</option>
                    <option value="roller">Roller</option>
                    <option value="free">Free</option>
                  </select>
                </div>
              ))}
            </div>
          </section>

          {/* Loads Section */}
          <section>
            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center justify-between">
              Loads
              <button 
                className="text-blue-600 hover:bg-blue-50 p-1 rounded transition-colors"
                title="Add Load"
              >
                <Plus className="w-4 h-4" />
              </button>
            </h3>
            <div className="space-y-2">
              {loads.map(load => (
                <div key={load.id} className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-sm">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium capitalize">{load.type} Load</span>
                    <span className="text-xs text-slate-500">Span {load.spanId.replace('s', '')}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <label className="text-xs text-slate-500 w-16">Mag (kN)</label>
                    <input
                      type="number"
                      value={Number.isNaN(load.magnitude) ? '' : load.magnitude}
                      onChange={(e) => {
                        const newLoads = [...loads];
                        const l = newLoads.find(x => x.id === load.id);
                        if (l) l.magnitude = parseFloat(e.target.value);
                        setLoads(newLoads);
                      }}
                      className="flex-1 text-sm border border-slate-300 rounded-md shadow-sm py-1 px-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  {load.type === 'point' && (
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-slate-500 w-16">Pos (m)</label>
                      <input
                        type="number"
                        value={load.position === undefined || Number.isNaN(load.position) ? '' : load.position}
                        onChange={(e) => {
                          const newLoads = [...loads];
                          const l = newLoads.find(x => x.id === load.id);
                          if (l) l.position = parseFloat(e.target.value);
                          setLoads(newLoads);
                        }}
                        className="flex-1 text-sm border border-slate-300 rounded-md shadow-sm py-1 px-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Main View Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden relative bg-slate-100/50">
        <div className="h-1/2 min-h-[300px] border-b border-slate-200 relative">
          <Beam3D nodes={nodes} spans={spans} loads={loads} results={results} />
          <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm text-xs font-medium text-slate-600 border border-slate-200/50">
            Interactive 3D View
          </div>
        </div>
        
        <div className="h-1/2 flex flex-col p-4 overflow-hidden">
          <div className="flex items-center justify-between mb-4 flex-shrink-0">
            <h3 className="font-semibold text-slate-800">Analysis Results</h3>
            <div className="flex gap-2 text-xs">
              <span className="px-2 py-1 rounded bg-blue-50 text-blue-700 font-medium">SFD (kN)</span>
              <span className="px-2 py-1 rounded bg-emerald-50 text-emerald-700 font-medium">BMD (kNm)</span>
            </div>
          </div>
          
          <div className="flex-1 min-h-0 bg-white rounded-xl shadow-sm border border-slate-200 p-4">
            {results ? (
              <Diagrams spans={spans} results={results} />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400">
                Calculating...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
