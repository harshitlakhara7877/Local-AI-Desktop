import { create } from 'zustand'

export const useWorkspaceStore = create((set) => ({
  activeTab: 'preview',
  isWorkspaceOpen: true,
  currentProject: null,
  generatedFiles: [],
  previewData: { url: null, status: 'empty' },
  consoleLogs: [],

  setActiveTab: (activeTab) => set({ activeTab }),
  setCurrentProject: (currentProject) => set({ currentProject }),
  setGeneratedFiles: (generatedFiles) => set({ generatedFiles }),
  setPreviewData: (previewData) => set({ previewData }),
  setConsoleLogs: (consoleLogs) => set({ consoleLogs }),
  toggleWorkspace: () => set((s) => ({ isWorkspaceOpen: !s.isWorkspaceOpen })),
  setWorkspaceOpen: (isWorkspaceOpen) => set({ isWorkspaceOpen }),
}))
