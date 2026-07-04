import { SearchX } from 'lucide-react'
import { SidebarSection } from './SidebarSection'
import { SidebarProjectItem } from './SidebarProjectItem'

export function SidebarProjectList({
  pinned,
  recent,
  history,
  hasResults,
  isCollapsed,
  activeProjectId,
  searchQuery,
  onSelectProject,
}) {
  if (isCollapsed) {
    const all = [...pinned, ...recent, ...history].slice(0, 5)
    return (
      <div className="space-y-0.5 px-2">
        {all.map((project) => (
          <SidebarProjectItem
            key={project.id}
            project={project}
            isActive={activeProjectId === project.id}
            isCollapsed
            onSelect={onSelectProject}
          />
        ))}
      </div>
    )
  }

  if (!hasResults && searchQuery) {
    return (
      <div className="flex flex-col items-center gap-2 px-4 py-8 text-center">
        <SearchX className="h-8 w-8 text-muted" />
        <p className="text-sm text-muted-foreground">No projects found</p>
        <p className="text-xs text-muted">Try a different search term</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {pinned.length > 0 && (
        <SidebarSection title="Pinned">
          {pinned.map((project) => (
            <SidebarProjectItem
              key={project.id}
              project={project}
              isActive={activeProjectId === project.id}
              isCollapsed={false}
              onSelect={onSelectProject}
            />
          ))}
        </SidebarSection>
      )}

      {recent.length > 0 && (
        <SidebarSection title="Recent Projects">
          {recent.map((project) => (
            <SidebarProjectItem
              key={project.id}
              project={project}
              isActive={activeProjectId === project.id}
              isCollapsed={false}
              onSelect={onSelectProject}
            />
          ))}
        </SidebarSection>
      )}

      {history.length > 0 && (
        <SidebarSection title="History">
          {history.map((project) => (
            <SidebarProjectItem
              key={project.id}
              project={project}
              isActive={activeProjectId === project.id}
              isCollapsed={false}
              onSelect={onSelectProject}
            />
          ))}
        </SidebarSection>
      )}
    </div>
  )
}
