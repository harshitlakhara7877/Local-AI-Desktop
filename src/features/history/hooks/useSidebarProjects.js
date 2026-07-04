import { useMemo } from 'react'
import { MOCK_PROJECTS } from '../data/mockProjects'

/**
 * @param {string} query
 */
export function useSidebarProjects(query = '') {
  return useMemo(() => {
    const normalized = query.trim().toLowerCase()

    const filtered = normalized
      ? MOCK_PROJECTS.filter(
          (p) =>
            p.name.toLowerCase().includes(normalized) ||
            p.description.toLowerCase().includes(normalized),
        )
      : MOCK_PROJECTS

    const pinned = filtered.filter((p) => p.pinned)
    const recent = filtered.filter((p) => !p.pinned && p.section === 'recent')
    const history = filtered.filter((p) => !p.pinned && p.section === 'history')

    return { pinned, recent, history, hasResults: filtered.length > 0 }
  }, [query])
}
