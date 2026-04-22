'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  Tag,
  Settings,
  Bot,
  Fish,
  LogOut,
  ChevronLeft,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import { useState } from 'react'

const navItems = [
  { href: '/admin', icon: LayoutDashboard, labelKey: 'dashboard', exact: true },
  { href: '/admin/orders', icon: ShoppingCart, labelKey: 'orders' },
  { href: '/admin/products', icon: Package, labelKey: 'products' },
  { href: '/admin/customers', icon: Users, labelKey: 'customers' },
  { href: '/admin/promotions', icon: Tag, labelKey: 'promotions' },
  { href: '/admin/ai-settings', icon: Bot, labelKey: 'aiSettings' },
  { href: '/admin/settings', icon: Settings, labelKey: 'settings' },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const { locale } = useAppStore()
  const tr = getTranslations(locale)
  const [collapsed, setCollapsed] = useState(false)

  const isActive = (item: (typeof navItems)[0]) => {
    if (item.exact) return pathname === item.href
    return pathname.startsWith(item.href)
  }

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 bottom-0 z-20 bg-white dark:bg-gray-950 border-r border-gray-100 dark:border-gray-800',
        'flex flex-col transition-all duration-300',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-gray-100 dark:border-gray-800 flex-shrink-0">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-ocean-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <Fish className="w-4 h-4 text-white" />
          </div>
          {!collapsed && (
            <span className="font-bold text-gray-900 dark:text-white text-sm">
              РыбаРынок CRM
            </span>
          )}
        </Link>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            'ml-auto p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 transition-all',
            collapsed && 'rotate-180'
          )}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-2">
          {navItems.map((item) => {
            const active = isActive(item)
            const label = tr.admin[item.labelKey as keyof typeof tr.admin] as string
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  title={collapsed ? label : undefined}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                    active
                      ? 'bg-ocean-50 dark:bg-ocean-900/20 text-ocean-600 dark:text-ocean-400'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900 hover:text-gray-900 dark:hover:text-white'
                  )}
                >
                  <item.icon
                    className={cn(
                      'w-4 h-4 flex-shrink-0',
                      active ? 'text-ocean-600 dark:text-ocean-400' : ''
                    )}
                  />
                  {!collapsed && <span>{label}</span>}
                  {active && !collapsed && (
                    <span className="ml-auto w-1.5 h-1.5 bg-ocean-600 rounded-full" />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-gray-100 dark:border-gray-800">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-900 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          {!collapsed && (
            <span>{locale === 'ru' ? 'На сайт' : 'To website'}</span>
          )}
        </Link>
      </div>
    </aside>
  )
}
