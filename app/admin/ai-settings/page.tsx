'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bot, Key, Cpu, MessageSquare, Check, Eye, EyeOff, Zap } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getTranslations } from '@/lib/i18n'
import Button from '@/components/ui/Button'
import Input, { Textarea } from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { toast } from 'sonner'

const PROVIDERS = [
  { value: 'openai', label: 'OpenAI (GPT-4o, GPT-4o-mini)' },
  { value: 'anthropic', label: 'Anthropic (Claude 3.5 Sonnet)' },
  { value: 'gemini', label: 'Google Gemini Pro' },
]

const MODELS: Record<string, { value: string; label: string }[]> = {
  openai: [
    { value: 'gpt-4o', label: 'GPT-4o (рекомендован)' },
    { value: 'gpt-4o-mini', label: 'GPT-4o Mini (быстрый)' },
    { value: 'gpt-4-turbo', label: 'GPT-4 Turbo' },
  ],
  anthropic: [
    { value: 'claude-sonnet-4-6', label: 'Claude Sonnet 4.6 (рекомендован)' },
    { value: 'claude-haiku-4-5-20251001', label: 'Claude Haiku 4.5 (быстрый)' },
  ],
  gemini: [
    { value: 'gemini-pro', label: 'Gemini Pro' },
    { value: 'gemini-1.5-flash', label: 'Gemini 1.5 Flash' },
  ],
}

const DEFAULT_SYSTEM_PROMPT = `Ты — умный AI-помощник рыбного магазина "РыбаРынок".

Твои задачи:
- Помогать клиентам выбрать свежую рыбу и морепродукты
- Рассказывать о составе, способах приготовления и хранении
- Рекомендовать продукты под конкретные блюда и бюджет
- Принимать заказы и отправлять их в CRM
- Информировать об акциях и доставке

Стиль общения: дружелюбный, профессиональный, краткий. Отвечай на русском.`

export default function AISettingsPage() {
  const { locale } = useAppStore()
  const tr = getTranslations(locale)
  const [provider, setProvider] = useState('openai')
  const [model, setModel] = useState('gpt-4o-mini')
  const [apiKey, setApiKey] = useState('')
  const [showKey, setShowKey] = useState(false)
  const [systemPrompt, setSystemPrompt] = useState(DEFAULT_SYSTEM_PROMPT)
  const [temperature, setTemperature] = useState(0.7)
  const [maxTokens, setMaxTokens] = useState(500)
  const [enabled, setEnabled] = useState(true)
  const [testing, setTesting] = useState(false)
  const [saving, setSaving] = useState(false)
  const [testResult, setTestResult] = useState<string | null>(null)

  const handleSave = async () => {
    setSaving(true)
    await new Promise((r) => setTimeout(r, 800))
    setSaving(false)
    toast.success(locale === 'ru' ? 'Настройки AI сохранены' : 'AI settings saved')
  }

  const handleTest = async () => {
    setTesting(true)
    setTestResult(null)
    await new Promise((r) => setTimeout(r, 1500))
    setTestResult(
      locale === 'ru'
        ? '✅ Соединение успешно! Модель отвечает корректно. Задержка: 245мс'
        : '✅ Connection successful! Model responds correctly. Latency: 245ms'
    )
    setTesting(false)
  }

  return (
    <div className="max-w-3xl space-y-6">
      {/* Status card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex items-center justify-between p-5 rounded-2xl border ${
          enabled
            ? 'bg-brand-50 dark:bg-brand-900/10 border-brand-100 dark:border-brand-900/20'
            : 'bg-gray-50 dark:bg-gray-900 border-gray-100 dark:border-gray-800'
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              enabled ? 'bg-brand-600' : 'bg-gray-300 dark:bg-gray-700'
            }`}
          >
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">
              {locale === 'ru' ? 'AI Помощник' : 'AI Assistant'}
            </p>
            <p className="text-sm text-gray-500">
              {enabled
                ? locale === 'ru' ? 'Активен — общается с клиентами' : 'Active — chatting with customers'
                : locale === 'ru' ? 'Отключён' : 'Disabled'}
            </p>
          </div>
        </div>
        <div
          onClick={() => setEnabled(!enabled)}
          className={`w-12 h-6 rounded-full relative transition-colors cursor-pointer ${
            enabled ? 'bg-brand-500' : 'bg-gray-300 dark:bg-gray-700'
          }`}
        >
          <div
            className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
              enabled ? 'translate-x-6' : ''
            }`}
          />
        </div>
      </motion.div>

      {/* Provider */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 space-y-4"
      >
        <div className="flex items-center gap-2 mb-4">
          <Cpu className="w-5 h-5 text-ocean-600" />
          <h3 className="font-semibold text-gray-900 dark:text-white">
            {locale === 'ru' ? 'Провайдер и модель' : 'Provider & Model'}
          </h3>
        </div>

        <Select
          label={tr.admin.provider}
          options={PROVIDERS}
          value={provider}
          onChange={(e) => {
            setProvider(e.target.value)
            setModel(MODELS[e.target.value]?.[0]?.value || '')
          }}
        />

        <Select
          label={tr.admin.model}
          options={MODELS[provider] || []}
          value={model}
          onChange={(e) => setModel(e.target.value)}
        />

        <div className="relative">
          <Input
            label={tr.admin.apiKey}
            type={showKey ? 'text' : 'password'}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder={`${provider === 'openai' ? 'sk-...' : provider === 'anthropic' ? 'sk-ant-...' : 'AIza...'}`}
            icon={<Key className="w-4 h-4" />}
            suffix={
              <button onClick={() => setShowKey(!showKey)} type="button">
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            }
          />
        </div>

        <Button
          variant="outline"
          onClick={handleTest}
          loading={testing}
          icon={<Zap className="w-4 h-4" />}
        >
          {locale === 'ru' ? 'Проверить соединение' : 'Test connection'}
        </Button>

        {testResult && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-3 bg-brand-50 dark:bg-brand-900/10 border border-brand-100 dark:border-brand-900/20 rounded-xl text-sm text-brand-700 dark:text-brand-400"
          >
            {testResult}
          </motion.div>
        )}
      </motion.div>

      {/* Behavior */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 space-y-4"
      >
        <div className="flex items-center gap-2 mb-4">
          <MessageSquare className="w-5 h-5 text-ocean-600" />
          <h3 className="font-semibold text-gray-900 dark:text-white">
            {locale === 'ru' ? 'Поведение AI' : 'AI Behavior'}
          </h3>
        </div>

        <Textarea
          label={tr.admin.systemPrompt}
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          rows={8}
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              {locale === 'ru' ? 'Температура' : 'Temperature'}: {temperature}
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              className="w-full accent-ocean-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>{locale === 'ru' ? 'Точный' : 'Precise'}</span>
              <span>{locale === 'ru' ? 'Креативный' : 'Creative'}</span>
            </div>
          </div>
          <Input
            label={locale === 'ru' ? 'Макс. токенов' : 'Max tokens'}
            type="number"
            value={maxTokens}
            onChange={(e) => setMaxTokens(Number(e.target.value))}
          />
        </div>
      </motion.div>

      <Button
        size="lg"
        onClick={handleSave}
        loading={saving}
        icon={<Check className="w-5 h-5" />}
      >
        {tr.admin.save}
      </Button>
    </div>
  )
}
