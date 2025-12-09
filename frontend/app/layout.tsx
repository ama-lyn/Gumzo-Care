// app/layout.tsx
import type { ReactNode } from "react";
import { Providers } from "./providers";
import { AppShell } from "@/components/layout/AppShell";

import "./globals.css";

export const metadata = {
  title: "Gumzo Care",
  description: "Mental health support platform",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen" style={{ backgroundColor: 'hsl(210 20% 99%)', color: 'hsl(220 20% 10%)' }}>
        <Providers>
          <AppShell>
            {children}
          </AppShell>
        </Providers>
      </body>
    </html>
  );
}
