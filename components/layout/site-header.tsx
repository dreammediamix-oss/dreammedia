"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useState } from "react";
import { navigation } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between">
        <Link className="flex items-center gap-3" href="/">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-serif text-lg text-gold">
            D
          </div>
          <div>
            <p className="font-serif text-xl tracking-wide">DreamMedia</p>
            <p className="text-xs uppercase tracking-[0.35em] text-muted">Film Studio</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              className={cn(
                "text-sm transition-colors hover:text-gold",
                pathname === item.href ? "text-gold" : "text-muted"
              )}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild size="sm">
            <Link href="/submit">Submit Script</Link>
          </Button>
        </div>

        <button className="md:hidden" onClick={() => setOpen((value) => !value)} type="button">
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {open && (
        <div className="border-t border-white/5 bg-surface md:hidden">
          <div className="container flex flex-col gap-4 py-4">
            {navigation.map((item) => (
              <Link
                className={cn(
                  "rounded-2xl px-4 py-3 text-sm transition-colors",
                  pathname === item.href ? "bg-white/10 text-gold" : "text-muted"
                )}
                href={item.href}
                key={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
