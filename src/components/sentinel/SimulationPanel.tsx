import { useState } from "react";
import { Play, Square, RotateCcw, Lock, Network, Code2, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "auth", label: "Authentication", icon: Lock, color: "neon-amber" },
  { id: "network", label: "Network", icon: Network, color: "neon-blue" },
  { id: "application", label: "Application", icon: Code2, color: "neon-purple" },
] as const;

const ATTACK_TYPES: Record<string, string[]> = {
  auth: ["Brute Force", "Credential Stuffing", "Session Hijack", "MFA Bypass"],
  network: ["DDoS", "Port Scan", "MITM", "DNS Poisoning"],
  application: ["API Abuse", "SQL Injection", "XSS", "RCE Exploit"],
};

interface Props {
  running: boolean;
  selectedCategory: string;
  selectedAttack: string;
  intensity: number;
  duration: number;
  onCategory: (id: string) => void;
  onAttack: (a: string) => void;
  onIntensity: (n: number) => void;
  onDuration: (n: number) => void;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
}

export const SimulationPanel = (p: Props) => {
  const attacks = ATTACK_TYPES[p.selectedCategory] ?? [];

  return (
    <aside className="glass-panel flex flex-col h-full overflow-hidden">
      <div className="panel-header">
        <div className="panel-title">
          <Zap className="h-3 w-3" />
          Simulation Control
        </div>
        <span className="text-[9px] text-muted-foreground tracking-widest">SECTOR-01</span>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-5">
        {/* Category */}
        <Section label="Attack Category">
          <div className="grid grid-cols-3 gap-2">
            {CATEGORIES.map((c) => {
              const Icon = c.icon;
              const active = p.selectedCategory === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => p.onCategory(c.id)}
                  className={cn(
                    "group relative flex flex-col items-center gap-1.5 py-3 px-2 rounded-md border transition-all",
                    active
                      ? `border-${c.color} bg-${c.color}/10 shadow-[0_0_15px_hsl(var(--${c.color})/0.3)]`
                      : "border-border/40 hover:border-border bg-muted/20"
                  )}
                >
                  <Icon className={cn("h-5 w-5", active ? `text-${c.color}` : "text-muted-foreground")} />
                  <span className={cn(
                    "text-[9px] font-bold uppercase tracking-wider text-center leading-tight",
                    active ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {c.label}
                  </span>
                </button>
              );
            })}
          </div>
        </Section>

        {/* Attack types */}
        <Section label="Attack Vector">
          <div className="grid grid-cols-2 gap-2">
            {attacks.map((a) => {
              const active = p.selectedAttack === a;
              return (
                <button
                  key={a}
                  onClick={() => p.onAttack(a)}
                  className={cn(
                    "px-3 py-2 rounded text-[11px] font-bold uppercase tracking-wider border transition-all text-left",
                    active
                      ? "border-neon-red/60 bg-neon-red/10 text-neon-red shadow-[0_0_12px_hsl(var(--neon-red)/0.3)]"
                      : "border-border/40 text-foreground/70 hover:border-neon-red/40 hover:text-neon-red"
                  )}
                >
                  <span className="text-muted-foreground mr-1">›</span>{a}
                </button>
              );
            })}
          </div>
        </Section>

        {/* Sliders */}
        <Section label="Configuration">
          <Slider label="Intensity" value={p.intensity} max={100} unit="%" onChange={p.onIntensity} color="neon-red" />
          <Slider label="Duration" value={p.duration} max={300} unit="s" onChange={p.onDuration} color="neon-amber" />
        </Section>

        <Section label="Telemetry">
          <div className="space-y-1.5 text-[10px] font-mono">
            <Row k="Target Surface" v="prod-cluster.us-east" />
            <Row k="Vector Score" v={`${(p.intensity * 0.087).toFixed(2)} CVSS`} valueClass="neon-text-amber" />
            <Row k="Est. Packets" v={`${(p.intensity * p.duration * 142).toLocaleString()}/s`} />
            <Row k="AI Defenders" v="14 active" valueClass="neon-text-green" />
          </div>
        </Section>
      </div>

      {/* Actions */}
      <div className="border-t border-border/40 p-3 space-y-2 bg-cyber-bg/40">
        <button
          onClick={p.onStart}
          disabled={p.running}
          className={cn(
            "w-full relative group overflow-hidden rounded-md py-3 px-4 font-display font-bold text-sm uppercase tracking-[0.2em] transition-all",
            p.running
              ? "bg-muted/30 text-muted-foreground cursor-not-allowed"
              : "bg-gradient-to-r from-neon-red via-[hsl(15_100%_55%)] to-neon-red text-white shadow-[0_0_25px_hsl(var(--neon-red)/0.5)] hover:shadow-[0_0_35px_hsl(var(--neon-red)/0.7)]"
          )}
        >
          <span className="relative flex items-center justify-center gap-2">
            <Play className="h-4 w-4 fill-current" />
            {p.running ? "Simulation Running" : "Start Simulation"}
          </span>
          {!p.running && (
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          )}
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={p.onStop}
            className="flex items-center justify-center gap-1.5 py-2 rounded border border-border/60 hover:border-neon-amber/60 hover:text-neon-amber text-[11px] font-bold uppercase tracking-wider transition-all"
          >
            <Square className="h-3 w-3" /> Stop
          </button>
          <button
            onClick={p.onReset}
            className="flex items-center justify-center gap-1.5 py-2 rounded border border-border/60 hover:border-primary/60 hover:text-primary text-[11px] font-bold uppercase tracking-wider transition-all"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
      </div>
    </aside>
  );
};

const Section = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <div className="flex items-center gap-2 mb-2">
      <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-primary/70">{label}</span>
      <div className="flex-1 h-px bg-gradient-to-r from-primary/30 to-transparent" />
    </div>
    <div className="space-y-2">{children}</div>
  </div>
);

const Slider = ({ label, value, max, unit, onChange, color }: { label: string; value: number; max: number; unit: string; onChange: (n: number) => void; color: string }) => (
  <div>
    <div className="flex items-center justify-between mb-1.5">
      <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
      <span className={`text-xs font-bold font-mono text-${color}`}>{value}{unit}</span>
    </div>
    <div className="relative h-1.5 bg-muted/40 rounded-full overflow-hidden">
      <div
        className={`absolute inset-y-0 left-0 bg-${color} rounded-full shadow-[0_0_8px_currentColor]`}
        style={{ width: `${(value / max) * 100}%` }}
      />
    </div>
    <input
      type="range"
      min={0}
      max={max}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full h-1.5 -mt-1.5 opacity-0 cursor-pointer"
    />
  </div>
);

const Row = ({ k, v, valueClass }: { k: string; v: string; valueClass?: string }) => (
  <div className="flex justify-between items-center px-2 py-1 rounded bg-muted/20">
    <span className="text-muted-foreground">{k}</span>
    <span className={cn("font-bold text-foreground", valueClass)}>{v}</span>
  </div>
);
