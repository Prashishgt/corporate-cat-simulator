"use client";
import { create } from "zustand";

export type WindowId = string;

export interface WindowBounds {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface WindowState extends WindowBounds {
  id: WindowId;
  appId: string;
  title: string;
  icon: string;
  z: number;
  minimized: boolean;
  maximized: boolean;
  preMaxBounds?: WindowBounds;
}

interface OpenOpts {
  title?: string;
  icon?: string;
  bounds?: Partial<WindowBounds>;
  singleton?: boolean;
}

interface WMState {
  windows: Record<WindowId, WindowState>;
  focusZ: number;
  startOpen: boolean;
  setStartOpen: (v: boolean) => void;
  open: (appId: string, opts?: OpenOpts) => WindowId;
  close: (id: WindowId) => void;
  focus: (id: WindowId) => void;
  minimize: (id: WindowId) => void;
  restore: (id: WindowId) => void;
  toggleMax: (id: WindowId) => void;
  move: (id: WindowId, x: number, y: number) => void;
  resize: (id: WindowId, w: number, h: number) => void;
  minimizeAll: () => void;
}

const DEFAULT_BOUNDS: WindowBounds = { x: 120, y: 80, w: 520, h: 380 };

function nextOffsetBounds(existing: WindowState[]): WindowBounds {
  const i = existing.length;
  return {
    x: DEFAULT_BOUNDS.x + ((i * 28) % 220),
    y: DEFAULT_BOUNDS.y + ((i * 24) % 160),
    w: DEFAULT_BOUNDS.w,
    h: DEFAULT_BOUNDS.h,
  };
}

export const useWM = create<WMState>((set, get) => ({
  windows: {},
  focusZ: 10,
  startOpen: false,

  setStartOpen: (v) => set({ startOpen: v }),

  open: (appId, opts) => {
    const s = get();
    if (opts?.singleton) {
      const existing = Object.values(s.windows).find((w) => w.appId === appId);
      if (existing) {
        get().restore(existing.id);
        get().focus(existing.id);
        return existing.id;
      }
    }
    const id = `${appId}-${Math.random().toString(36).slice(2, 8)}`;
    const offset = nextOffsetBounds(Object.values(s.windows));
    const bounds: WindowBounds = {
      ...offset,
      ...(opts?.bounds ?? {}),
    };
    const z = s.focusZ + 1;
    const w: WindowState = {
      id,
      appId,
      title: opts?.title ?? appId,
      icon: opts?.icon ?? "📦",
      ...bounds,
      z,
      minimized: false,
      maximized: false,
    };
    set({
      windows: { ...s.windows, [id]: w },
      focusZ: z,
    });
    return id;
  },

  close: (id) => {
    const s = get();
    const next = { ...s.windows };
    delete next[id];
    set({ windows: next });
  },

  focus: (id) => {
    const s = get();
    const w = s.windows[id];
    if (!w) return;
    if (w.z === s.focusZ && !w.minimized) return;
    const nz = s.focusZ + 1;
    set({
      windows: { ...s.windows, [id]: { ...w, z: nz, minimized: false } },
      focusZ: nz,
    });
  },

  minimize: (id) => {
    const s = get();
    const w = s.windows[id];
    if (!w) return;
    set({ windows: { ...s.windows, [id]: { ...w, minimized: true } } });
  },

  restore: (id) => {
    const s = get();
    const w = s.windows[id];
    if (!w) return;
    set({ windows: { ...s.windows, [id]: { ...w, minimized: false } } });
  },

  toggleMax: (id) => {
    const s = get();
    const w = s.windows[id];
    if (!w) return;
    if (w.maximized && w.preMaxBounds) {
      const { preMaxBounds, ...rest } = w;
      set({
        windows: {
          ...s.windows,
          [id]: { ...rest, ...preMaxBounds, maximized: false },
        },
      });
    } else {
      const preMaxBounds: WindowBounds = { x: w.x, y: w.y, w: w.w, h: w.h };
      const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
      const vh = typeof window !== "undefined" ? window.innerHeight : 900;
      set({
        windows: {
          ...s.windows,
          [id]: {
            ...w,
            preMaxBounds,
            x: 8,
            y: 8,
            w: vw - 16,
            h: vh - 64,
            maximized: true,
          },
        },
      });
    }
  },

  move: (id, x, y) => {
    const s = get();
    const w = s.windows[id];
    if (!w) return;
    set({ windows: { ...s.windows, [id]: { ...w, x, y } } });
  },

  resize: (id, w, h) => {
    const s = get();
    const win = s.windows[id];
    if (!win) return;
    set({ windows: { ...s.windows, [id]: { ...win, w, h } } });
  },

  minimizeAll: () => {
    const s = get();
    const next: Record<string, WindowState> = {};
    for (const [k, v] of Object.entries(s.windows)) {
      next[k] = { ...v, minimized: true };
    }
    set({ windows: next });
  },
}));
