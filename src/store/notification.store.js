import { create } from 'zustand'

export const useNotificationStore = create((set) => ({
  notifications: [],
  add: (notification) =>
    set((s) => ({
      notifications: [...s.notifications, { id: crypto.randomUUID(), ...notification }],
    })),
  remove: (id) =>
    set((s) => ({
      notifications: s.notifications.filter((n) => n.id !== id),
    })),
  clear: () => set({ notifications: [] }),
}))
