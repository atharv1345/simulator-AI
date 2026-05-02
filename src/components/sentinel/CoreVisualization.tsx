import { Activity, Server, Database, Globe, Shield, Bug, Eye, FileSearch, Cpu, Zap, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";

const STAGES = [
  { id: "attack", label: "Attack", icon: Bug, color: "neon-red" },
  { id: "logs", label: "Logs", icon: FileSearch, color: "neon-amber" },
  { id: "detection", label: "Detection", icon: Eye, color: "neon-cyan" },
  { id: "decision", label: "Decision", icon: Cpu, color: "neon-purple" },
  { id: "response", label: "Response", icon: Shield, color: "neon-blue" },
  { id: "deception", label: "Deception", icon: GitBranch, color: "neon-green" },
] as const;

interface Props {
  activeStage: number;
  running: boolean;
}

export const CoreVisualization = ({ activeStage, running }: Props) => {
  return (
    <section className="glass-panel flex flex-col h-full overflow-hidden">
      <div className="panel-header">
        <div className="panel-title">
          <Activity className="h-3 w-3 animate-pulse-glow" />
          Core Defense Pipeline
        </div>
        <div className="flex items-center gap-3 text-[9px] uppercase tracking-widest">
          <Legend color="neon-red" label="Attack" />
          <Legend color="neon-blue" label="Normal" />
          <Legend color="neon-green" label="Deception" />
        </div>
      </div>

      <div className="flex-1 flex flex-col p-5 gap-5 relative grid-bg overflow-hidden">
        {/* Pipeline */}
        <div className="relative">
          <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-primary/70 mb-3">› Decision Pipeline</div>
          <div className="relative flex items-center justify-between gap-2">
            {/* Connector lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
              <defs>
                <linearGradient id="pipeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="hsl(var(--neon-red))" />
                  <stop offset="50%" stopColor="hsl(var(--neon-cyan))" />
                  <stop offset="100%" stopColor="hsl(var(--neon-green))" />
                </linearGradient>
              </defs>
            </svg>

            {STAGES.map((s, i) => {
              const Icon = s.icon;
              const active = running && i <= activeStage;
              const current = running && i === activeStage;
              return (
                <div key={s.id} className="flex items-center flex-1 last:flex-none">
                  <div className="flex flex-col items-center gap-2 z-10">
                    <div className={cn(
                      "relative h-14 w-14 rounded-xl border flex items-center justify-center transition-all",
                      active
                        ? `border-${s.color} bg-${s.color}/10 shadow-[0_0_20px_hsl(var(--${s.color})/0.5)]`
                        : "border-border/40 bg-muted/20"
                    )}>
                      {current && (
                        <span className={`absolute inset-0 rounded-xl border-2 border-${s.color} animate-ping`} />
                      )}
                      <Icon className={cn("h-6 w-6 transition-colors", active ? `text-${s.color}` : "text-muted-foreground")} />
                      {active && <div className={`absolute -top-1 -right-1 h-2 w-2 rounded-full bg-${s.color} animate-blink`} />}
                    </div>
                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-wider",
                      active ? "text-foreground" : "text-muted-foreground"
                    )}>
                      {s.label}
                    </span>
                    <span className="text-[8px] font-mono text-muted-foreground/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  {i < STAGES.length - 1 && (
                    <div className="flex-1 h-px relative mx-1 mb-7">
                      <div className="absolute inset-0 border-t border-dashed border-border/40" />
                      {active && i < activeStage && (
                        <div className={`absolute inset-0 border-t-2 border-${s.color} shadow-[0_0_8px_currentColor] data-flow`} style={{ color: `hsl(var(--${s.color}))` }} />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Network topology */}
        <div className="flex-1 relative rounded-lg border border-border/30 bg-cyber-bg/40 overflow-hidden scan-line">
          <div className="absolute top-3 left-4 z-10">
            <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-primary/70">› Network Topology</div>
            <div className="text-[9px] text-muted-foreground font-mono mt-0.5">live-trace · sectors 14</div>
          </div>
          <div className="absolute top-3 right-4 z-10 flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-neon-green animate-blink" />
            <span className="text-[9px] font-mono text-muted-foreground">RECORDING</span>
          </div>

          <NetworkTopology running={running} activeStage={activeStage} />
        </div>
      </div>
    </section>
  );
};

const NetworkTopology = ({ running, activeStage }: { running: boolean; activeStage: number }) => {
  const nodes = [
    { id: "attacker", x: 6, y: 50, label: "Attacker", icon: Bug, color: "neon-red", role: "0.0.0.0" },
    { id: "firewall", x: 24, y: 50, label: "Firewall", icon: Shield, color: "neon-cyan", role: "WAF-01" },
    { id: "server", x: 44, y: 28, label: "Web Server", icon: Server, color: "neon-blue", role: "edge-04" },
    { id: "api", x: 44, y: 72, label: "API Gateway", icon: Globe, color: "neon-blue", role: "api.v3" },
    { id: "db", x: 70, y: 50, label: "Database", icon: Database, color: "neon-purple", role: "pgsql-prim" },
    { id: "deception", x: 90, y: 28, label: "Honeypot", icon: GitBranch, color: "neon-green", role: "decoy-07" },
  ];

  const edges = [
    { from: "attacker", to: "firewall", type: "attack" },
    { from: "firewall", to: "server", type: "normal" },
    { from: "firewall", to: "api", type: "normal" },
    { from: "server", to: "db", type: "normal" },
    { from: "api", to: "db", type: "normal" },
    { from: "firewall", to: "deception", type: "deception" },
  ];

  const nodeMap = Object.fromEntries(nodes.map(n => [n.id, n]));
  const colorFor = (t: string) => t === "attack" ? "hsl(var(--neon-red))" : t === "deception" ? "hsl(var(--neon-green))" : "hsl(var(--neon-blue))";

  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      {/* Edges */}
      {edges.map((e, i) => {
        const a = nodeMap[e.from], b = nodeMap[e.to];
        const active = running && (e.type === "attack" ? activeStage >= 0 : e.type === "deception" ? activeStage >= 5 : activeStage >= 4);
        return (
          <g key={i}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={colorFor(e.type)} strokeWidth="0.2" opacity="0.25" />
            {active && (
              <line
                x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                stroke={colorFor(e.type)}
                strokeWidth="0.4"
                strokeDasharray="1.5 1.5"
                className="data-flow"
                style={{ filter: `drop-shadow(0 0 1.5px ${colorFor(e.type)})` }}
              />
            )}
          </g>
        );
      })}

      {/* Animated packets */}
      {running && edges.map((e, i) => {
        const a = nodeMap[e.from], b = nodeMap[e.to];
        return (
          <circle key={`p-${i}`} r="0.6" fill={colorFor(e.type)}>
            <animate attributeName="cx" from={a.x} to={b.x} dur={`${1.5 + i * 0.2}s`} repeatCount="indefinite" />
            <animate attributeName="cy" from={a.y} to={b.y} dur={`${1.5 + i * 0.2}s`} repeatCount="indefinite" />
          </circle>
        );
      })}

      {/* Nodes (foreignObject for icons) */}
      {nodes.map((n) => {
        const Icon = n.icon;
        return (
          <foreignObject key={n.id} x={n.x - 7} y={n.y - 7} width="14" height="14" style={{ overflow: "visible" }}>
            <div className="relative flex flex-col items-center" style={{ width: "100%", transform: "scale(0.7)", transformOrigin: "center top" }}>
              <div className={cn(
                "relative h-10 w-10 rounded-full border-2 flex items-center justify-center backdrop-blur-sm",
                `border-${n.color} bg-cyber-bg/80`
              )} style={{ boxShadow: `0 0 16px hsl(var(--${n.color}) / 0.5)` }}>
                {running && <span className={`absolute inset-0 rounded-full border border-${n.color} animate-ping opacity-40`} />}
                <Icon className={`h-4 w-4 text-${n.color}`} />
              </div>
              <div className="mt-1 text-[8px] font-bold uppercase tracking-wider text-foreground whitespace-nowrap">{n.label}</div>
              <div className="text-[7px] font-mono text-muted-foreground whitespace-nowrap">{n.role}</div>
            </div>
          </foreignObject>
        );
      })}
    </svg>
  );
};

const Legend = ({ color, label }: { color: string; label: string }) => (
  <div className="flex items-center gap-1.5">
    <span className={`h-1.5 w-3 rounded-full bg-${color} shadow-[0_0_6px_currentColor]`} style={{ color: `hsl(var(--${color}))` }} />
    <span className="text-muted-foreground">{label}</span>
  </div>
);
