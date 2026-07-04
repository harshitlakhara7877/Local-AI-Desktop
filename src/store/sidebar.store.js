import { create } from 'zustand'

export const useSidebarStore = create((set) => ({
  isCollapsed: false,
  isMobileOpen: false,
  activeNavId: 'new-chat',
  activeProjectId: null,
  searchQuery: '',
  isSearchFocused: false,

  toggle: () => set((s) => ({ isCollapsed: !s.isCollapsed })),
  setCollapsed: (isCollapsed) => set({ isCollapsed }),
  setMobileOpen: (isMobileOpen) => set({ isMobileOpen }),
  setActiveNavId: (activeNavId) => set({ activeNavId }),
  setActiveProjectId: (activeProjectId) => set({ activeProjectId }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSearchFocused: (isSearchFocused) => set({ isSearchFocused }),
}))
