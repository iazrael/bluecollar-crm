'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Customer } from '@/types'
import { Phone, Mail, MapPin, Edit, Trash2 } from 'lucide-react'

interface CustomerListProps {
  onAdd: boolean
  onCloseModal: () => void
}

export default function CustomerList({ onAdd, onCloseModal }: CustomerListProps) {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    notes: ''
  })

  // Load customers from localStorage for MVP demo
  useEffect(() => {
    const stored = localStorage.getItem('bluecollar_customers')
    if (stored) {
      setCustomers(JSON.parse(stored))
    } else {
      // Initialize with demo data
      const demoCustomers: Customer[] = [
        {
          id: '1',
          name: '张三',
          phone: '138****1234',
          email: 'zhangsan@email.com',
          address: '朝阳区xx小区',
          notes: '老客户，信誉好',
          created_at: new Date().toISOString()
        },
        {
          id: '2',
          name: '李四',
          phone: '139****5678',
          email: '',
          address: '海淀区xx大厦',
          notes: '第一次合作',
          created_at: new Date().toISOString()
        }
      ]
      setCustomers(demoCustomers)
      localStorage.setItem('bluecollar_customers', JSON.stringify(demoCustomers))
    }
  }, [])

  // Open modal when onAdd prop changes
  useEffect(() => {
    if (onAdd) {
      handleOpenModal()
    }
  }, [onAdd])

  const handleOpenModal = (customer?: Customer) => {
    if (customer) {
      setEditingCustomer(customer)
      setFormData({
        name: customer.name,
        phone: customer.phone,
        email: customer.email || '',
        address: customer.address || '',
        notes: customer.notes || ''
      })
    } else {
      setEditingCustomer(null)
      setFormData({ name: '', phone: '', email: '', address: '', notes: '' })
    }
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingCustomer(null)
    onCloseModal()
  }

  const handleSave = () => {
    if (!formData.name || !formData.phone) {
      alert('请填写姓名和电话')
      return
    }

    let updatedCustomers: Customer[]
    if (editingCustomer) {
      updatedCustomers = customers.map(c =>
        c.id === editingCustomer.id
          ? { ...c, ...formData }
          : c
      )
    } else {
      const newCustomer: Customer = {
        id: Date.now().toString(),
        ...formData,
        created_at: new Date().toISOString()
      }
      updatedCustomers = [...customers, newCustomer]
    }

    setCustomers(updatedCustomers)
    localStorage.setItem('bluecollar_customers', JSON.stringify(updatedCustomers))
    handleCloseModal()
  }

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这个客户吗？')) {
      const updatedCustomers = customers.filter(c => c.id !== id)
      setCustomers(updatedCustomers)
      localStorage.setItem('bluecollar_customers', JSON.stringify(updatedCustomers))
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">客户管理</h2>
        <Badge variant="outline">{customers.length} 位客户</Badge>
      </div>

      {customers.length === 0 ? (
        <Card className="p-8 text-center text-gray-500">
          <p>还没有客户，点击"新增"添加第一个客户</p>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {customers.map((customer) => (
            <Card key={customer.id} className="p-6">
              <div className="mb-4 flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {customer.name}
                  </h3>
                  <div className="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      {customer.phone}
                    </div>
                    {customer.email && (
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        {customer.email}
                      </div>
                    )}
                    {customer.address && (
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {customer.address}
                      </div>
                    )}
                  </div>
                  {customer.notes && (
                    <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                      {customer.notes}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleOpenModal(customer)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(customer.id)}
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
            <DialogTitle>{editingCustomer ? '编辑客户' : '新增客户'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                姓名 *
              </label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="请输入客户姓名"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                电话 *
              </label>
              <Input
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="请输入电话号码"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                邮箱
              </label>
              <Input
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="请输入邮箱（可选）"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                地址
              </label>
              <Input
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="请输入地址（可选）"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                备注
              </label>
              <Textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="请输入备注信息（可选）"
                rows={3}
              />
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
