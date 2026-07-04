import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useSettingsStore = create(
  persist(
    (set) => ({
      autoScroll: true,
      showTimestamps: true,
      setAutoScroll: (autoScroll) => set({ autoScroll }),
      setShowTimestamps: (showTimestamps) => set({ showTimestamps }),
    }),
    { name: 'forge-settings' },
  ),
)
