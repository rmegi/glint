import { useEffect, useState } from 'react'

export type Theme = 'glass-light' | 'glass-dark' | 'shifters'

const themeStorageKey = 'stillframe-ui-theme'

const getSystemTheme = (): Theme => {
  if (typeof window === 'undefined') {
    return 'glass-light'
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'glass-dark' : 'glass-light'
}

const getInitialTheme = (): Theme => {
  if (typeof window === 'undefined') {
    return 'glass-light'
  }

  const storedTheme = window.localStorage.getItem(themeStorageKey)
  if (storedTheme === 'glass-light' || storedTheme === 'glass-dark' || storedTheme === 'shifters') {
    return storedTheme
  }

  if (storedTheme === 'industrial') {
    return 'shifters'
  }

  if (storedTheme === 'light') {
    return 'glass-light'
  }

  if (storedTheme === 'dark') {
    return 'glass-dark'
  }

  return getSystemTheme()
}

export const themeOptions: Array<{ value: Theme; label: string }> = [
  { value: 'glass-light', label: 'Glass Light' },
  { value: 'glass-dark', label: 'Glass Dark' },
  { value: 'shifters', label: 'Shifters' },
]

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    const rootElement = document.documentElement
    rootElement.dataset.theme = theme
    rootElement.classList.toggle('dark', theme !== 'glass-light')
    rootElement.style.colorScheme = theme === 'glass-light' ? 'light' : 'dark'
    window.localStorage.setItem(themeStorageKey, theme)
  }, [theme])

  return {
    theme,
    isShifters: theme === 'shifters',
    setTheme,
  }
}
