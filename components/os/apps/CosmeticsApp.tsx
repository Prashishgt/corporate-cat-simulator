"use client";
import { useGame } from "@/lib/game/store";
import { COSMETICS, type CosmeticSlot } from "@/lib/game/cosmetics";
import { cn } from "@/lib/utils";

const SLOTS: { id: CosmeticSlot; label: string }[] = [
  { id: "hat", label: "Hat" },
  { id: "face", label: "Face" },
  { id: "neck", label: "Neck" },
  { id: "accessory", label: "Accessory" },
];

export function CosmeticsApp() {
  const unlocked = useGame((s) => s.cosmeticsUnlocked);
  const equipped = useGame((s) => s.cosmeticsEquipped);
  const equip = useGame((s) => s.equipCosmetic);

  return (
    <div className="h-full overflow-y-auto p-3">
      <div className="label mb-2">Wardrobe™</div>
      <div className="text-[11px] text-muted mb-3">
        unlocked {unlocked.length}/{COSMETICS.length} · click to equip · click again to remove
      </div>
      <div className="space-y-3">
        {SLOTS.map((s) => {
          const items = COSMETICS.filter((c) => c.slot === s.id);
          return (
            <div key={s.id}>
              <div className="text-[10px] uppercase tracking-wider text-muted mb-1.5">{s.label}</div>
              <div className="grid grid-cols-5 gap-1.5">
                {items.map((c) => {
                  const isUnlocked = unlocked.includes(c.id);
                  const isEquipped = equipped[s.id] === c.id;
                  return (
                    <button
                      key={c.id}
                      disabled={!isUnlocked}
                      onClick={() => equip(s.id, isEquipped ? null : c.id)}
                      title={isUnlocked ? c.name : c.hint}
                      className={cn(
                        "aspect-square flex flex-col items-center justify-center gap-0.5 rounded-md border text-center p-1",
                        isUnlocked ? "border-white/10 bg-white/[0.03] hover:bg-white/[0.07]" : "border-white/5 bg-white/[0.01] opacity-50 grayscale",
                        isEquipped && "border-accent/50 bg-accent/10 shadow-glow-soft"
                      )}
                    >
                      <span className="text-xl leading-none">{c.emoji}</span>
                      <span className="text-[9px] text-ink/80 truncate w-full">{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
