'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User, ShoppingCart } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import type { AIMessage } from '@/types'
import { MOCK_PRODUCTS } from '@/lib/mock-data'
import { toast } from 'sonner'

const PRODUCT_SUGGESTIONS = [
  'Лосось атлантический',
  'Краб камчатский',
  'Тигровые креветки',
  'Чёрная икра',
]

const AI_RESPONSES: Record<string, string> = {
  default: 'Отличный вопрос! Наши эксперты подобрали для вас лучшие морепродукты. Что именно вас интересует: рыба, морепродукты или икра?',
  salmon: 'Наш лосось — свежий, норвежский. Отлично подходит для суши, гриля или запекания. Цена: 1 290 ₽/кг. Хотите добавить в корзину?',
  crab: 'Камчатский краб — настоящий деликатес! Мясо нежное и сладкое. Цена: 4 500 ₽/кг. Доставим в течение 2 часов.',
  shrimp: 'Тигровые креветки — прекрасный выбор! Подходят для гриля, варки и коктейля. 890 ₽ за 500г. Могу оформить заказ?',
  caviar: 'Икра — настоящий деликатес. Есть красная (2 800 ₽/500г) и чёрная белуга (15 000 ₽/100г). Для какого occasions?',
  delivery: 'Мы доставляем ежедневно с 9:00 до 21:00. Доставка бесплатна при заказе от 3 000 ₽. Время доставки — 1-2 часа.',
  price: 'У нас конкурентные цены и еженедельные акции. Сейчас скидка 20% на лосось! Хотите узнать о других акциях?',
  recipe: 'Для лосося отлично подойдёт: запечь при 180°C с лимоном и зеленью 20 минут. Для краба — отварить в солёной воде 15 минут. Что готовите?',
  order: 'Конечно, оформлю заказ! Укажите ваш телефон и адрес доставки, и мы свяжемся с вами в течение 5 минут.',
  help: 'Помогу выбрать свежую рыбу! Расскажите: для какого блюда ищете? Сколько персон? Какой бюджет? Подберём идеальный вариант.',
}

function getAIResponse(message: string): string {
  const lower = message.toLowerCase()
  if (lower.includes('лосось') || lower.includes('salmon')) return AI_RESPONSES.salmon
  if (lower.includes('краб') || lower.includes('crab')) return AI_RESPONSES.crab
  if (lower.includes('креветк') || lower.includes('shrimp')) return AI_RESPONSES.shrimp
  if (lower.includes('икра') || lower.includes('caviar')) return AI_RESPONSES.caviar
  if (lower.includes('доставк') || lower.includes('delivery')) return AI_RESPONSES.delivery
  if (lower.includes('цен') || lower.includes('price') || lower.includes('стоит')) return AI_RESPONSES.price
  if (lower.includes('рецепт') || lower.includes('recipe') || lower.includes('готовить')) return AI_RESPONSES.recipe
  if (lower.includes('заказ') || lower.includes('order') || lower.includes('куп')) return AI_RESPONSES.order
  if (lower.includes('помог') || lower.includes('help') || lower.includes('выбор')) return AI_RESPONSES.help
  return AI_RESPONSES.default
}

export default function AIChat() {
  const { locale, chatOpen, setChatOpen, aiMessages, addAIMessage, addToCart } = useAppStore()
  const tr = getTranslations(locale)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [aiMessages, isTyping])

  useEffect(() => {
    if (chatOpen && aiMessages.length === 0) {
      addAIMessage({
        id: 'greeting',
        role: 'assistant',
        content: tr.ai.greeting,
        timestamp: new Date(),
      })
    }
    if (chatOpen) {
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [chatOpen])

  const sendMessage = async (content: string = input.trim()) => {
    if (!content) return

    const userMessage: AIMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    }
    addAIMessage(userMessage)
    setInput('')
    setIsTyping(true)

    await new Promise((r) => setTimeout(r, 800 + Math.random() * 700))

    const response = getAIResponse(content)
    addAIMessage({
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: response,
      timestamp: new Date(),
    })
    setIsTyping(false)
  }

  const handleAddToCartFromChat = (productId: string) => {
    const product = MOCK_PRODUCTS.find((p) => p.id === productId)
    if (product) {
      addToCart(product)
      toast.success(locale === 'ru' ? 'Товар добавлен в корзину!' : 'Added to cart!')
    }
  }

  return (
    <>
      {/* Toggle Button */}
      <AnimatePresence>
        {!chatOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setChatOpen(true)}
            className="fixed bottom-6 right-6 z-30 w-14 h-14 bg-gradient-to-br from-ocean-600 to-brand-600 rounded-2xl shadow-lg shadow-ocean-600/30 flex items-center justify-center hover:shadow-xl hover:shadow-ocean-600/40 transition-shadow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle className="w-6 h-6 text-white" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-brand-500 rounded-full border-2 border-white animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 z-30 w-80 sm:w-96 h-[520px] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-ocean-600 to-brand-600">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{tr.ai.title}</p>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <p className="text-white/70 text-xs">Online</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/20 text-white/70 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick suggestions */}
            {aiMessages.length <= 1 && (
              <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                <p className="text-xs text-gray-500 mb-2">Быстрые вопросы:</p>
                <div className="flex flex-wrap gap-1.5">
                  {PRODUCT_SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => sendMessage(s)}
                      className="text-xs px-2.5 py-1 bg-ocean-50 dark:bg-ocean-900/20 text-ocean-600 dark:text-ocean-400 rounded-lg hover:bg-ocean-100 dark:hover:bg-ocean-900/40 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {aiMessages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      msg.role === 'assistant'
                        ? 'bg-ocean-100 dark:bg-ocean-900/30'
                        : 'bg-gray-100 dark:bg-gray-800'
                    }`}
                  >
                    {msg.role === 'assistant' ? (
                      <Bot className="w-3.5 h-3.5 text-ocean-600" />
                    ) : (
                      <User className="w-3.5 h-3.5 text-gray-500" />
                    )}
                  </div>
                  <div
                    className={`max-w-[75%] rounded-xl px-3 py-2 text-sm leading-relaxed ${
                      msg.role === 'assistant'
                        ? 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                        : 'bg-ocean-600 text-white'
                    }`}
                  >
                    {msg.content}
                    {msg.role === 'assistant' && msg.content.includes('корзину') && (
                      <button
                        onClick={() => handleAddToCartFromChat('1')}
                        className="mt-2 flex items-center gap-1.5 text-xs text-ocean-600 dark:text-ocean-400 hover:underline"
                      >
                        <ShoppingCart className="w-3 h-3" />
                        {tr.ai.orderNow}
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-2 items-end"
                >
                  <div className="w-7 h-7 rounded-xl bg-ocean-100 dark:bg-ocean-900/30 flex items-center justify-center">
                    <Bot className="w-3.5 h-3.5 text-ocean-600" />
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ repeat: Infinity, delay: i * 0.15, duration: 0.6 }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-gray-100 dark:border-gray-800">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  sendMessage()
                }}
                className="flex gap-2"
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={tr.ai.placeholder}
                  className="flex-1 h-10 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm px-3 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-ocean-500"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="w-10 h-10 bg-ocean-600 hover:bg-ocean-700 disabled:opacity-40 rounded-xl flex items-center justify-center transition-colors"
                >
                  <Send className="w-4 h-4 text-white" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
