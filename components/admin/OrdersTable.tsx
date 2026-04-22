'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, ChevronDown, Search } from 'lucide-react'
import type { Order, OrderStatus } from '@/types'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import { formatCurrency, formatDateTime, getStatusColor, cn } from '@/lib/utils'
import Badge from '@/components/ui/Badge'
import Input from '@/components/ui/Input'
import Modal from '@/components/ui/Modal'

const STATUS_OPTIONS: OrderStatus[] = ['NEW', 'PROCESSING', 'READY', 'DELIVERED', 'CANCELLED']

interface OrdersTableProps {
  orders: Order[]
  onStatusChange?: (orderId: string, status: OrderStatus) => void
}

export default function OrdersTable({ orders, onStatusChange }: OrdersTableProps) {
  const { locale } = useAppStore()
  const tr = getTranslations(locale)
  const [search, setSearch] = useState('')
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [filterStatus, setFilterStatus] = useState<OrderStatus | 'ALL'>('ALL')

  const filtered = orders.filter((o) => {
    const matchSearch =
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      (o.customer?.name || o.guestName || '').toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'ALL' || o.status === filterStatus
    return matchSearch && matchStatus
  })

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
    <div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="flex-1">
          <Input
            placeholder={tr.admin.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            icon={<Search className="w-4 h-4" />}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(['ALL', ...STATUS_OPTIONS] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={cn(
                'px-3 py-2 rounded-xl text-xs font-medium transition-all',
                filterStatus === status
                  ? 'bg-ocean-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              )}
            >
              {status === 'ALL' ? (locale === 'ru' ? 'Все' : 'All') : getStatusLabel(status)}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-gray-100 dark:border-gray-800">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-900/50">
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                {tr.admin.orderNumber}
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                {tr.admin.customer}
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                {locale === 'ru' ? 'Источник' : 'Source'}
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                {tr.admin.amount}
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                {tr.admin.status}
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                {tr.admin.date}
              </th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-12 text-gray-400 text-sm">
                  {tr.admin.noData}
                </td>
              </tr>
            ) : (
              filtered.map((order, i) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="bg-white dark:bg-gray-950 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors"
                >
                  <td className="px-4 py-3 font-mono text-xs text-gray-600 dark:text-gray-400">
                    {order.orderNumber}
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {order.customer?.name || order.guestName || '—'}
                      </p>
                      <p className="text-xs text-gray-400">
                        {order.customer?.phone || order.guestPhone || ''}
                      </p>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span className="text-base" title={order.source || ''}>
                      {getSourceIcon(order.source)}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(order.totalAmount, locale)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="relative group">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer',
                          getStatusColor(order.status)
                        )}
                      >
                        {getStatusLabel(order.status)}
                        {onStatusChange && <ChevronDown className="w-3 h-3" />}
                      </span>
                      {onStatusChange && (
                        <div className="hidden group-hover:block absolute top-full left-0 mt-1 z-10 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl shadow-lg overflow-hidden min-w-36">
                          {STATUS_OPTIONS.map((s) => (
                            <button
                              key={s}
                              onClick={() => onStatusChange(order.id, s)}
                              className="block w-full text-left px-3 py-2 text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                            >
                              {getStatusLabel(s)}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-400 hidden md:table-cell">
                    {formatDateTime(order.createdAt, locale)}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Order detail modal */}
      <Modal
        open={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title={`${locale === 'ru' ? 'Заказ' : 'Order'} ${selectedOrder?.orderNumber}`}
        size="lg"
      >
        {selectedOrder && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">
                  {locale === 'ru' ? 'Клиент' : 'Customer'}
                </p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {selectedOrder.customer?.name || selectedOrder.guestName}
                </p>
                <p className="text-sm text-gray-500">
                  {selectedOrder.customer?.phone || selectedOrder.guestPhone}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">
                  {locale === 'ru' ? 'Доставка' : 'Delivery'}
                </p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {selectedOrder.deliveryType === 'DELIVERY'
                    ? locale === 'ru' ? 'Доставка' : 'Delivery'
                    : locale === 'ru' ? 'Самовывоз' : 'Pickup'}
                </p>
                {selectedOrder.address && (
                  <p className="text-sm text-gray-500">{selectedOrder.address}</p>
                )}
              </div>
            </div>

            <div>
              <p className="text-xs text-gray-500 mb-2">
                {locale === 'ru' ? 'Товары' : 'Items'}
              </p>
              <div className="space-y-2">
                {selectedOrder.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-800 rounded-xl"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.nameRu}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {locale === 'ru' ? item.product.nameRu : item.product.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {item.quantity} × {formatCurrency(item.price, locale)}
                      </p>
                    </div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">
                      {formatCurrency(item.price * item.quantity, locale)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
              <span className="font-semibold text-gray-900 dark:text-white">
                {locale === 'ru' ? 'Итого' : 'Total'}
              </span>
              <span className="text-xl font-bold text-ocean-600">
                {formatCurrency(selectedOrder.totalAmount, locale)}
              </span>
            </div>

            {selectedOrder.notes && (
              <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-100 dark:border-yellow-900/20 rounded-xl p-3">
                <p className="text-xs text-yellow-700 dark:text-yellow-400">
                  📝 {selectedOrder.notes}
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}
