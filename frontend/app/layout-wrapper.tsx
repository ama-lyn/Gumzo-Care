"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Providers } from "./providers";
import { AppShell } from "@/components/layout/AppShell";

export function LayoutWrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');

  return (
    <Providers>
      {isAdminRoute ? children : <AppShell>{children}</AppShell>}
    </Providers>
  );
}