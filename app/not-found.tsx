import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <span className="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-accent">
        404 · Route Not Found
      </span>
      <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
        This endpoint does not exist.
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted sm:text-base">
        The requested page or project case study could not be located. Return to
        the main portfolio to explore active engineering work.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </Link>
    </section>
  );
}
