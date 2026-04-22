'use client'

import { motion } from 'framer-motion'
import { Tag, Clock, ArrowRight } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import { MOCK_PROMOTIONS } from '@/lib/mock-data'
import { formatDate } from '@/lib/utils'

export default function PromotionsBanner() {
  const { locale } = useAppStore()
  const tr = getTranslations(locale)
  const activePromos = MOCK_PROMOTIONS.filter((p) => p.active)

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {tr.promotions.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activePromos.map((promo, i) => (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative overflow-hidden bg-gradient-to-br from-ocean-600 to-ocean-800 dark:from-ocean-700 dark:to-ocean-900 rounded-2xl p-8 text-white"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

              <div className="relative z-10">
                {promo.discount > 0 && (
                  <span className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-sm text-white text-sm font-bold px-3 py-1.5 rounded-xl mb-4">
                    <Tag className="w-3.5 h-3.5" />
                    -{promo.discount}% {tr.promotions.discount}
                  </span>
                )}

                <h3 className="text-xl font-bold mb-2">
                  {locale === 'ru' ? promo.titleRu : promo.title}
                </h3>
                <p className="text-white/80 text-sm mb-4">
                  {locale === 'ru' ? promo.descriptionRu : promo.description}
                </p>

                {promo.endsAt && (
                  <div className="flex items-center gap-1.5 text-white/60 text-xs mb-4">
                    <Clock className="w-3.5 h-3.5" />
                    {tr.promotions.validUntil}: {formatDate(promo.endsAt, locale)}
                  </div>
                )}

                <button className="flex items-center gap-1.5 text-sm font-medium text-white/90 hover:text-white transition-colors group">
                  {locale === 'ru' ? 'Воспользоваться' : 'Use now'}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
