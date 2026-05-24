const ZALGO_MARKS = [
  "̍","̎","̄","̅","̿","̑","̆","̐",
  "͒","͗","͑","̇","̈","̊","͂","̓",
  "̈́","͊","͋","͌","̃","̂","̌","͐",
  "̀","́","̋","̏","̒","̓","̔","̽",
  "̉","ͣ","ͤ","ͥ","ͦ","ͧ","ͨ","ͩ",
];

function zalgoChar(c: string, intensity: number) {
  let out = c;
  const n = Math.floor(intensity * (1 + Math.random() * 3));
  for (let i = 0; i < n; i++) {
    out += ZALGO_MARKS[Math.floor(Math.random() * ZALGO_MARKS.length)];
  }
  return out;
}

/**
 * Lightly corrupts a string based on a 0-100 burnout level.
 * Below 60: returns input unchanged.
 * 60-80: occasional zalgo on a few chars.
 * 80-100: more zalgo + random word swaps with cursed corp-speak.
 */
export function corruptText(input: string, burnout: number): string {
  if (burnout < 60) return input;
  const intensity = Math.min(1, (burnout - 60) / 40);

  if (Math.random() < 0.4 + intensity * 0.4) {
    const out: string[] = [];
    for (const ch of input) {
      if (/\s/.test(ch)) out.push(ch);
      else if (Math.random() < 0.15 + intensity * 0.45) out.push(zalgoChar(ch, intensity));
      else out.push(ch);
    }
    return out.join("");
  }

  if (burnout > 80 && Math.random() < 0.3) {
    const swaps = [
      ["sync", "s̷y̴n̴c̷"],
      ["family", "f̷a̴m̴i̷l̷y̴"],
      ["leverage", "l̸e̵v̷e̶r̸a̷g̷e̵"],
      ["circle back", "c̵i̵r̷c̴l̵e̷ b̶a̷c̵k̴"],
    ];
    let out = input;
    for (const [from, to] of swaps) if (Math.random() < 0.5) out = out.replaceAll(from!, to!);
    return out;
  }

  return input;
}

const EXISTENTIAL_LINES = [
  "what is the point. of any of this.",
  "the standup repeats. forever. amen.",
  "$ sudo escape",
  "the ceiling tile speaks. it says 'sprint'.",
  "you cannot recall your last weekend.",
  "the coffee pot has a name. it is yours.",
  "your jira tickets file themselves now.",
  "the cat is the most lucid one here.",
];

export function pickExistentialLine() {
  return EXISTENTIAL_LINES[Math.floor(Math.random() * EXISTENTIAL_LINES.length)]!;
}
