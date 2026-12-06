import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "accent" | "neutral" | "outline" | "success";
  className?: string;
}

export function Badge({
  children,
  variant = "neutral",
  className,
}: BadgeProps) {
  const styles = {
    accent: "bg-accent/10 text-accent border-accent/25",
    neutral: "bg-background text-foreground/90 border-border",
    outline: "bg-transparent text-muted border-border",
    success:
      "bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border-emerald-500/25",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
