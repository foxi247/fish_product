'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import { MOCK_PRODUCTS } from '@/lib/mock-data'
import ProductCard from './ProductCard'

export default function FeaturedProducts() {
  const { locale } = useAppStore()
  const tr = getTranslations(locale)
  const featured = MOCK_PRODUCTS.filter((p) => p.featured).slice(0, 4)

  return (
    <section id="featured" className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              {locale === 'ru' ? 'Хиты продаж' : 'Best Sellers'}
            </h2>
            <p className="text-gray-500">
              {locale === 'ru' ? 'Самые популярные позиции нашего каталога' : 'Most popular items in our catalog'}
            </p>
          </div>
          <Link
            href="/catalog"
            className="hidden md:flex items-center gap-1.5 text-sm font-medium text-ocean-600 hover:text-ocean-700 transition-colors group"
          >
            {tr.common.viewAll}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ocean-600"
          >
            {tr.common.viewAll} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
