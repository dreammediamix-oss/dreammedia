import { cn } from "@/lib/utils";

type Option = {
  value: string;
  label: string;
};

export function Select({
  className,
  options,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  options: Option[];
}) {
  return (
    <select
      className={cn(
        "flex h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
        className
      )}
      {...props}
    >
      {options.map((option) => (
        <option className="bg-surface text-foreground" key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
