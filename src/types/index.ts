export interface Customer {
  id: string
  name: string
  phone: string
  email?: string
  address?: string
  notes?: string
  created_at: string
}

export interface Appointment {
  id: string
  customer_id: string
  customer_name: string
  customer_phone: string
  date: string
  time: string
  service: string
  status: 'scheduled' | 'completed' | 'cancelled'
  notes?: string
  created_at: string
}

export interface Order {
  id: string
  customer_id: string
  customer_name: string
  customer_phone: string
  amount: number
  status: 'pending' | 'paid' | 'cancelled'
  notes?: string
  created_at: string
}

export interface WaitlistEmail {
  id: string
  email: string
  created_at: string
}
