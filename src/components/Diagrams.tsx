import { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Span, AnalysisResults } from '../types';

interface DiagramsProps {
  spans: Span[];
  results: AnalysisResults;
}

export default function Diagrams({ spans, results }: DiagramsProps) {
  const data = useMemo(() => {
    const combined: any[] = [];
    let globalX = 0;
    
    results.internalForces.forEach(sf => {
      const span = spans.find(s => s.id === sf.spanId);
      if (!span) return;
      
      sf.points.forEach(p => {
        combined.push({
          x: (globalX + p.x).toFixed(2),
          V: parseFloat(p.V.toFixed(2)),
          M: parseFloat(p.M.toFixed(2)),
          v: parseFloat((p.v * 1000).toFixed(2)) // mm
        });
      });
      globalX += span.length;
    });
    
    return combined;
  }, [spans, results]);

  return (
    <div className="w-full h-full flex gap-4">
      <div className="flex-1 h-full flex flex-col">
        <h4 className="text-xs font-semibold text-slate-500 mb-2 text-center uppercase tracking-wider">Shear Force (kN)</h4>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="x" tick={{fontSize: 10}} stroke="#94a3b8" />
              <YAxis tick={{fontSize: 10}} stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ fontSize: '12px', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                labelFormatter={(v) => `x = ${v}m`}
              />
              <ReferenceLine y={0} stroke="#64748b" />
              <Area type="monotone" dataKey="V" stroke="#3b82f6" fill="#bfdbfe" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="flex-1 h-full flex flex-col">
        <h4 className="text-xs font-semibold text-slate-500 mb-2 text-center uppercase tracking-wider">Bending Moment (kNm)</h4>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            {/* BMD is typically drawn on tension side. If positive M causes tension on bottom, 
                we might draw it below or above depending on convention. We'll just plot normally but reversed Y. */}
            <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="x" tick={{fontSize: 10}} stroke="#94a3b8" />
              <YAxis tick={{fontSize: 10}} stroke="#94a3b8" reversed />
              <Tooltip 
                contentStyle={{ fontSize: '12px', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                labelFormatter={(v) => `x = ${v}m`}
              />
              <ReferenceLine y={0} stroke="#64748b" />
              <Area type="monotone" dataKey="M" stroke="#10b981" fill="#a7f3d0" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
