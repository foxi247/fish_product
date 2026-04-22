'use client'

import { useState } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import { MOCK_ORDERS } from '@/lib/mock-data'
import type { OrderStatus } from '@/types'
import OrdersTable from '@/components/admin/OrdersTable'
import { toast } from 'sonner'

export default function OrdersPage() {
  const { locale } = useAppStore()
  const tr = getTranslations(locale)
  const [orders, setOrders] = useState(MOCK_ORDERS)

  const handleStatusChange = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
      )
    )
    toast.success(
      locale === 'ru'
        ? `Статус заказа обновлён: ${tr.admin.orderStatus[status]}`
        : `Order status updated: ${tr.admin.orderStatus[status]}`
    )
  }

  return (
    <div>
      <OrdersTable orders={orders} onStatusChange={handleStatusChange} />
    </div>
  )
}
