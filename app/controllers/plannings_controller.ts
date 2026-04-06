import Planning from '#models/planning'
import { storePlanningValidator, updatePlanningValidator } from '#validators/planning'
import type { HttpContext } from '@adonisjs/core/http'

export default class PlanningsController {
  async index({ response }: HttpContext) {
    const plannings = await Planning.query().preload('employe').preload('activites')
    return response.ok({ success: true, message: 'Plannings list', data: plannings })
  }

  async show({ params, response }: HttpContext) {
    const planning = await Planning.query()
      .where('id', params.id)
      .preload('employe')
      .preload('activites')
      .first()

    if (!planning) {
      return response.notFound({ success: false, message: 'Planning not found' })
    }

    return response.ok({ success: true, message: 'Planning details', data: planning })
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(storePlanningValidator)
    const planning = await Planning.create(payload)
    return response.created({ success: true, message: 'Planning created', data: planning })
  }

  async update({ params, request, response }: HttpContext) {
    const planning = await Planning.find(params.id)
    if (!planning) {
      return response.notFound({ success: false, message: 'Planning not found' })
    }

    const payload = await request.validateUsing(updatePlanningValidator)
    planning.merge(payload)
    await planning.save()

    return response.ok({ success: true, message: 'Planning updated', data: planning })
  }

  async destroy({ params, response }: HttpContext) {
    const planning = await Planning.find(params.id)
    if (!planning) {
      return response.notFound({ success: false, message: 'Planning not found' })
    }

    await planning.delete()
    return response.ok({ success: true, message: 'Planning deleted' })
  }
}
