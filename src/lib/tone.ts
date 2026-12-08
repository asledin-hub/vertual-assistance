export const toneStyles = {
  blue: {
    soft: "bg-[#edf1ff] text-[#3d5ff0]",
    solid: "bg-primary text-white",
    dot: "bg-primary",
    text: "text-[#3d5ff0]",
    ring: "ring-[#4b71fa]/25",
  },
  violet: {
    soft: "bg-[#f0ebff] text-[#7250e8]",
    solid: "bg-[#7250e8] text-white",
    dot: "bg-[#7250e8]",
    text: "text-[#7250e8]",
    ring: "ring-[#7250e8]/25",
  },
  mint: {
    soft: "bg-[#e8f9f1] text-[#2fa873]",
    solid: "bg-[#2fa873] text-white",
    dot: "bg-[#2fa873]",
    text: "text-[#2fa873]",
    ring: "ring-[#2fa873]/25",
  },
  amber: {
    soft: "bg-[#fdf4e3] text-[#b77c14]",
    solid: "bg-[#e0a63c] text-white",
    dot: "bg-[#e0a63c]",
    text: "text-[#b77c14]",
    ring: "ring-[#e0a63c]/25",
  },
  rose: {
    soft: "bg-[#feeceb] text-[#e0453a]",
    solid: "bg-[#e0453a] text-white",
    dot: "bg-[#e0453a]",
    text: "text-[#e0453a]",
    ring: "ring-[#e0453a]/25",
  },
  slate: {
    soft: "bg-[#f1f2f7] text-[#5c6580]",
    solid: "bg-[#5c6580] text-white",
    dot: "bg-[#8b93a8]",
    text: "text-[#5c6580]",
    ring: "ring-[#5c6580]/20",
  },
} as const;

export type Tone = keyof typeof toneStyles;

export const avatarStyles = {
  blue: "bg-[linear-gradient(140deg,#6f8dff,#3d5ff0)] text-white",
  violet: "bg-[linear-gradient(140deg,#a78bfa,#6d3fe8)] text-white",
  mint: "bg-[linear-gradient(140deg,#7ee2b8,#2fa873)] text-white",
  amber: "bg-[linear-gradient(140deg,#f7cf82,#d99a2b)] text-white",
  rose: "bg-[linear-gradient(140deg,#fca5a0,#e14a3f)] text-white",
  slate: "bg-[linear-gradient(140deg,#c3c9da,#7b849c)] text-white",
} as const;
