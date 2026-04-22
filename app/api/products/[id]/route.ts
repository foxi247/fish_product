import { NextRequest, NextResponse } from 'next/server'
import { MOCK_PRODUCTS } from '@/lib/mock-data'

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const product = MOCK_PRODUCTS.find((p) => p.id === params.id)

  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 })
  }

  return NextResponse.json({ product })
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await request.json()

  // In production: prisma.product.update(...)
  const updated = {
    ...body,
    id: params.id,
    updatedAt: new Date().toISOString(),
  }

  return NextResponse.json({ product: updated })
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  // In production: prisma.product.delete(...)
  return NextResponse.json({ success: true, id: params.id })
}
