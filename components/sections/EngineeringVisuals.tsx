"use client";

import { useState } from "react";
import {
  Activity,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Server,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const telemetryDatasets = {
  ml: {
    label: "ML Anomaly & Risk Telemetry",
    subtitle: "FinGuard & Rupture · Isolation Forest, DBSCAN, LSTM & SHAP",
    metric: "40% Faster Analysis",
    badge: "4 Model Families",
    points: [
      { label: "Baseline", value: 58, detail: "Manual log & time-series review" },
      { label: "MAD-Z", value: 74, detail: "Streaming micro-volatility filter" },
      { label: "DBSCAN", value: 83, detail: "Density-based cluster isolation" },
      { label: "IsoForest", value: 91, detail: "Unsupervised outlier scoring" },
      { label: "LSTM+SHAP", value: 96, detail: "Explainable risk prediction" },
    ],
  },
  cloud: {
    label: "Multi-Cloud Routing Efficiency",
    subtitle: "CAMCO Scheduler · AWS, Azure & GCP Workload Placement",
    metric: "3-Factor Optimizer",
    badge: "Cost · Latency · Carbon",
    points: [
      { label: "Static", value: 52, detail: "Single-region unscheduled dispatch" },
      { label: "Cost-Only", value: 69, detail: "Spot instance price routing" },
      { label: "Latency", value: 81, detail: "Geo-nearest edge selection" },
      { label: "Carbon-Aware", value: 89, detail: "Grid carbon intensity signal" },
      { label: "CAMCO Hybrid", value: 95, detail: "Balanced Pareto-optimal placement" },
    ],
  },
  enterprise: {
    label: "Enterprise ERP & ESS Throughput",
    subtitle: "Teceze ESS & ERPNext · 30+ REST Endpoints & 4-Role RBAC",
    metric: "213 Records Migrated",
    badge: "15+ Cross-Platform Screens",
    points: [
      { label: "Legacy CSV", value: 48, detail: "Unstructured HR spreadsheet records" },
      { label: "Schema Map", value: 72, detail: "Frappe Data Import validation" },
      { label: "RBAC Auth", value: 85, detail: "JWT + 4-tier permission guard" },
      { label: "REST API", value: 92, detail: "30+ modular Express endpoints" },
      { label: "Flutter UI", value: 97, detail: "Responsive <800px Web & Android" },
    ],
  },
};

type DatasetKey = keyof typeof telemetryDatasets;

const domainMetrics = [
  {
    name: "Backend & REST Architecture",
    stack: "Python · FastAPI · Node.js · Express · JWT",
    score: 94,
    stat: "30+ APIs",
  },
  {
    name: "Applied AI / ML & Explainability",
    stack: "PyTorch · TensorFlow · Scikit-Learn · SHAP",
    score: 90,
    stat: "4 Pipelines",
  },
  {
    name: "Enterprise ERP & Data Systems",
    stack: "Frappe · ERPNext · MariaDB · MongoDB · Redis",
    score: 88,
    stat: "213+ Records",
  },
  {
    name: "Full-Stack & Cross-Platform UI",
    stack: "React · Next.js · TypeScript · Flutter",
    score: 86,
    stat: "15+ Views",
  },
];

export function EngineeringVisuals() {
  const [activeTab, setActiveTab] = useState<DatasetKey>("ml");
  const [hoveredIdx, setHoveredIdx] = useState<number>(4);

  const current = telemetryDatasets[activeTab];
  const chartW = 520;
  const chartH = 175;
  const padX = 36;
  const padY = 24;

  const coords = current.points.map((pt, i) => {
    const x =
      padX + (i * (chartW - padX * 2)) / (current.points.length - 1);
    const y =
      chartH - padY - ((pt.value - 40) / 60) * (chartH - padY * 2);
    return { ...pt, x, y };
  });

  const polylinePoints = coords.map((c) => `${c.x},${c.y}`).join(" ");
  const areaPath = `M ${coords[0].x},${chartH - padY} L ${coords
    .map((c) => `${c.x},${c.y}`)
    .join(" L ")} L ${coords[coords.length - 1].x},${chartH - padY} Z`;

  const selectedPoint = coords[hoveredIdx] || coords[coords.length - 1];

  return (
    <section
      aria-label="Engineering Telemetry and System Visuals"
      className="mx-auto max-w-6xl px-6 py-10"
    >
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            System Telemetry & Visual Metrics
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Architecture & Engineering Benchmarks
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 self-start rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-[11px] text-sky-300 sm:self-auto">
          <Activity className="h-3.5 w-3.5" />
          Interactive Performance Overview
        </div>
      </div>

      {/* Top Row: Interactive Telemetry Graph + Domain Proficiency Visual */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left 7 Cols: Interactive SVG Performance Graph */}
        <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-card p-6 lg:col-span-7">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-foreground">
                {current.label}
              </h3>
              <p className="mt-0.5 text-xs text-muted">{current.subtitle}</p>
            </div>
            <span className="rounded-lg border border-sky-400/30 bg-sky-400/10 px-2.5 py-1 font-mono text-xs font-medium text-sky-300">
              {current.metric}
            </span>
          </div>

          {/* Dataset Switcher Pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {(
              [
                { id: "ml", name: "AI / ML Pipelines" },
                { id: "cloud", name: "Multi-Cloud CAMCO" },
                { id: "enterprise", name: "ERP & ESS Backend" },
              ] as { id: DatasetKey; name: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setHoveredIdx(4);
                }}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                  activeTab === tab.id
                    ? "border border-sky-400/50 bg-sky-400/15 text-sky-300"
                    : "border border-zinc-800 bg-background text-muted hover:text-foreground"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          {/* SVG Chart Canvas */}
          <div className="mt-5 rounded-xl border border-zinc-800/90 bg-[#09090b]/80 p-3">
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="h-44 w-full overflow-visible"
              role="img"
              aria-label={current.label}
            >
              <defs>
                <linearGradient id="skyAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid Lines */}
              {[0.2, 0.5, 0.8].map((ratio, idx) => (
                <line
                  key={idx}
                  x1={padX}
                  x2={chartW - padX}
                  y1={chartH * ratio}
                  y2={chartH * ratio}
                  stroke="#27272a"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
              ))}

              {/* Shaded Area */}
              <path d={areaPath} fill="url(#skyAreaGrad)" />

              {/* Signal Line */}
              <polyline
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polylinePoints}
              />

              {/* Interactive Data Nodes */}
              {coords.map((pt, idx) => {
                const isSelected = idx === hoveredIdx;
                return (
                  <g
                    key={pt.label}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onClick={() => setHoveredIdx(idx)}
                  >
                    {isSelected && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="11"
                        fill="#38bdf8"
                        fillOpacity="0.18"
                      />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? "5" : "3.5"}
                      fill={isSelected ? "#7dd3fc" : "#09090b"}
                      stroke="#38bdf8"
                      strokeWidth="2"
                    />
                    <text
                      x={pt.x}
                      y={chartH - 4}
                      textAnchor="middle"
                      className="fill-zinc-400 font-mono text-[10px]"
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Live Node Readout Bar */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/80 pt-2.5 text-xs">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                <span className="font-mono font-semibold text-sky-300">
                  {selectedPoint.label}: {selectedPoint.value}% Index
                </span>
              </div>
              <span className="text-muted">{selectedPoint.detail}</span>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Engineering Stack & Capability Bars */}
        <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-card p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-foreground">
                Technical Stack Depth
              </h3>
              <TrendingUp className="h-4 w-4 text-sky-400" />
            </div>
            <p className="mt-0.5 text-xs text-muted">
              Production delivery across backend, ML & enterprise workflows
            </p>

            <div className="mt-5 space-y-4">
              {domainMetrics.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-zinc-800/90 bg-background/80 p-3.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground">
                      {item.name}
                    </span>
                    <span className="font-mono text-[11px] text-sky-300">
                      {item.stat}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-muted">
                    {item.stack}
                  </p>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-sky-300"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-sky-400/20 bg-sky-400/5 px-3.5 py-2.5 font-mono text-[11px] text-sky-300">
            <span>{current.badge}</span>
            <span>SRMIST · B.Tech CSE</span>
          </div>
        </div>
      </div>

      {/* Bottom Row: Visual End-to-End System Architecture Pipeline */}
      <div className="mt-6 rounded-2xl border border-zinc-800 bg-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-sky-400" />
            <h3 className="text-sm font-semibold text-foreground">
              End-to-End Production Blueprint
            </h3>
          </div>
          <span className="font-mono text-[11px] text-muted">
            Full-Stack · ERP · ML Inference Flow
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative rounded-xl border border-zinc-800 bg-background p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
                01 // Interface
              </span>
              <Layers className="h-4 w-4 text-sky-400" />
            </div>
            <p className="mt-2 text-sm font-semibold text-foreground">
              Web & Mobile Clients
            </p>
            <p className="mt-1 text-xs text-muted">
              Next.js, React, Vite & Flutter responsive UIs across Web & Android
            </p>
          </div>

          <div className="relative rounded-xl border border-zinc-800 bg-background p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
                02 // Security & API
              </span>
              <ShieldCheck className="h-4 w-4 text-sky-400" />
            </div>
            <p className="mt-2 text-sm font-semibold text-foreground">
              REST & RBAC Gateway
            </p>
            <p className="mt-1 text-xs text-muted">
              FastAPI & Node/Express services with JWT auth & multi-role access
            </p>
          </div>

          <div className="relative rounded-xl border border-zinc-800 bg-background p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
                03 // Core Engines
              </span>
              <Cpu className="h-4 w-4 text-sky-400" />
            </div>
            <p className="mt-2 text-sm font-semibold text-foreground">
              ERP & ML Inference
            </p>
            <p className="mt-1 text-xs text-muted">
              Frappe/ERPNext workflows alongside PyTorch, XGBoost & SHAP pipelines
            </p>
          </div>

          <div className="relative rounded-xl border border-zinc-800 bg-background p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
                04 // Storage & Cloud
              </span>
              <Database className="h-4 w-4 text-sky-400" />
            </div>
            <p className="mt-2 text-sm font-semibold text-foreground">
              Multi-Store Persistence
            </p>
            <p className="mt-1 text-xs text-muted">
              MariaDB, MongoDB Atlas, SQLite, Redis & multi-cloud scheduling
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
