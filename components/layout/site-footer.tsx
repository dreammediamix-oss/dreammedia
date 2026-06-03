import Link from "next/link";
import { Instagram, Mail, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 bg-black">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <p className="font-serif text-3xl text-white">DreamMedia</p>
          <p className="max-w-md text-sm leading-7 text-muted">
            A premium discovery and production platform for exceptional short films from the next generation of directors.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.35em] text-gold">Explore</p>
          <div className="space-y-2 text-sm text-muted">
            <Link className="block hover:text-white" href="/about">
              About
            </Link>
            <Link className="block hover:text-white" href="/productions">
              Productions
            </Link>
            <Link className="block hover:text-white" href="/submit">
              Submit Your Script
            </Link>
            <Link className="block hover:text-white" href="/admin/login">
              Admin
            </Link>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.35em] text-gold">Contact</p>
          <div className="space-y-3 text-sm text-muted">
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gold" /> hello@dreammedia.studio
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-gold" /> +91 98765 43210
            </p>
            <p className="flex items-center gap-2">
              <Instagram className="h-4 w-4 text-gold" /> @dreammedia.studio
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
