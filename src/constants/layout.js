import { Monitor, FolderTree, Code2, Terminal } from 'lucide-react'

export const WORKSPACE_TABS = [
  { id: 'preview', label: 'Preview', icon: Monitor },
  { id: 'files', label: 'Files', icon: FolderTree },
  { id: 'code', label: 'Code', icon: Code2 },
  { id: 'console', label: 'Console', icon: Terminal },
]

export const SIDEBAR_WIDTH = {
  expanded: 260,
  collapsed: 64,
}
