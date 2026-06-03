import { cn } from "@/lib/utils";

export function Card({
  className,
  children
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("glass-card rounded-[28px] p-6 shadow-glow", className)}>{children}</div>;
}
