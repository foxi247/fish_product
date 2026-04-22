'use client'

import { useState } from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Star,
  ShoppingCart,
  Check,
  ArrowLeft,
  MapPin,
  Weight,
  Send,
  MessageSquare,
  Truck,
} from 'lucide-react'
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '@/lib/mock-data'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import { formatCurrency } from '@/lib/utils'
import Button from '@/components/ui/Button'
import ProductCard from '@/components/website/ProductCard'
import { toast } from 'sonner'

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = MOCK_PRODUCTS.find((p) => p.id === params.id)
  if (!product) notFound()

  const { locale, addToCart, setOrderModalOpen, setChatOpen } = useAppStore()
  const tr = getTranslations(locale)
  const [added, setAdded] = useState(false)
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<'description' | 'reviews'>('description')

  const name = locale === 'ru' ? product.nameRu : product.name
  const description = locale === 'ru' ? product.descriptionRu : product.description
  const price = formatCurrency(product.price, locale)
  const oldPrice = product.oldPrice ? formatCurrency(product.oldPrice, locale) : null
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null

  const reviews = MOCK_REVIEWS.filter((r) => r.productId === product.id && r.approved)
  const related = MOCK_PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4)

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    setAdded(true)
    toast.success(
      locale === 'ru'
        ? `${product.nameRu} добавлен в корзину (${quantity} шт.)`
        : `${product.name} added to cart (${quantity} pcs.)`
    )
    setTimeout(() => setAdded(false), 2500)
  }

  const telegramMsg = encodeURIComponent(
    `Хочу заказать: ${product.nameRu}, ${quantity} кг. Цена: ${formatCurrency(product.price * quantity, 'ru')}`
  )
  const whatsappMsg = encodeURIComponent(
    `Хочу заказать: ${product.nameRu}, ${quantity} кг. Цена: ${formatCurrency(product.price * quantity, 'ru')}`
  )

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link href="/" className="hover:text-gray-600 transition-colors">
            {tr.nav.home}
          </Link>
          <span>/</span>
          <Link href="/catalog" className="hover:text-gray-600 transition-colors">
            {tr.nav.catalog}
          </Link>
          <span>/</span>
          <span className="text-gray-700 dark:text-gray-300 truncate max-w-xs">{name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
              <Image
                src={product.images[activeImage] || product.image}
                alt={name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {discount && (
                <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-xl">
                  -{discount}%
                </div>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImage === i
                        ? 'border-ocean-600 scale-105'
                        : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <Image src={img} alt={`${name} ${i + 1}`} fill className="object-cover" sizes="64px" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-medium text-ocean-600 bg-ocean-50 dark:bg-ocean-900/20 px-3 py-1 rounded-full">
                  {locale === 'ru' ? product.categoryRu : product.category}
                </span>
                {product.inStock ? (
                  <span className="text-xs font-medium text-brand-600 bg-brand-50 dark:bg-brand-900/20 px-3 py-1 rounded-full">
                    ● {tr.product.inStock}
                  </span>
                ) : (
                  <span className="text-xs font-medium text-red-600 bg-red-50 px-3 py-1 rounded-full">
                    {tr.product.outOfStock}
                  </span>
                )}
              </div>

              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${
                        s <= Math.round(product.rating)
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-200 dark:text-gray-700'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {product.rating}
                </span>
                <span className="text-sm text-gray-400">({product.reviewCount} {locale === 'ru' ? 'отзывов' : 'reviews'})</span>
              </div>
            </div>

            {/* Meta info */}
            <div className="grid grid-cols-2 gap-4">
              {product.origin && (
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-ocean-500 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-400">{tr.product.origin}</p>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{product.origin}</p>
                  </div>
                </div>
              )}
              {product.weight && (
                <div className="flex items-start gap-2">
                  <Weight className="w-4 h-4 text-ocean-500 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-400">{tr.product.weight}</p>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{product.weight}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-gray-900 dark:text-white">{price}</span>
              <span className="text-gray-400 text-sm">{tr.catalog.perKg}</span>
              {oldPrice && (
                <span className="text-lg text-gray-400 line-through">{oldPrice}</span>
              )}
            </div>

            {/* Quantity + Add to cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-colors font-bold"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-bold text-gray-900 dark:text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-colors font-bold"
                  >
                    +
                  </button>
                </div>
                <span className="text-sm text-gray-500">
                  {locale === 'ru' ? 'кг' : 'kg'} = {formatCurrency(product.price * quantity, locale)}
                </span>
              </div>

              <Button
                size="lg"
                fullWidth
                onClick={handleAddToCart}
                disabled={!product.inStock}
                icon={added ? <Check className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
                className={added ? 'bg-brand-600 hover:bg-brand-700' : ''}
              >
                {added ? (locale === 'ru' ? 'Добавлено!' : 'Added!') : tr.product.addToCart}
              </Button>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`https://t.me/fishrynok?text=${telegramMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 h-11 bg-[#2AABEE]/10 hover:bg-[#2AABEE]/20 text-[#2AABEE] rounded-xl text-sm font-medium transition-colors border border-[#2AABEE]/20"
                >
                  <Send className="w-4 h-4" />
                  {tr.product.orderViaTelegram}
                </a>
                <a
                  href={`https://wa.me/79001234567?text=${whatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 h-11 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] rounded-xl text-sm font-medium transition-colors border border-[#25D366]/20"
                >
                  <MessageSquare className="w-4 h-4" />
                  {tr.product.orderViaWhatsApp}
                </a>
              </div>
            </div>

            {/* Delivery info */}
            <div className="flex items-center gap-3 p-4 bg-ocean-50 dark:bg-ocean-900/10 rounded-xl border border-ocean-100 dark:border-ocean-900/20">
              <Truck className="w-5 h-5 text-ocean-600 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-ocean-700 dark:text-ocean-300">
                  {locale === 'ru' ? 'Доставка 1-2 часа' : '1-2 hour delivery'}
                </p>
                <p className="text-xs text-ocean-500">
                  {locale === 'ru' ? 'Бесплатно от 3 000 ₽' : 'Free from 3 000 ₽'}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mb-12">
          <div className="flex gap-1 border-b border-gray-100 dark:border-gray-800 mb-6">
            {(['description', 'reviews'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm font-medium border-b-2 transition-all -mb-px ${
                  activeTab === tab
                    ? 'border-ocean-600 text-ocean-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab === 'description'
                  ? tr.product.description
                  : `${tr.product.reviews} (${reviews.length})`}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-400 leading-relaxed"
            >
              {description}
            </motion.div>
          )}

          {activeTab === 'reviews' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {reviews.length === 0 ? (
                <p className="text-gray-400 text-sm">
                  {locale === 'ru' ? 'Отзывов пока нет' : 'No reviews yet'}
                </p>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div
                      key={review.id}
                      className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-ocean-100 dark:bg-ocean-900/30 rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-ocean-600">
                            {review.author.charAt(0)}
                          </span>
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white text-sm">
                          {review.author}
                        </span>
                        <div className="flex gap-0.5 ml-auto">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {locale === 'ru' && review.textRu ? review.textRu : review.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {tr.product.related}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
