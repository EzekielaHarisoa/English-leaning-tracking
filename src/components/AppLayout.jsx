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
  'focus-visible:ring-2 focus-visible:ring-bbc-red/50 focus-visible:outline-none'

const TODAY = new Date().toLocaleDateString('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

/** Three blocks, the way the broadcaster stamps its brand. */
function BrandMark() {
  return (
    <span className="flex gap-[2px]" aria-hidden="true">
      {['E', 'L', 'T'].map((letter) => (
        <span
          key={letter}
          className="flex size-6 items-center justify-center bg-white text-[11px] font-extrabold text-bbc-black"
        >
          {letter}
        </span>
      ))}
    </span>
  )
}

function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Brand band */}
      <header className="sticky top-0 z-20 bg-bbc-black">
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 md:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <BrandMark />
            <h1 className="truncate text-sm font-extrabold tracking-tight text-white">
              English Learning Tracker
            </h1>
          </div>
          <p className="hidden text-[11px] font-bold tracking-wide text-white/70 uppercase sm:block">
            {TODAY}
          </p>
        </div>
        <div className="h-1 bg-bbc-red" />
      </header>

      <div className="flex flex-1 flex-col md:flex-row">
        {/* Desktop sections rail */}
        <aside className="hidden w-64 shrink-0 border-r border-bbc-border md:block">
          <p className="border-b border-bbc-border px-4 py-2 text-[10px] font-bold tracking-wide text-bbc-muted uppercase">
            Sections
          </p>

          <nav className="flex flex-col" aria-label="Main navigation">
            {NAV_ITEMS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `border-l-4 px-4 py-3 text-sm font-bold tracking-wide uppercase transition-colors ${FOCUS_RING} ${
                    isActive
                      ? 'border-l-bbc-red bg-bbc-grey text-bbc-black'
                      : 'border-l-transparent text-bbc-black hover:border-l-bbc-black hover:bg-bbc-grey'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <p className="mt-6 border-t border-bbc-border px-4 py-3 text-[10px] tracking-wide text-bbc-muted uppercase">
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
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-bbc-border bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
        aria-label="Main navigation"
      >
        {NAV_ITEMS.map(({ to, shortLabel, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 border-t-2 pt-1.5 pb-2 text-[11px] font-bold transition-colors ${FOCUS_RING} ${
                isActive
                  ? 'border-t-bbc-red text-bbc-black'
                  : 'border-t-transparent text-bbc-muted hover:text-bbc-black'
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
