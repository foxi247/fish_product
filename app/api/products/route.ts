import { NextRequest, NextResponse } from 'next/server'
import { MOCK_PRODUCTS } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const featured = searchParams.get('featured')
  const search = searchParams.get('search')
  const limit = searchParams.get('limit')

  let products = [...MOCK_PRODUCTS]

  if (category && category !== 'all') {
    products = products.filter((p) => p.category === category)
  }

  if (featured === 'true') {
    products = products.filter((p) => p.featured)
  }

  if (search) {
    const q = search.toLowerCase()
    products = products.filter(
      (p) =>
        p.nameRu.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.categoryRu.toLowerCase().includes(q)
    )
  }

  if (limit) {
    products = products.slice(0, Number(limit))
  }

  return NextResponse.json({ products, total: products.length })
}

export async function POST(request: NextRequest) {
  const body = await request.json()

  // In production: prisma.product.create(...)
  const newProduct = {
    ...body,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  return NextResponse.json({ product: newProduct }, { status: 201 })
}
