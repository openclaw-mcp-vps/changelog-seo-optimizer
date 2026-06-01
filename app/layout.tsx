import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Changelog SEO Optimizer – Rank Your Product Updates",
  description: "Analyze changelog content and get AI-powered SEO recommendations to drive organic traffic to your product updates.",
  keywords: "changelog SEO, product update optimization, changelog marketing, SEO for changelogs",
  openGraph: {
    title: "Changelog SEO Optimizer",
    description: "Turn your changelogs into organic traffic engines with AI-powered SEO analysis.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f6b8064d-7a8d-4b26-9d20-c28cfaa04816"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
