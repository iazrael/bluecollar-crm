'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Appointment, Customer } from '@/types'
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, Plus, CheckCircle, XCircle, Clock as PendingIcon } from 'lucide-react'
import { format, addDays, subDays, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isSameMonth, parseISO } from 'date-fns'
import { zhCN } from 'date-fns/locale'

interface AppointmentCalendarProps {
  onAdd: boolean
  onCloseModal: () => void
}

export default function AppointmentCalendar({ onAdd, onCloseModal }: AppointmentCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    customer_id: '',
    customer_name: '',
    customer_phone: '',
    date: '',
    time: '',
    service: '',
    status: 'scheduled' as Appointment['status'],
    notes: ''
  })

  // Load data from localStorage for MVP demo
  useEffect(() => {
    const storedAppointments = localStorage.getItem('bluecollar_appointments')
    if (storedAppointments) {
      setAppointments(JSON.parse(storedAppointments))
    } else {
      // Initialize with demo data
      const today = new Date()
      const tomorrow = addDays(today, 1)
      const demoAppointments: Appointment[] = [
        {
          id: '1',
          customer_id: '1',
          customer_name: '张三',
          customer_phone: '138****1234',
          date: format(today, 'yyyy-MM-dd'),
          time: '09:00',
          service: '水管维修',
          status: 'completed',
          notes: '更换水龙头',
          created_at: new Date().toISOString()
        },
        {
          id: '2',
          customer_id: '2',
          customer_name: '李四',
          customer_phone: '139****5678',
          date: format(tomorrow, 'yyyy-MM-dd'),
          time: '14:00',
          service: '电路检修',
          status: 'scheduled',
          notes: '检修插座问题',
          created_at: new Date().toISOString()
        }
      ]
      setAppointments(demoAppointments)
      localStorage.setItem('bluecollar_appointments', JSON.stringify(demoAppointments))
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

  const handleOpenModal = (appointment?: Appointment, date?: string) => {
    if (appointment) {
      setEditingAppointment(appointment)
      setFormData({
        customer_id: appointment.customer_id,
        customer_name: appointment.customer_name,
        customer_phone: appointment.customer_phone,
        date: appointment.date,
        time: appointment.time,
        service: appointment.service,
        status: appointment.status,
        notes: appointment.notes || ''
      })
    } else {
      setEditingAppointment(null)
      setFormData({
        customer_id: '',
        customer_name: '',
        customer_phone: '',
        date: date || format(currentDate, 'yyyy-MM-dd'),
        time: '',
        service: '',
        status: 'scheduled',
        notes: ''
      })
    }
    setSelectedDate(date || null)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingAppointment(null)
    onCloseModal()
  }

  const handleSave = () => {
    if (!formData.customer_name || !formData.date || !formData.time || !formData.service) {
      alert('请填写所有必填字段')
      return
    }

    let updatedAppointments: Appointment[]
    if (editingAppointment) {
      updatedAppointments = appointments.map(a =>
        a.id === editingAppointment.id
          ? { ...a, ...formData }
          : a
      )
    } else {
      const newAppointment: Appointment = {
        id: Date.now().toString(),
        ...formData,
        created_at: new Date().toISOString()
      }
      updatedAppointments = [...appointments, newAppointment]
    }

    setAppointments(updatedAppointments)
    localStorage.setItem('bluecollar_appointments', JSON.stringify(updatedAppointments))
    handleCloseModal()
  }

  const handleStatusChange = (id: string, status: Appointment['status']) => {
    const updatedAppointments = appointments.map(a =>
      a.id === id ? { ...a, status } : a
    )
    setAppointments(updatedAppointments)
    localStorage.setItem('bluecollar_appointments', JSON.stringify(updatedAppointments))
  }

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这个预约吗？')) {
      const updatedAppointments = appointments.filter(a => a.id !== id)
      setAppointments(updatedAppointments)
      localStorage.setItem('bluecollar_appointments', JSON.stringify(updatedAppointments))
    }
  }

  // Calendar calculations
  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const calendarDays = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const getAppointmentsForDate = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd')
    return appointments.filter(a => a.date === dateStr)
  }

  const getStatusIcon = (status: Appointment['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <PendingIcon className="h-4 w-4 text-yellow-500" />
    }
  }

  const getStatusBadge = (status: Appointment['status']) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">已完成</Badge>
      case 'cancelled':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">已取消</Badge>
      default:
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">待完成</Badge>
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">预约日历</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setCurrentDate(subDays(currentDate, 1))}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">
            {format(currentDate, 'yyyy年MM月', { locale: zhCN })}
          </span>
          <Button variant="outline" size="sm" onClick={() => setCurrentDate(addDays(currentDate, 1))}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      <Card className="p-4">
        <div className="grid grid-cols-7 gap-2">
          {['日', '一', '二', '三', '四', '五', '六'].map((day) => (
            <div key={day} className="text-center text-sm font-medium text-gray-500 dark:text-gray-400 py-2">
              {day}
            </div>
          ))}
          {calendarDays.map((date) => {
            const dayAppointments = getAppointmentsForDate(date)
            const isToday = isSameDay(date, new Date())
            const isSelected = selectedDate && isSameDay(date, parseISO(selectedDate))

            return (
              <div
                key={date.toString()}
                onClick={() => handleOpenModal(undefined, format(date, 'yyyy-MM-dd'))}
                className={`
                  min-h-24 cursor-pointer rounded-lg border p-2 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800
                  ${isToday ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700'}
                  ${isSelected ? 'ring-2 ring-blue-500' : ''}
                `}
              >
                <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {format(date, 'd')}
                </div>
                <div className="mt-1 space-y-1">
                  {dayAppointments.slice(0, 2).map((appointment) => (
                    <div
                      key={appointment.id}
                      className="flex items-center gap-1 text-xs"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleOpenModal(appointment)
                      }}
                    >
                      {getStatusIcon(appointment.status)}
                      <span className="truncate text-gray-600 dark:text-gray-300">
                        {appointment.time} {appointment.service}
                      </span>
                    </div>
                  ))}
                  {dayAppointments.length > 2 && (
                    <div className="text-xs text-gray-500">
                      +{dayAppointments.length - 2} 更多
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Today's Appointments */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">今日预约</h3>
        <div className="space-y-2">
          {appointments
            .filter(a => a.date === format(new Date(), 'yyyy-MM-dd'))
            .sort((a, b) => a.time.localeCompare(b.time))
            .map((appointment) => (
              <Card key={appointment.id} className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-500" />
                      <span className="font-semibold text-gray-900 dark:text-white">{appointment.time}</span>
                      {getStatusBadge(appointment.status)}
                    </div>
                    <div className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                      {appointment.service}
                    </div>
                    <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {appointment.customer_name} ({appointment.customer_phone})
                    </div>
                    {appointment.notes && (
                      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        {appointment.notes}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Select
                      value={appointment.status}
                      onValueChange={(value) => handleStatusChange(appointment.id, value as Appointment['status'])}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="scheduled">待完成</SelectItem>
                        <SelectItem value="completed">已完成</SelectItem>
                        <SelectItem value="cancelled">已取消</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(appointment.id)}
                    >
                      <span className="text-red-500">删除</span>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          {appointments.filter(a => a.date === format(new Date(), 'yyyy-MM-dd')).length === 0 && (
            <Card className="p-8 text-center text-gray-500">
              今天没有预约
            </Card>
          )}
        </div>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingAppointment ? '编辑预约' : '新增预约'}</DialogTitle>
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
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  日期 *
                </label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  时间 *
                </label>
                <Input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                服务内容 *
              </label>
              <Input
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                placeholder="例如：水管维修、电路检修"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                状态
              </label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value as Appointment['status'] })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="scheduled">待完成</SelectItem>
                  <SelectItem value="completed">已完成</SelectItem>
                  <SelectItem value="cancelled">已取消</SelectItem>
                </SelectContent>
              </Select>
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
