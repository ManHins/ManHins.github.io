const STORAGE_KEY = 'manhins-mono-mode'

export function useMonoMode() {
  const mono = useState<boolean>('site-mono-mode', () => false)
  const ready = useState<boolean>('site-mono-ready', () => false)

  function applyClass(value: boolean) {
    if (!import.meta.client) return
    document.documentElement.classList.toggle('is-mono', value)
  }

  function init() {
    if (!import.meta.client || ready.value) return
    ready.value = true
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      mono.value = saved === '1'
    } catch {
      mono.value = false
    }
    applyClass(mono.value)
  }

  function toggle() {
    mono.value = !mono.value
    applyClass(mono.value)
    if (import.meta.client) {
      try {
        window.localStorage.setItem(STORAGE_KEY, mono.value ? '1' : '0')
      } catch {
        // Ignore storage errors in private browsing modes.
      }
    }
  }

  return { mono, init, toggle }
}
