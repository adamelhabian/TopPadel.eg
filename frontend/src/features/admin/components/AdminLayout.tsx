import { useState, type ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  BarChart3,
  Bell,
  CalendarDays,
  CreditCard,
  ExternalLink,
  FileText,
  Landmark,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelRightClose,
  PanelRightOpen,
  Puzzle,
  Settings,
  Tag,
  Users,
  X,
} from 'lucide-react'
import { BrandLogo } from '../../../components/BrandLogo'
import { LanguageToggle } from '../../../components/LanguageToggle'
import { useLanguage } from '../../../context/language'
import { adminContent } from '../adminContent'

export type AdminDateRange = 'today' | 'week' | 'month'

interface AdminLayoutProps {
  title: string
  subtitle?: string
  dateRange?: AdminDateRange
  onDateRangeChange?: (range: AdminDateRange) => void
  pendingPaymentsCount?: number
  notificationsCount?: number
  children: ReactNode
}

export function AdminLayout({
  title,
  subtitle,
  dateRange = 'today',
  onDateRangeChange,
  pendingPaymentsCount = 2,
  notificationsCount = 6,
  children,
}: AdminLayoutProps) {
  const { lang } = useLanguage()
  const copy = adminContent[lang]
  const navigate = useNavigate()
  const isAr = lang === 'ar'
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [localRange, setLocalRange] = useState<AdminDateRange>(dateRange)

  const activeRange = onDateRangeChange ? dateRange : localRange
  const handleRangeChange = (next: AdminDateRange) => {
    if (onDateRangeChange) {
      onDateRangeChange(next)
    } else {
      setLocalRange(next)
    }
  }

  // Exact 10 core items from Stitch Admin shell (A5 intentionally excluded) + A11 Optional Modules
  const navItems = [
    { path: '/owner', label: copy.nav.overview, icon: LayoutDashboard, end: true },
    { path: '/owner/bookings', label: copy.nav.bookings, icon: FileText },
    { path: '/owner/calendar', label: copy.nav.calendar, icon: CalendarDays },
    {
      path: '/owner/payments',
      label: copy.nav.payments,
      icon: CreditCard,
      badge: pendingPaymentsCount,
    },
    { path: '/owner/customers', label: copy.nav.customers, icon: Users },
    { path: '/owner/pricing', label: copy.nav.pricing, icon: Tag },
    { path: '/owner/courts', label: copy.nav.courts, icon: Landmark },
    { path: '/owner/reports', label: copy.nav.reports, icon: BarChart3 },
    { path: '/owner/daily-reports', label: copy.nav.dailyReports, icon: FileText },
    { path: '/owner/settings', label: copy.nav.settings, icon: Settings },
    { path: '/owner/modules', label: copy.nav.modules, icon: Puzzle },
  ]

  const renderNavLinks = (onItemClick?: () => void, isCollapsed = false) => (
    <nav aria-label={copy.navLabel} className="flex-1 p-3 flex flex-col gap-1 overflow-y-auto">
      {navItems.map((item) => {
        const Icon = item.icon
        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            onClick={onItemClick}
            title={isCollapsed ? item.label : undefined}
            className={({ isActive }) =>
              `flex items-center ${
                isCollapsed ? 'justify-center px-2' : 'justify-between px-3'
              } gap-3 py-2 rounded-md font-label text-label-lg transition-colors duration-state-change ${
                isActive
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container-low'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      isActive ? 'text-light-on-primary' : 'text-light-on-surface-variant'
                    }`}
                    aria-hidden="true"
                  />
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </span>
                {!isCollapsed && item.badge && item.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full font-mono text-label-sm tabular-nums ${
                      isActive
                        ? 'bg-light-on-primary/20 text-light-on-primary'
                        : 'bg-light-warning-container text-light-on-warning-container'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </NavLink>
        )
      })}
    </nav>
  )

  return (
    <div className="min-h-screen w-full flex bg-light-surface text-light-on-surface font-body antialiased overflow-x-hidden">
      {/* Collapsible Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col min-h-screen shrink-0 bg-light-surface-container-lowest border-e border-light-outline-variant transition-all duration-200 sticky top-0 h-screen ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="p-4 border-b border-light-outline-variant flex items-center justify-between gap-2">
          {!collapsed && (
            <Link to="/owner" className="bg-light-surface-container-lowest py-1 px-1 rounded-md flex items-center">
              <BrandLogo imgClassName="h-9 w-auto object-contain" />
            </Link>
          )}
          <button
            type="button"
            aria-label={isAr ? (collapsed ? 'توسيع القائمة' : 'طي القائمة') : collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            onClick={() => setCollapsed((prev) => !prev)}
            className="w-9 h-9 rounded-md flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer mx-auto"
          >
            {collapsed ? (
              <PanelRightOpen className="w-5 h-5" aria-hidden="true" />
            ) : (
              <PanelRightClose className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {renderNavLinks(undefined, collapsed)}

        <div className="p-3 border-t border-light-outline-variant flex flex-col gap-1">
          <Link
            to="/home"
            title={collapsed ? copy.viewCustomerSite : undefined}
            className={`flex items-center ${
              collapsed ? 'justify-center px-2' : 'px-3'
            } gap-2 py-2 rounded-md font-label text-label-md text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary`}
          >
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            {!collapsed && <span>{copy.viewCustomerSite}</span>}
          </Link>
          <button
            type="button"
            title={collapsed ? copy.signOut : undefined}
            onClick={() => navigate('/owner/login')}
            className={`w-full flex items-center ${
              collapsed ? 'justify-center px-2' : 'px-3'
            } gap-2 py-2 rounded-md font-label text-label-md text-light-error hover:bg-light-error-container/40 cursor-pointer`}
          >
            <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
            {!collapsed && <span>{copy.signOut}</span>}
          </button>
        </div>
      </aside>

      {/* Main Shell Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Top Bar (Shell Parity with Stitch A1) */}
        <header className="sticky top-0 z-30 w-full bg-light-surface-container-lowest border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                aria-label={copy.openMenuAria}
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden w-10 h-10 shrink-0 rounded-md border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
              <Link to="/owner" className="lg:hidden shrink-0">
                <BrandLogo imgClassName="h-8 w-auto object-contain" />
              </Link>
              <div className="flex flex-col min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-headline text-title-lg sm:text-headline-md text-light-on-surface truncate">
                    {title}
                  </h1>
                  <span className="px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                    {isAr ? 'بيانات تجريبية • DEMO DATA' : 'DEMO DATA'}
                  </span>
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant truncate hidden sm:block">
                  {subtitle ?? (isAr ? 'الأربعاء، 16 ديسمبر 2026 • Court 1' : 'Wednesday, Dec 16, 2026 • Court 1')}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="hidden sm:inline-flex rounded-md border border-light-outline-variant bg-light-surface-container-low p-1 gap-1">
                {(
                  [
                    { key: 'today', label: isAr ? 'اليوم' : 'Today' },
                    { key: 'week', label: isAr ? 'الأسبوع' : 'Week' },
                    { key: 'month', label: isAr ? 'الشهر' : 'Month' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleRangeChange(item.key)}
                    className={`px-3 py-1 rounded-sm font-label text-label-md transition-colors cursor-pointer ${
                      activeRange === item.key
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                aria-label={isAr ? 'الإشعارات' : 'Notifications'}
                className="relative w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
              >
                <Bell className="w-5 h-5" aria-hidden="true" />
                {notificationsCount > 0 && (
                  <span className="absolute -top-1 -end-1 px-1.5 rounded-full bg-light-error text-light-on-error font-mono text-label-sm tabular-nums">
                    {notificationsCount}
                  </span>
                )}
              </button>

              <LanguageToggle />

              <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant">
                <div className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-sm">
                  {isAr ? 'م' : 'O'}
                </div>
                <span className="font-label text-label-md text-light-on-surface">
                  {copy.ownerRole}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-24 lg:pb-8 flex flex-col gap-6 min-w-0">
          {children}
        </main>
      </div>

      {/* Mobile Navigation Drawer */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-light-secondary/40"
            aria-hidden="true"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] min-h-screen bg-light-surface-container-lowest border-e border-light-outline-variant flex flex-col shadow-xl">
            <div className="p-4 border-b border-light-outline-variant flex items-center justify-between">
              <BrandLogo imgClassName="h-8 w-auto object-contain" />
              <button
                type="button"
                aria-label={copy.closeMenuAria}
                onClick={() => setSidebarOpen(false)}
                className="w-9 h-9 rounded-md flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            {renderNavLinks(() => setSidebarOpen(false), false)}
            <div className="p-3 border-t border-light-outline-variant flex flex-col gap-1">
              <Link
                to="/home"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-md font-label text-label-md text-light-on-surface-variant hover:bg-light-surface-container-low"
              >
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.viewCustomerSite}</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false)
                  navigate('/owner/login')
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-md font-label text-label-md text-light-error hover:bg-light-error-container/40 cursor-pointer"
              >
                <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.signOut}</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label={isAr ? 'التنقل السريع للجوال' : 'Mobile quick navigation'}
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-2 py-1 flex items-center justify-around"
      >
        <NavLink
          to="/owner"
          end
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 px-2 py-1 font-label text-label-sm ${
              isActive ? 'text-light-primary' : 'text-light-on-surface-variant'
            }`
          }
        >
          <LayoutDashboard className="w-5 h-5" aria-hidden="true" />
          <span>{copy.nav.overview}</span>
        </NavLink>
        <NavLink
          to="/owner/bookings"
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 px-2 py-1 font-label text-label-sm ${
              isActive ? 'text-light-primary' : 'text-light-on-surface-variant'
            }`
          }
        >
          <FileText className="w-5 h-5" aria-hidden="true" />
          <span>{copy.nav.bookings}</span>
        </NavLink>
        <NavLink
          to="/owner/payments"
          className={({ isActive }) =>
            `relative flex flex-col items-center gap-0.5 px-2 py-1 font-label text-label-sm ${
              isActive ? 'text-light-primary' : 'text-light-on-surface-variant'
            }`
          }
        >
          <CreditCard className="w-5 h-5" aria-hidden="true" />
          <span>{copy.nav.payments}</span>
          {pendingPaymentsCount > 0 && (
            <span className="absolute -top-0.5 end-0 px-1.5 rounded-full bg-light-warning text-light-on-warning font-mono text-label-sm tabular-nums">
              {pendingPaymentsCount}
            </span>
          )}
        </NavLink>
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="flex flex-col items-center gap-0.5 px-2 py-1 text-light-on-surface-variant font-label text-label-sm cursor-pointer"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
          <span>{isAr ? 'المزيد' : 'More'}</span>
        </button>
      </nav>
    </div>
  )
}
