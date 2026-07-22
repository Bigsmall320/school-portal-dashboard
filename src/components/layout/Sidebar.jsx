import { NavLink } from 'react-router-dom'
import sidebarMenu from '../../data/sidebarMenu.js'
import { useState } from 'react'

// Left navigation rail. NavLink automatically applies an "active" state
// to the link whose `to` matches the current URL. Follows the theme:
// light panel in light mode, dark grey in dark mode.
export default function Sidebar() {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-surface">
      {/* Brand */}
      <div className="flex h-16 items-center gap-2 px-6">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground">
          S
        </span>
        <span className="text-lg font-semibold text-foreground">Student Portal</span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {sidebarMenu.map((item) => {
          const Icon = item.icon;

          if (item.children) {
            return (
              <div key={item.title}>
                <button
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                  onClick={() =>
                    setOpenMenu(
                      openMenu === item.title ? null : item.title
                    )
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5" />
                    <span>{item.title}</span>
                  </div>

                  <span>{openMenu === item.title ? "▲" : "▼"}</span>
                </button>

                {openMenu === item.title && (
                  <div className="mt-1 ml-8 flex flex-col space-y-1">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.path}
                        to={child.path}
                        className={({ isActive }) =>
                          [
                            "rounded-lg px-3 py-2 text-sm transition-colors",
                            isActive
                              ? "bg-primary text-primary-foreground"
                              : "text-muted hover:bg-surface-2 hover:text-foreground",
                          ].join(" ")
                        }
                      >
                        {child.title}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                [
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted hover:bg-surface-2 hover:text-foreground",
                ].join(" ")
              }
            >
              <Icon className="h-5 w-5" />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-border px-6 py-4 text-xs text-muted">
        Student Portal · v0.1.0
      </div>
    </aside>
  )
}
