export type Locale = 'ru' | 'en' | 'uz'

export type OrderStatus = 'NEW' | 'PROCESSING' | 'READY' | 'DELIVERED' | 'CANCELLED'
export type DeliveryType = 'PICKUP' | 'DELIVERY'

export interface Product {
  id: string
  name: string
  nameRu: string
  description: string
  descriptionRu: string
  price: number
  oldPrice?: number | null
  image: string
  images: string[]
  category: string
  categoryRu: string
  weight?: string | null
  origin?: string | null
  inStock: boolean
  featured: boolean
  rating: number
  reviewCount: number
  createdAt: string
  updatedAt: string
}

export interface Customer {
  id: string
  name: string
  phone?: string | null
  email?: string | null
  address?: string | null
  source?: string | null
  notes?: string | null
  createdAt: string
  updatedAt: string
  orders?: Order[]
}

export interface OrderItem {
  id: string
  quantity: number
  price: number
  productId: string
  product: Product
}

export interface Order {
  id: string
  orderNumber: string
  status: OrderStatus
  totalAmount: number
  deliveryType: DeliveryType
  address?: string | null
  notes?: string | null
  source?: string | null
  customerId?: string | null
  customer?: Customer | null
  guestName?: string | null
  guestPhone?: string | null
  items: OrderItem[]
  createdAt: string
  updatedAt: string
}

export interface Promotion {
  id: string
  title: string
  titleRu: string
  description: string
  descriptionRu: string
  discount: number
  image?: string | null
  active: boolean
  startsAt: string
  endsAt?: string | null
  createdAt: string
  updatedAt: string
}

export interface Review {
  id: string
  author: string
  rating: number
  text: string
  textRu?: string | null
  productId: string
  approved: boolean
  createdAt: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface AIMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface DashboardStats {
  totalOrders: number
  todayOrders: number
  totalRevenue: number
  todayRevenue: number
  totalCustomers: number
  newCustomers: number
  recentOrders: Order[]
  ordersByStatus: { status: string; count: number }[]
}
