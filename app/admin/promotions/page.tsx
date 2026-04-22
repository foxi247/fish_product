'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Tag, Check, Clock } from 'lucide-react'
import { MOCK_PROMOTIONS } from '@/lib/mock-data'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import { formatDate } from '@/lib/utils'
import type { Promotion } from '@/types'
import Button from '@/components/ui/Button'
import Input, { Textarea } from '@/components/ui/Input'
import Modal from '@/components/ui/Modal'
import { toast } from 'sonner'

export default function PromotionsPage() {
  const { locale } = useAppStore()
  const tr = getTranslations(locale)
  const [promotions, setPromotions] = useState(MOCK_PROMOTIONS)
  const [editPromo, setEditPromo] = useState<Partial<Promotion> | null>(null)
  const [isNew, setIsNew] = useState(false)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    if (!editPromo) return
    setSaving(true)
    await new Promise((r) => setTimeout(r, 600))

    if (isNew) {
      const newPromo: Promotion = {
        ...editPromo,
        id: Date.now().toString(),
        active: true,
        startsAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as Promotion
      setPromotions((prev) => [newPromo, ...prev])
    } else {
      setPromotions((prev) =>
        prev.map((p) =>
          p.id === editPromo.id ? { ...p, ...editPromo } : p
        )
      )
    }

    setSaving(false)
    setEditPromo(null)
    toast.success(locale === 'ru' ? 'Акция сохранена' : 'Promotion saved')
  }

  const toggleActive = (id: string) => {
    setPromotions((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    )
  }

  const handleDelete = (id: string) => {
    setPromotions((prev) => prev.filter((p) => p.id !== id))
    toast.success(locale === 'ru' ? 'Акция удалена' : 'Promotion deleted')
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <Button
          icon={<Plus className="w-4 h-4" />}
          onClick={() => {
            setEditPromo({ title: '', titleRu: '', description: '', descriptionRu: '', discount: 0 })
            setIsNew(true)
          }}
        >
          {locale === 'ru' ? 'Добавить акцию' : 'Add promotion'}
        </Button>
      </div>

      <div className="space-y-4">
        {promotions.map((promo, i) => (
          <motion.div
            key={promo.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5"
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                promo.active ? 'bg-ocean-100 dark:bg-ocean-900/30' : 'bg-gray-100 dark:bg-gray-800'
              }`}>
                <Tag className={`w-6 h-6 ${promo.active ? 'text-ocean-600' : 'text-gray-400'}`} />
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {locale === 'ru' ? promo.titleRu : promo.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {locale === 'ru' ? promo.descriptionRu : promo.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {promo.discount > 0 && (
                      <span className="text-sm font-bold text-red-600 bg-red-50 dark:bg-red-900/20 px-2 py-0.5 rounded-lg">
                        -{promo.discount}%
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4 mt-3">
                  {promo.endsAt && (
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <Clock className="w-3 h-3" />
                      {tr.promotions.validUntil}: {formatDate(promo.endsAt, locale)}
                    </span>
                  )}

                  <div className="flex items-center gap-2 ml-auto">
                    <div
                      onClick={() => toggleActive(promo.id)}
                      className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${
                        promo.active ? 'bg-brand-500' : 'bg-gray-300 dark:bg-gray-700'
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${
                          promo.active ? 'translate-x-5' : ''
                        }`}
                      />
                    </div>
                    <button
                      onClick={() => { setEditPromo({ ...promo }); setIsNew(false) }}
                      className="p-1.5 text-gray-400 hover:text-ocean-600 hover:bg-ocean-50 dark:hover:bg-ocean-900/20 rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(promo.id)}
                      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Modal
        open={!!editPromo}
        onClose={() => setEditPromo(null)}
        title={isNew ? (locale === 'ru' ? 'Добавить акцию' : 'Add promotion') : (locale === 'ru' ? 'Редактировать акцию' : 'Edit promotion')}
        size="md"
      >
        {editPromo && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Название (RU)"
                value={editPromo.titleRu || ''}
                onChange={(e) => setEditPromo({ ...editPromo, titleRu: e.target.value })}
              />
              <Input
                label="Title (EN)"
                value={editPromo.title || ''}
                onChange={(e) => setEditPromo({ ...editPromo, title: e.target.value })}
              />
            </div>
            <Textarea
              label="Описание (RU)"
              value={editPromo.descriptionRu || ''}
              onChange={(e) => setEditPromo({ ...editPromo, descriptionRu: e.target.value })}
              rows={2}
            />
            <Input
              label={locale === 'ru' ? 'Скидка (%)' : 'Discount (%)'}
              type="number"
              value={editPromo.discount || ''}
              onChange={(e) => setEditPromo({ ...editPromo, discount: Number(e.target.value) })}
            />
            <Input
              label={locale === 'ru' ? 'Действует до' : 'Valid until'}
              type="date"
              value={editPromo.endsAt ? editPromo.endsAt.slice(0, 10) : ''}
              onChange={(e) =>
                setEditPromo({ ...editPromo, endsAt: e.target.value ? new Date(e.target.value).toISOString() : undefined })
              }
            />
            <div className="flex gap-3 pt-2">
              <Button onClick={handleSave} loading={saving} fullWidth icon={<Check className="w-4 h-4" />}>
                {tr.admin.save}
              </Button>
              <Button variant="outline" fullWidth onClick={() => setEditPromo(null)}>
                {tr.admin.cancel}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
