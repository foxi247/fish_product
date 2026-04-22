'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'

export default function ContactSection() {
  const { locale } = useAppStore()
  const tr = getTranslations(locale)

  return (
    <section id="contacts" className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            {tr.nav.contacts}
          </h2>
          <p className="text-gray-500">
            {locale === 'ru' ? 'Свяжитесь с нами любым удобным способом' : 'Contact us via any convenient channel'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: Phone,
              title: locale === 'ru' ? 'Телефон' : 'Phone',
              value: '+7 (900) 123-45-67',
              href: 'tel:+79001234567',
              color: 'ocean',
            },
            {
              icon: Send,
              title: 'Telegram / WhatsApp',
              value: '@fishrynok',
              href: 'https://t.me/fishrynok',
              color: 'brand',
            },
            {
              icon: MapPin,
              title: locale === 'ru' ? 'Адрес' : 'Address',
              value: locale === 'ru' ? 'ул. Рыбацкая 12, Москва' : '12 Rybatskaya St., Moscow',
              href: '#',
              color: 'ocean',
            },
          ].map(({ icon: Icon, title, value, href, color }, i) => (
            <motion.a
              key={title}
              href={href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center p-8 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 hover:shadow-md transition-all group"
            >
              <div className={`w-14 h-14 bg-${color}-100 dark:bg-${color}-900/30 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className={`w-6 h-6 text-${color}-600`} />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{title}</h3>
              <p className="text-gray-500 text-sm">{value}</p>
            </motion.a>
          ))}
        </div>

        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 h-64 bg-gray-100 dark:bg-gray-800 flex items-center justify-center"
        >
          <div className="text-center">
            <MapPin className="w-8 h-8 text-ocean-400 mx-auto mb-2" />
            <p className="text-gray-500 text-sm">
              {locale === 'ru' ? 'ул. Рыбацкая 12, Москва, Россия' : '12 Rybatskaya St., Moscow, Russia'}
            </p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-xs text-ocean-600 hover:underline"
            >
              {locale === 'ru' ? 'Открыть в Google Maps' : 'Open in Google Maps'}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
