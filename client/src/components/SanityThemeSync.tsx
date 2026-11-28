import { useEffect } from 'react'
import { useSanityQuery } from '@/hooks/useSanity'

export function SanityThemeSync() {
  const { data: settings } = useSanityQuery<any>(`*[_id == "siteSettings"][0]`)

  useEffect(() => {
    if (settings?.brandColors) {
      const { background, foreground, primaryVerde, secondaryDune, terracota, cloth } = settings.brandColors
      const root = document.documentElement
      if (background) root.style.setProperty('--background', background)
      if (foreground) root.style.setProperty('--foreground', foreground)
      if (primaryVerde) root.style.setProperty('--verde', primaryVerde)
      if (secondaryDune) root.style.setProperty('--dune', secondaryDune)
      if (terracota) root.style.setProperty('--terracota', terracota)
      if (cloth) root.style.setProperty('--cloth', cloth)
    }
  }, [settings])

  return null
}
