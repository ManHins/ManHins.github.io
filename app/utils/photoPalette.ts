export function resolveAssetSrc(baseURL: string, src: string): string {
  if (/^https?:\/\//i.test(src) || src.startsWith('data:') || src.startsWith('blob:')) {
    return src
  }
  const normalizedBase = baseURL.endsWith('/') ? baseURL : `${baseURL}/`
  const normalizedSrc = src.startsWith('/') ? src.slice(1) : src
  return normalizedBase + normalizedSrc
}

const paletteCache = new Map<string, string[]>()

function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('').toUpperCase()
}

function colorDistance(a: [number, number, number], b: [number, number, number]): number {
  const dr = a[0] - b[0]
  const dg = a[1] - b[1]
  const db = a[2] - b[2]
  return Math.sqrt(dr * dr + dg * dg + db * db)
}

function extractFromCanvas(img: HTMLImageElement, count = 4): string[] {
  const canvas = document.createElement('canvas')
  const size = 48
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return []
  ctx.drawImage(img, 0, 0, size, size)
  const { data } = ctx.getImageData(0, 0, size, size)

  const buckets = new Map<string, { r: number, g: number, b: number, count: number }>()
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3] ?? 255
    if (a < 180) continue
    const r = data[i] ?? 0
    const g = data[i + 1] ?? 0
    const b = data[i + 2] ?? 0
    const key = `${r >> 5}-${g >> 5}-${b >> 5}`
    const prev = buckets.get(key)
    if (prev) {
      prev.r += r
      prev.g += g
      prev.b += b
      prev.count += 1
    } else {
      buckets.set(key, { r, g, b, count: 1 })
    }
  }

  const sorted = [...buckets.values()]
    .map(b => ({
      rgb: [b.r / b.count, b.g / b.count, b.b / b.count] as [number, number, number],
      count: b.count
    }))
    .sort((a, b) => b.count - a.count)

  const picked: [number, number, number][] = []
  for (const item of sorted) {
    if (picked.length >= count) break
    if (picked.every(existing => colorDistance(existing, item.rgb) > 46)) {
      picked.push(item.rgb)
    }
  }
  for (const item of sorted) {
    if (picked.length >= count) break
    if (picked.every(existing => colorDistance(existing, item.rgb) > 20)) {
      picked.push(item.rgb)
    }
  }

  return picked
    .sort((a, b) => (a[0] * 0.299 + a[1] * 0.587 + a[2] * 0.114) - (b[0] * 0.299 + b[1] * 0.587 + b[2] * 0.114))
    .map(([r, g, b]) => rgbToHex(r, g, b))
}

export async function extractImagePalette(src: string, fallback: string[] = []): Promise<string[]> {
  if (!import.meta.client) return fallback
  const cached = paletteCache.get(src)
  if (cached) return cached

  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      try {
        const colors = extractFromCanvas(img, 4)
        const result = colors.length >= 2 ? colors : fallback
        if (result.length) paletteCache.set(src, result)
        resolve(result)
      } catch {
        resolve(fallback)
      }
    }
    img.onerror = () => resolve(fallback)
    img.src = src
  })
}
