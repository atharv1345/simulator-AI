import { Terminal, Clock, AlertOctagon, CheckCircle2, GitBranch, Bug, AlertTriangle, ChevronRight, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LogEntry {
  time: string;
  ip: string;
  event: string;
  status: "blocked" | "detected" | "monitored" | "deceived";
}

const TIMELINE_STAGES = [
  { id: "recon", label: "Reconnaissance", desc: "IP scanning and target discovery" },
  { id: "initial", label: "Initial Access", desc: "Brute force login attempts" },
  { id: "execution", label: "Execution", desc: "Payload execution attempt" },
  { id: "privilege", label: "Privilege Escalation", desc: "Access escalation attempt" },
  { id: "lateral", label: "Lateral Movement", desc: "Moving across the network" },
  { id: "impact", label: "Impact", desc: "Data exfiltration attempt" },
];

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
      {/* Live Event Logs - 4 columns */}
      <div className="col-span-4 flex flex-col bg-[#0a0f1c]/80 border border-cyan-500/20 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 bg-black/40">
          <div className="flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-cyan-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Live Event Logs</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[9px] uppercase tracking-wider text-red-400">Live</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          <table className="w-full text-[10px] font-mono">
            <thead className="sticky top-0 bg-[#0a0f1c] z-10">
              <tr className="text-[9px] uppercase tracking-wider text-white/40 border-b border-white/10">
                <th className="text-left px-3 py-2 font-bold">Time</th>
                <th className="text-left px-2 py-2 font-bold">Source IP</th>
                <th className="text-left px-2 py-2 font-bold">Event</th>
                <th className="text-right px-3 py-2 font-bold">Status</th>
              </tr>
            </thead>
            <tbody>
              {logs.slice(0, 8).map((l, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-3 py-2 text-white/60">{l.time}</td>
                  <td className="px-2 py-2 text-cyan-400">{l.ip}</td>
                  <td className="px-2 py-2 text-white/80 truncate max-w-[180px]">{l.event}</td>
                  <td className="px-3 py-2 text-right">
                    <StatusBadge status={l.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-3 py-2 border-t border-white/10 bg-black/40">
          <button className="text-[10px] text-cyan-400 hover:text-cyan-300 uppercase tracking-wider flex items-center gap-1">
            View All Logs <ChevronRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Attack Timeline - 4 columns */}
      <div className="col-span-4 flex flex-col bg-[#0a0f1c]/80 border border-cyan-500/20 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 bg-black/40">
          <div className="flex items-center gap-2">
            <Activity className="h-3.5 w-3.5 text-cyan-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Attack Timeline</span>
          </div>
          <span className="text-[10px] font-mono text-white/40">00:01:24</span>
        </div>
        <div className="flex-1 overflow-y-auto p-3">
          <div className="relative pl-6">
            <div className="absolute left-2 top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/50 via-amber-500/50 to-white/10" />
            {TIMELINE_STAGES.map((stage, i) => {
              const status = i < 2 ? "done" : i === 2 ? "active" : "pending";
              return (
                <div key={stage.id} className="relative pb-4 last:pb-0">
                  <div className={cn(
                    "absolute -left-[18px] top-0.5 h-4 w-4 rounded-full border-2 flex items-center justify-center",
                    status === "done" && "bg-emerald-500/20 border-emerald-500",
                    status === "active" && "bg-amber-500/20 border-amber-500 animate-pulse",
                    status === "pending" && "bg-black/40 border-white/20"
                  )}>
                    {status === "done" && <CheckCircle2 className="h-2.5 w-2.5 text-emerald-400" />}
                    {status === "active" && <AlertTriangle className="h-2.5 w-2.5 text-amber-400" />}
                    {status === "pending" && <Clock className="h-2.5 w-2.5 text-white/30" />}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-wider",
                      status === "active" ? "text-amber-400" : status === "done" ? "text-white" : "text-white/40"
                    )}>
                      {stage.label}
                    </span>
                    <span className="text-[9px] font-mono text-white/30">
                      {status === "done" ? `T+${(i * 15).toString().padStart(2, "0")}s` : status === "active" ? "In Progress" : "Pending"}
                    </span>
                  </div>
                  <p className="text-[9px] text-white/40 mt-0.5">{stage.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Attacker Sandbox - 4 columns */}
      <div className="col-span-4 flex flex-col bg-[#0a0f1c]/80 border border-cyan-500/20 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 bg-black/40">
          <div className="flex items-center gap-2">
            <GitBranch className="h-3.5 w-3.5 text-cyan-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Attacker Sandbox</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[9px] uppercase tracking-wider text-emerald-400">Trapped</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-3">
          <div className="flex gap-3">
            {/* 3D Cube Visualization */}
            <div className="flex-shrink-0 relative w-20 h-20">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-12 h-12" style={{ transform: "rotateX(45deg) rotateZ(45deg)", transformStyle: "preserve-3d" }}>
                  <div className="absolute inset-0 border-2 border-red-500/50 bg-red-500/10" style={{ transform: "translateZ(24px)" }} />
                  <div className="absolute inset-0 border-2 border-red-500/30 bg-red-500/5" style={{ transform: "rotateY(90deg) translateZ(24px)" }} />
                  <div className="absolute inset-0 border-2 border-red-500/30 bg-red-500/5" style={{ transform: "rotateX(90deg) translateZ(24px)" }} />
                  <div className="absolute inset-0 flex items-center justify-center" style={{ transform: "translateZ(12px)" }}>
                    <AlertTriangle className="h-5 w-5 text-red-400" />
                  </div>
                </div>
              </div>
              {/* Rotating ring */}
              <div className="absolute inset-0 border border-emerald-500/30 rounded-full animate-spin" style={{ animationDuration: "4s" }} />
              <div className="absolute inset-1 border border-emerald-500/20 rounded-full animate-spin" style={{ animationDuration: "6s", animationDirection: "reverse" }} />
            </div>

            {/* Honeypot Details */}
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] uppercase tracking-wider text-white/50">Honeypot Status</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-[9px] font-bold uppercase tracking-wider text-emerald-400">
                  Active
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div>
                  <span className="text-white/40 block">Trapped IP</span>
                  <span className="text-white font-mono">198.51.100.7</span>
                </div>
                <div>
                  <span className="text-white/40 block">Bait File</span>
                  <span className="text-emerald-400 font-mono">fake-admin.csv</span>
                </div>
                <div>
                  <span className="text-white/40 block">Interaction Time</span>
                  <span className="text-white font-mono">01:23:45</span>
                </div>
                <div>
                  <span className="text-white/40 block">Data Collected</span>
                  <span className="text-white font-mono">2.4 GB</span>
                </div>
              </div>
              {/* Deception Engagement Bar */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] uppercase tracking-wider text-white/50">Deception Engagement</span>
                  <span className="text-[9px] font-bold text-emerald-400">92%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[92%] bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-3 border-t border-white/10 bg-black/40">
          <button className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider transition-all">
            <span>View Sandbox Details</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const StatusBadge = ({ status }: { status: LogEntry["status"] }) => {
  const map = {
    blocked: { label: "Blocked", color: "bg-red-500/20 border-red-500/40 text-red-400" },
    detected: { label: "Detected", color: "bg-amber-500/20 border-amber-500/40 text-amber-400" },
    monitored: { label: "Monitored", color: "bg-cyan-500/20 border-cyan-500/40 text-cyan-400" },
    deceived: { label: "Deceived", color: "bg-emerald-500/20 border-emerald-500/40 text-emerald-400" },
  };
  const cfg = map[status];
  return (
    <span className={cn("px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider border", cfg.color)}>
      {cfg.label}
    </span>
  );
};

