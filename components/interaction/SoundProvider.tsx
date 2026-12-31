"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

type SoundKind = "hover" | "click" | "confirm";

interface SoundContextValue {
  enabled: boolean;
  toggle: () => void;
  play: (kind: SoundKind) => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);

const STORAGE_KEY = "yoru:sound-enabled";

type AudioContextCtor = typeof AudioContext;

function getAudioContextCtor(): AudioContextCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    AudioContext?: AudioContextCtor;
    webkitAudioContext?: AudioContextCtor;
  };
  return w.AudioContext ?? w.webkitAudioContext ?? null;
}

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const enabledRef = useRef(false);
  const contextRef = useRef<AudioContext | null>(null);

  const ensureContext = useCallback(() => {
    if (contextRef.current) {
      if (contextRef.current.state === "suspended") {
        contextRef.current.resume().catch(() => {});
      }
      return contextRef.current;
    }
    const Ctor = getAudioContextCtor();
    if (!Ctor) return null;
    try {
      contextRef.current = new Ctor();
    } catch {
      return null;
    }
    return contextRef.current;
  }, []);

  const play = useCallback((kind: SoundKind) => {
    if (!enabledRef.current) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (kind === "hover") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(1320, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.045);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.013, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    } else if (kind === "click") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.07);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.02, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(392, now);
      osc.frequency.exponentialRampToValueAtTime(587, now + 0.1);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.018, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    }

    osc.connect(gain);
    gain.connect(ctx.destination);
    const end = kind === "confirm" ? 0.18 : 0.1;
    osc.start(now);
    osc.stop(now + end);
  }, [ensureContext]);

  // Restore preference silently. Audio context is only created on a gesture.
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) === "1";
      if (stored) {
        enabledRef.current = true;
        setEnabled(true);
      }
    } catch {
      // Storage unavailable — sound stays off.
    }
  }, []);

  const toggle = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
    } catch {
      // ignore
    }
    if (next) {
      ensureContext();
      play("confirm");
    }
  }, [ensureContext, play]);

  // Global, very quiet feedback for links and controls.
  useEffect(() => {
    if (!enabled) return;

    const onPointerOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const control = target?.closest?.(
        "a, button, [role='button'], [data-sound]"
      );
      if (!control) return;
      if (
        event.relatedTarget instanceof Node &&
        control.contains(event.relatedTarget)
      ) {
        return;
      }
      if (control.getAttribute("aria-disabled") === "true") return;
      play("hover");
    };

    const onClick = (event: MouseEvent) => {
      if (!enabledRef.current) return;
      const target = event.target as Element | null;
      if (target?.closest?.("a, button, [role='button'], [data-sound]")) {
        play("click");
      }
    };

    document.addEventListener("pointerover", onPointerOver, {
      passive: true,
    });
    document.addEventListener("click", onClick, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("click", onClick);
    };
  }, [enabled, play]);

  const value = useMemo(
    () => ({ enabled, toggle, play }),
    [enabled, toggle, play]
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useSound() {
  return useContext(SoundContext);
}

export function SoundToggle({ className }: { className?: string }) {
  const context = useSound();
  if (!context) return null;

  return (
    <button
      type="button"
      onClick={context.toggle}
      aria-pressed={context.enabled}
      aria-label={
        context.enabled
          ? "Turn interface sound off"
          : "Turn interface sound on"
      }
      data-cursor="hover"
      className={cn(
        "group inline-flex items-center gap-2 text-label tracking-[0.14em] text-mist/70 transition-colors duration-300 hover:text-paper",
        className
      )}
    >
      {context.enabled ? (
        <Volume2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <VolumeX className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
      )}
      <span>Sound {context.enabled ? "on" : "off"}</span>
    </button>
  );
}
