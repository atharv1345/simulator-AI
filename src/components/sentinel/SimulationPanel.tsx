import { useState } from "react";
import { Play, Square, RotateCcw, Lock, Globe, Code2, Zap, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "auth", label: "Authentication", icon: Lock },
  { id: "network", label: "Network", icon: Globe },
  { id: "application", label: "Application", icon: Code2 },
] as const;

const ATTACK_TYPES: Record<string, string[]> = {
  auth: ["Brute Force", "DDoS", "API Abuse", "SQL Injection", "Port Scan", "DNS Poisoning"],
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
    <aside className="flex flex-col h-full bg-[#0a0f1c]/80 border border-cyan-500/20 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/40">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-cyan-400" />
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Simulation Control</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* 1. Attack Category */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="flex items-center justify-center h-5 w-5 rounded bg-cyan-500/20 text-[10px] font-bold text-cyan-400">1</span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">Attack Category</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {CATEGORIES.map((c) => {
              const Icon = c.icon;
              const active = p.selectedCategory === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => p.onCategory(c.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 py-3 px-2 rounded-lg border transition-all",
                    active
                      ? "border-cyan-500/50 bg-cyan-500/10 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                      : "border-white/10 bg-black/40 hover:border-white/20"
                  )}
                >
                  <Icon className={cn("h-5 w-5", active ? "text-cyan-400" : "text-white/40")} />
                  <span className={cn(
                    "text-[9px] font-bold uppercase tracking-wider text-center",
                    active ? "text-white" : "text-white/50"
                  )}>
                    {c.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Attack Type */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="flex items-center justify-center h-5 w-5 rounded bg-cyan-500/20 text-[10px] font-bold text-cyan-400">2</span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">Attack Type</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {attacks.slice(0, 6).map((a) => {
              const active = p.selectedAttack === a;
              return (
                <button
                  key={a}
                  onClick={() => p.onAttack(a)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2.5 rounded-lg border transition-all text-left",
                    active
                      ? "border-red-500/50 bg-red-500/10 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                      : "border-white/10 bg-black/40 text-white/60 hover:border-red-500/30 hover:text-red-400"
                  )}
                >
                  <span className={cn("text-[10px]", active ? "text-red-400" : "text-white/30")}>▸</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider">{a}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Configuration */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="flex items-center justify-center h-5 w-5 rounded bg-cyan-500/20 text-[10px] font-bold text-cyan-400">3</span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">Configuration</span>
          </div>
          <div className="space-y-4">
            {/* Intensity */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-wider text-white/50">Intensity</span>
                <span className="text-sm font-bold text-red-400">{p.intensity}%</span>
              </div>
              <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-red-500 to-red-400 rounded-full"
                  style={{ width: `${p.intensity}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={p.intensity}
                onChange={(e) => p.onIntensity(Number(e.target.value))}
                className="w-full h-2 -mt-2 opacity-0 cursor-pointer relative z-10"
              />
            </div>
            {/* Duration */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-wider text-white/50">Duration</span>
                <span className="text-sm font-bold text-white/80">{p.duration} <span className="text-[10px] text-white/40">sec</span></span>
              </div>
              <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-full"
                  style={{ width: `${(p.duration / 300) * 100}%` }}
                />
              </div>
              <input
                type="range"
                min={30}
                max={300}
                value={p.duration}
                onChange={(e) => p.onDuration(Number(e.target.value))}
                className="w-full h-2 -mt-2 opacity-0 cursor-pointer relative z-10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="p-4 space-y-3 border-t border-white/10 bg-black/40">
        <button
          onClick={p.onStart}
          disabled={p.running}
          className={cn(
            "w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-lg font-bold text-sm uppercase tracking-wider transition-all",
            p.running
              ? "bg-white/10 text-white/40 cursor-not-allowed"
              : "bg-gradient-to-r from-red-600 to-red-500 text-white shadow-[0_0_25px_rgba(239,68,68,0.4)] hover:shadow-[0_0_35px_rgba(239,68,68,0.6)] border border-red-400/50"
          )}
        >
          <Play className="h-4 w-4 fill-current" />
          {p.running ? "Simulation Running" : "Start Simulation"}
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={p.onStop}
            className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/20 bg-black/40 text-white/70 hover:border-red-400/50 hover:text-red-400 text-xs font-bold uppercase tracking-wider transition-all"
          >
            <Square className="h-3.5 w-3.5" /> Stop
          </button>
          <button
            onClick={p.onReset}
            className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/20 bg-black/40 text-white/70 hover:border-cyan-400/50 hover:text-cyan-400 text-xs font-bold uppercase tracking-wider transition-all"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>
    </aside>
  );
};

