'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Store, Phone, MapPin, Clock, Globe, Check } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import Button from '@/components/ui/Button'
import Input, { Textarea } from '@/components/ui/Input'
import { toast } from 'sonner'

export default function SettingsPage() {
  const { locale } = useAppStore()
  const tr = getTranslations(locale)
  const [saving, setSaving] = useState(false)
  const [settings, setSettings] = useState({
    storeName: 'РыбаРынок',
    storeNameEn: 'FishRynok',
    phone: '+7 (900) 123-45-67',
    email: 'info@fishrynok.ru',
    address: 'ул. Рыбацкая 12, Москва',
    workHours: 'Пн-Вс: 8:00 - 21:00',
    deliveryFreeFrom: 3000,
    deliveryTime: '1-2 часа',
    telegramBot: '@fishrynok_bot',
    whatsapp: '+7 900 123-45-67',
    aboutTextRu: 'Лучший рыбный магазин с доставкой на дом. Работаем напрямую с поставщиками.',
    aboutTextEn: 'The best fish store with home delivery. We work directly with suppliers.',
  })

  const handleSave = async () => {
    setSaving(true)
    await new Promise((r) => setTimeout(r, 800))
    setSaving(false)
    toast.success(locale === 'ru' ? 'Настройки сохранены' : 'Settings saved')
  }

  const update = (key: string, value: string | number) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="max-w-2xl space-y-6">
      {/* Store Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 space-y-4"
      >
        <div className="flex items-center gap-2 mb-2">
          <Store className="w-5 h-5 text-ocean-600" />
          <h3 className="font-semibold text-gray-900 dark:text-white">
            {locale === 'ru' ? 'Информация о магазине' : 'Store Information'}
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label={locale === 'ru' ? 'Название (RU)' : 'Name (RU)'}
            value={settings.storeName}
            onChange={(e) => update('storeName', e.target.value)}
          />
          <Input
            label="Name (EN)"
            value={settings.storeNameEn}
            onChange={(e) => update('storeNameEn', e.target.value)}
          />
        </div>

        <Textarea
          label={locale === 'ru' ? 'О нас (RU)' : 'About (RU)'}
          value={settings.aboutTextRu}
          onChange={(e) => update('aboutTextRu', e.target.value)}
          rows={2}
        />
        <Textarea
          label="About (EN)"
          value={settings.aboutTextEn}
          onChange={(e) => update('aboutTextEn', e.target.value)}
          rows={2}
        />
      </motion.div>

      {/* Contacts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 space-y-4"
      >
        <div className="flex items-center gap-2 mb-2">
          <Phone className="w-5 h-5 text-ocean-600" />
          <h3 className="font-semibold text-gray-900 dark:text-white">
            {locale === 'ru' ? 'Контакты' : 'Contacts'}
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label={locale === 'ru' ? 'Телефон' : 'Phone'}
            value={settings.phone}
            onChange={(e) => update('phone', e.target.value)}
          />
          <Input
            label="Email"
            type="email"
            value={settings.email}
            onChange={(e) => update('email', e.target.value)}
          />
        </div>

        <Input
          label={locale === 'ru' ? 'Адрес' : 'Address'}
          value={settings.address}
          onChange={(e) => update('address', e.target.value)}
          icon={<MapPin className="w-4 h-4" />}
        />

        <Input
          label={locale === 'ru' ? 'Часы работы' : 'Working hours'}
          value={settings.workHours}
          onChange={(e) => update('workHours', e.target.value)}
          icon={<Clock className="w-4 h-4" />}
        />
      </motion.div>

      {/* Delivery */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 space-y-4"
      >
        <div className="flex items-center gap-2 mb-2">
          <Globe className="w-5 h-5 text-ocean-600" />
          <h3 className="font-semibold text-gray-900 dark:text-white">
            {locale === 'ru' ? 'Доставка и мессенджеры' : 'Delivery & Messengers'}
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label={locale === 'ru' ? 'Бесплатная доставка от (₽)' : 'Free delivery from (₽)'}
            type="number"
            value={settings.deliveryFreeFrom}
            onChange={(e) => update('deliveryFreeFrom', Number(e.target.value))}
          />
          <Input
            label={locale === 'ru' ? 'Время доставки' : 'Delivery time'}
            value={settings.deliveryTime}
            onChange={(e) => update('deliveryTime', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Telegram Bot"
            value={settings.telegramBot}
            onChange={(e) => update('telegramBot', e.target.value)}
          />
          <Input
            label="WhatsApp"
            value={settings.whatsapp}
            onChange={(e) => update('whatsapp', e.target.value)}
          />
        </div>
      </motion.div>

      <Button
        size="lg"
        onClick={handleSave}
        loading={saving}
        icon={<Check className="w-5 h-5" />}
      >
        {tr.admin.save}
      </Button>
    </div>
  )
}
