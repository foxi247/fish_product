'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Star, ShoppingCart, Check } from 'lucide-react'
import { useState } from 'react'
import type { Product } from '@/types'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import { formatCurrency } from '@/lib/utils'
import { toast } from 'sonner'

interface ProductCardProps {
  product: Product
  index?: number
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { locale, addToCart } = useAppStore()
  const tr = getTranslations(locale)
  const [added, setAdded] = useState(false)

  const name = locale === 'ru' ? product.nameRu : product.name
  const price = formatCurrency(product.price, locale)
  const oldPrice = product.oldPrice ? formatCurrency(product.oldPrice, locale) : null
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
    setAdded(true)
    toast.success(
      locale === 'ru'
        ? `${product.nameRu} добавлен в корзину`
        : `${product.name} added to cart`
    )
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -4 }}
    >
      <Link href={`/product/${product.id}`} className="block group">
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-lg hover:border-gray-200 dark:hover:border-gray-700 transition-all duration-300">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden bg-gray-50 dark:bg-gray-800">
            <Image
              src={product.image}
              alt={name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {discount && (
              <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                -{discount}%
              </div>
            )}
            {product.featured && (
              <div className="absolute top-3 right-3 bg-ocean-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                ТОП
              </div>
            )}
            {!product.inStock && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="text-white font-medium text-sm bg-black/50 px-3 py-1.5 rounded-lg">
                  {tr.catalog.outOfStock}
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-snug line-clamp-2 group-hover:text-ocean-600 transition-colors">
                {name}
              </h3>
            </div>

            {/* Origin & weight */}
            {(product.origin || product.weight) && (
              <p className="text-xs text-gray-400 mb-3">
                {product.origin} {product.weight ? `· ${product.weight}` : ''}
              </p>
            )}

            {/* Rating */}
            <div className="flex items-center gap-1 mb-3">
              <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                {product.rating}
              </span>
              <span className="text-xs text-gray-400">({product.reviewCount})</span>
            </div>

            {/* Price + Cart */}
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-lg font-bold text-gray-900 dark:text-white">
                    {price}
                  </span>
                  <span className="text-xs text-gray-400">{tr.catalog.perKg}</span>
                </div>
                {oldPrice && (
                  <span className="text-xs text-gray-400 line-through">{oldPrice}</span>
                )}
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                  added
                    ? 'bg-brand-600 text-white'
                    : product.inStock
                    ? 'bg-ocean-600 hover:bg-ocean-700 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                }`}
              >
                {added ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <ShoppingCart className="w-3.5 h-3.5" />
                )}
                {added ? '✓' : tr.catalog.addToCart}
              </button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
