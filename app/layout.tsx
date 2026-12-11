import localFont from "next/font/local";
import type { Metadata } from "next";
import { profile } from "@/lib/data";
import PortfolioAnalytics from "@/components/PortfolioAnalytics";
import "./globals.css";

const generalSans = localFont({
  src: "./fonts/GeneralSans-Variable.woff2",
  weight: "200 700",
  variable: "--font-general-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Ganesh Gnawali | Software Engineer", template: "%s | Ganesh Gnawali" },
  description: "London-based software engineer building React and TypeScript applications, APIs, MCP servers, and RAG tools. Explore projects, experience, education, and CV.",
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    url: "https://ganesh-gnawali.netlify.app/",
    title: "Ganesh Gnawali | Software Engineer",
    description: "UK-based software engineer building web products, APIs, AI tooling, MCP servers, and RAG workflows.",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`h-full ${generalSans.variable}`}>
      <body className="min-h-full flex flex-col bg-cream">
        {children}
        <PortfolioAnalytics />
      </body>
    </html>
  );
}
