import { NextResponse } from 'next/server'
import { MOCK_DASHBOARD_STATS } from '@/lib/mock-data'

export async function GET() {
  // In production: aggregate from prisma
  const stats = {
    ...MOCK_DASHBOARD_STATS,
    // Add some dynamic variance
    todayOrders: MOCK_DASHBOARD_STATS.todayOrders + Math.floor(Math.random() * 3),
    todayRevenue:
      MOCK_DASHBOARD_STATS.todayRevenue + Math.floor(Math.random() * 5000),
  }

  return NextResponse.json(stats)
}
