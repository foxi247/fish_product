'use client'

import AdminSidebar from '@/components/admin/AdminSidebar'
import { useTheme } from 'next-themes'
import { Moon, Sun, Bell } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import { usePathname } from 'next/navigation'

const PAGE_TITLES: Record<string, { ru: string; en: string }> = {
  '/admin': { ru: 'Дашборд', en: 'Dashboard' },
  '/admin/orders': { ru: 'Заказы', en: 'Orders' },
  '/admin/products': { ru: 'Товары', en: 'Products' },
  '/admin/customers': { ru: 'Клиенты', en: 'Customers' },
  '/admin/promotions': { ru: 'Акции', en: 'Promotions' },
  '/admin/ai-settings': { ru: 'AI Настройки', en: 'AI Settings' },
  '/admin/settings': { ru: 'Настройки', en: 'Settings' },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme()
  const { locale, setLocale } = useAppStore()
  const pathname = usePathname()

  const pageTitle = PAGE_TITLES[pathname] || { ru: 'Панель управления', en: 'Control Panel' }
  const title = locale === 'ru' ? pageTitle.ru : pageTitle.en

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      <AdminSidebar />

      <div className="flex-1 ml-60 transition-all duration-300">
        {/* Topbar */}
        <header className="sticky top-0 z-10 h-16 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between px-6 flex-shrink-0">
          <h1 className="font-semibold text-gray-900 dark:text-white">{title}</h1>

          <div className="flex items-center gap-2">
            {/* Real-time indicator */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-brand-600 bg-brand-50 dark:bg-brand-900/20 px-3 py-1.5 rounded-lg">
              <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-pulse" />
              {locale === 'ru' ? 'Live' : 'Live'}
            </div>

            <button className="relative p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <button
              onClick={() => setLocale(locale === 'ru' ? 'en' : 'ru')}
              className="px-2.5 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 text-xs font-medium transition-colors"
            >
              {locale === 'ru' ? 'EN' : 'RU'}
            </button>

            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}
