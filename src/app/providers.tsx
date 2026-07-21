"use client";

import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { CommandPaletteProvider } from "@/components/shared/command-palette";
import { SmoothScroll } from "@/components/shared/smooth-scroll";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <CommandPaletteProvider>
        <SmoothScroll>{children}</SmoothScroll>
        <Toaster
          position="bottom-right"
          theme="dark"
          toastOptions={{
            style: {
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--foreground)",
            },
          }}
        />
      </CommandPaletteProvider>
    </ThemeProvider>
  );
}
