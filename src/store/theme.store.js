import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/** @type {import('zustand').UseBoundStore<import('zustand').StoreApi<{ theme: import('@/types/theme.types').ThemeMode, setTheme: (theme: import('@/types/theme.types').ThemeMode) => void }>>} */
export const useThemeStore = create(
  persist(
    (set) => ({
      theme: 'dark',
      setTheme: (theme) => set({ theme }),
    }),
    { name: 'forge-theme' },
  ),
)
