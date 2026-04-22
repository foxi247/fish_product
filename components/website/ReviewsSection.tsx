'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import { MOCK_REVIEWS } from '@/lib/mock-data'
import { formatDate } from '@/lib/utils'

export default function ReviewsSection() {
  const { locale } = useAppStore()
  const tr = getTranslations(locale)

  return (
    <section id="reviews" className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            {tr.reviews.title}
          </h2>
          <p className="text-gray-500">{tr.reviews.subtitle}</p>

          {/* Overall rating */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            ))}
            <span className="text-lg font-bold text-gray-900 dark:text-white ml-2">4.9</span>
            <span className="text-gray-400">(500+ отзывов)</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {MOCK_REVIEWS.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800 relative"
            >
              <Quote className="w-6 h-6 text-ocean-200 dark:text-ocean-800 absolute top-4 right-4" />

              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                "{locale === 'ru' && review.textRu ? review.textRu : review.text}"
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-ocean-100 dark:bg-ocean-900/30 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-ocean-600">
                      {review.author.charAt(0)}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    {review.author}
                  </span>
                </div>
                <span className="text-xs text-gray-400">{formatDate(review.createdAt, locale)}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
