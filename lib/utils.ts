import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function clamp(n: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, n));
}

export function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

export function weightedPick<T extends { weight?: number }>(
  arr: readonly T[]
): T {
  const total = arr.reduce((s, x) => s + (x.weight ?? 1), 0);
  let r = Math.random() * total;
  for (const x of arr) {
    r -= x.weight ?? 1;
    if (r <= 0) return x;
  }
  return arr[arr.length - 1]!;
}

export function fmtMoney(n: number) {
  return "$" + n.toLocaleString("en-US");
}
