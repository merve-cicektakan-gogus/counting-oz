export const PRESETS = [
  { id: 'preset-confetti',  label: 'Confetti',  bg: 'linear-gradient(135deg, #f43f5e 0%, #fb923c 50%, #f59e0b 100%)' },
  { id: 'preset-balloons',  label: 'Balloons',  bg: 'linear-gradient(135deg, #a78bfa 0%, #ec4899 100%)' },
  { id: 'preset-roses',     label: 'Roses',     bg: 'linear-gradient(135deg, #fb7185 0%, #be123c 100%)' },
  { id: 'preset-bokeh',     label: 'Bokeh',     bg: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)' },
  { id: 'preset-stars',     label: 'Stars',     bg: 'linear-gradient(135deg, #1e1b4b 0%, #4c1d95 100%)' },
  { id: 'preset-cherry',    label: 'Blossom',   bg: 'linear-gradient(135deg, #fce7f3 0%, #f9a8d4 100%)' },
  { id: 'preset-ocean',     label: 'Ocean',     bg: 'linear-gradient(135deg, #0ea5e9 0%, #0c4a6e 100%)' },
  { id: 'preset-fireworks', label: 'Fireworks', bg: 'linear-gradient(135deg, #18181b 0%, #3f3f46 100%)' },
  { id: 'preset-forest',    label: 'Forest',    bg: 'linear-gradient(135deg, #166534 0%, #4ade80 100%)' },
  { id: 'preset-sunset',    label: 'Sunset',    bg: 'linear-gradient(135deg, #f97316 0%, #8b5cf6 100%)' },
  { id: 'preset-midnight',  label: 'Midnight',  bg: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)' },
  { id: 'preset-gold',      label: 'Gold',      bg: 'linear-gradient(135deg, #92400e 0%, #fbbf24 100%)' },
]

export function getBackgroundSrc(cardBackground) {
  if (!cardBackground) return null
  if (cardBackground.startsWith('data:')) return `url(${cardBackground})`
  const preset = PRESETS.find((p) => p.id === cardBackground)
  return preset ? preset.bg : null
}
