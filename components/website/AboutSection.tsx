'use client'

import { motion } from 'framer-motion'
import { Shield, Truck, Clock, Award } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'

const features = [
  {
    icon: Shield,
    titleRu: 'Гарантия качества',
    titleEn: 'Quality guarantee',
    descRu: 'Все продукты проходят строгий контроль качества и хранятся при правильной температуре',
    descEn: 'All products pass strict quality control and are stored at the right temperature',
    color: 'ocean',
  },
  {
    icon: Truck,
    titleRu: 'Быстрая доставка',
    titleEn: 'Fast delivery',
    descRu: 'Доставляем в течение 1-2 часов в пределах города. Бесплатно от 3000₽',
    descEn: 'Delivery within 1-2 hours within the city. Free from 3000₽',
    color: 'brand',
  },
  {
    icon: Clock,
    titleRu: 'Свежесть каждый день',
    titleEn: 'Fresh every day',
    descRu: 'Получаем свежую рыбу ежедневно от проверенных поставщиков',
    descEn: 'We receive fresh fish daily from trusted suppliers',
    color: 'ocean',
  },
  {
    icon: Award,
    titleRu: 'Лучшие цены',
    titleEn: 'Best prices',
    descRu: 'Работаем напрямую с поставщиками — без посредников и переплат',
    descEn: 'We work directly with suppliers — without middlemen or markups',
    color: 'brand',
  },
]

export default function AboutSection() {
  const { locale } = useAppStore()

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {locale === 'ru' ? 'Почему выбирают нас?' : 'Why choose us?'}
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            {locale === 'ru'
              ? 'Мы предоставляем лучший опыт покупки морепродуктов'
              : 'We provide the best seafood shopping experience'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, titleRu, titleEn, descRu, descEn, color }, i) => (
            <motion.div
              key={titleRu}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center group"
            >
              <div
                className={`w-14 h-14 bg-${color}-100 dark:bg-${color}-900/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200`}
              >
                <Icon className={`w-7 h-7 text-${color}-600`} />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                {locale === 'ru' ? titleRu : titleEn}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {locale === 'ru' ? descRu : descEn}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
