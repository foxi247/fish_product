import { NextRequest, NextResponse } from 'next/server'
import { generateOrderNumber } from '@/lib/utils'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')
  const limit = searchParams.get('limit')

  // In production: query from prisma
  const { MOCK_ORDERS } = await import('@/lib/mock-data')
  let orders = [...MOCK_ORDERS]

  if (status && status !== 'ALL') {
    orders = orders.filter((o) => o.status === status)
  }

  if (limit) {
    orders = orders.slice(0, Number(limit))
  }

  return NextResponse.json({ orders, total: orders.length })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      guestName,
      guestPhone,
      customerId,
      deliveryType,
      address,
      notes,
      source,
      items,
      totalAmount,
    } = body

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'No items in order' }, { status: 400 })
    }

    const orderNumber = generateOrderNumber()

    // In production: prisma.order.create(...)
    const order = {
      id: Date.now().toString(),
      orderNumber,
      status: 'NEW',
      totalAmount: totalAmount || items.reduce((sum: number, item: { price: number; quantity: number }) => sum + item.price * item.quantity, 0),
      deliveryType: deliveryType || 'DELIVERY',
      address: address || null,
      notes: notes || null,
      source: source || 'website',
      customerId: customerId || null,
      guestName: guestName || null,
      guestPhone: guestPhone || null,
      items,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    return NextResponse.json({ order }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}
