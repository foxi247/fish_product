import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Clear existing data
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.review.deleteMany()
  await prisma.product.deleteMany()
  await prisma.promotion.deleteMany()
  await prisma.customer.deleteMany()
  await prisma.siteSettings.deleteMany()
  await prisma.aISettings.deleteMany()

  // Seed products
  const products = await Promise.all([
    prisma.product.create({
      data: {
        name: 'Atlantic Salmon',
        nameRu: 'Лосось атлантический',
        description: 'Fresh Norwegian salmon. Rich in Omega-3 fatty acids.',
        descriptionRu: 'Свежий норвежский лосось. Богат омега-3 жирными кислотами.',
        price: 1290,
        oldPrice: 1490,
        image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80',
        images: ['https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80'],
        category: 'Salmon',
        categoryRu: 'Лосось',
        weight: '1 кг',
        origin: 'Норвегия',
        inStock: true,
        featured: true,
        rating: 4.9,
        reviewCount: 128,
      },
    }),
    prisma.product.create({
      data: {
        name: 'King Crab',
        nameRu: 'Краб камчатский',
        description: 'Wild-caught Kamchatka king crab.',
        descriptionRu: 'Дикий камчатский краб.',
        price: 4500,
        image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=800&q=80',
        images: ['https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=800&q=80'],
        category: 'Crab',
        categoryRu: 'Краб',
        weight: '1 кг',
        origin: 'Камчатка',
        inStock: true,
        featured: true,
        rating: 4.8,
        reviewCount: 64,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Tiger Shrimp',
        nameRu: 'Тигровые креветки',
        description: 'Large tiger shrimps, head-on.',
        descriptionRu: 'Крупные тигровые креветки с головой.',
        price: 890,
        oldPrice: 1100,
        image: 'https://images.unsplash.com/photo-1565680018434-b1ba95d4b0a1?w=800&q=80',
        images: ['https://images.unsplash.com/photo-1565680018434-b1ba95d4b0a1?w=800&q=80'],
        category: 'Shrimp',
        categoryRu: 'Креветки',
        weight: '500 г',
        origin: 'Вьетнам',
        inStock: true,
        featured: false,
        rating: 4.7,
        reviewCount: 89,
      },
    }),
  ])

  // Seed customers
  const customer = await prisma.customer.create({
    data: {
      name: 'Иван Петров',
      phone: '+79001234567',
      email: 'ivan@example.com',
      address: 'ул. Ленина 15, кв. 42',
      source: 'website',
    },
  })

  // Seed orders
  await prisma.order.create({
    data: {
      orderNumber: 'FS-260422-0001',
      status: 'NEW',
      totalAmount: 2580,
      deliveryType: 'DELIVERY',
      address: 'ул. Ленина 15, кв. 42',
      source: 'website',
      customerId: customer.id,
      items: {
        create: [
          {
            productId: products[0].id,
            quantity: 2,
            price: products[0].price,
          },
        ],
      },
    },
  })

  // Seed promotions
  await prisma.promotion.create({
    data: {
      title: 'Weekend Special: 20% off Salmon',
      titleRu: 'Выходной Special: 20% на лосось',
      description: 'Get 20% off all salmon products this weekend.',
      descriptionRu: 'Скидка 20% на весь лосось в выходные.',
      discount: 20,
      active: true,
      endsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  })

  // Seed site settings
  await prisma.siteSettings.createMany({
    data: [
      { key: 'store_name', value: 'РыбаРынок', description: 'Store name in Russian' },
      { key: 'store_name_en', value: 'FishRynok', description: 'Store name in English' },
      { key: 'phone', value: '+7 (900) 123-45-67', description: 'Contact phone' },
      { key: 'email', value: 'info@fishrynok.ru', description: 'Contact email' },
      { key: 'address', value: 'ул. Рыбацкая 12, Москва', description: 'Store address' },
      { key: 'delivery_free_from', value: '3000', description: 'Free delivery threshold' },
    ],
  })

  // Seed AI settings
  await prisma.aISettings.create({
    data: {
      provider: 'openai',
      model: 'gpt-4o-mini',
      temperature: 0.7,
      maxTokens: 500,
      enabled: true,
      systemPrompt: `Ты AI помощник рыбного магазина РыбаРынок. Помогай клиентам выбрать рыбу, рассказывай о ценах и доставке.`,
    },
  })

  console.log('✅ Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
