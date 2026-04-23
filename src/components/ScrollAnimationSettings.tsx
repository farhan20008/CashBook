import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Switch } from "@/components/ui/switch";

type RevealStatus = {
  label: string;
  visible: boolean;
};

type ScrollAnimationContextValue = {
  animationsEnabled: boolean;
  setAnimationsEnabled: (enabled: boolean) => void;
  revealStatuses: Record<string, RevealStatus>;
  registerReveal: (id: string, status: RevealStatus) => void;
  unregisterReveal: (id: string) => void;
};

const ScrollAnimationContext = createContext<ScrollAnimationContextValue | null>(null);

const storageKey = "cashbook-scroll-animations-enabled";

export function ScrollAnimationProvider({ children }: { children: ReactNode }) {
  const [animationsEnabled, setAnimationsEnabledState] = useState(true);
  const [revealStatuses, setRevealStatuses] = useState<Record<string, RevealStatus>>({});

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    if (saved === "false") setAnimationsEnabledState(false);
  }, []);

  const setAnimationsEnabled = useCallback((enabled: boolean) => {
    setAnimationsEnabledState(enabled);
    window.localStorage.setItem(storageKey, String(enabled));
  }, []);

  const registerReveal = useCallback((id: string, status: RevealStatus) => {
    setRevealStatuses((current) => ({ ...current, [id]: status }));
  }, []);

  const unregisterReveal = useCallback((id: string) => {
    setRevealStatuses((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ animationsEnabled, setAnimationsEnabled, revealStatuses, registerReveal, unregisterReveal }),
    [animationsEnabled, registerReveal, revealStatuses, setAnimationsEnabled, unregisterReveal],
  );

  return <ScrollAnimationContext.Provider value={value}>{children}</ScrollAnimationContext.Provider>;
}

export function useScrollAnimationSettings() {
  const context = useContext(ScrollAnimationContext);
  if (!context) {
    throw new Error("useScrollAnimationSettings must be used within ScrollAnimationProvider");
  }
  return context;
}

export function ScrollAnimationControls() {
  const { animationsEnabled, setAnimationsEnabled } = useScrollAnimationSettings();

  return (
    <div className="fixed bottom-4 left-4 z-[60] rounded-2xl border border-border bg-popover/95 px-4 py-3 text-popover-foreground shadow-lg backdrop-blur-md">
      <label className="flex items-center gap-3 text-sm font-medium">
        <span>Scroll animations</span>
        <Switch
          checked={animationsEnabled}
          onCheckedChange={setAnimationsEnabled}
          aria-label="Enable scroll animations"
        />
      </label>
    </div>
  );
}

export function ScrollRevealDevOverlay() {
  const { revealStatuses } = useScrollAnimationSettings();
  const [showDevOverlay, setShowDevOverlay] = useState(false);
  const statuses = Object.entries(revealStatuses);
  const visibleCount = statuses.filter(([, status]) => status.visible).length;

  useEffect(() => {
    setShowDevOverlay(new URLSearchParams(window.location.search).get("debugScrollReveal") === "true");
  }, []);

  if (!showDevOverlay) return null;

  return (
    <aside className="fixed bottom-4 right-4 z-[60] w-72 rounded-2xl border border-border bg-popover/95 p-4 text-popover-foreground shadow-lg backdrop-blur-md" aria-label="ScrollReveal developer overlay">
      <div className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        <span>ScrollReveal dev</span>
        <span>{visibleCount}/{statuses.length} visible</span>
      </div>
      <div className="mt-3 max-h-52 space-y-2 overflow-y-auto pr-1">
        {statuses.map(([id, status]) => (
          <div key={id} className="flex items-center gap-2 text-xs">
            <span className={`h-2 w-2 shrink-0 rounded-full ${status.visible ? "bg-primary" : "bg-muted-foreground/40"}`} />
            <span className={status.visible ? "text-popover-foreground" : "text-muted-foreground"}>{status.label}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}