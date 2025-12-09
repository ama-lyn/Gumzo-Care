// app/layout.tsx
import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/AppShell";

import "./globals.css";

const queryClient = new QueryClient();

export const metadata = {
  title: "Gumzo Care",
  description: "Mental health support platform",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-background min-h-screen">
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />

            {/* AppShell wraps all normal pages */}
            <AppShell>
              {children}
            </AppShell>

          </TooltipProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
