import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import { BootstrapClient } from "@/components/bootstrap-client";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js TS Bootstrap Starter",
  description:
    "Starter template with Next.js, TypeScript, Bootstrap, ESLint, Prettier, and Vitest.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <BootstrapClient />
        {children}
      </body>
    </html>
  );
}
