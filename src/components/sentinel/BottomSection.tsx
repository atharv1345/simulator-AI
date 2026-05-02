import { Terminal, Clock, AlertOctagon, CheckCircle2, GitBranch, Bug } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LogEntry {
  time: string;
  ip: string;
  event: string;
  status: "blocked" | "detected" | "monitored" | "deceived";
}

interface BottomProps {
  logs: LogEntry[];
  timeline: { step: string; status: "done" | "active" | "pending"; ts: string }[];
  deception: {
    honeypotIp: string;
    sessionsTrapped: number;
    dataLeakedFake: string;
    attackerActions: { time: string; action: string }[];
  };
  running: boolean;
}

export const BottomSection = ({ logs, timeline, deception, running }: BottomProps) => {
  return (
    <div className="grid grid-cols-12 gap-3 h-full">
      {/* Logs */}
      <div className="glass-panel col-span-5 flex flex-col overflow-hidden">
        <div className="panel-header">
          <div className="panel-title">
            <Terminal className="h-3 w-3" />
            Live Event Stream
          </div>
          <span className="text-[9px] font-mono text-muted-foreground">{logs.length} entries</span>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          <table className="w-full text-[10px] font-mono">
            <thead className="sticky top-0 bg-cyber-panel z-10">
              <tr className="text-[9px] uppercase tracking-widest text-muted-foreground border-b border-border/40">
                <th className="text-left px-3 py-2 font-bold">Time</th>
                <th className="text-left px-2 py-2 font-bold">Source IP</th>
                <th className="text-left px-2 py-2 font-bold">Event</th>
                <th className="text-right px-3 py-2 font-bold">Status</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((l, i) => (
                <tr key={i} className="border-b border-border/20 hover:bg-primary/5 transition-colors animate-fade-in">
                  <td className="px-3 py-1.5 text-foreground/70">{l.time}</td>
                  <td className="px-2 py-1.5 text-neon-cyan">{l.ip}</td>
                  <td className="px-2 py-1.5 text-foreground/90 truncate max-w-[180px]">{l.event}</td>
                  <td className="px-3 py-1.5 text-right">
                    <StatusPill status={l.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Timeline */}
      <div className="glass-panel col-span-4 flex flex-col overflow-hidden">
        <div className="panel-header">
          <div className="panel-title">
            <Clock className="h-3 w-3" />
            Attack Timeline
          </div>
          <span className="text-[9px] font-mono text-muted-foreground">{timeline.filter(t => t.status === "done").length}/{timeline.length}</span>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin p-3">
          <div className="relative pl-5">
            <div className="absolute left-1.5 top-1 bottom-1 w-px bg-border/40" />
            {timeline.map((t, i) => (
              <div key={i} className="relative pb-3 last:pb-0">
                <div className={cn(
                  "absolute -left-[18px] top-0.5 h-3 w-3 rounded-full border-2",
                  t.status === "done" && "bg-neon-green border-neon-green shadow-[0_0_8px_hsl(var(--neon-green))]",
                  t.status === "active" && "bg-neon-amber border-neon-amber shadow-[0_0_8px_hsl(var(--neon-amber))] animate-pulse-glow",
                  t.status === "pending" && "bg-cyber-bg border-border"
                )} />
                <div className="flex items-baseline gap-2">
                  <span className={cn(
                    "text-[11px] font-bold",
                    t.status === "active" ? "text-neon-amber" : t.status === "done" ? "text-foreground/90" : "text-muted-foreground"
                  )}>{t.step}</span>
                </div>
                <div className="text-[9px] font-mono text-muted-foreground mt-0.5">{t.ts}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Deception sandbox */}
      <div className="glass-panel col-span-3 flex flex-col overflow-hidden">
        <div className="panel-header">
          <div className="panel-title">
            <GitBranch className="h-3 w-3" />
            Attacker Sandbox
          </div>
          <div className="flex items-center gap-1.5">
            <span className={cn("h-1.5 w-1.5 rounded-full", running ? "bg-neon-green animate-blink" : "bg-muted")} />
            <span className="text-[9px] uppercase tracking-widest text-neon-green">{running ? "Trapped" : "Idle"}</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-3">
          <div className="rounded border border-neon-green/30 bg-neon-green/5 p-2.5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-1.5">
              <div className="relative h-6 w-6">
                <span className="absolute inset-0 rounded-full border border-neon-green/40 animate-radar" style={{ borderTopColor: "transparent", borderRightColor: "transparent" }} />
                <Bug className="absolute inset-0 m-auto h-3 w-3 text-neon-green" />
              </div>
            </div>
            <div className="text-[9px] uppercase tracking-widest text-neon-green/80">Honeypot Active</div>
            <div className="font-mono text-xs font-bold text-foreground mt-0.5">{deception.honeypotIp}</div>
            <div className="grid grid-cols-2 gap-1.5 mt-2">
              <div>
                <div className="text-[8px] uppercase tracking-wider text-muted-foreground">Trapped</div>
                <div className="neon-text-green text-base font-display font-black">{deception.sessionsTrapped}</div>
              </div>
              <div>
                <div className="text-[8px] uppercase tracking-wider text-muted-foreground">Bait</div>
                <div className="text-xs font-bold text-foreground mt-1">{deception.dataLeakedFake}</div>
              </div>
            </div>
          </div>

          <div>
            <div className="text-[9px] font-bold uppercase tracking-[0.25em] text-primary/70 mb-1.5">› Attacker Actions</div>
            <div className="space-y-1 font-mono text-[10px]">
              {deception.attackerActions.map((a, i) => (
                <div key={i} className="flex gap-2 px-1.5 py-1 rounded bg-muted/20">
                  <span className="text-muted-foreground">{a.time}</span>
                  <span className="text-foreground/85 flex-1 truncate">{a.action}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatusPill = ({ status }: { status: LogEntry["status"] }) => {
  const map = {
    blocked: { label: "BLOCKED", color: "neon-red", icon: AlertOctagon },
    detected: { label: "DETECTED", color: "neon-amber", icon: AlertOctagon },
    monitored: { label: "MONITOR", color: "neon-cyan", icon: CheckCircle2 },
    deceived: { label: "DECEIVED", color: "neon-green", icon: CheckCircle2 },
  } as const;
  const cfg = map[status];
  const Icon = cfg.icon;
  return (
    <span className={cn(
      "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider border",
      `border-${cfg.color}/40 text-${cfg.color} bg-${cfg.color}/5`
    )}>
      <Icon className="h-2.5 w-2.5" />
      {cfg.label}
    </span>
  );
};
