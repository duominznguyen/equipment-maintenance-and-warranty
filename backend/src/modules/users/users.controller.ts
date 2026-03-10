import { Response } from 'express'
import { AuthRequest } from '../../middlewares/auth.middleware.js'
import * as UsersService from './users.service.js'

export const getAll = async (req: AuthRequest, res: Response) => {
  try {
    const users = await UsersService.getAll()
    res.json(users)
  } catch (error: any) {
    res.status(500).json({ message: error.message })
  }
}

export const getById = async (req: AuthRequest, res: Response) => {
  try {
    const user = await UsersService.getById(Number(req.params.id))
    res.json(user)
  } catch (error: any) {
    res.status(404).json({ message: error.message })
  }
}

export const create = async (req: AuthRequest, res: Response) => {
  try {
    const user = await UsersService.create(req.body)
    res.status(201).json(user)
  } catch (error: any) {
    res.status(400).json({ message: error.message })
  }
}

export const update = async (req: AuthRequest, res: Response) => {
  try {
    const user = await UsersService.update(Number(req.params.id), req.body)
    res.json(user)
  } catch (error: any) {
    res.status(400).json({ message: error.message })
  }
}

export const toggleActive = async (req: AuthRequest, res: Response) => {
  try {
    const user = await UsersService.toggleActive(Number(req.params.id))
    res.json(user)
  } catch (error: any) {
    res.status(400).json({ message: error.message })
  }
}