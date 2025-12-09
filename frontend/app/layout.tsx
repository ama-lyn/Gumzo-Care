// app/layout.tsx
import type { ReactNode } from "react";
import { LayoutWrapper } from "./layout-wrapper";

import "./globals.css";

export const metadata = {
  title: "Gumzo Care - Workplace Mental Health & Safety Platform",
  description: "Mental health support platform",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen" style={{ backgroundColor: 'hsl(210 20% 99%)', color: 'hsl(220 20% 10%)' }}>
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
