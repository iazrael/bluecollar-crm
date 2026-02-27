'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Check, MessageSquare, Smartphone, DollarSign } from 'lucide-react'

export default function LandingPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call - in production this would save to Supabase
    await new Promise(resolve => setTimeout(resolve, 1000))
    setSubmitted(true)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600">
              <Smartphone className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">蓝领掌柜</span>
          </div>
          <Button variant="outline">登录</Button>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
            专为蓝领工人设计的
            <br />
            <span className="text-blue-600">超简CRM</span>
          </h1>
          <p className="mb-8 text-xl text-gray-600 dark:text-gray-300">
            告别Excel和记事本，一个App搞定客户、预约、收款
          </p>

          {/* Email Signup */}
          {!submitted ? (
            <Card className="mx-auto max-w-md p-6">
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <Input
                  type="email"
                  placeholder="输入您的邮箱..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12"
                />
                <Button
                  type="submit"
                  className="h-12 bg-blue-600 text-white hover:bg-blue-700"
                  disabled={loading}
                >
                  {loading ? '提交中...' : '免费预约体验'}
                </Button>
                <p className="text-sm text-gray-500">
                  月费$9，比传统CRM便宜10倍，适合个体户
                </p>
              </form>
            </Card>
          ) : (
            <Card className="mx-auto max-w-md p-8">
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                  <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  感谢您的关注！
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  我们会尽快通知产品上线信息
                </p>
              </div>
            </Card>
          )}

          {/* Key Features */}
          <div className="mt-20 grid gap-8 md:grid-cols-3">
            <FeatureCard
              icon={<MessageSquare className="h-12 w-12 text-blue-600" />}
              title="一个App搞定客户、预约、收款"
              description="告别Excel和记事本，所有信息集中管理，随时查看"
            />
            <FeatureCard
              icon={<Smartphone className="h-12 w-12 text-blue-600" />}
              title="语音输入订单，不用打字"
              description="在路上也能快速记录，解放双手，提高效率"
            />
            <FeatureCard
              icon={<DollarSign className="h-12 w-12 text-blue-600" />}
              title="月费$9，比传统CRM便宜10倍"
              description="专为个体户设计，性价比超高，小成本大提升"
            />
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">
            立即免费预约体验
          </h2>
          <p className="mb-8 text-lg text-gray-600 dark:text-gray-300">
            前100名注册用户可享受3个月免费使用
          </p>
          {!submitted && (
            <Button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              size="lg"
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              立即注册
            </Button>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-gray-600 dark:text-gray-400">
        <p>© 2026 蓝领掌柜. All rights reserved.</p>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <Card className="p-6 transition-transform hover:scale-105">
      <div className="mb-4 flex justify-center">{icon}</div>
      <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
    </Card>
  )
}
