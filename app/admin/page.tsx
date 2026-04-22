'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ShoppingCart,
  DollarSign,
  Users,
  TrendingUp,
  Package,
  ArrowUpRight,
} from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import { formatCurrency, formatDateTime, getStatusColor, cn } from '@/lib/utils'
import { MOCK_DASHBOARD_STATS, MOCK_ORDERS } from '@/lib/mock-data'
import type { Order, OrderStatus } from '@/types'
import StatsCard from '@/components/admin/StatsCard'
import Link from 'next/link'

export default function AdminDashboard() {
  const { locale } = useAppStore()
  const tr = getTranslations(locale)
  const [orders, setOrders] = useState(MOCK_ORDERS)
  const [newOrderFlash, setNewOrderFlash] = useState(false)

  // Simulate real-time new order appearing
  useEffect(() => {
    const timer = setTimeout(() => {
      const fakeOrder: Order = {
        id: 'live-1',
        orderNumber: 'FS-260422-LIVE',
        status: 'NEW',
        totalAmount: 2890,
        deliveryType: 'DELIVERY',
        address: 'ул. Садовая 5, кв. 12',
        notes: null,
        source: 'ai_chat',
        customerId: null,
        customer: null,
        guestName: 'Новый клиент 🎉',
        guestPhone: '+7 999 888-77-66',
        items: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      setOrders((prev) => [fakeOrder, ...prev])
      setNewOrderFlash(true)
      setTimeout(() => setNewOrderFlash(false), 3000)
    }, 5000)
    return () => clearTimeout(timer)
  }, [])

  const stats = MOCK_DASHBOARD_STATS

  const getStatusLabel = (status: string) => {
    const labels = tr.admin.orderStatus as Record<string, string>
    return labels[status] || status
  }

  const getSourceIcon = (source?: string | null) => {
    if (source === 'telegram') return '📨'
    if (source === 'whatsapp') return '💬'
    if (source === 'ai_chat') return '🤖'
    return '🌐'
  }

  return (
    <div className="space-y-6">
      {/* Live notification */}
      {newOrderFlash && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="bg-brand-600 text-white rounded-2xl p-4 flex items-center gap-3"
        >
          <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center animate-bounce">
            🎉
          </div>
          <div>
            <p className="font-semibold">
              {locale === 'ru' ? 'Новый заказ!' : 'New Order!'}
            </p>
            <p className="text-sm text-white/80">
              {locale === 'ru' ? 'AI-помощник только что оформил заказ от клиента' : 'AI assistant just placed an order from a customer'}
            </p>
          </div>
        </motion.div>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <StatsCard
          title={tr.admin.totalOrders}
          value={stats.totalOrders}
          change={12}
          changeLabel={locale === 'ru' ? 'vs прошлый месяц' : 'vs last month'}
          icon={<ShoppingCart className="w-5 h-5" />}
          color="ocean"
          index={0}
        />
        <StatsCard
          title={tr.admin.todayOrders}
          value={stats.todayOrders + (newOrderFlash ? 1 : 0)}
          change={8}
          changeLabel={locale === 'ru' ? 'vs вчера' : 'vs yesterday'}
          icon={<TrendingUp className="w-5 h-5" />}
          color="brand"
          index={1}
        />
        <StatsCard
          title={tr.admin.totalRevenue}
          value={formatCurrency(stats.totalRevenue, locale)}
          change={18}
          changeLabel={locale === 'ru' ? 'vs прошлый месяц' : 'vs last month'}
          icon={<DollarSign className="w-5 h-5" />}
          color="ocean"
          index={2}
        />
        <StatsCard
          title={tr.admin.todayRevenue}
          value={formatCurrency(stats.todayRevenue, locale)}
          change={5}
          icon={<DollarSign className="w-5 h-5" />}
          color="yellow"
          index={3}
        />
        <StatsCard
          title={tr.admin.customers_count}
          value={stats.totalCustomers}
          change={3}
          icon={<Users className="w-5 h-5" />}
          color="brand"
          index={4}
        />
        <StatsCard
          title={tr.admin.newCustomers}
          value={stats.newCustomers}
          change={2}
          icon={<Package className="w-5 h-5" />}
          color="ocean"
          index={5}
        />
      </div>

      {/* Orders by status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5"
      >
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
          {locale === 'ru' ? 'Статусы заказов' : 'Order Statuses'}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {stats.ordersByStatus.map(({ status, count }) => (
            <div
              key={status}
              className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-xl"
            >
              <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{count}</p>
              <span className={cn('text-xs px-2 py-0.5 rounded-md font-medium', getStatusColor(status))}>
                {getStatusLabel(status)}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recent orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden"
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
          <h3 className="font-semibold text-gray-900 dark:text-white">
            {tr.admin.recentOrders}
          </h3>
          <Link
            href="/admin/orders"
            className="flex items-center gap-1 text-sm text-ocean-600 hover:text-ocean-700 transition-colors"
          >
            {tr.common.viewAll} <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-gray-50 dark:divide-gray-800">
          {orders.slice(0, 5).map((order, i) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.05 }}
              className={cn(
                'flex items-center gap-4 px-5 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors',
                order.id === 'live-1' && 'bg-brand-50/50 dark:bg-brand-900/10 animate-pulse-slow'
              )}
            >
              <span className="text-lg">{getSourceIcon(order.source)}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {order.customer?.name || order.guestName}
                </p>
                <p className="text-xs text-gray-400 font-mono">{order.orderNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900 dark:text-white">
                  {formatCurrency(order.totalAmount, locale)}
                </p>
                <p className="text-xs text-gray-400">{formatDateTime(order.createdAt, locale)}</p>
              </div>
              <span className={cn('text-xs px-2 py-1 rounded-lg font-medium whitespace-nowrap', getStatusColor(order.status))}>
                {getStatusLabel(order.status)}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
