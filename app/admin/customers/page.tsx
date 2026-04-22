'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, User, Phone, Mail, ShoppingBag } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import { MOCK_ORDERS } from '@/lib/mock-data'
import { formatDateTime, formatCurrency } from '@/lib/utils'
import Input from '@/components/ui/Input'
import type { Customer } from '@/types'

// Build mock customers from orders
const MOCK_CUSTOMERS: Customer[] = [
  {
    id: '1',
    name: 'Иван Петров',
    phone: '+7 900 123-45-67',
    email: 'ivan@example.com',
    address: 'ул. Ленина 15, кв. 42',
    source: 'website',
    notes: 'Постоянный клиент, любит лосось',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Анна Сидорова',
    phone: '+7 911 234-56-78',
    email: null,
    address: null,
    source: 'telegram',
    notes: null,
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Михаил Волков',
    phone: '+7 922 345-67-89',
    email: 'mikhailvolk@gmail.com',
    address: 'пр. Мира 7, кв. 15',
    source: 'ai_chat',
    notes: 'Заказывает через AI-чат',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Елена Козлова',
    phone: '+7 933 456-78-90',
    email: 'elena.kozlova@mail.ru',
    address: 'ул. Садовая 33, кв. 7',
    source: 'whatsapp',
    notes: 'Предпочитает деликатесы',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

const SOURCE_LABELS: Record<string, string> = {
  website: '🌐 Сайт',
  telegram: '📨 Telegram',
  whatsapp: '💬 WhatsApp',
  ai_chat: '🤖 AI Chat',
}

export default function CustomersPage() {
  const { locale } = useAppStore()
  const tr = getTranslations(locale)
  const [search, setSearch] = useState('')
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)

  const filtered = MOCK_CUSTOMERS.filter((c) => {
    const q = search.toLowerCase()
    return (
      c.name.toLowerCase().includes(q) ||
      (c.phone || '').includes(q) ||
      (c.email || '').toLowerCase().includes(q)
    )
  })

  const customerOrders = selectedCustomer
    ? MOCK_ORDERS.filter((o) => o.customerId === selectedCustomer.id)
    : []

  return (
    <div className="space-y-5">
      <div className="flex gap-3">
        <div className="flex-1">
          <Input
            placeholder={tr.admin.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            icon={<Search className="w-4 h-4" />}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Customers list */}
        <div className="lg:col-span-2 space-y-3">
          {filtered.map((customer, i) => (
            <motion.div
              key={customer.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedCustomer(customer)}
              className={`bg-white dark:bg-gray-900 rounded-2xl border p-4 cursor-pointer transition-all hover:shadow-md ${
                selectedCustomer?.id === customer.id
                  ? 'border-ocean-500 ring-1 ring-ocean-500/20'
                  : 'border-gray-100 dark:border-gray-800'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-ocean-100 dark:bg-ocean-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-ocean-600 text-sm">
                    {customer.name.charAt(0)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {customer.name}
                    </p>
                    <span className="text-xs text-gray-400">
                      {SOURCE_LABELS[customer.source || 'website'] || customer.source}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                    {customer.phone && (
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {customer.phone}
                      </span>
                    )}
                    {customer.email && (
                      <span className="flex items-center gap-1">
                        <Mail className="w-3 h-3" /> {customer.email}
                      </span>
                    )}
                  </div>
                  {customer.notes && (
                    <p className="text-xs text-gray-400 mt-1.5 italic">{customer.notes}</p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <User className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p>{tr.admin.noData}</p>
            </div>
          )}
        </div>

        {/* Customer detail */}
        <div>
          {selectedCustomer ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 sticky top-24"
            >
              <div className="text-center mb-5">
                <div className="w-14 h-14 bg-ocean-100 dark:bg-ocean-900/30 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl font-bold text-ocean-600">
                    {selectedCustomer.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white">
                  {selectedCustomer.name}
                </h3>
                <p className="text-xs text-gray-400">
                  {locale === 'ru' ? 'Клиент с' : 'Customer since'}{' '}
                  {new Date(selectedCustomer.createdAt).toLocaleDateString()}
                </p>
              </div>

              <div className="space-y-3 mb-5">
                {selectedCustomer.phone && (
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700 dark:text-gray-300">{selectedCustomer.phone}</span>
                  </div>
                )}
                {selectedCustomer.email && (
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700 dark:text-gray-300">{selectedCustomer.email}</span>
                  </div>
                )}
              </div>

              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                  {locale === 'ru' ? 'История заказов' : 'Order history'}
                </p>
                {customerOrders.length === 0 ? (
                  <div className="text-center py-4 text-gray-400">
                    <ShoppingBag className="w-6 h-6 mx-auto mb-1 opacity-40" />
                    <p className="text-xs">{tr.admin.noData}</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {customerOrders.map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-gray-800 last:border-0"
                      >
                        <div>
                          <p className="text-xs font-mono text-gray-500">{order.orderNumber}</p>
                          <p className="text-xs text-gray-400">
                            {formatDateTime(order.createdAt, locale)}
                          </p>
                        </div>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">
                          {formatCurrency(order.totalAmount, locale)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 p-8 text-center">
              <User className="w-8 h-8 mx-auto mb-2 text-gray-300 dark:text-gray-600" />
              <p className="text-sm text-gray-400">
                {locale === 'ru' ? 'Выберите клиента' : 'Select a customer'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
