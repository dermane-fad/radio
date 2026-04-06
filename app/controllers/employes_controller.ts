import Employe from '#models/employe'
import { storeEmployeValidator, updateEmployeValidator } from '#validators/employe'
import type { HttpContext } from '@adonisjs/core/http'

export default class EmployesController {
  async index({ response }: HttpContext) {
    const employes = await Employe.query().preload('user').preload('plannings')
    return response.ok({ success: true, message: 'Employes list', data: employes })
  }

  async show({ params, response }: HttpContext) {
    const employe = await Employe.query()
      .where('id', params.id)
      .preload('user')
      .preload('plannings')
      .first()

    if (!employe) {
      return response.notFound({ success: false, message: 'Employe not found' })
    }

    return response.ok({ success: true, message: 'Employe details', data: employe })
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(storeEmployeValidator)
    const employe = await Employe.create(payload)
    return response.created({ success: true, message: 'Employe created', data: employe })
  }

  async update({ params, request, response }: HttpContext) {
    const employe = await Employe.find(params.id)
    if (!employe) {
      return response.notFound({ success: false, message: 'Employe not found' })
    }

    const payload = await request.validateUsing(updateEmployeValidator)
    employe.merge(payload)
    await employe.save()

    return response.ok({ success: true, message: 'Employe updated', data: employe })
  }

  async destroy({ params, response }: HttpContext) {
    const employe = await Employe.find(params.id)
    if (!employe) {
      return response.notFound({ success: false, message: 'Employe not found' })
    }

    await employe.delete()
    return response.ok({ success: true, message: 'Employe deleted' })
  }
}
