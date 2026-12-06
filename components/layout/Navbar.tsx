"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Menu, X } from "lucide-react";
import { profileData } from "@/data/profile";
import { cn } from "@/lib/utils";

const navItems = [
{ label: "About", href: "#about" },
{ label: "Skills", href: "#skills" },
{ label: "Experience", href: "#experience" },
{ label: "Projects", href: "#projects" },
{ label: "Research", href: "#research" },
{ label: "Education", href: "#education" },
{ label: "Certifications", href: "#certifications" },
{ label: "Contact", href: "#contact" },
];

export function Navbar() {
const pathname = usePathname();
const [activeSection, setActiveSection] = useState("");
const [mobileOpen, setMobileOpen] = useState(false);

useEffect(() => {
if (pathname !== "/") return;

const sectionIds = navItems.map((item) => item.href.replace("#", ""));
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        setActiveSection(`#${entry.target.id}`);
      }
    }
  },
  { rootMargin: "-30% 0px -60% 0px" }
);

sectionIds.forEach((id) => {
  const el = document.getElementById(id);
  if (el) observer.observe(el);
});

return () => observer.disconnect();
}, [pathname]);

const resolveHref = (hash: string) => (pathname === "/" ? hash : `/${hash}`);

return (
<header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-md">
  <nav
    aria-label="Primary Navigation"
    className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
  >
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground transition hover:text-sky-300"
    >
      <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-sky-400/50 bg-sky-400/10">
        <Image
          src={profileData.profileImagePath || "/images/profile/avatar.jpg"}
          alt={profileData.fullName}
          fill
          sizes="32px"
          className="object-cover"
        />
      </span>
      <span className="hidden font-mono text-xs text-sky-300 sm:inline">
        SWE
      </span>
    </Link>

    <div className="hidden items-center gap-1 lg:flex">
      {navItems.map((item) => {
        const isActive = pathname === "/" && activeSection === item.href;
        return (
          <Link
            key={item.href}
            href={resolveHref(item.href)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-sky-400/15 text-sky-300"
                : "text-muted hover:text-foreground"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </div>

    <div className="flex items-center gap-2.5">
      <a
        href={profileData.resumePath}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-400/10 px-3.5 py-1.5 text-xs font-medium text-sky-300 transition hover:bg-sky-400/20 sm:inline-flex"
      >
        <span>Resume</span>
        <ExternalLink className="h-3 w-3" />
      </a>
      <button
        type="button"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-expanded={mobileOpen}
        aria-label="Toggle navigation menu"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-card text-foreground lg:hidden"
      >
        {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>
    </div>
  </nav>

  {mobileOpen && (
    <div className="border-b border-zinc-800 bg-[#09090b] px-6 py-4 lg:hidden">
      <div className="flex flex-col space-y-1.5">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={resolveHref(item.href)}
            onClick={() => setMobileOpen(false)}
            className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-card hover:text-foreground"
          >
            {item.label}
          </Link>
        ))}
        <div className="mt-2 flex gap-2">
          <a
            href={profileData.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="flex-1 rounded-lg border border-sky-400/40 bg-sky-400/10 px-3 py-2 text-center text-sm font-medium text-sky-300"
          >
            View Resume
          </a>
          <a
            href={profileData.resumePath}
            download="Shreyash_Singh_Resume.pdf"
            onClick={() => setMobileOpen(false)}
            className="flex-1 rounded-lg border border-zinc-800 bg-card px-3 py-2 text-center text-sm font-medium text-foreground"
          >
            Download PDF
          </a>
        </div>
      </div>
    </div>
  )}
</header>
);
}
