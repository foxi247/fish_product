'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, Product, Locale, AIMessage } from '@/types'

interface AppStore {
  // Locale
  locale: Locale
  setLocale: (locale: Locale) => void

  // Cart
  cart: CartItem[]
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  cartTotal: () => number
  cartCount: () => number

  // AI Chat
  chatOpen: boolean
  setChatOpen: (open: boolean) => void
  aiMessages: AIMessage[]
  addAIMessage: (message: AIMessage) => void
  clearAIMessages: () => void

  // Presentation mode
  presentationMode: boolean
  setPresentationMode: (active: boolean) => void
  presentationStep: number
  setPresentationStep: (step: number) => void

  // UI
  darkMode: boolean
  setDarkMode: (dark: boolean) => void
  orderModalOpen: boolean
  setOrderModalOpen: (open: boolean) => void
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Locale
      locale: 'ru',
      setLocale: (locale) => set({ locale }),

      // Cart
      cart: [],
      addToCart: (product, quantity = 1) => {
        const existing = get().cart.find((item) => item.product.id === product.id)
        if (existing) {
          set({
            cart: get().cart.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          })
        } else {
          set({ cart: [...get().cart, { product, quantity }] })
        }
      },
      removeFromCart: (productId) => {
        set({ cart: get().cart.filter((item) => item.product.id !== productId) })
      },
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId)
          return
        }
        set({
          cart: get().cart.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        })
      },
      clearCart: () => set({ cart: [] }),
      cartTotal: () => {
        return get().cart.reduce((total, item) => total + item.product.price * item.quantity, 0)
      },
      cartCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0)
      },

      // AI Chat
      chatOpen: false,
      setChatOpen: (open) => set({ chatOpen: open }),
      aiMessages: [],
      addAIMessage: (message) => {
        set({ aiMessages: [...get().aiMessages, message] })
      },
      clearAIMessages: () => set({ aiMessages: [] }),

      // Presentation mode
      presentationMode: false,
      setPresentationMode: (active) => set({ presentationMode: active }),
      presentationStep: 0,
      setPresentationStep: (step) => set({ presentationStep: step }),

      // UI
      darkMode: false,
      setDarkMode: (dark) => set({ darkMode: dark }),
      orderModalOpen: false,
      setOrderModalOpen: (open) => set({ orderModalOpen: open }),
    }),
    {
      name: 'fish-store-app',
      partialize: (state) => ({
        locale: state.locale,
        cart: state.cart,
        darkMode: state.darkMode,
      }),
    }
  )
)
