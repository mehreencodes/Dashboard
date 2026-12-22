import { useSyncExternalStore } from 'react'

const listeners = new Set()

const read = () => (document.documentElement.classList.contains('light') ? 'light' : 'dark')

const subscribe = (cb) => {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

function apply(theme) {
  document.documentElement.classList.toggle('light', theme === 'light')
  try {
    localStorage.setItem('bh-theme', theme)
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l())
}

export default function useTheme() {
  const theme = useSyncExternalStore(subscribe, read)
  return {
    theme,
    setTheme: apply,
    toggle: () => apply(theme === 'dark' ? 'light' : 'dark'),
  }
}