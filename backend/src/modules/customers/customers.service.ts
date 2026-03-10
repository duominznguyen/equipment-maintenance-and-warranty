import bcrypt from 'bcryptjs'
import prisma from '../../config/database.js'

// Lấy danh sách khách hàng
export const getAll = async () => {
  return prisma.customer.findMany({
    include: {
      user: {
        select: {
          id: true,
          username: true,
          email: true,
          isActive: true,
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  })
}

// Lấy chi tiết 1 khách hàng
export const getById = async (id: number) => {
  const customer = await prisma.customer.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          id: true,
          username: true,
          email: true,
          isActive: true,
        }
      },
      devices: true,
      warrantyContracts: true,
    }
  })
  if (!customer) throw new Error('Khách hàng không tồn tại')
  return customer
}

// Tạo khách hàng mới (tạo kèm User account)
export const create = async (data: {
  username: string
  password: string
  email: string
  fullName: string
  phone: string
  address: string
  companyName?: string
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

  // Dùng transaction để tạo User + Customer cùng lúc
  return prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        username: data.username,
        passwordHash,
        email: data.email,
        role: 'customer',
        isActive: true,
      }
    })

    const customer = await tx.customer.create({
      data: {
        userId: user.id,
        fullName: data.fullName,
        phone: data.phone,
        address: data.address,
        companyName: data.companyName,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true,
            isActive: true,
          }
        }
      }
    })

    return customer
  })
}

// Cập nhật khách hàng
export const update = async (id: number, data: {
  fullName?: string
  phone?: string
  address?: string
  companyName?: string
}) => {
  const customer = await prisma.customer.findUnique({ where: { id } })
  if (!customer) throw new Error('Khách hàng không tồn tại')

  return prisma.customer.update({
    where: { id },
    data,
    include: {
      user: {
        select: {
          id: true,
          username: true,
          email: true,
          isActive: true,
        }
      }
    }
  })
}

// Xoá khách hàng
export const remove = async (id: number) => {
  const customer = await prisma.customer.findUnique({ where: { id } })
  if (!customer) throw new Error('Khách hàng không tồn tại')

  // Dùng transaction để xoá Customer + User cùng lúc
  return prisma.$transaction(async (tx) => {
    await tx.customer.delete({ where: { id } })
    await tx.user.delete({ where: { id: customer.userId } })
  })
}