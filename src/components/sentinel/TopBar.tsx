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
  const riskColor = riskScore >= 7 ? "neon-red" : riskScore >= 4 ? "neon-amber" : "neon-green";

  return (
    <header className="glass-panel mx-3 mt-3 px-5 py-3 flex items-center gap-6">
      {/* Logo */}
      <div className="flex items-center gap-3 pr-6 border-r border-border/40">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-primary/30 blur-md animate-pulse-glow" />
          <Shield className="relative h-7 w-7 text-primary" strokeWidth={2.5} />
        </div>
        <div>
          <div className="font-display font-black text-lg tracking-widest text-foreground leading-none">
            SENTINEL<span className="text-primary">AI</span>
          </div>
          <div className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground mt-0.5">
            Cyber Defense Grid
          </div>
        </div>
      </div>

      {/* Status */}
      <div className={cn(
        "flex items-center gap-2.5 px-4 py-2 rounded-md border transition-all",
        isAttack
          ? "border-neon-red/50 bg-neon-red/10 shadow-[0_0_20px_hsl(var(--neon-red)/0.25)]"
          : "border-neon-green/40 bg-neon-green/5"
      )}>
        <span className={cn(
          "h-2.5 w-2.5 rounded-full animate-blink",
          isAttack ? "bg-neon-red shadow-[0_0_10px_hsl(var(--neon-red))]" : "bg-neon-green shadow-[0_0_10px_hsl(var(--neon-green))]"
        )} />
        <div>
          <div className="text-[9px] uppercase tracking-widest text-muted-foreground">System Status</div>
          <div className={cn("text-xs font-bold uppercase tracking-wider", isAttack ? "neon-text-red" : "neon-text-green")}>
            {isAttack ? "Under Attack" : "Protected"}
          </div>
        </div>
      </div>

      {/* Risk Score */}
      <Stat
        icon={<AlertTriangle className="h-4 w-4" />}
        label="Risk Score"
        value={
          <div className="flex items-baseline gap-1">
            <span className={`neon-text-${riskColor === 'neon-red' ? 'red' : riskColor === 'neon-amber' ? 'amber' : 'green'} text-xl font-display font-black`}>
              {riskScore.toFixed(1)}
            </span>
            <span className="text-[10px] text-muted-foreground">/10</span>
          </div>
        }
        accent={riskColor}
      />

      <Stat
        icon={<Shield className="h-4 w-4" />}
        label="Threats Blocked"
        value={<span className="neon-text-green text-xl font-display font-black">{threatsBlocked.toLocaleString()}</span>}
        accent="neon-green"
      />

      <Stat
        icon={<Activity className="h-4 w-4" />}
        label="Attacks Detected"
        value={<span className="neon-text-red text-xl font-display font-black">{attacksDetected}</span>}
        accent="neon-red"
      />

      <div className="flex-1" />

      {/* Mode toggle */}
      <button
        onClick={onModeToggle}
        className="group flex items-center gap-3 px-4 py-2 rounded-md border border-border/60 hover:border-primary/60 transition-all hover:shadow-[var(--glow-cyan)]"
      >
        <Cpu className="h-4 w-4 text-primary" />
        <div className="text-left">
          <div className="text-[9px] uppercase tracking-widest text-muted-foreground">Mode</div>
          <div className="text-xs font-bold uppercase tracking-wider text-foreground">{mode}</div>
        </div>
        <div className="relative h-5 w-10 rounded-full bg-muted/60 border border-border/60">
          <div className={cn(
            "absolute top-0.5 h-3.5 w-3.5 rounded-full transition-all",
            mode === "autonomous"
              ? "left-[22px] bg-primary shadow-[0_0_8px_hsl(var(--primary))]"
              : "left-0.5 bg-neon-amber shadow-[0_0_8px_hsl(var(--neon-amber))]"
          )} />
        </div>
      </button>

      {/* Time */}
      <div className="flex items-center gap-2 pl-4 border-l border-border/40">
        <Clock className="h-4 w-4 text-primary" />
        <div className="text-right">
          <div className="font-mono text-base font-bold text-foreground tracking-wider">
            {time.toLocaleTimeString("en-GB")}
          </div>
          <div className="text-[9px] uppercase tracking-widest text-muted-foreground">
            UTC {time.toISOString().slice(0, 10)}
          </div>
        </div>
      </div>
    </header>
  );
};

const Stat = ({ icon, label, value, accent }: { icon: React.ReactNode; label: string; value: React.ReactNode; accent: string }) => (
  <div className="flex items-center gap-2.5 px-3">
    <div className={`text-${accent}`}>{icon}</div>
    <div>
      <div className="text-[9px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="leading-tight">{value}</div>
    </div>
  </div>
);
