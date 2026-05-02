import { useEffect, useState } from "react";
import { Shield, AlertTriangle, Activity, Zap, Cpu, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  status: "protected" | "under-attack";
  riskScore: number;
  threatsBlocked: number;
  attacksDetected: number;
  mode: "autonomous" | "assisted";
  onModeToggle: () => void;
}

export const TopBar = ({ status, riskScore, threatsBlocked, attacksDetected, mode, onModeToggle }: Props) => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const isAttack = status === "under-attack";

  return (
    <header className="h-14 px-4 flex items-center gap-3 bg-[#050A14]/80 border-b border-cyan-500/20 backdrop-blur-xl flex-shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3 pr-6 border-r border-white/10">
        <Shield className="h-7 w-7 text-cyan-400" strokeWidth={1.5} />
        <div>
          <div className="font-display text-xl font-bold tracking-wider text-white">
            Sentinel<span className="text-cyan-400">AI</span>
          </div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-cyan-400/60">
            Cyber Defense Simulator
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-lg border bg-black/40",
        isAttack
          ? "border-red-500/50 bg-red-500/10 shadow-[0_0_20px_rgba(239,68,68,0.3)]"
          : "border-emerald-500/50 bg-emerald-500/10"
      )}>
        <AlertTriangle className={cn("h-4 w-4", isAttack ? "text-red-400" : "text-emerald-400")} />
        <div>
          <div className="text-[8px] uppercase tracking-wider text-white/50">System Status</div>
          <div className={cn("text-xs font-bold uppercase tracking-wider", isAttack ? "text-red-400" : "text-emerald-400")}>
            {isAttack ? "⚠ Under Attack" : "Protected"}
          </div>
        </div>
      </div>

      {/* Risk Score */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-black/40">
        <Zap className="h-4 w-4 text-red-400" />
        <div>
          <div className="text-[8px] uppercase tracking-wider text-white/50">Risk Score</div>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-display font-bold text-red-400">{riskScore.toFixed(1)}</span>
            <span className="text-xs text-white/40">/ 10</span>
          </div>
        </div>
      </div>

      {/* Threats Blocked */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-black/40">
        <Shield className="h-4 w-4 text-emerald-400" />
        <div>
          <div className="text-[8px] uppercase tracking-wider text-white/50">Threats Blocked</div>
          <div className="text-lg font-display font-bold text-emerald-400">
            {threatsBlocked.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Attacks Detected */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-black/40">
        <Activity className="h-4 w-4 text-red-400" />
        <div>
          <div className="text-[8px] uppercase tracking-wider text-white/50">Attacks Detected</div>
          <div className="text-lg font-display font-bold text-red-400">
            {attacksDetected}
          </div>
        </div>
      </div>

      <div className="flex-1" />

      {/* Mode Toggle */}
      <button
        onClick={onModeToggle}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-cyan-500/30 bg-black/40 hover:bg-cyan-500/10 transition-colors"
      >
        <Cpu className="h-5 w-5 text-cyan-400" />
        <div className="text-left">
          <div className="text-[9px] uppercase tracking-wider text-white/50">Mode</div>
          <div className="text-sm font-bold uppercase tracking-wider text-cyan-400">{mode}</div>
        </div>
        <div className="relative h-5 w-9 rounded-full bg-black/60 border border-cyan-500/30">
          <div className={cn(
            "absolute top-0.5 h-3.5 w-3.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all",
            mode === "autonomous" ? "left-5" : "left-0.5"
          )} />
        </div>
      </button>

      {/* Time */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-black/40">
        <Clock className="h-4 w-4 text-cyan-400" />
        <div className="text-right">
          <div className="font-mono text-base font-bold text-white tracking-wider">
            {time.toLocaleTimeString("en-GB", { hour12: false })}
          </div>
          <div className="text-[8px] uppercase tracking-wider text-cyan-400/60">
            UTC {time.toISOString().slice(0, 10)}
          </div>
        </div>
      </div>
    </header>
  );
};
