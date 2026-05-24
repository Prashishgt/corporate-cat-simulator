"use client";
import { motion, useDragControls } from "framer-motion";
import { Minus, Square, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useWM, type WindowState } from "@/lib/wm/store";
import { cn } from "@/lib/utils";

interface Props {
  state: WindowState;
  children: React.ReactNode;
}

export function Window({ state, children }: Props) {
  const focusZ = useWM((s) => s.focusZ);
  const focus = useWM((s) => s.focus);
  const close = useWM((s) => s.close);
  const minimize = useWM((s) => s.minimize);
  const toggleMax = useWM((s) => s.toggleMax);
  const move = useWM((s) => s.move);
  const resize = useWM((s) => s.resize);

  const focused = state.z === focusZ;
  const controls = useDragControls();
  const ref = useRef<HTMLDivElement>(null);
  const [resizing, setResizing] = useState(false);

  // resize handler
  useEffect(() => {
    if (!resizing) return;
    function onMove(e: MouseEvent) {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const w = Math.max(280, e.clientX - rect.left);
      const h = Math.max(180, e.clientY - rect.top);
      resize(state.id, w, h);
    }
    function onUp() {
      setResizing(false);
    }
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [resizing, state.id, resize]);

  if (state.minimized) return null;

  return (
    <motion.div
      ref={ref}
      layout="position"
      initial={{ opacity: 0, scale: 0.96, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      drag={!state.maximized}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      onDragEnd={(_, info) => {
        const nx = state.x + info.offset.x;
        const ny = Math.max(0, state.y + info.offset.y);
        move(state.id, nx, ny);
      }}
      onMouseDown={() => focus(state.id)}
      style={{
        width: state.w,
        height: state.h,
        x: state.x,
        y: state.y,
        zIndex: state.z,
      }}
      className={cn(
        "absolute panel overflow-hidden flex flex-col",
        focused ? "shadow-glow" : "shadow-md opacity-95"
      )}
    >
      {/* Title bar */}
      <div
        onPointerDown={(e) => {
          if (!state.maximized) controls.start(e);
        }}
        onDoubleClick={() => toggleMax(state.id)}
        className={cn(
          "select-none flex items-center gap-2 px-3 h-9 border-b border-white/5 cursor-grab active:cursor-grabbing",
          focused ? "bg-white/[0.04]" : "bg-white/[0.015]"
        )}
      >
        <span className="text-base leading-none">{state.icon}</span>
        <span className={cn("text-xs font-medium truncate", focused ? "text-ink" : "text-muted")}>
          {state.title}
        </span>
        <div className="ml-auto flex items-center gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              minimize(state.id);
            }}
            className="grid h-6 w-6 place-items-center rounded-md hover:bg-white/10 text-muted hover:text-ink"
            title="Minimize"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleMax(state.id);
            }}
            className="grid h-6 w-6 place-items-center rounded-md hover:bg-white/10 text-muted hover:text-ink"
            title="Maximize"
          >
            <Square className="h-3 w-3" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              close(state.id);
            }}
            className="grid h-6 w-6 place-items-center rounded-md hover:bg-danger/30 text-muted hover:text-ink"
            title="Close"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 overflow-auto">{children}</div>

      {/* Resize handle */}
      {!state.maximized && (
        <div
          onMouseDown={(e) => {
            e.stopPropagation();
            setResizing(true);
          }}
          className="absolute bottom-0 right-0 h-3.5 w-3.5 cursor-nwse-resize"
          style={{
            background:
              "linear-gradient(135deg, transparent 50%, hsl(var(--muted) / 0.5) 50%)",
          }}
        />
      )}
    </motion.div>
  );
}
