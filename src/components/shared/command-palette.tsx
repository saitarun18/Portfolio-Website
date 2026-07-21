"use client";

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun, Search, CornerDownLeft } from "lucide-react";
import { navItems } from "@/constants/navigation";
import { socialLinks } from "@/config/site";

interface CommandPaletteContextValue {
  open: boolean;
  setOpen: (v: boolean) => void;
  toggle: () => void;
}

const CommandPaletteContext = createContext<CommandPaletteContextValue | null>(
  null,
);

export function useCommandPalette() {
  const ctx = useContext(CommandPaletteContext);
  if (!ctx)
    throw new Error("useCommandPalette must be used within CommandPaletteProvider");
  return ctx;
}

export function CommandPaletteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();
  const toggle = useCallback(() => setOpen((o) => !o), []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [toggle]);

  const grouped = useMemo(() => {
    return navItems.reduce<Record<string, typeof navItems>>((acc, item) => {
      (acc[item.group] ??= []).push(item);
      return acc;
    }, {});
  }, []);

  const run = useCallback(
    (fn: () => void) => {
      setOpen(false);
      fn();
    },
    [],
  );

  const value = useMemo(() => ({ open, setOpen, toggle }), [open, toggle]);

  return (
    <CommandPaletteContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-start justify-center p-4 pt-[12vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-background/70 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="border-glow relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card/95 shadow-2xl"
            >
              <Command loop className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted">
                <div className="flex items-center gap-3 border-b border-border px-4">
                  <Search className="h-4 w-4 text-muted" />
                  <Command.Input
                    autoFocus
                    placeholder="Search pages, actions, links…"
                    className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-muted"
                  />
                  <kbd className="hidden rounded-md border border-border px-1.5 py-0.5 text-[10px] text-muted sm:block">
                    ESC
                  </kbd>
                </div>
                <Command.List className="max-h-[52vh] overflow-y-auto p-2">
                  <Command.Empty className="py-10 text-center text-sm text-muted">
                    No results found.
                  </Command.Empty>

                  {Object.entries(grouped).map(([group, items]) => (
                    <Command.Group key={group} heading={group}>
                      {items.map((item) => (
                        <Command.Item
                          key={item.href}
                          value={`${item.label} ${item.description}`}
                          onSelect={() => run(() => router.push(item.href))}
                          className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted data-[selected=true]:bg-secondary/10 data-[selected=true]:text-foreground"
                        >
                          <item.icon className="h-4 w-4" />
                          <span className="flex-1">{item.label}</span>
                          <span className="hidden text-xs text-muted/70 sm:block">
                            {item.description}
                          </span>
                        </Command.Item>
                      ))}
                    </Command.Group>
                  ))}

                  <Command.Group heading="Actions">
                    <Command.Item
                      value="toggle theme dark light"
                      onSelect={() =>
                        run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))
                      }
                      className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted data-[selected=true]:bg-secondary/10 data-[selected=true]:text-foreground"
                    >
                      {resolvedTheme === "dark" ? (
                        <Sun className="h-4 w-4" />
                      ) : (
                        <Moon className="h-4 w-4" />
                      )}
                      Toggle theme
                    </Command.Item>
                  </Command.Group>

                  <Command.Group heading="Connect">
                    {Object.entries(socialLinks).map(([key, url]) => (
                      <Command.Item
                        key={key}
                        value={`open ${key}`}
                        onSelect={() =>
                          run(() => window.open(url, "_blank", "noopener,noreferrer"))
                        }
                        className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm capitalize text-muted data-[selected=true]:bg-secondary/10 data-[selected=true]:text-foreground"
                      >
                        <CornerDownLeft className="h-4 w-4" />
                        {key}
                      </Command.Item>
                    ))}
                  </Command.Group>
                </Command.List>
              </Command>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </CommandPaletteContext.Provider>
  );
}
