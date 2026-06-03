import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { ToastProvider } from "@/components/ui/toast-provider";
import "@/styles/globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: {
    default: "DreamMedia | Premium Short Film Submission Platform",
    template: "%s | DreamMedia"
  },
  description:
    "DreamMedia discovers and produces exceptional short films from emerging directors, writers, and storytellers.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  openGraph: {
    title: "DreamMedia",
    description:
      "Submit your short film script and bring your vision to life with DreamMedia.",
    url: "/",
    siteName: "DreamMedia",
    type: "website",
    images: [
      {
        url: "/images/og-image.svg",
        width: 1200,
        height: 630,
        alt: "DreamMedia"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "DreamMedia",
    description:
      "Submit your short film script and bring your vision to life with DreamMedia.",
    images: ["/images/og-image.svg"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className={`${inter.variable} ${playfair.variable}`} lang="en">
      <body>
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}
