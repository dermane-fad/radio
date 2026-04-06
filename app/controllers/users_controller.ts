import User from '#models/user'
import { storeUserValidator, updateUserValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'

export default class UsersController {
  async index({ response }: HttpContext) {
    const users = await User.query().preload('auditeur').preload('employe')
    return response.ok({ success: true, message: 'Users list', data: users })
  }

  async show({ params, response }: HttpContext) {
    const user = await User.query()
      .where('id', params.id)
      .preload('auditeur')
      .preload('employe')
      .first()

    if (!user) {
      return response.notFound({ success: false, message: 'User not found' })
    }

    return response.ok({ success: true, message: 'User details', data: user })
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(storeUserValidator)
    const createPayload = {
      ...payload,
      dateInscription: DateTime.fromISO(payload.dateInscription),
    }

    const user = await User.create(createPayload)
    return response.created({ success: true, message: 'User created', data: user })
  }

  async update({ params, request, response }: HttpContext) {
    const user = await User.find(params.id)
    if (!user) {
      return response.notFound({ success: false, message: 'User not found' })
    }

    const payload = await request.validateUsing(updateUserValidator)
    const updatePayload = {
      ...payload,
      dateInscription: payload.dateInscription
        ? DateTime.fromISO(payload.dateInscription)
        : undefined,
    }
    user.merge(updatePayload)
    await user.save()

    return response.ok({ success: true, message: 'User updated', data: user })
  }

  async destroy({ params, response }: HttpContext) {
    const user = await User.find(params.id)
    if (!user) {
      return response.notFound({ success: false, message: 'User not found' })
    }

    await user.delete()
    return response.ok({ success: true, message: 'User deleted' })
  }
}
