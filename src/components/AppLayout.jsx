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
  'focus-visible:ring-2 focus-visible:ring-slate-900/40 focus-visible:outline-none'

function AppLayout() {
  return (
    <div className="min-h-screen md:flex">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white md:flex md:flex-col md:p-4">
        <div className="px-2 pb-6">
          <h1 className="text-base font-semibold text-slate-900">
            English Learning Tracker
          </h1>
          <p className="mt-1 text-xs text-slate-500">Learn → Review → Progress</p>
        </div>

        <nav className="flex flex-col gap-1" aria-label="Main navigation">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${FOCUS_RING} ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>

        <p className="mt-auto px-2 pt-6 text-xs text-slate-400">
          Stored locally in this browser
        </p>
      </aside>

      {/* Mobile header */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur md:hidden">
        <h1 className="text-sm font-semibold text-slate-900">
          English Learning Tracker
        </h1>
      </header>

      <main className="w-full flex-1 px-4 py-6 pb-24 sm:px-6 md:px-8 md:pb-10">
        <div className="mx-auto w-full max-w-4xl">
          <Outlet />
        </div>
      </main>

      {/* Mobile bottom navigation */}
      <nav
        className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-5 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
        aria-label="Main navigation"
      >
        {NAV_ITEMS.map(({ to, shortLabel, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-2 text-[11px] font-medium transition-colors ${FOCUS_RING} ${
                isActive ? 'text-slate-900' : 'text-slate-500 hover:text-slate-700'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex h-7 w-11 items-center justify-center rounded-full transition-colors ${
                    isActive ? 'bg-slate-900 text-white' : ''
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span>{shortLabel}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

export default AppLayout
