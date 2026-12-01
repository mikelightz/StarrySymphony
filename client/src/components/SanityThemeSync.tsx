import { useEffect } from 'react'
import { useSanityQuery } from '@/hooks/useSanity'

function hexToHslChannels(hex: string): string | null {
  const clean = hex.trim().replace(/^#/, '')
  const fullHex =
    clean.length === 3
      ? clean
        .split('')
        .map((ch) => ch + ch)
        .join('')
      : clean

  if (!/^[0-9a-fA-F]{6}$/.test(fullHex)) return null

  const r = parseInt(fullHex.slice(0, 2), 16) / 255
  const g = parseInt(fullHex.slice(2, 4), 16) / 255
  const b = parseInt(fullHex.slice(4, 6), 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const delta = max - min

  let h = 0
  if (delta !== 0) {
    if (max === r) h = ((g - b) / delta) % 6
    else if (max === g) h = (b - r) / delta + 2
    else h = (r - g) / delta + 4
    h = Math.round(h * 60)
    if (h < 0) h += 360
  }

  const l = (max + min) / 2
  const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1))

  return `${h} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`
}

const PALETTE_VAR_MAP: Record<string, string> = {
  verde: '--verde',
  dune: '--dune',
  cloth: '--cloth',
  clay: '--clay',
  terracota: '--terracota',
  espresso: '--espresso',
}

export function SanityThemeSync() {
  const { data: settings } = useSanityQuery<any>(`*[_type == "siteSettings"][0]`)

  useEffect(() => {
    const brandColors = settings?.brandColors
    if (!brandColors) return

    const root = document.documentElement

    // Sync base palette tokens in H S% L% format so semantic vars & .dark inherit them cleanly
    for (const [field, cssVar] of Object.entries(PALETTE_VAR_MAP)) {
      const raw = brandColors[field]
      if (typeof raw !== 'string' || !raw.trim()) continue
      const channels = raw.trim().startsWith('#') ? hexToHslChannels(raw) : raw.trim()
      if (channels) root.style.setProperty(cssVar, channels)
    }

    // Optional overrides for foreground/background if explicitly set as hex
    if (typeof brandColors.foreground === 'string' && brandColors.foreground.trim()) {
      const fg = brandColors.foreground.trim().startsWith('#')
        ? hexToHslChannels(brandColors.foreground)
        : brandColors.foreground.trim()
      if (fg) {
        root.style.setProperty('--foreground', fg)
        root.style.setProperty('--casa', fg)
      }
    }

    if (typeof brandColors.background === 'string' && brandColors.background.trim()) {
      const bg = brandColors.background.trim().startsWith('#')
        ? hexToHslChannels(brandColors.background)
        : brandColors.background.trim()
      if (bg) {
        root.style.setProperty('--background', bg)
        root.style.setProperty('--nude', bg)
      }
    }
  }, [settings])

  return null
}