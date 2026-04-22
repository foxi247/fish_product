'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Fish,
  ShoppingCart,
  Menu,
  X,
  Moon,
  Sun,
  Globe,
  Settings,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import Button from '@/components/ui/Button'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, setTheme } = useTheme()
  const { locale, setLocale, cartCount, presentationMode, setPresentationMode } = useAppStore()
  const tr = getTranslations(locale)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '/', label: tr.nav.home },
    { href: '/catalog', label: tr.nav.catalog },
    { href: '/#about', label: tr.nav.about },
    { href: '/#contacts', label: tr.nav.contacts },
  ]

  const count = cartCount()

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-gray-950/90 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-ocean-600 rounded-xl flex items-center justify-center group-hover:bg-ocean-700 transition-colors">
            <Fish className="w-5 h-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <span className="font-bold text-gray-900 dark:text-white text-lg leading-none">
              РыбаРынок
            </span>
            <span className="block text-xs text-gray-500 dark:text-gray-400 leading-none">
              Fresh Seafood
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="text-sm font-medium text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <Settings className="w-4 h-4" />
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Presentation button */}
          <button
            onClick={() => setPresentationMode(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-ocean-600 to-brand-600 rounded-lg hover:opacity-90 transition-opacity animate-pulse-slow"
          >
            ▶ {tr.nav.presentation}
          </button>

          {/* Language toggle */}
          <button
            onClick={() => setLocale(locale === 'ru' ? 'en' : 'ru')}
            className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
            title="Toggle language"
          >
            <Globe className="w-4 h-4" />
          </button>

          {/* Theme toggle */}
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Cart */}
          <Link
            href="/catalog"
            className="relative p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-ocean-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                {count > 9 ? '9+' : count}
              </span>
            )}
          </Link>

          {/* Mobile menu */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 py-2"
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => {
                  setPresentationMode(true)
                  setIsOpen(false)
                }}
                className="text-left text-sm font-bold text-ocean-600 py-2"
              >
                ▶ {tr.nav.presentation}
              </button>
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-gray-400 py-2"
              >
                {tr.nav.admin}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
