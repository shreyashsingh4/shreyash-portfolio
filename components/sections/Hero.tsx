import Image from "next/image";
import Link from "next/link";
import {
ArrowDownRight,
Cpu,
Database,
Download,
ExternalLink,
Github,
Globe,
Linkedin,
Mail,
Server,
} from "lucide-react";
import { profileData } from "@/data/profile";

export function Hero() {
return (
<section className="relative mx-auto max-w-6xl px-6 pb-16 pt-28 sm:pt-36">
  <div className="grid items-center gap-12 lg:grid-cols-12">
    <div className="lg:col-span-7">
      <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-card px-3.5 py-1.5 text-xs font-medium text-sky-300">
        <span className="h-2 w-2 rounded-full bg-sky-400" />
        {profileData.availability}
      </div>

      <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
        {profileData.fullName}
      </h1>

      <p className="mt-2 bg-gradient-to-r from-sky-300 via-sky-400 to-blue-400 bg-clip-text text-xl font-semibold text-transparent sm:text-2xl">
        {profileData.title}
      </p>

      <p className="mt-1.5 font-mono text-xs text-muted sm:text-sm">
        {profileData.secondaryTitles.join(" · ")}
      </p>

      <p className="mt-6 max-w-2xl text-lg font-medium leading-snug text-foreground/95 sm:text-xl">
        {profileData.headline}
      </p>

      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
        {profileData.supportingText}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href="#projects"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-sm shadow-sky-500/20 transition hover:bg-sky-500"
        >
          Explore My Work
          <ArrowDownRight className="h-4 w-4" />
        </Link>

        <a
          href={profileData.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-400/10 px-4 py-2.5 text-sm font-medium text-sky-300 transition hover:bg-sky-400/20"
        >
          <ExternalLink className="h-4 w-4" />
          View Resume
        </a>

        <a
          href={profileData.resumePath}
          download="Shreyash_Singh_Resume.pdf"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-card px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-sky-400/60 hover:bg-card-hover"
        >
          <Download className="h-4 w-4 text-sky-400" />
          Download PDF
        </a>

        <a
          href={profileData.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-card px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-sky-400/60 hover:bg-card-hover"
        >
          <Github className="h-4 w-4" />
          GitHub
        </a>

        {profileData.linkedinUrl && (
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-card px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-sky-400/60 hover:bg-card-hover"
          >
            <Linkedin className="h-4 w-4 text-sky-400" />
            LinkedIn
          </a>
        )}

        <Link
          href="#contact"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-card px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-sky-400/60 hover:bg-card-hover"
        >
          <Mail className="h-4 w-4 text-sky-400" />
          Get in Touch
        </Link>
      </div>
    </div>

    <div className="lg:col-span-5">
      <div className="relative overflow-hidden rounded-2xl border border-sky-400/25 bg-card p-6 shadow-xl">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/70 to-transparent" />

        <div className="flex items-center gap-4 border-b border-zinc-800 pb-5">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-sky-400/35 bg-sky-400/10">
            <Image
              src={profileData.profileImagePath || "/images/profile/avatar.jpg"}
              alt={profileData.fullName}
              fill
              priority
              sizes="64px"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">
              {profileData.fullName}
            </p>
            <p className="text-xs text-muted">
              B.Tech CSE · SRMIST (2026)
            </p>
            <p className="mt-1 font-mono text-[11px] text-sky-300">
              {profileData.location} · Open to Remote & Relocation
            </p>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
              System Architecture Focus
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-sky-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-400" />
              Live Topology
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-zinc-800 bg-background p-3.5 transition hover:border-sky-400/40">
              <div className="flex items-center gap-2 text-sky-400">
                <Globe className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold">
                  Client Layer
                </span>
              </div>
              <p className="mt-1.5 text-xs text-muted">
                React, Next.js, TypeScript & Flutter interfaces
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-background p-3.5 transition hover:border-sky-400/40">
              <div className="flex items-center gap-2 text-sky-400">
                <Server className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold">
                  API & ERP Core
                </span>
              </div>
              <p className="mt-1.5 text-xs text-muted">
                FastAPI, Node.js, Express, Frappe & ERPNext
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-background p-3.5 transition hover:border-sky-400/40">
              <div className="flex items-center gap-2 text-sky-400">
                <Database className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold">
                  Data Persistence
                </span>
              </div>
              <p className="mt-1.5 text-xs text-muted">
                PostgreSQL, MariaDB, MongoDB & Redis
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-background p-3.5 transition hover:border-sky-400/40">
              <div className="flex items-center gap-2 text-sky-400">
                <Cpu className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold">
                  Applied AI / ML
                </span>
              </div>
              <p className="mt-1.5 text-xs text-muted">
                PyTorch, TensorFlow, XGBoost & SHAP XAI
              </p>
            </div>
          </div>

          <div className="relative mt-4 overflow-hidden rounded-xl border border-sky-400/25 bg-background px-3.5 py-2.5 font-mono text-[11px] text-muted">
            <div className="animate-gold-packet pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-sky-400/20 to-transparent" />
            <div className="relative flex items-center justify-between">
              <span>Client</span>
              <span className="text-sky-400">⇄</span>
              <span>REST / RBAC</span>
              <span className="text-sky-400">⇄</span>
              <span>ML & Data Store</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
);
}
