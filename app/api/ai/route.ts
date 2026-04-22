import { NextRequest, NextResponse } from 'next/server'

interface AIRequest {
  message: string
  history?: { role: string; content: string }[]
  provider?: string
  apiKey?: string
  model?: string
}

// Simulated AI responses — in production, call real LLM API
function simulateAIResponse(message: string): string {
  const lower = message.toLowerCase()

  if (lower.includes('лосось') || lower.includes('salmon')) {
    return 'Наш лосось атлантический поступает каждое утро из Норвегии. Отличается нежным, маслянистым вкусом, богат омега-3. Цена: 1 290 ₽/кг. Хотите добавить в заказ?'
  }
  if (lower.includes('краб')) {
    return 'Камчатский краб — король морепродуктов! Мясо нежное, сладковатое. Отлично для запекания или варки. Цена от 4 500 ₽/кг. Есть в наличии сегодня!'
  }
  if (lower.includes('доставк')) {
    return 'Доставляем ежедневно с 9:00 до 21:00. Время доставки 1-2 часа. При заказе от 3 000 ₽ — бесплатно! Курьер позвонит за 30 минут.'
  }
  if (lower.includes('акци') || lower.includes('скидк')) {
    return 'Сейчас у нас акция: скидка 20% на весь лосось до конца недели! Также бесплатная доставка при заказе от 3 000 ₽.'
  }
  if (lower.includes('рецепт') || lower.includes('приготов')) {
    return 'Отличный выбор! Для лосося: маринад (лимон, оливковое масло, розмарин), запекать 20 мин при 180°C. Для краба: варить 15 мин в солёной воде. Что выбрали?'
  }
  if (lower.includes('заказ') || lower.includes('купить')) {
    return 'Оформим заказ прямо сейчас! Что именно хотите? Или воспользуйтесь кнопкой "Заказать" на странице товара — я передам в CRM.'
  }

  return 'Спасибо за вопрос! Наш ассортимент включает свежую рыбу, морепродукты, икру и деликатесы. Уточните, пожалуйста, что вас интересует — помогу выбрать лучшее!'
}

export async function POST(request: NextRequest) {
  try {
    const body: AIRequest = await request.json()
    const { message, provider, apiKey, model } = body

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // If real API key provided, use real LLM
    if (apiKey && provider === 'openai') {
      try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: model || 'gpt-4o-mini',
            messages: [
              {
                role: 'system',
                content: 'Ты AI помощник рыбного магазина РыбаРынок. Помогай клиентам выбрать рыбу, рассказывай о ценах и доставке.',
              },
              { role: 'user', content: message },
            ],
            max_tokens: 300,
            temperature: 0.7,
          }),
        })
        const data = await response.json()
        const reply = data.choices?.[0]?.message?.content || simulateAIResponse(message)
        return NextResponse.json({ reply, provider: 'openai' })
      } catch {
        // Fall through to simulation
      }
    }

    // Simulate response with small delay for realism
    await new Promise((r) => setTimeout(r, 500))
    const reply = simulateAIResponse(message)

    return NextResponse.json({ reply, provider: 'simulated' })
  } catch {
    return NextResponse.json({ error: 'AI request failed' }, { status: 500 })
  }
}
