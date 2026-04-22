import { NextRequest, NextResponse } from 'next/server'

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await request.json()
  const { status } = body

  const validStatuses = ['NEW', 'PROCESSING', 'READY', 'DELIVERED', 'CANCELLED']
  if (status && !validStatuses.includes(status)) {
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
  }

  // In production: prisma.order.update(...)
  return NextResponse.json({
    order: {
      id: params.id,
      status,
      updatedAt: new Date().toISOString(),
    },
  })
}
