'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, ShoppingCart, X } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import { MOCK_PRODUCTS, FISH_CATEGORIES } from '@/lib/mock-data'
import { formatCurrency } from '@/lib/utils'
import ProductCard from '@/components/website/ProductCard'
import Modal from '@/components/ui/Modal'
import OrderForm from '@/components/website/OrderForm'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

type SortOption = 'popular' | 'priceLow' | 'priceHigh' | 'newest'

export default function CatalogPage() {
  const { locale, cartCount, setOrderModalOpen, orderModalOpen } = useAppStore()
  const tr = getTranslations(locale)

  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sort, setSort] = useState<SortOption>('popular')
  const [inStockOnly, setInStockOnly] = useState(false)

  const filteredProducts = useMemo(() => {
    let products = [...MOCK_PRODUCTS]

    if (search) {
      const q = search.toLowerCase()
      products = products.filter(
        (p) =>
          p.nameRu.toLowerCase().includes(q) ||
          p.name.toLowerCase().includes(q) ||
          p.categoryRu.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }

    if (selectedCategory !== 'all') {
      products = products.filter((p) => p.category === selectedCategory)
    }

    if (inStockOnly) {
      products = products.filter((p) => p.inStock)
    }

    switch (sort) {
      case 'priceLow':
        products.sort((a, b) => a.price - b.price)
        break
      case 'priceHigh':
        products.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      default:
        products.sort((a, b) => b.reviewCount - a.reviewCount)
    }

    return products
  }, [search, selectedCategory, sort, inStockOnly])

  const count = cartCount()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {tr.catalog.title}
          </h1>
          <p className="text-gray-500">{tr.catalog.subtitle}</p>
        </motion.div>

        {/* Search + Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <Input
              placeholder={tr.catalog.search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              icon={<Search className="w-4 h-4" />}
              suffix={
                search ? (
                  <button onClick={() => setSearch('')}>
                    <X className="w-4 h-4" />
                  </button>
                ) : undefined
              }
            />
          </div>

          <div className="flex gap-3 items-center">
            {/* In stock filter */}
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-4 h-4 text-ocean-600 rounded"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {tr.catalog.inStock}
              </span>
            </label>

            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="h-10 px-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-ocean-500"
            >
              {Object.entries(tr.catalog.sortOptions).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Category sidebar */}
          <aside className="hidden lg:block w-48 flex-shrink-0">
            <div className="sticky top-24">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                {tr.catalog.categories}
              </p>
              <ul className="space-y-1">
                {FISH_CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all ${
                        selectedCategory === cat.id
                          ? 'bg-ocean-600 text-white font-medium'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      {locale === 'ru' ? cat.nameRu : cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Mobile category pills */}
          <div className="lg:hidden w-full mb-4 -mx-4 px-4 overflow-x-auto">
            <div className="flex gap-2 pb-1">
              {FISH_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-ocean-600 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {locale === 'ru' ? cat.nameRu : cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Products grid */}
          <div className="flex-1 min-w-0">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-4xl mb-4">🐟</p>
                <p className="text-gray-500">{tr.catalog.noProducts}</p>
                <button
                  onClick={() => {
                    setSearch('')
                    setSelectedCategory('all')
                  }}
                  className="mt-4 text-ocean-600 text-sm hover:underline"
                >
                  {locale === 'ru' ? 'Сбросить фильтры' : 'Reset filters'}
                </button>
              </div>
            ) : (
              <>
                <p className="text-sm text-gray-500 mb-4">
                  {locale === 'ru'
                    ? `Найдено: ${filteredProducts.length} товаров`
                    : `Found: ${filteredProducts.length} products`}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredProducts.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Floating cart button */}
      {count > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="fixed bottom-24 right-6 z-20"
        >
          <Button
            size="lg"
            onClick={() => setOrderModalOpen(true)}
            icon={<ShoppingCart className="w-5 h-5" />}
            className="shadow-xl shadow-ocean-600/30"
          >
            {tr.order.title} ({count})
          </Button>
        </motion.div>
      )}

      {/* Order Modal */}
      <Modal
        open={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        title={tr.order.title}
        size="xl"
      >
        <OrderForm />
      </Modal>
    </div>
  )
}
