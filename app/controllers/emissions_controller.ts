import Emission from '#models/emission'
import { storeEmissionValidator, updateEmissionValidator } from '#validators/emission'
import type { HttpContext } from '@adonisjs/core/http'

export default class EmissionsController {
  async index({ response }: HttpContext) {
    const emissions = await Emission.query().preload('radio').preload('annonce').preload('activites')
    return response.ok({ success: true, message: 'Emissions list', data: emissions })
  }

  async show({ params, response }: HttpContext) {
    const emission = await Emission.query()
      .where('id', params.id)
      .preload('radio')
      .preload('annonce')
      .preload('activites')
      .first()

    if (!emission) {
      return response.notFound({ success: false, message: 'Emission not found' })
    }

    return response.ok({ success: true, message: 'Emission details', data: emission })
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(storeEmissionValidator)
    const emission = await Emission.create(payload)
    return response.created({ success: true, message: 'Emission created', data: emission })
  }

  async update({ params, request, response }: HttpContext) {
    const emission = await Emission.find(params.id)
    if (!emission) {
      return response.notFound({ success: false, message: 'Emission not found' })
    }

    const payload = await request.validateUsing(updateEmissionValidator)
    emission.merge(payload)
    await emission.save()

    return response.ok({ success: true, message: 'Emission updated', data: emission })
  }

  async destroy({ params, response }: HttpContext) {
    const emission = await Emission.find(params.id)
    if (!emission) {
      return response.notFound({ success: false, message: 'Emission not found' })
    }

    await emission.delete()
    return response.ok({ success: true, message: 'Emission deleted' })
  }
}
