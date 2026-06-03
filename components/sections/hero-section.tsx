"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Film } from "lucide-react";
import { useParallax } from "@/hooks/use-parallax";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  const offset = useParallax(0.14);

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <video
          autoPlay
          className="h-full w-full object-cover opacity-30"
          loop
          muted
          playsInline
          poster="/images/hero-poster.svg"
        >
          <source src="https://cdn.coverr.co/videos/coverr-man-using-a-clapperboard-1565347803076?download=1080p" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <motion.div
        className="absolute inset-x-0 top-32 mx-auto h-72 w-[70%] rounded-full bg-gold/10 blur-[140px]"
        style={{ y: -offset }}
      />

      <div className="container relative flex min-h-[calc(100vh-5rem)] items-center py-20">
        <div className="max-w-4xl space-y-8">
          <Badge>Festival-Caliber Storytelling</Badge>
          <motion.h1
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl leading-tight text-balance text-white md:text-7xl"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            Every Great Film Begins With A Story
          </motion.h1>
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl text-lg leading-8 text-zinc-200 md:text-xl"
            initial={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            Submit your short film script and bring your vision to life with DreamMedia. We champion emerging directors with cinematic stories built for festivals, audiences, and lasting impact.
          </motion.p>
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.9, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <Button asChild size="lg">
              <Link href="/submit">
                Submit Script <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/productions">
                Explore Productions <Film className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
