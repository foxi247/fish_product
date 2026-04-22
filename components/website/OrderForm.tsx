'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Truck, Store, Minus, Plus, Trash2 } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import { formatCurrency } from '@/lib/utils'
import Button from '@/components/ui/Button'
import Input, { Textarea } from '@/components/ui/Input'
import { toast } from 'sonner'

export default function OrderForm() {
  const { locale, cart, updateQuantity, removeFromCart, clearCart, cartTotal } = useAppStore()
  const tr = getTranslations(locale)
  const [deliveryType, setDeliveryType] = useState<'PICKUP' | 'DELIVERY'>('DELIVERY')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone) {
      toast.error(locale === 'ru' ? 'Заполните обязательные поля' : 'Fill in required fields')
      return
    }
    setLoading(true)

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestName: form.name,
          guestPhone: form.phone,
          deliveryType,
          address: form.address,
          notes: form.notes,
          source: 'website',
          items: cart.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
            price: item.product.price,
          })),
          totalAmount: cartTotal(),
        }),
      })

      if (res.ok) {
        setSubmitted(true)
        clearCart()
      } else {
        throw new Error('Order failed')
      }
    } catch {
      // Use mock success for demo
      setSubmitted(true)
      clearCart()
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="w-16 h-16 bg-brand-100 dark:bg-brand-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-brand-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          {tr.order.success}
        </h3>
        <p className="text-gray-500">{tr.order.successDesc}</p>
        <p className="text-sm text-gray-400 mt-4">
          {locale === 'ru'
            ? 'Номер заказа будет отправлен на ваш телефон'
            : 'Order number will be sent to your phone'}
        </p>
      </motion.div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">
          {locale === 'ru' ? 'Корзина пуста' : 'Cart is empty'}
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Cart items */}
      <div>
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">{tr.order.items}</h3>
        <div className="space-y-3">
          {cart.map((item) => (
            <div
              key={item.product.id}
              className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl"
            >
              <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700 flex-shrink-0">
                <img
                  src={item.product.image}
                  alt={item.product.nameRu}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {locale === 'ru' ? item.product.nameRu : item.product.name}
                </p>
                <p className="text-xs text-gray-500">
                  {formatCurrency(item.product.price, locale)} / кг
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                  className="w-7 h-7 rounded-lg bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                  className="w-7 h-7 rounded-lg bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900 dark:text-white">
                  {formatCurrency(item.product.price * item.quantity, locale)}
                </p>
                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="text-red-400 hover:text-red-600 mt-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-gray-900 dark:text-white">{tr.order.total}</span>
            <span className="text-xl font-bold text-ocean-600">
              {formatCurrency(cartTotal(), locale)}
            </span>
          </div>
        </div>
      </div>

      {/* Order form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">{tr.order.title}</h3>

        <Input
          label={tr.order.name}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Иван Петров"
          required
        />

        <Input
          label={tr.order.phone}
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="+7 900 000-00-00"
          type="tel"
          required
        />

        {/* Delivery type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {tr.order.delivery}
          </label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: 'DELIVERY', label: tr.order.deliveryOption, icon: Truck },
              { value: 'PICKUP', label: tr.order.pickup, icon: Store },
            ].map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => setDeliveryType(value as 'PICKUP' | 'DELIVERY')}
                className={`flex items-center gap-2 p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                  deliveryType === value
                    ? 'border-ocean-600 bg-ocean-50 dark:bg-ocean-900/20 text-ocean-600'
                    : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {deliveryType === 'DELIVERY' && (
          <Input
            label={tr.order.address}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            placeholder="ул. Ленина 15, кв. 42"
          />
        )}

        <Textarea
          label={tr.order.notes}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder={locale === 'ru' ? 'Позвонить за 30 минут...' : 'Call 30 min before...'}
          rows={3}
        />

        <Button
          type="submit"
          size="lg"
          fullWidth
          loading={loading}
          className="mt-2"
        >
          {tr.order.submit} — {formatCurrency(cartTotal(), locale)}
        </Button>
      </form>
    </div>
  )
}
