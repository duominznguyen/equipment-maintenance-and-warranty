import { Response } from 'express'
import { AuthRequest } from '../../middlewares/auth.middleware.js'
import * as CustomersService from './customers.service.js'

export const getAll = async (req: AuthRequest, res: Response) => {
  try {
    const customers = await CustomersService.getAll()
    res.json(customers)
  } catch (error: any) {
    res.status(500).json({ message: error.message })
  }
}

export const getById = async (req: AuthRequest, res: Response) => {
  try {
    const customer = await CustomersService.getById(Number(req.params.id))
    res.json(customer)
  } catch (error: any) {
    res.status(404).json({ message: error.message })
  }
}

export const create = async (req: AuthRequest, res: Response) => {
  try {
    const customer = await CustomersService.create(req.body)
    res.status(201).json(customer)
  } catch (error: any) {
    res.status(400).json({ message: error.message })
  }
}

export const update = async (req: AuthRequest, res: Response) => {
  try {
    const customer = await CustomersService.update(Number(req.params.id), req.body)
    res.json(customer)
  } catch (error: any) {
    res.status(400).json({ message: error.message })
  }
}

export const remove = async (req: AuthRequest, res: Response) => {
  try {
    await CustomersService.remove(Number(req.params.id))
    res.json({ message: 'Xoá khách hàng thành công' })
  } catch (error: any) {
    res.status(400).json({ message: error.message })
  }
}