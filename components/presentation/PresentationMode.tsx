'use client'

import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { X, Play, Pause, ChevronRight, Eye } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'

interface PresentationStep {
  id: number
  title: string
  titleEn: string
  description: string
  descriptionEn: string
  route: string
  anchor?: string
  delay: number
  action?: () => void
}

const STEPS: PresentationStep[] = [
  {
    id: 1,
    title: 'Клиент заходит на сайт',
    titleEn: 'Customer enters the site',
    description: 'Красивый и современный дизайн привлекает внимание с первого взгляда',
    descriptionEn: 'Beautiful modern design captures attention at first glance',
    route: '/',
    delay: 3000,
  },
  {
    id: 2,
    title: 'Просматривает каталог',
    titleEn: 'Browses the catalog',
    description: 'Удобный каталог с фильтрами и поиском помогает найти нужный товар',
    descriptionEn: 'Convenient catalog with filters and search helps find the right product',
    route: '/catalog',
    delay: 4000,
  },
  {
    id: 3,
    title: 'Выбирает товар',
    titleEn: 'Selects a product',
    description: 'Детальная карточка товара с фото, описанием, ценой и отзывами',
    descriptionEn: 'Detailed product card with photos, description, price and reviews',
    route: '/product/1',
    delay: 3500,
  },
  {
    id: 4,
    title: 'AI помогает с выбором',
    titleEn: 'AI assists with selection',
    description: 'Умный чат-бот рекомендует продукты и отвечает на вопросы клиента',
    descriptionEn: 'Smart chatbot recommends products and answers customer questions',
    route: '/',
    delay: 4000,
  },
  {
    id: 5,
    title: 'Заказ оформлен!',
    titleEn: 'Order is created!',
    description: 'Заказ автоматически попадает в CRM-систему в реальном времени',
    descriptionEn: 'Order automatically enters the CRM system in real time',
    route: '/catalog',
    delay: 3000,
  },
  {
    id: 6,
    title: 'CRM — управление заказами',
    titleEn: 'CRM — order management',
    description: 'Менеджер видит все заказы, управляет статусами и клиентами',
    descriptionEn: 'Manager sees all orders, manages statuses and customers',
    route: '/admin',
    delay: 4000,
  },
  {
    id: 7,
    title: 'Аналитика в реальном времени',
    titleEn: 'Real-time analytics',
    description: 'Статистика продаж, выручка, новые клиенты — всё в одном месте',
    descriptionEn: 'Sales statistics, revenue, new customers — all in one place',
    route: '/admin',
    delay: 3500,
  },
]

export default function PresentationMode() {
  const { presentationMode, setPresentationMode, locale } = useAppStore()
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const step = STEPS[currentStep]

  const goToNextStep = useCallback(() => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1)
    } else {
      setIsComplete(true)
    }
  }, [currentStep])

  const goToPrevStep = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
      setIsComplete(false)
    }
  }, [currentStep])

  // Navigate when step changes
  useEffect(() => {
    if (!presentationMode) return
    if (step) {
      router.push(step.route)
    }
  }, [currentStep, presentationMode])

  // Auto-advance timer
  useEffect(() => {
    if (!presentationMode || isPaused || isComplete || !step) return

    const timer = setTimeout(goToNextStep, step.delay)
    return () => clearTimeout(timer)
  }, [currentStep, isPaused, presentationMode, isComplete, step, goToNextStep])

  const handleClose = () => {
    setPresentationMode(false)
    setCurrentStep(0)
    setIsComplete(false)
    setIsPaused(false)
    router.push('/')
  }

  const handleRestart = () => {
    setCurrentStep(0)
    setIsComplete(false)
    setIsPaused(false)
  }

  if (!presentationMode) return null

  const progress = ((currentStep + 1) / STEPS.length) * 100

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      {/* Dark overlay at top */}
      <div className="absolute top-0 left-0 right-0 pointer-events-auto">
        {/* Top bar */}
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-gray-950/95 backdrop-blur-md border-b border-white/10 px-4 py-3"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-white/10 rounded-lg px-3 py-1.5">
                <Eye className="w-4 h-4 text-ocean-400" />
                <span className="text-white text-sm font-bold">
                  {locale === 'ru' ? 'РЕЖИМ ПРЕЗЕНТАЦИИ' : 'DEMO MODE'}
                </span>
              </div>
              <span className="text-white/40 text-sm hidden sm:block">
                Smart Sales System for Fish Store
              </span>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={goToPrevStep}
                disabled={currentStep === 0}
                className="px-3 py-1.5 text-xs text-white/60 hover:text-white disabled:opacity-30 transition-colors"
              >
                ← {locale === 'ru' ? 'Назад' : 'Back'}
              </button>
              <button
                onClick={() => setIsPaused(!isPaused)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-white text-xs transition-colors"
              >
                {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                {isPaused
                  ? locale === 'ru' ? 'Продолжить' : 'Resume'
                  : locale === 'ru' ? 'Пауза' : 'Pause'}
              </button>
              <button
                onClick={goToNextStep}
                disabled={isComplete}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-ocean-600 hover:bg-ocean-700 disabled:opacity-30 rounded-lg text-white text-xs transition-colors"
              >
                {locale === 'ru' ? 'Далее' : 'Next'} <ChevronRight className="w-3 h-3" />
              </button>
              <button
                onClick={handleClose}
                className="p-1.5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div className="max-w-7xl mx-auto mt-2">
            <div className="h-0.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-ocean-500 to-brand-500 rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <div className="flex justify-between mt-1">
              {STEPS.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setCurrentStep(i)
                    setIsComplete(false)
                  }}
                  className={`text-xs transition-colors ${
                    i <= currentStep ? 'text-ocean-400' : 'text-white/20'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Step overlay card */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-auto w-full max-w-md px-4">
        <AnimatePresence mode="wait">
          {!isComplete ? (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="bg-gray-950/90 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-2xl"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-ocean-600 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-white text-sm">
                  {currentStep + 1}
                </div>
                <div>
                  <h3 className="text-white font-bold text-base mb-1">
                    {locale === 'ru' ? step?.title : step?.titleEn}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {locale === 'ru' ? step?.description : step?.descriptionEn}
                  </p>
                </div>
              </div>

              {/* Auto-progress bar */}
              {!isPaused && (
                <div className="mt-4 h-0.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-ocean-500 rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: (step?.delay ?? 3000) / 1000, ease: 'linear' }}
                    key={`${currentStep}-${isPaused}`}
                  />
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-br from-ocean-600 to-brand-600 rounded-2xl p-6 text-center shadow-2xl"
            >
              <div className="text-4xl mb-3">🎉</div>
              <h3 className="text-white font-bold text-xl mb-2">
                {locale === 'ru' ? 'Презентация завершена!' : 'Demo Complete!'}
              </h3>
              <p className="text-white/80 text-sm mb-4">
                {locale === 'ru'
                  ? 'Полный бизнес-процесс от клиента до доставки'
                  : 'Full business process from customer to delivery'}
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={handleRestart}
                  className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-xl text-sm font-medium transition-colors"
                >
                  {locale === 'ru' ? 'Сначала' : 'Restart'}
                </button>
                <button
                  onClick={handleClose}
                  className="px-4 py-2 bg-white text-ocean-600 rounded-xl text-sm font-bold hover:bg-white/90 transition-colors"
                >
                  {locale === 'ru' ? 'Попробовать продукт' : 'Try the product'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
