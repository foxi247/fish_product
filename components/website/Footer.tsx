'use client'

import Link from 'next/link'
import { Fish, Phone, Mail, MapPin, Clock, Send } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'

export default function Footer() {
  const { locale } = useAppStore()
  const tr = getTranslations(locale)

  return (
    <footer className="bg-gray-950 text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-ocean-600 rounded-xl flex items-center justify-center">
                <Fish className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-white text-xl">РыбаРынок</span>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-sm">
              {tr.footer.tagline}
            </p>
            <div className="flex gap-3">
              <a
                href="https://t.me/fishrynok"
                className="w-9 h-9 bg-white/10 hover:bg-ocean-600 rounded-xl flex items-center justify-center transition-colors"
                title="Telegram"
              >
                <Send className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://wa.me/79001234567"
                className="w-9 h-9 bg-white/10 hover:bg-brand-600 rounded-xl flex items-center justify-center transition-colors"
                title="WhatsApp"
              >
                <span className="text-white text-xs font-bold">WA</span>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              {tr.footer.links}
            </h3>
            <ul className="space-y-3">
              {[
                { href: '/', label: tr.nav.home },
                { href: '/catalog', label: tr.nav.catalog },
                { href: '/#about', label: tr.nav.about },
                { href: '/#contacts', label: tr.nav.contacts },
                { href: '/admin', label: tr.nav.admin },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              {tr.footer.contacts}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <Phone className="w-4 h-4 text-ocean-400 flex-shrink-0 mt-0.5" />
                <a href="tel:+79001234567" className="hover:text-white transition-colors">
                  +7 (900) 123-45-67
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Mail className="w-4 h-4 text-ocean-400 flex-shrink-0 mt-0.5" />
                <a href="mailto:info@fishrynok.ru" className="hover:text-white transition-colors">
                  info@fishrynok.ru
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 text-ocean-400 flex-shrink-0 mt-0.5" />
                <span>ул. Рыбацкая 12, Москва</span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Clock className="w-4 h-4 text-ocean-400 flex-shrink-0 mt-0.5" />
                <span>{tr.footer.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs">
            © {new Date().getFullYear()} РыбаРынок. {tr.footer.rights}
          </p>
          <p className="text-xs">
            Smart Sales System — Powered by AI
          </p>
        </div>
      </div>
    </footer>
  )
}
