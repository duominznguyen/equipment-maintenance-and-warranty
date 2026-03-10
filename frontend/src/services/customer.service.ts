import api from './api'

export const getCustomers = async () => {
  const res = await api.get('/customers')
  return res.data
}

export const getCustomerById = async (id: number) => {
  const res = await api.get(`/customers/${id}`)
  return res.data
}

export const createCustomer = async (data: {
  username: string
  password: string
  email: string
  fullName: string
  phone: string
  address: string
  companyName?: string
}) => {
  const res = await api.post('/customers', data)
  return res.data
}

export const updateCustomer = async (id: number, data: {
  fullName?: string
  phone?: string
  address?: string
  companyName?: string
}) => {
  const res = await api.put(`/customers/${id}`, data)
  return res.data
}

export const deleteCustomer = async (id: number) => {
  const res = await api.delete(`/customers/${id}`)
  return res.data
}