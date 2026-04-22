'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Star, Truck, Users, Fish } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import Button from '@/components/ui/Button'

export default function HeroBanner() {
  const { locale } = useAppStore()
  const tr = getTranslations(locale)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-gray-950 via-ocean-950 to-gray-950"
    >
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-ocean-600/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 -right-32 w-80 h-80 bg-brand-600/15 rounded-full blur-3xl animate-float"
          style={{ animationDelay: '3s' }}
        />
        <div
          className="absolute top-3/4 left-1/3 w-64 h-64 bg-ocean-800/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: '1.5s' }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-24 pt-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-ocean-600/20 border border-ocean-600/30 text-ocean-300 rounded-full text-sm font-medium mb-8">
              <span className="w-1.5 h-1.5 bg-ocean-400 rounded-full animate-pulse" />
              {tr.hero.badge}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-7xl font-bold text-white leading-tight mb-6"
          >
            {tr.hero.title}{' '}
            <span className="bg-gradient-to-r from-ocean-400 to-brand-400 bg-clip-text text-transparent">
              {tr.hero.titleHighlight}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-400 max-w-2xl leading-relaxed mb-10"
          >
            {tr.hero.subtitle}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-16">
            <Link href="/catalog">
              <Button size="xl" variant="primary" icon={<ArrowRight className="w-5 h-5" />} iconPosition="right">
                {tr.hero.cta}
              </Button>
            </Link>
            <a href="https://t.me/fishrynok" target="_blank" rel="noopener noreferrer">
              <Button size="xl" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                {tr.hero.ctaSecondary}
              </Button>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 max-w-lg"
          >
            {[
              { icon: Fish, value: '50+', label: tr.hero.stats.products },
              { icon: Truck, value: tr.hero.stats.deliveryUnit, label: tr.hero.stats.delivery },
              { icon: Users, value: '500+', label: tr.hero.stats.customers },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex flex-col">
                <div className="flex items-center gap-2 mb-1">
                  <Icon className="w-4 h-4 text-ocean-400" />
                  <span className="text-2xl font-bold text-white">{value}</span>
                </div>
                <span className="text-xs text-gray-500">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating product cards */}
        <div className="hidden xl:block">
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4"
          >
            {[
              { name: 'Лосось атлантический', price: '1 290 ₽', rating: 4.9, emoji: '🐟' },
              { name: 'Краб камчатский', price: '4 500 ₽', rating: 4.8, emoji: '🦀' },
              { name: 'Тигровые креветки', price: '890 ₽', rating: 4.7, emoji: '🦐' },
            ].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.15 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 w-56"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-xl">
                    {item.emoji}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium leading-tight">{item.name}</p>
                    <p className="text-ocean-400 text-xs font-bold mt-0.5">{item.price} / кг</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-xs text-gray-400">{item.rating}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 bg-white/40 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  )
}
