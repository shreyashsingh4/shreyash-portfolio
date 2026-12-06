"use client";

import { useState } from "react";
import {
Check,
Copy,
Download,
ExternalLink,
Github,
Linkedin,
Mail,
Send,
} from "lucide-react";
import { profileData } from "@/data/profile";

export function Contact() {
const [copied, setCopied] = useState(false);

const handleCopyEmail = async () => {
try {
  await navigator.clipboard.writeText(profileData.email);
  setCopied(true);
  setTimeout(() => setCopied(false), 2500);
} catch {
  setCopied(false);
}
};

return (
<section
  id="contact"
  className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-24 pt-12"
>
  <div className="relative overflow-hidden rounded-3xl border border-sky-400/25 bg-card p-8 sm:p-12">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/60 to-transparent" />
    <p className="font-mono text-xs uppercase tracking-widest text-sky-300">
      09 // Contact
    </p>
    <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
      Let&apos;s Build Something Meaningful.
    </h2>
    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
      I am open to software engineering opportunities, technical
      collaborations, research discussions and innovative projects. Feel
      free to connect with me.
    </p>
    <p className="mt-2 text-xs text-muted sm:text-sm">
      {profileData.relocationNote}
    </p>

    <div className="mt-8 flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${profileData.email}?subject=Software%20Engineering%20Opportunity`}
        className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white shadow-sm shadow-sky-500/20 transition hover:bg-sky-500"
      >
        <Send className="h-4 w-4" />
        Send Email ({profileData.email})
      </a>

      <button
        type="button"
        onClick={handleCopyEmail}
        className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-background px-4 py-3 text-sm font-medium text-foreground transition hover:border-sky-400/60"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-sky-400" />
            Copied Email
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 text-sky-400" />
            Copy Email
          </>
        )}
      </button>
    </div>

    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-zinc-800 pt-6">
      <a
        href={profileData.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-background px-4 py-2 text-xs font-medium text-foreground transition hover:border-sky-400/60 sm:text-sm"
      >
        <Github className="h-4 w-4" />
        GitHub Profile
      </a>

      {profileData.linkedinUrl && (
        <a
          href={profileData.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-background px-4 py-2 text-xs font-medium text-foreground transition hover:border-sky-400/60 sm:text-sm"
        >
          <Linkedin className="h-4 w-4 text-sky-400" />
          LinkedIn Profile
        </a>
      )}

      <a
        href={profileData.resumePath}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-400/10 px-4 py-2 text-xs font-medium text-sky-300 transition hover:bg-sky-400/20 sm:text-sm"
      >
        <ExternalLink className="h-4 w-4" />
        View Resume
      </a>

      <a
        href={profileData.resumePath}
        download="Shreyash_Singh_Resume.pdf"
        className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-background px-4 py-2 text-xs font-medium text-foreground transition hover:border-sky-400/60 sm:text-sm"
      >
        <Download className="h-4 w-4 text-sky-400" />
        Download Resume (PDF)
      </a>

      <a
        href={`mailto:${profileData.email}`}
        className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-background px-4 py-2 text-xs font-medium text-muted transition hover:border-sky-400/60 hover:text-foreground sm:text-sm"
      >
        <Mail className="h-4 w-4" />
        {profileData.email}
      </a>
    </div>
  </div>
</section>
);
}
