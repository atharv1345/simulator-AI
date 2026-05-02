import { useEffect, useMemo, useRef, useState } from "react";
import { TopBar } from "@/components/sentinel/TopBar";
import { SimulationPanel } from "@/components/sentinel/SimulationPanel";
import { CoreVisualization } from "@/components/sentinel/CoreVisualization";
import { AICopilot } from "@/components/sentinel/AICopilot";
import { BottomSection, type LogEntry } from "@/components/sentinel/BottomSection";

const RANDOM_IPS = [
  "192.34.221.18", "10.0.4.92", "203.0.113.45", "198.51.100.7",
  "172.16.32.201", "185.220.101.34", "45.83.64.221", "94.102.49.190",
];

const EVENT_TEMPLATES = [
  "Failed auth attempt on /admin",
  "Suspicious payload signature",
  "Rate limit exceeded · /api/v3/login",
  "Anomalous TLS fingerprint",
  "SQL pattern in query string",
  "Token replay detected",
  "Geo-velocity violation",
  "Honeypot interaction logged",
  "Decoy credential used",
  "Credential stuffing burst",
];

const TIMELINE_STEPS = [
  "Reconnaissance",
  "Initial Probe",
  "Payload Injection",
  "AI Detection",
  "Mitigation Deployed",
  "Attacker Redirected",
  "Forensic Capture",
];

const Index = () => {
  const [running, setRunning] = useState(true);
  const [mode, setMode] = useState<"autonomous" | "assisted">("autonomous");
  const [category, setCategory] = useState("network");
  const [attack, setAttack] = useState("DDoS");
  const [intensity, setIntensity] = useState(72);
  const [duration, setDuration] = useState(120);

  const [riskScore, setRiskScore] = useState(9.4);
  const [threatsBlocked, setThreatsBlocked] = useState(15095);
  const [attacksDetected, setAttacksDetected] = useState(257);
  const [activeStage, setActiveStage] = useState(3);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [timelineProgress, setTimelineProgress] = useState(4);
  const [trappedSessions, setTrappedSessions] = useState(3);

  const stageRef = useRef(3);

  // Seed initial logs
  useEffect(() => {
    setLogs(seedLogs());
  }, []);

  // Simulation loop
  useEffect(() => {
    if (!running) return;

    stageRef.current = 0;
    setActiveStage(0);
    setTimelineProgress(0);

    const stageInterval = setInterval(() => {
      stageRef.current = Math.min(stageRef.current + 1, 5);
      setActiveStage(stageRef.current);
      setTimelineProgress((p) => Math.min(p + 1, TIMELINE_STEPS.length));
    }, 1800);

    const logInterval = setInterval(() => {
      const ip = RANDOM_IPS[Math.floor(Math.random() * RANDOM_IPS.length)];
      const event = EVENT_TEMPLATES[Math.floor(Math.random() * EVENT_TEMPLATES.length)];
      const r = Math.random();
      const status: LogEntry["status"] = r < 0.5 ? "blocked" : r < 0.7 ? "detected" : r < 0.9 ? "deceived" : "monitored";
      setLogs((prev) => [{
        time: new Date().toLocaleTimeString("en-GB"),
        ip, event, status,
      }, ...prev].slice(0, 60));

      setAttacksDetected((n) => n + 1);
      if (status === "blocked") setThreatsBlocked((n) => n + 1);
      if (status === "deceived") setTrappedSessions((n) => n + 1);
      setRiskScore((s) => Math.min(9.4, s + Math.random() * 0.4));
    }, 700);

    return () => {
      clearInterval(stageInterval);
      clearInterval(logInterval);
    };
  }, [running]);

  // Decay risk when not running
  useEffect(() => {
    if (running) return;
    const id = setInterval(() => {
      setRiskScore((s) => Math.max(1.2, s - 0.15));
    }, 800);
    return () => clearInterval(id);
  }, [running]);

  const handleReset = () => {
    setRunning(false);
    setActiveStage(-1);
    setTimelineProgress(0);
    setRiskScore(2.4);
    setAttacksDetected(0);
    setTrappedSessions(0);
    setLogs(seedLogs());
  };

  const timeline = useMemo(
    () => TIMELINE_STEPS.map((step, i) => ({
      step,
      status: (i < timelineProgress ? "done" : i === timelineProgress && running ? "active" : "pending") as "done" | "active" | "pending",
      ts: i < timelineProgress ? `T+${(i * 1.8).toFixed(1)}s` : "—",
    })),
    [timelineProgress, running]
  );

  const copilotData = useMemo(() => ({
    alertTitle: running ? `${attack} Attack Detected` : "No Active Threats",
    riskScore,
    confidence: running ? 87 + Math.min(10, attacksDetected / 4) : 99,
    explanation: running
      ? `An external actor from a non-residential ASN initiated a coordinated ${attack.toLowerCase()} campaign targeting the authentication surface. The pattern matches threat cluster TC-2087 (state-aligned).`
      : "Perimeter is stable. Continuous behavioural baselining is running across 14 sectors. No anomalies above the response threshold.",
    reason: running
      ? `Behavioural model flagged ${(intensity * 12).toLocaleString()} req/s from 47 distinct IPs sharing a TLS-JA3 fingerprint. Entropy analysis on credential pairs scored 9.1/10 (synthetic).`
      : "Baseline traffic entropy nominal. Last 1,000 requests scored within ±0.4σ of the rolling 7-day mean.",
    actions: running
      ? [
          { label: "47 source IPs at edge firewall", type: "block" as const },
          { label: "Suspicious sessions to honeypot decoy-07", type: "redirect" as const },
          { label: "Adjacent endpoints under observation", type: "monitor" as const },
        ]
      : [
          { label: "Continuous passive scan", type: "monitor" as const },
        ],
    prediction: running
      ? "Model predicts a 73% probability of a follow-up lateral movement attempt within 4 hours. Pre-emptive credential rotation recommended for service accounts in the affected blast radius."
      : "Low likelihood of incident in the next 24h. Threat intel feeds report elevated chatter on 2 watched campaigns — monitoring continues.",
  }), [running, attack, riskScore, intensity, attacksDetected]);

  const deception = useMemo(() => ({
    honeypotIp: "10.99.7.42",
    sessionsTrapped: trappedSessions,
    dataLeakedFake: "fake-admin.csv",
    attackerActions: running
      ? [
          { time: "T+0.4s", action: "GET /admin/login" },
          { time: "T+1.2s", action: "POST creds: root:toor" },
          { time: "T+2.8s", action: "Enumerated /api/v3/*" },
          { time: "T+4.1s", action: "Downloaded fake-admin.csv" },
          { time: "T+5.6s", action: "Probed pgsql-decoy:5432" },
        ]
      : [{ time: "—", action: "Awaiting interaction" }],
  }), [running, trappedSessions]);

  return (
    <main className="h-screen w-screen flex flex-col overflow-hidden bg-[#050A14] text-white">
      <h1 className="sr-only">SentinelAI Cyber Defense Control Room</h1>

      <TopBar
        status={running ? "under-attack" : "protected"}
        riskScore={riskScore}
        threatsBlocked={threatsBlocked}
        attacksDetected={attacksDetected}
        mode={mode}
        onModeToggle={() => setMode((m) => m === "autonomous" ? "assisted" : "autonomous")}
      />

      {/* Main 12-column layout area */}
      <div className="flex-1 grid grid-cols-12 gap-3 p-3 min-h-0">
        {/* Left sidebar: 3 columns (25%) */}
        <div className="col-span-3 min-h-0 h-full">
          <SimulationPanel
            running={running}
            selectedCategory={category}
            selectedAttack={attack}
            intensity={intensity}
            duration={duration}
            onCategory={setCategory}
            onAttack={setAttack}
            onIntensity={setIntensity}
            onDuration={setDuration}
            onStart={() => setRunning(true)}
            onStop={() => setRunning(false)}
            onReset={handleReset}
          />
        </div>
        {/* Center: 6 columns (50%) */}
        <div className="col-span-6 min-h-0 h-full">
          <CoreVisualization activeStage={activeStage} running={running} />
        </div>
        {/* Right sidebar: 3 columns (25%) */}
        <div className="col-span-3 min-h-0 h-full">
          <AICopilot {...copilotData} running={running} />
        </div>
      </div>

      {/* Bottom area: 12-column with 3 equal cards (4 cols each) */}
      <div className="h-[220px] px-3 pb-3 min-h-0">
        <BottomSection logs={logs} timeline={timeline} deception={deception} running={running} />
      </div>
    </main>
  );
};

function seedLogs(): LogEntry[] {
  const now = Date.now();
  return Array.from({ length: 12 }).map((_, i) => {
    const r = Math.random();
    return {
      time: new Date(now - i * 7000).toLocaleTimeString("en-GB"),
      ip: RANDOM_IPS[i % RANDOM_IPS.length],
      event: EVENT_TEMPLATES[i % EVENT_TEMPLATES.length],
      status: (r < 0.4 ? "blocked" : r < 0.7 ? "monitored" : r < 0.9 ? "detected" : "deceived") as LogEntry["status"],
    };
  });
}

export default Index;
