import { Outlet, NavLink } from 'react-router-dom';
import { cn } from '../lib/utils';
import { 
  Box, 
  BookOpen, 
  Settings2, 
  Activity, 
  PenTool, 
  Ruler, 
  Share2 
} from 'lucide-react';

const MODULES = [
  { id: 'propped-cantilever', name: 'Propped Cantilever', icon: PenTool },
  { id: 'fixed-beam', name: 'Fixed Beam', icon: Box },
  { id: 'continuous-beams', name: 'Continuous Beams', icon: Activity },
  { id: 'clapeyron', name: "Clapeyron's Theorem", icon: Ruler },
  { id: 'slope-deflection', name: 'Slope Deflection', icon: Share2 },
];

export default function Layout() {
  return (
    <div className="flex h-screen w-full bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar */}
      <div className="w-72 flex-shrink-0 bg-slate-900 text-slate-300 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <div className="flex items-center gap-2 text-white">
            <Box className="w-6 h-6 text-blue-500" />
            <span className="font-semibold text-lg tracking-tight">Structural Studio</span>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4">
          <div className="px-4 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Workspace
          </div>
          <div className="space-y-1 px-2">
            {MODULES.map((mod) => (
              <NavLink
                key={`ws-${mod.id}`}
                to={`/workspace/${mod.id}`}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive 
                      ? "bg-blue-600/10 text-blue-400" 
                      : "hover:bg-slate-800 hover:text-white"
                  )
                }
              >
                <mod.icon className="w-4 h-4" />
                {mod.name}
              </NavLink>
            ))}
          </div>

          <div className="px-4 mt-8 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Theory & Concepts
          </div>
          <div className="space-y-1 px-2">
            {MODULES.map((mod) => (
              <NavLink
                key={`th-${mod.id}`}
                to={`/theory/${mod.id}`}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive 
                      ? "bg-emerald-500/10 text-emerald-400" 
                      : "hover:bg-slate-800 hover:text-white"
                  )
                }
              >
                <BookOpen className="w-4 h-4" />
                {mod.name}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-slate-800 text-xs text-slate-500 flex items-center gap-2">
          <Settings2 className="w-4 h-4" />
          Settings & Preferences
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Outlet />
      </div>
    </div>
  );
}
