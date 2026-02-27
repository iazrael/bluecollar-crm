'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Order, Customer } from '@/types'
import { Receipt, Mic, MicOff, Edit, Trash2, DollarSign } from 'lucide-react'

interface OrderListProps {
  onAdd: boolean
  onCloseModal: () => void
}

export default function OrderList({ onAdd, onCloseModal }: OrderListProps) {
  const [orders, setOrders] = useState<Order[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingOrder, setEditingOrder] = useState<Order | null>(null)
  const [isListening, setIsListening] = useState(false)
  const [formData, setFormData] = useState({
    customer_id: '',
    customer_name: '',
    customer_phone: '',
    amount: '',
    status: 'pending' as Order['status'],
    notes: ''
  })

  // Load data from localStorage for MVP demo
  useEffect(() => {
    const storedOrders = localStorage.getItem('bluecollar_orders')
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders))
    } else {
      // Initialize with demo data
      const demoOrders: Order[] = [
        {
          id: '1',
          customer_id: '1',
          customer_name: '张三',
          customer_phone: '138****1234',
          amount: 500,
          status: 'paid',
          notes: '水管维修费',
          created_at: new Date().toISOString()
        },
        {
          id: '2',
          customer_id: '2',
          customer_phone: '139****5678',
          customer_name: '李四',
          amount: 800,
          status: 'pending',
          notes: '电路检修费用，待收款',
          created_at: new Date().toISOString()
        }
      ]
      setOrders(demoOrders)
      localStorage.setItem('bluecollar_orders', JSON.stringify(demoOrders))
    }

    const storedCustomers = localStorage.getItem('bluecollar_customers')
    if (storedCustomers) {
      setCustomers(JSON.parse(storedCustomers))
    }
  }, [])

  // Open modal when onAdd prop changes
  useEffect(() => {
    if (onAdd) {
      handleOpenModal()
    }
  }, [onAdd])

  const handleOpenModal = (order?: Order) => {
    if (order) {
      setEditingOrder(order)
      setFormData({
        customer_id: order.customer_id,
        customer_name: order.customer_name,
        customer_phone: order.customer_phone,
        amount: order.amount.toString(),
        status: order.status,
        notes: order.notes || ''
      })
    } else {
      setEditingOrder(null)
      setFormData({
        customer_id: '',
        customer_name: '',
        customer_phone: '',
        amount: '',
        status: 'pending',
        notes: ''
      })
    }
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingOrder(null)
    if (isListening) {
      stopListening()
    }
    onCloseModal()
  }

  const handleSave = () => {
    if (!formData.customer_name || !formData.customer_phone || !formData.amount) {
      alert('请填写客户姓名、电话和金额')
      return
    }

    let updatedOrders: Order[]
    if (editingOrder) {
      updatedOrders = orders.map(o =>
        o.id === editingOrder.id
          ? { ...o, ...formData, amount: parseFloat(formData.amount) }
          : o
      )
    } else {
      const newOrder: Order = {
        id: Date.now().toString(),
        customer_id: formData.customer_id || Date.now().toString(),
        customer_name: formData.customer_name,
        customer_phone: formData.customer_phone,
        amount: parseFloat(formData.amount),
        status: formData.status,
        notes: formData.notes,
        created_at: new Date().toISOString()
      }
      updatedOrders = [...orders, newOrder]
    }

    setOrders(updatedOrders)
    localStorage.setItem('bluecollar_orders', JSON.stringify(updatedOrders))
    handleCloseModal()
  }

  const handleStatusChange = (id: string, status: Order['status']) => {
    const updatedOrders = orders.map(o =>
      o.id === id ? { ...o, status } : o
    )
    setOrders(updatedOrders)
    localStorage.setItem('bluecollar_orders', JSON.stringify(updatedOrders))
  }

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这个订单吗？')) {
      const updatedOrders = orders.filter(o => o.id !== id)
      setOrders(updatedOrders)
      localStorage.setItem('bluecollar_orders', JSON.stringify(updatedOrders))
    }
  }

  // Voice input using Web Speech API
  const startListening = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      const recognition = new SpeechRecognition()

      recognition.lang = 'zh-CN'
      recognition.continuous = false
      recognition.interimResults = false

      recognition.onstart = () => {
        setIsListening(true)
      }

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setFormData({ ...formData, notes: formData.notes ? formData.notes + ' ' + transcript : transcript })
        setIsListening(false)
      }

      recognition.onerror = () => {
        alert('语音识别失败，请重试')
        setIsListening(false)
      }

      recognition.onend = () => {
        setIsListening(false)
      }

      recognition.start()
    } else {
      alert('您的浏览器不支持语音识别功能')
    }
  }

  const stopListening = () => {
    setIsListening(false)
  }

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">已收款</Badge>
      case 'cancelled':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">已取消</Badge>
      default:
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">待收款</Badge>
    }
  }

  const totalPending = orders.filter(o => o.status === 'pending').reduce((sum, o) => sum + o.amount, 0)
  const totalPaid = orders.filter(o => o.status === 'paid').reduce((sum, o) => sum + o.amount, 0)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">订单管理</h2>
        <div className="flex items-center gap-4">
          <Card className="px-4 py-2">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-yellow-500" />
              <span className="text-sm text-gray-600 dark:text-gray-300">待收款：</span>
              <span className="font-semibold text-gray-900 dark:text-white">¥{totalPending}</span>
            </div>
          </Card>
          <Card className="px-4 py-2">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-green-500" />
              <span className="text-sm text-gray-600 dark:text-gray-300">已收款：</span>
              <span className="font-semibold text-gray-900 dark:text-white">¥{totalPaid}</span>
            </div>
          </Card>
        </div>
      </div>

      {orders.length === 0 ? (
        <Card className="p-8 text-center text-gray-500">
          <p>还没有订单，点击"新增"创建第一个订单</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {orders.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).map((order) => (
            <Card key={order.id} className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <Receipt className="h-5 w-5 text-blue-500" />
                    <span className="text-lg font-semibold text-gray-900 dark:text-white">
                      ¥{order.amount}
                    </span>
                    {getStatusBadge(order.status)}
                  </div>
                  <div className="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-300">
                    <div>
                      <span className="font-medium">客户：</span>
                      {order.customer_name} ({order.customer_phone})
                    </div>
                    {order.notes && (
                      <div>
                        <span className="font-medium">备注：</span>
                        {order.notes}
                      </div>
                    )}
                    <div className="text-xs text-gray-500">
                      创建时间：{new Date(order.created_at).toLocaleString('zh-CN')}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Select
                    value={order.status}
                    onValueChange={(value) => handleStatusChange(order.id, value as Order['status'])}
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">待收款</SelectItem>
                      <SelectItem value="paid">已收款</SelectItem>
                      <SelectItem value="cancelled">已取消</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleOpenModal(order)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(order.id)}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingOrder ? '编辑订单' : '新增订单'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                客户姓名 *
              </label>
              <Input
                value={formData.customer_name}
                onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                placeholder="请输入客户姓名"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                客户电话 *
              </label>
              <Input
                value={formData.customer_phone}
                onChange={(e) => setFormData({ ...formData, customer_phone: e.target.value })}
                placeholder="请输入电话号码"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                金额 *
              </label>
              <Input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="请输入金额"
                min="0"
                step="0.01"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                状态
              </label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value as Order['status'] })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">待收款</SelectItem>
                  <SelectItem value="paid">已收款</SelectItem>
                  <SelectItem value="cancelled">已取消</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                备注（支持语音输入）
              </label>
              <div className="flex gap-2">
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="请输入备注信息，或点击麦克风进行语音输入"
                  rows={4}
                />
                <Button
                  type="button"
                  variant={isListening ? "destructive" : "outline"}
                  className="flex-shrink-0"
                  onClick={isListening ? stopListening : startListening}
                >
                  {isListening ? (
                    <MicOff className="h-5 w-5" />
                  ) : (
                    <Mic className="h-5 w-5" />
                  )}
                </Button>
              </div>
              {isListening && (
                <p className="mt-2 text-sm text-blue-600 dark:text-blue-400">
                  正在聆听...
                </p>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={handleCloseModal}>
              取消
            </Button>
            <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
              保存
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
