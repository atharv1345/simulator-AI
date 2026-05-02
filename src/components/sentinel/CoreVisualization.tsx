import { Server, Database, Globe, Shield, GitBranch, Skull, Activity, Bug, FileText, Eye, Brain, ShieldCheck, UserCog, UserX, Box, Code } from "lucide-react";
import { cn } from "@/lib/utils";

const PIPELINE_STAGES = [
  { id: "attack", label: "Attack", num: "01", color: "#ef4444", icon: Bug },
  { id: "logs", label: "Logs", num: "02", color: "#f59e0b", icon: FileText },
  { id: "detection", label: "Detection", num: "03", color: "#3b82f6", icon: Eye },
  { id: "decision", label: "Decision", num: "04", color: "#a855f7", icon: Brain },
  { id: "response", label: "Response", num: "05", color: "#22d3ee", icon: ShieldCheck },
  { id: "deception", label: "Deception", num: "06", color: "#10b981", icon: UserCog },
] as const;

interface Props {
  activeStage: number;
  running: boolean;
}

export const CoreVisualization = ({ activeStage, running }: Props) => {
  return (
    <section className="flex flex-col h-full gap-3 overflow-hidden">
      {/* Core Defense Pipeline - Neon Circular Nodes */}
      <div className="flex-shrink-0 bg-[#0a0f1c]/80 border border-cyan-500/20 rounded-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 bg-black/40">
          <div className="flex items-center gap-2">
            <Activity className="h-3.5 w-3.5 text-cyan-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Core Defense Pipeline</span>
          </div>
        </div>

        {/* Pipeline with Glowing Circular Nodes */}
        <div className="relative px-6 py-4">
          {/* Subtle Grid Background */}
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(34, 211, 238, 0.1) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(34, 211, 238, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '30px 30px'
            }}
          />
          
          <div className="relative flex items-center justify-between">
            {/* Dotted Connecting Line with Gradient */}
            <div className="absolute left-12 right-12 top-6">
              <svg className="w-full h-3" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="pipelineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="17%" stopColor="#f59e0b" />
                    <stop offset="34%" stopColor="#3b82f6" />
                    <stop offset="51%" stopColor="#a855f7" />
                    <stop offset="68%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
                <line 
                  x1="0" y1="6" x2="100%" y2="6" 
                  stroke="url(#pipelineGrad)" 
                  strokeWidth="2" 
                  strokeDasharray="4 3"
                  opacity="0.7"
                />
              </svg>
            </div>
            
            {PIPELINE_STAGES.map((s, i) => {
              const active = running && i <= activeStage;
              const Icon = s.icon;
              return (
                <div key={s.id} className="relative flex flex-col items-center gap-2 z-10">
                  {/* Outer glow halo */}
                  <div 
                    className="absolute w-14 h-14 rounded-full opacity-40"
                    style={{ 
                      background: `radial-gradient(circle, ${s.color}50 0%, transparent 70%)`,
                      boxShadow: active ? `0 0 30px ${s.color}60` : 'none'
                    }}
                  />
                  
                  {/* Circular node with icon */}
                  <div 
                    className="relative w-12 h-12 rounded-full border-2 flex items-center justify-center bg-black/80"
                    style={{ 
                      borderColor: s.color,
                      boxShadow: active 
                        ? `0 0 20px ${s.color}, inset 0 0 12px ${s.color}40` 
                        : `0 0 12px ${s.color}50, inset 0 0 6px ${s.color}25`
                    }}
                  >
                    {/* Inner pulsing ring */}
                    {active && (
                      <span 
                        className="absolute inset-0 rounded-full animate-ping opacity-30"
                        style={{ 
                          border: `2px solid ${s.color}`,
                          boxShadow: `0 0 15px ${s.color}`
                        }}
                      />
                    )}
                    
                    {/* Icon */}
                    <Icon 
                      className="w-5 h-5 relative z-10" 
                      style={{ color: s.color }}
                      strokeWidth={1.5}
                    />
                  </div>
                  
                  {/* Label */}
                  <span 
                    className="text-[9px] font-bold uppercase tracking-wider mt-1"
                    style={{ color: active ? s.color : `${s.color}80` }}
                  >
                    {s.label}
                  </span>
                  
                  {/* Number */}
                  <span className="text-[8px] font-mono text-white/40">{s.num}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Network Topology - Reference Image Style */}
      <div className="flex-1 min-h-0 bg-[#0a0f1c]/80 border border-cyan-500/20 rounded-lg overflow-hidden relative">
        {/* Header */}
        <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between z-20">
          <div className="flex items-center gap-1.5">
            <Activity className="h-3 w-3 text-cyan-400" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">Network Topology</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              <span className="text-[8px] text-red-400 uppercase tracking-wider">Attack Traffic</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              <span className="text-[8px] text-blue-400 uppercase tracking-wider">Normal Traffic</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="text-[8px] text-emerald-400 uppercase tracking-wider">Deception Traffic</span>
            </div>
          </div>
        </div>

        {/* Network Topology Content */}
        <div className="absolute inset-0 top-8 bottom-10 px-6 py-4">
          <NetworkTopologyV2 running={running} />
        </div>
      </div>
    </section>
  );
};

const NetworkTopologyV2 = ({ running }: { running: boolean }) => {
  const nodes = [
    { id: "attacker", label: "Attacker", ip: "198.51.100.7", color: "#ef4444", icon: UserX, isAttack: true },
    { id: "firewall", label: "Firewall", ip: "", color: "#3b82f6", icon: Shield, isAttack: false },
    { id: "server", label: "Server", ip: "10.0.0.10", color: "#3b82f6", icon: Server, isAttack: false },
    { id: "api", label: "API Gateway", ip: "10.0.0.20", color: "#3b82f6", icon: Code, isAttack: false },
    { id: "db", label: "Database", ip: "10.0.0.30", color: "#3b82f6", icon: Database, isAttack: false },
    { id: "deception", label: "Deception Node", ip: "10.0.0.99", color: "#10b981", icon: Box, isAttack: false },
  ];

  return (
    <div className="relative w-full h-full flex flex-col">
      {/* Radial Dot Grid Background */}
      <div 
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(34, 211, 238, 0.4) 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }}
      />

      {/* Traffic Lines Layer */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Main horizontal traffic line - blue dotted */}
        <line 
          x1="10%" y1="35%" x2="90%" y2="35%" 
          stroke="#3b82f6" 
          strokeWidth="2"
          strokeDasharray="4 3"
          opacity="0.6"
          filter="url(#glow)"
        />
        
        {/* Attack traffic line - red dotted from attacker to firewall */}
        <line 
          x1="10%" y1="35%" x2="25%" y2="35%" 
          stroke="#ef4444" 
          strokeWidth="2"
          strokeDasharray="3 2"
          opacity="0.8"
          filter="url(#glow)"
        />
        
        {/* Deception curved path - green dotted */}
        <path
          d="M 25% 35% Q 50% 70%, 90% 35%"
          fill="none"
          stroke="#10b981"
          strokeWidth="2"
          strokeDasharray="4 3"
          opacity="0.6"
          filter="url(#glow)"
        />
        
        {/* Animated packets */}
        {running && (
          <>
            {/* Red attack packet */}
            <circle r="3" fill="#ef4444" filter="url(#glow)">
              <animate attributeName="cx" values="10%;25%" dur="1.5s" repeatCount="indefinite" />
              <animate attributeName="cy" values="35%;35%" dur="1.5s" repeatCount="indefinite" />
            </circle>
            
            {/* Blue normal traffic packet */}
            <circle r="3" fill="#3b82f6" filter="url(#glow)">
              <animate attributeName="cx" values="25%;90%" dur="3s" repeatCount="indefinite" />
              <animate attributeName="cy" values="35%;35%" dur="3s" repeatCount="indefinite" />
            </circle>
            
            {/* Green deception packet on curved path */}
            <circle r="3" fill="#10b981" filter="url(#glow)">
              <animate attributeName="cx" values="25%;57.5%;90%" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="cy" values="35%;70%;35%" dur="2.5s" repeatCount="indefinite" />
            </circle>
          </>
        )}
      </svg>

      {/* Nodes Layer - Circular */}
      <div className="relative flex items-start justify-between px-4 pt-3" style={{ zIndex: 2 }}>
        {nodes.map((n) => {
          const Icon = n.icon;
          const isActive = running;
          return (
            <div key={n.id} className="flex flex-col items-center gap-1.5" style={{ width: '16%' }}>
              {/* Outer glow */}
              <div 
                className="absolute w-16 h-16 rounded-full opacity-40"
                style={{ 
                  background: `radial-gradient(circle, ${n.color}50 0%, transparent 70%)`,
                  marginTop: '-4px'
                }}
              />
              
              {/* Circular node */}
              <div
                className="relative w-14 h-14 rounded-full border-2 flex items-center justify-center bg-black/80"
                style={{
                  borderColor: n.color,
                  boxShadow: isActive 
                    ? `0 0 25px ${n.color}, inset 0 0 15px ${n.color}40` 
                    : `0 0 15px ${n.color}60, inset 0 0 8px ${n.color}30`,
                }}
              >
                {/* Inner pulsing ring */}
                {isActive && (
                  <span 
                    className="absolute inset-1 rounded-full animate-ping opacity-30"
                    style={{ border: `1px solid ${n.color}` }}
                  />
                )}
                
                {/* Icon */}
                <Icon 
                  className="w-6 h-6" 
                  style={{ color: n.color }}
                  strokeWidth={1.5}
                />
              </div>

              {/* Label - red for attacker */}
              <span 
                className="text-[9px] font-bold uppercase tracking-wider mt-1"
                style={{ color: n.isAttack ? '#ef4444' : 'white' }}
              >
                {n.label}
              </span>
              
              {/* IP Address */}
              {n.ip && (
                <span className="text-[7px] font-mono text-white/50">{n.ip}</span>
              )}
            </div>
          );
        })}
      </div>
      
      {/* Honeypot Engaged Badge */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20">
        <div 
          className="flex items-center gap-2 px-3 py-1.5 rounded border"
          style={{
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            borderColor: 'rgba(16, 185, 129, 0.5)',
            boxShadow: '0 0 15px rgba(16, 185, 129, 0.3)'
          }}
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">HONEYPOT ENGAGED</span>
        </div>
      </div>
    </div>
  );
};

