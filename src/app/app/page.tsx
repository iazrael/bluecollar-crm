'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import CustomerList from '@/components/customers/CustomerList'
import AppointmentCalendar from '@/components/appointments/AppointmentCalendar'
import OrderList from '@/components/orders/OrderList'
import { Users, Calendar, Receipt, Plus } from 'lucide-react'

export default function AppPage() {
  const [activeTab, setActiveTab] = useState('customers')
  const [showAddModal, setShowAddModal] = useState(false)

  const handleAdd = () => {
    setShowAddModal(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              蓝领掌柜
            </h1>
            <Button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              新增
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white dark:bg-gray-800">
            <TabsTrigger value="customers" className="gap-2">
              <Users className="h-4 w-4" />
              客户
            </TabsTrigger>
            <TabsTrigger value="appointments" className="gap-2">
              <Calendar className="h-4 w-4" />
              预约
            </TabsTrigger>
            <TabsTrigger value="orders" className="gap-2">
              <Receipt className="h-4 w-4" />
              订单
            </TabsTrigger>
          </TabsList>

          <TabsContent value="customers" className="mt-6">
            <CustomerList onAdd={showAddModal} onCloseModal={() => setShowAddModal(false)} />
          </TabsContent>

          <TabsContent value="appointments" className="mt-6">
            <AppointmentCalendar onAdd={showAddModal} onCloseModal={() => setShowAddModal(false)} />
          </TabsContent>

          <TabsContent value="orders" className="mt-6">
            <OrderList onAdd={showAddModal} onCloseModal={() => setShowAddModal(false)} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
