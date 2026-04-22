import { NextRequest, NextResponse } from 'next/server'
import { generateOrderNumber } from '@/lib/utils'

interface TelegramUpdate {
  message?: {
    chat: { id: number }
    text?: string
    from?: { first_name?: string; username?: string }
  }
}

// Simulated Telegram webhook handler
export async function POST(request: NextRequest) {
  try {
    const update: TelegramUpdate = await request.json()

    if (!update.message) {
      return NextResponse.json({ ok: true })
    }

    const { text, chat, from } = update.message
    const chatId = chat.id
    const userName = from?.first_name || from?.username || 'Telegram User'

    // Parse order from message
    if (text?.toLowerCase().includes('заказ') || text?.toLowerCase().includes('хочу')) {
      const order = {
        id: Date.now().toString(),
        orderNumber: generateOrderNumber(),
        status: 'NEW',
        source: 'telegram',
        guestName: userName,
        guestPhone: `tg:${chatId}`,
        totalAmount: 0,
        items: [],
        createdAt: new Date().toISOString(),
      }

      // In production: save to DB and send Telegram reply
      console.log('New Telegram order:', order)
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
