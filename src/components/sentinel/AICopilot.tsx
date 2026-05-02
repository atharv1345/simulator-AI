import { Bot, AlertTriangle, ShieldCheck, TrendingUp, Sparkles, ArrowRight } from "lucide-react";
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
    <aside className="glass-panel flex flex-col h-full overflow-hidden">
      <div className="panel-header">
        <div className="panel-title">
          <Bot className="h-3 w-3 animate-pulse-glow" />
          AI Copilot
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-neon-green animate-blink" />
          <span className="text-[9px] uppercase tracking-widest text-neon-green">Online</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-4">
        {/* Alert hero */}
        <div className={cn(
          "relative rounded-lg p-4 border overflow-hidden",
          p.running
            ? "border-neon-red/50 bg-gradient-to-br from-neon-red/10 to-transparent"
            : "border-neon-green/40 bg-gradient-to-br from-neon-green/5 to-transparent"
        )}>
          <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full" style={{
            background: p.running ? "var(--gradient-danger-glow)" : "radial-gradient(circle, hsl(var(--neon-green) / 0.2), transparent)"
          }} />
          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              {p.running ? (
                <AlertTriangle className="h-4 w-4 text-neon-red animate-pulse-glow" />
              ) : (
                <ShieldCheck className="h-4 w-4 text-neon-green" />
              )}
              <span className={cn(
                "text-[9px] font-bold uppercase tracking-[0.25em]",
                p.running ? "text-neon-red" : "text-neon-green"
              )}>
                {p.running ? "Active Threat" : "All Systems Secure"}
              </span>
            </div>
            <h3 className="font-display font-bold text-base text-foreground leading-tight">{p.alertTitle}</h3>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <Metric label="Risk" value={p.riskScore.toFixed(1)} unit="/10" color="neon-red" />
              <Metric label="Confidence" value={p.confidence.toFixed(0)} unit="%" color="neon-cyan" />
            </div>

            {/* Confidence bar */}
            <div className="mt-3">
              <div className="h-1 bg-muted/40 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-neon-cyan to-primary rounded-full shadow-[0_0_8px_hsl(var(--primary))] transition-all duration-500"
                  style={{ width: `${p.confidence}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Explanation */}
        <CopilotBlock icon={<Sparkles className="h-3 w-3" />} label="What Happened">
          <p className="text-[11px] leading-relaxed text-foreground/85">{p.explanation}</p>
        </CopilotBlock>

        <CopilotBlock icon={<AlertTriangle className="h-3 w-3" />} label="Detection Reasoning">
          <p className="text-[11px] leading-relaxed text-foreground/85">{p.reason}</p>
        </CopilotBlock>

        <CopilotBlock icon={<ShieldCheck className="h-3 w-3" />} label="Actions Taken">
          <div className="space-y-1.5">
            {p.actions.map((a, i) => (
              <div key={i} className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-muted/20 border border-border/30">
                <span className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  a.type === "block" ? "bg-neon-red" : a.type === "redirect" ? "bg-neon-green" : "bg-neon-amber",
                  "shadow-[0_0_6px_currentColor]"
                )} />
                <span className="text-[10px] uppercase tracking-wider font-bold text-foreground/80">{a.type}</span>
                <ArrowRight className="h-3 w-3 text-muted-foreground" />
                <span className="text-[11px] text-foreground/90 flex-1">{a.label}</span>
              </div>
            ))}
          </div>
        </CopilotBlock>

        <CopilotBlock icon={<TrendingUp className="h-3 w-3" />} label="Future Risk Prediction">
          <div className="rounded border border-neon-purple/30 bg-neon-purple/5 p-2.5">
            <p className="text-[11px] leading-relaxed text-foreground/90">{p.prediction}</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-widest text-muted-foreground">Next 24h</span>
              <div className="flex gap-0.5">
                {[3, 5, 7, 6, 8, 4, 9].map((v, i) => (
                  <div key={i} className="w-2 bg-neon-purple/70 rounded-sm shadow-[0_0_4px_hsl(var(--neon-purple))]" style={{ height: `${v * 2}px` }} />
                ))}
              </div>
            </div>
          </div>
        </CopilotBlock>
      </div>

      <div className="border-t border-border/40 p-3 bg-cyber-bg/40">
        <button className="w-full flex items-center justify-center gap-2 py-2 rounded border border-primary/40 bg-primary/5 hover:bg-primary/10 hover:border-primary text-primary text-[11px] font-bold uppercase tracking-widest transition-all">
          <Bot className="h-3.5 w-3.5" />
          Query Copilot
        </button>
      </div>
    </aside>
  );
};

const Metric = ({ label, value, unit, color }: { label: string; value: string; unit: string; color: string }) => (
  <div className="rounded border border-border/40 bg-cyber-bg/50 px-2.5 py-1.5">
    <div className="text-[9px] uppercase tracking-widest text-muted-foreground">{label}</div>
    <div className="flex items-baseline gap-0.5">
      <span className={`text-xl font-display font-black neon-text-${color === 'neon-red' ? 'red' : 'cyan'}`}>{value}</span>
      <span className="text-[9px] text-muted-foreground">{unit}</span>
    </div>
  </div>
);

const CopilotBlock = ({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) => (
  <div>
    <div className="flex items-center gap-1.5 mb-1.5">
      <span className="text-primary">{icon}</span>
      <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-primary/80">{label}</span>
      <div className="flex-1 h-px bg-gradient-to-r from-primary/20 to-transparent" />
    </div>
    {children}
  </div>
);
