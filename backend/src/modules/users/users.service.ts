import bcrypt from 'bcryptjs'
import prisma from '../../config/database.js'

// Lấy danh sách tất cả users
export const getAll = async () => {
  return prisma.user.findMany({
    select: {
      id: true,
      username: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true,
      customer: { select: { fullName: true, phone: true } },
      technician: { select: { fullName: true, phone: true } },
    },
    orderBy: { createdAt: 'desc' }
  })
}

// Lấy chi tiết 1 user
export const getById = async (id: number) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      username: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true,
      customer: true,
      technician: true,
    }
  })
  if (!user) throw new Error('User không tồn tại')
  return user
}

// Tạo user mới
export const create = async (data: {
  username: string
  password: string
  email: string
  role: string
}) => {
  // Kiểm tra username đã tồn tại chưa
  const existingUser = await prisma.user.findUnique({
    where: { username: data.username }
  })
  if (existingUser) throw new Error('Username đã tồn tại')

  // Kiểm tra email đã tồn tại chưa
  const existingEmail = await prisma.user.findUnique({
    where: { email: data.email }
  })
  if (existingEmail) throw new Error('Email đã tồn tại')

  const passwordHash = await bcrypt.hash(data.password, 10)

  return prisma.user.create({
    data: {
      username: data.username,
      passwordHash,
      email: data.email,
      role: data.role,
      isActive: true,
    },
    select: {
      id: true,
      username: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true,
    }
  })
}

// Cập nhật user
export const update = async (id: number, data: {
  email?: string
  role?: string
}) => {
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) throw new Error('User không tồn tại')

  return prisma.user.update({
    where: { id },
    data,
    select: {
      id: true,
      username: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true,
    }
  })
}

// Khoá/mở tài khoản
export const toggleActive = async (id: number) => {
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) throw new Error('User không tồn tại')

  return prisma.user.update({
    where: { id },
    data: { isActive: !user.isActive },
    select: {
      id: true,
      username: true,
      isActive: true,
    }
  })
}