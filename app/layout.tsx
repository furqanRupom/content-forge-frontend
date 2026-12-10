import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "next-themes";
import QueryProviders from "@/providers/QueryProvider";
import { Toaster } from "@/components/ui/sonner";
import SmoothScrollProvider from "@/components/animations/SmoothScrollProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "ContentForge AI — Forge content that converts",
    template: "%s · ContentForge AI",
  },
  description:
    "Create blogs, emails, ads, and social posts in seconds with 500+ expert templates and advanced AI generation. Start free, no credit card required.",
  applicationName: "ContentForge AI",
  keywords: [
    "AI content generation",
    "copywriting AI",
    "content templates",
    "blog writer AI",
    "email generator",
  ],
  authors: [{ name: "ContentForge AI" }],
  openGraph: {
    title: "ContentForge AI",
    description: "Forge content that actually converts — in seconds.",
    type: "website",
    siteName: "ContentForge AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "ContentForge AI",
    description: "Forge content that actually converts — in seconds.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f4fb" },
    { media: "(prefers-color-scheme: dark)", color: "#17151f" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        instrumentSerif.variable,
        "font-sans",
      )}
    >
      <body className="min-h-full">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <QueryProviders>
            <SmoothScrollProvider>{children}</SmoothScrollProvider>
            <Toaster position="top-right" richColors closeButton />
          </QueryProviders>
        </ThemeProvider>
      </body>
    </html>
  );
}
