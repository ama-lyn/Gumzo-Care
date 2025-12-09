"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  Heart,
  Shield,
  Users,
  User,
  ExternalLink
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [showExitDialog, setShowExitDialog] = useState(false);

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/therapy", icon: Heart, label: "Therapy" },
    { path: "/safety", icon: Shield, label: "Safety" },
    { path: "/community", icon: Users, label: "Community" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  const handleQuickExit = () => {
    window.location.replace("https://www.google.com");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto relative border-x-2 border-gray-300 shadow-xl">

      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border safe-area-top">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-foreground">
              Gumzo Care
            </span>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleQuickExit}
            className="text-xs bg-muted hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-colors"
          >
            <ExternalLink className="w-3 h-3 mr-1" />
            Quick Exit
          </Button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-auto pb-20 hide-scrollbar">
        {children}
      </main>

      {/* Bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-card/95 backdrop-blur-sm border-t border-border safe-area-bottom z-50">
        <div className="flex items-center justify-around py-2 px-2">
          {navItems.map((item) => {
            const isActive =
              pathname === item.path ||
              (item.path !== "/" && pathname.startsWith(item.path));

            const Icon = item.icon;

            return (
              <button
                key={item.path}
                onClick={() => router.push(item.path)}
                className={cn(
                  "flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200",
                  isActive
                    ? "text-primary bg-gumzo-purple-light"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive && "animate-pulse-soft")} />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Exit dialog */}
      <Dialog open={showExitDialog} onOpenChange={setShowExitDialog}>
        <DialogContent className="max-w-sm mx-4 rounded-2xl">
          <DialogHeader>
            <DialogTitle>Quick Exit</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground text-sm">
            This will immediately take you to Google. Your session will be cleared.
          </p>
          <div className="flex gap-3 mt-4">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setShowExitDialog(false)}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-destructive hover:bg-destructive/90"
              onClick={handleQuickExit}
            >
              Exit Now
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
