import Image from "next/image";
import Link from "next/link";
import { Download, ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import { profileData } from "@/data/profile";

const footerLinks = [
{ label: "About", href: "/#about" },
{ label: "Skills", href: "/#skills" },
{ label: "Experience", href: "/#experience" },
{ label: "Projects", href: "/#projects" },
{ label: "Research", href: "/#research" },
{ label: "Education", href: "/#education" },
{ label: "Contact", href: "/#contact" },
];

export function Footer() {
return (
<footer className="border-t border-zinc-800/80 bg-[#09090b]/90 backdrop-blur-md">
  <div className="mx-auto max-w-6xl px-6 py-10">
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
      {/* Left: Avatar + Identity (matching top navbar) */}
      <div className="flex items-center gap-3.5 lg:col-span-4">
        <Link
          href="/"
          className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-sky-400/50 bg-sky-400/10 transition hover:border-sky-300"
        >
          <Image
            src={profileData.profileImagePath || "/images/profile/avatar.jpg"}
            alt={profileData.fullName}
            fill
            sizes="40px"
            className="object-cover"
          />
        </Link>
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition hover:text-sky-300"
          >
            <span>{profileData.fullName}</span>
            <span className="font-mono text-[11px] text-sky-300">SWE</span>
          </Link>
          <p className="mt-0.5 text-xs text-muted">
            {profileData.location} · {profileData.availability}
          </p>
        </div>
      </div>

      {/* Center: Clean aligned navigation links */}
      <nav
        aria-label="Footer Navigation"
        className="flex flex-wrap items-center justify-start gap-x-5 gap-y-2 lg:col-span-4 lg:justify-center"
      >
        {footerLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-xs font-medium text-muted transition hover:text-sky-300"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Right: Social + View/Download Resume actions */}
      <div className="flex flex-wrap items-center justify-start gap-2 lg:col-span-4 lg:justify-end">
        <a
          href={`mailto:${profileData.email}`}
          aria-label="Email Shreyash Singh"
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-card px-3 py-1.5 text-xs font-medium text-muted transition hover:border-sky-400/50 hover:text-foreground"
        >
          <Mail className="h-3.5 w-3.5 text-sky-400" />
          <span>Email</span>
        </a>

        <a
          href={profileData.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub Profile"
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-card px-3 py-1.5 text-xs font-medium text-muted transition hover:border-sky-400/50 hover:text-foreground"
        >
          <Github className="h-3.5 w-3.5" />
          <span>GitHub</span>
        </a>

        {profileData.linkedinUrl && (
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-card px-3 py-1.5 text-xs font-medium text-muted transition hover:border-sky-400/50 hover:text-foreground"
          >
            <Linkedin className="h-3.5 w-3.5 text-sky-400" />
            <span>LinkedIn</span>
          </a>
        )}

        <a
          href={profileData.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View Resume"
          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-400/10 px-3 py-1.5 text-xs font-medium text-sky-300 transition hover:bg-sky-400/20"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>Resume</span>
        </a>

        <a
          href={profileData.resumePath}
          download="Shreyash_Singh_Resume.pdf"
          aria-label="Download Resume PDF"
          title="Download Resume PDF"
          className="inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-card p-1.5 text-muted transition hover:border-sky-400/50 hover:text-sky-300"
        >
          <Download className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>

    <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-zinc-800/80 pt-6 text-xs text-muted sm:flex-row">
      <p>
        © {new Date().getFullYear()} {profileData.fullName}. All rights
        reserved.
      </p>
      <p className="font-mono text-[11px]">
        Aspiring Software Engineer
      </p>
    </div>
  </div>
</footer>
);
}
