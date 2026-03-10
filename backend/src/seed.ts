import bcrypt from 'bcryptjs'
import prisma from './config/database.js'

const seed = async () => {
  const passwordHash = await bcrypt.hash('admin123', 10)

  const user = await prisma.user.create({
    data: {
      username: 'admin',
      passwordHash,
      email: 'admin@example.com',
      role: 'admin',
      isActive: true,
    }
  })

  console.log('✅ Tạo tài khoản admin thành công:', user)
  await prisma.$disconnect()
}

seed()