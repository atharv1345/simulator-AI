import { Bot, AlertTriangle, ShieldCheck, TrendingUp, Sparkles, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  alertTitle: string;
  riskScore: number;
  confidence: number;
  explanation: string;
  reason: string;
  actions: { label: string; type: "block" | "redirect" | "monitor" }[];
  prediction: string;
  running: boolean;
}

export const AICopilot = (p: Props) => {
  return (
    <aside className="flex flex-col h-full bg-[#0a0f1c]/80 border border-cyan-500/20 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/40">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-cyan-400" />
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">AI Copilot</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] uppercase tracking-wider text-emerald-400">Online</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Active Threat Alert */}
        <div className="relative rounded-lg p-4 border border-red-500/30 bg-gradient-to-br from-red-500/10 to-transparent overflow-hidden">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-red-400" />
            </div>
            <div className="flex-1">
              <div className="text-[10px] uppercase tracking-wider text-red-400 mb-1">Active Threat</div>
              <h3 className="text-base font-bold text-white leading-tight">{p.alertTitle}</h3>
              
              {/* Risk & Confidence */}
              <div className="mt-3 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[9px] uppercase tracking-wider text-white/50 mb-1">Risk Score</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-display font-bold text-red-400">{p.riskScore.toFixed(1)}</span>
                    <span className="text-xs text-white/40">/ 10</span>
                  </div>
                </div>
                <div>
                  <div className="text-[9px] uppercase tracking-wider text-white/50 mb-1">Confidence</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-display font-bold text-cyan-400">{p.confidence.toFixed(0)}</span>
                    <span className="text-xs text-white/40">%</span>
                  </div>
                </div>
              </div>
              
              {/* Confidence Progress Bar */}
              <div className="mt-3">
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-full"
                    style={{ width: `${p.confidence}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* What Happened */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-3 w-3 text-cyan-400" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">What Happened</span>
          </div>
          <p className="text-[11px] leading-relaxed text-white/70 pl-5">{p.explanation}</p>
        </div>

        {/* Why Detected */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="h-3 w-3 text-cyan-400" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">Why Detected</span>
          </div>
          <p className="text-[11px] leading-relaxed text-white/70 pl-5">{p.reason}</p>
        </div>

        {/* Actions Taken */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="h-3 w-3 text-cyan-400" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">Actions Taken</span>
          </div>
          <div className="flex flex-wrap gap-2 pl-5">
            <span className="px-2.5 py-1 rounded-md bg-red-500/20 border border-red-500/40 text-[9px] font-bold uppercase tracking-wider text-red-400">
              IP Blocked
            </span>
            <span className="px-2.5 py-1 rounded-md bg-blue-500/20 border border-blue-500/40 text-[9px] font-bold uppercase tracking-wider text-blue-400">
              Traffic Redirected
            </span>
            <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-[9px] font-bold uppercase tracking-wider text-emerald-400">
              Honeypot Activated
            </span>
          </div>
        </div>

        {/* Future Risk Prediction */}
        <div className="rounded-lg border border-purple-500/30 bg-purple-500/5 p-3">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-3 w-3 text-purple-400" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">Future Risk Prediction</span>
          </div>
          <p className="text-[11px] leading-relaxed text-white/70 mb-3">{p.prediction}</p>
          <div className="flex items-center justify-between">
            <span className="text-[9px] uppercase tracking-wider text-white/40">Next 24h</span>
            <div className="flex items-center gap-2">
              <div className="relative h-10 w-10">
                <svg className="h-10 w-10 -rotate-90">
                  <circle cx="20" cy="20" r="16" fill="none" stroke="rgba(168,85,247,0.2)" strokeWidth="3" />
                  <circle 
                    cx="20" cy="20" r="16" fill="none" stroke="#a855f7" strokeWidth="3" 
                    strokeDasharray={`${85 * 1.005} 100`}
                    className="transition-all duration-1000"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-purple-400">85%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-white/10 bg-black/40">
        <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-wider transition-all">
          <span>View Full Analysis</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
};

