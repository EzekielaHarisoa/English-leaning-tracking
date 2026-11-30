import {
  BookOpenCheck,
  LayoutDashboard,
  Library,
  Settings,
  TrendingUp,
} from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', shortLabel: 'Dashboard', icon: LayoutDashboard },
  { to: '/library', label: 'Library', shortLabel: 'Library', icon: Library },
  { to: '/review', label: 'Weekly Review', shortLabel: 'Review', icon: BookOpenCheck },
  { to: '/progress', label: 'Progress', shortLabel: 'Progress', icon: TrendingUp },
  { to: '/settings', label: 'Settings', shortLabel: 'Settings', icon: Settings },
]

const FOCUS_RING =
  'focus-visible:ring-2 focus-visible:ring-flare/40 focus-visible:outline-none'

const TODAY = new Date().toLocaleDateString('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

/** Brand pill, the way a study card labels itself. */
function BrandMark() {
  return (
    <span className="rounded-full border-2 border-ink bg-pink px-2.5 py-1 text-[11px] font-black tracking-[0.16em] text-ink">
      ELT
    </span>
  )
}

function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Brand band */}
      <header className="sticky top-0 z-20 border-b-2 border-ink bg-paper/95 backdrop-blur">
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 md:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <BrandMark />
            <h1 className="truncate text-sm font-black tracking-tight text-ink">
              English Learning Tracker
            </h1>
          </div>
          <p className="hidden text-[10px] font-bold tracking-[0.14em] text-muted uppercase sm:block">
            {TODAY}
          </p>
        </div>
      </header>

      <div className="flex flex-1 flex-col md:flex-row">
        {/* Desktop sections rail */}
        <aside className="hidden w-64 shrink-0 border-r-2 border-ink/10 px-3 py-5 md:block">
          <p className="px-2 pb-2 text-[10px] font-black tracking-[0.18em] text-muted uppercase">
            Sections
          </p>

          <nav className="flex flex-col gap-1" aria-label="Main navigation">
            {NAV_ITEMS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `rounded-full border-2 px-3 py-2 text-xs font-bold tracking-wide uppercase transition-colors ${FOCUS_RING} ${
                    isActive
                      ? 'border-ink bg-pink text-ink'
                      : 'border-transparent text-muted hover:border-ink/20 hover:bg-card hover:text-ink'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <p className="mt-6 border-t border-ink/15 px-2 pt-3 text-[10px] tracking-wide text-muted uppercase">
            Stored locally in this browser
          </p>
        </aside>

        <main className="w-full flex-1 px-4 py-6 pb-24 sm:px-6 md:px-8 md:pb-10">
          <div className="mx-auto w-full max-w-4xl">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile bottom navigation */}
      <nav
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t-2 border-ink bg-paper pb-[env(safe-area-inset-bottom)] md:hidden"
        aria-label="Main navigation"
      >
        {NAV_ITEMS.map(({ to, shortLabel, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 pt-2 pb-2 text-[11px] font-bold transition-colors ${FOCUS_RING} ${
                isActive ? 'text-flare' : 'text-muted hover:text-ink'
              }`
            }
          >
            <Icon size={18} aria-hidden="true" />
            <span>{shortLabel}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

export default AppLayout
