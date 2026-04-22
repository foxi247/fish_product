'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Search, Star, Check } from 'lucide-react'
import { MOCK_PRODUCTS } from '@/lib/mock-data'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import { formatCurrency } from '@/lib/utils'
import type { Product } from '@/types'
import Button from '@/components/ui/Button'
import Input, { Textarea } from '@/components/ui/Input'
import Modal from '@/components/ui/Modal'
import { toast } from 'sonner'

const EMPTY_PRODUCT: Partial<Product> = {
  name: '',
  nameRu: '',
  description: '',
  descriptionRu: '',
  price: 0,
  category: 'Fish',
  categoryRu: 'Рыба',
  image: '',
  images: [],
  inStock: true,
  featured: false,
  rating: 4.5,
  reviewCount: 0,
}

export default function ProductsPage() {
  const { locale } = useAppStore()
  const tr = getTranslations(locale)
  const [products, setProducts] = useState(MOCK_PRODUCTS)
  const [search, setSearch] = useState('')
  const [editProduct, setEditProduct] = useState<Partial<Product> | null>(null)
  const [isNew, setIsNew] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const filtered = products.filter((p) => {
    const q = search.toLowerCase()
    return (
      p.nameRu.toLowerCase().includes(q) ||
      p.name.toLowerCase().includes(q) ||
      p.categoryRu.toLowerCase().includes(q)
    )
  })

  const handleSave = async () => {
    if (!editProduct) return
    setSaving(true)
    await new Promise((r) => setTimeout(r, 600))

    if (isNew) {
      const newProduct: Product = {
        ...EMPTY_PRODUCT,
        ...editProduct,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as Product
      setProducts((prev) => [newProduct, ...prev])
    } else {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editProduct.id
            ? { ...p, ...editProduct, updatedAt: new Date().toISOString() }
            : p
        )
      )
    }

    setSaving(false)
    setEditProduct(null)
    toast.success(locale === 'ru' ? 'Товар сохранён' : 'Product saved')
  }

  const handleDelete = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
    setDeleteConfirm(null)
    toast.success(locale === 'ru' ? 'Товар удалён' : 'Product deleted')
  }

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex gap-3">
        <div className="flex-1">
          <Input
            placeholder={tr.admin.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            icon={<Search className="w-4 h-4" />}
          />
        </div>
        <Button
          onClick={() => {
            setEditProduct({ ...EMPTY_PRODUCT })
            setIsNew(true)
          }}
          icon={<Plus className="w-4 h-4" />}
        >
          {tr.admin.addProduct}
        </Button>
      </div>

      {/* Products grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden"
          >
            <div className="relative aspect-video bg-gray-100 dark:bg-gray-800">
              <img
                src={product.image}
                alt={product.nameRu}
                className="w-full h-full object-cover"
              />
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <span className="text-white text-xs bg-black/50 px-2 py-1 rounded-lg">
                    {locale === 'ru' ? 'Нет в наличии' : 'Out of stock'}
                  </span>
                </div>
              )}
              {product.featured && (
                <span className="absolute top-2 right-2 bg-ocean-600 text-white text-xs px-2 py-0.5 rounded-lg">
                  ТОП
                </span>
              )}
            </div>
            <div className="p-3">
              <p className="font-medium text-gray-900 dark:text-white text-sm mb-1 truncate">
                {locale === 'ru' ? product.nameRu : product.name}
              </p>
              <div className="flex items-center gap-1 mb-2">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                <span className="text-xs text-gray-500">{product.rating}</span>
                <span className="text-xs text-gray-400">({product.reviewCount})</span>
              </div>
              <p className="text-sm font-bold text-gray-900 dark:text-white mb-3">
                {formatCurrency(product.price, locale)}/кг
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditProduct({ ...product })
                    setIsNew(false)
                  }}
                  className="flex-1 flex items-center justify-center gap-1 py-1.5 text-xs font-medium text-ocean-600 bg-ocean-50 dark:bg-ocean-900/20 hover:bg-ocean-100 dark:hover:bg-ocean-900/40 rounded-lg transition-colors"
                >
                  <Edit className="w-3 h-3" /> {tr.admin.editProduct}
                </button>
                <button
                  onClick={() => setDeleteConfirm(product.id)}
                  className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Edit/Create Modal */}
      <Modal
        open={!!editProduct}
        onClose={() => setEditProduct(null)}
        title={isNew ? tr.admin.addProduct : tr.admin.editProduct}
        size="lg"
      >
        {editProduct && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label={locale === 'ru' ? 'Название (RU)' : 'Name (RU)'}
                value={editProduct.nameRu || ''}
                onChange={(e) => setEditProduct({ ...editProduct, nameRu: e.target.value })}
              />
              <Input
                label="Name (EN)"
                value={editProduct.name || ''}
                onChange={(e) => setEditProduct({ ...editProduct, name: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label={locale === 'ru' ? 'Цена (₽/кг)' : 'Price (₽/kg)'}
                type="number"
                value={editProduct.price || ''}
                onChange={(e) => setEditProduct({ ...editProduct, price: Number(e.target.value) })}
              />
              <Input
                label={locale === 'ru' ? 'Старая цена' : 'Old price'}
                type="number"
                value={editProduct.oldPrice || ''}
                onChange={(e) =>
                  setEditProduct({
                    ...editProduct,
                    oldPrice: e.target.value ? Number(e.target.value) : null,
                  })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label={locale === 'ru' ? 'Категория (RU)' : 'Category (RU)'}
                value={editProduct.categoryRu || ''}
                onChange={(e) => setEditProduct({ ...editProduct, categoryRu: e.target.value })}
              />
              <Input
                label="Category (EN)"
                value={editProduct.category || ''}
                onChange={(e) => setEditProduct({ ...editProduct, category: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label={locale === 'ru' ? 'Происхождение' : 'Origin'}
                value={editProduct.origin || ''}
                onChange={(e) => setEditProduct({ ...editProduct, origin: e.target.value })}
              />
              <Input
                label={locale === 'ru' ? 'Фасовка' : 'Package'}
                value={editProduct.weight || ''}
                onChange={(e) => setEditProduct({ ...editProduct, weight: e.target.value })}
              />
            </div>
            <Input
              label={locale === 'ru' ? 'URL изображения' : 'Image URL'}
              value={editProduct.image || ''}
              onChange={(e) => setEditProduct({ ...editProduct, image: e.target.value })}
              placeholder="https://images.unsplash.com/..."
            />
            <Textarea
              label={locale === 'ru' ? 'Описание (RU)' : 'Description (RU)'}
              value={editProduct.descriptionRu || ''}
              onChange={(e) => setEditProduct({ ...editProduct, descriptionRu: e.target.value })}
              rows={2}
            />
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <div
                  onClick={() => setEditProduct({ ...editProduct, inStock: !editProduct.inStock })}
                  className={`w-10 h-6 rounded-full relative transition-colors cursor-pointer ${
                    editProduct.inStock ? 'bg-brand-500' : 'bg-gray-300 dark:bg-gray-700'
                  }`}
                >
                  <div
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
                      editProduct.inStock ? 'translate-x-4' : ''
                    }`}
                  />
                </div>
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {locale === 'ru' ? 'В наличии' : 'In stock'}
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <div
                  onClick={() => setEditProduct({ ...editProduct, featured: !editProduct.featured })}
                  className={`w-10 h-6 rounded-full relative transition-colors cursor-pointer ${
                    editProduct.featured ? 'bg-ocean-500' : 'bg-gray-300 dark:bg-gray-700'
                  }`}
                >
                  <div
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
                      editProduct.featured ? 'translate-x-4' : ''
                    }`}
                  />
                </div>
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {locale === 'ru' ? 'Хит продаж' : 'Featured'}
                </span>
              </label>
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                onClick={handleSave}
                loading={saving}
                icon={<Check className="w-4 h-4" />}
                fullWidth
              >
                {tr.admin.save}
              </Button>
              <Button
                variant="outline"
                onClick={() => setEditProduct(null)}
                fullWidth
              >
                {tr.admin.cancel}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete confirmation */}
      <Modal
        open={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title={locale === 'ru' ? 'Удалить товар?' : 'Delete product?'}
        size="sm"
      >
        <p className="text-gray-500 text-sm mb-4">
          {locale === 'ru'
            ? 'Это действие нельзя отменить.'
            : 'This action cannot be undone.'}
        </p>
        <div className="flex gap-3">
          <Button
            variant="danger"
            fullWidth
            onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
          >
            {tr.admin.delete}
          </Button>
          <Button variant="outline" fullWidth onClick={() => setDeleteConfirm(null)}>
            {tr.admin.cancel}
          </Button>
        </div>
      </Modal>
    </div>
  )
}
