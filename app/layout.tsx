import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/app-shell";
import { PortfolioProvider } from "@/lib/store";

export const metadata: Metadata = { title: "MarketEdge AI", description: "Private portfolio intelligence" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><PortfolioProvider><AppShell>{children}</AppShell></PortfolioProvider></body></html>;
}
